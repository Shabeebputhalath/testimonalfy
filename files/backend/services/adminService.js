import mongoose from 'mongoose';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

const SAFE_USER_FIELDS = 'name email role plan isActive createdAt updatedAt';
const ALLOWED_ROLES = new Set(['user', 'admin']);
const ALLOWED_PLANS = new Set(['free', 'pro', 'studio']);
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;
const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;

function formatAdminUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    plan: user.plan,
    isActive: Boolean(user.isActive),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parsePositiveInt(rawValue, fieldName, defaultValue) {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return defaultValue;
  }

  const parsed = Number(rawValue);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw ApiError.badRequest(`${fieldName} must be a positive integer`);
  }

  return parsed;
}

/**
 * Super Admin read-only management service.
 * Strictly projects non-sensitive user fields and validates filter inputs.
 */
export const adminService = {
  async getDashboardStats() {
    const [aggregationResult, recentUsers] = await Promise.all([
      User.aggregate([
        {
          $facet: {
            summary: [
              {
                $group: {
                  _id: null,
                  totalUsers: { $sum: 1 },
                  activeUsers: {
                    $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] },
                  },
                  inactiveUsers: {
                    $sum: { $cond: [{ $eq: ['$isActive', false] }, 1, 0] },
                  },
                  adminUsers: {
                    $sum: { $cond: [{ $eq: ['$role', 'admin'] }, 1, 0] },
                  },
                  customerUsers: {
                    $sum: { $cond: [{ $eq: ['$role', 'user'] }, 1, 0] },
                  },
                },
              },
            ],
            planCounts: [
              {
                $group: {
                  _id: '$plan',
                  count: { $sum: 1 },
                },
              },
            ],
          },
        },
      ]),
      User.find({}, SAFE_USER_FIELDS)
        .sort({ createdAt: -1, _id: -1 })
        .limit(5)
        .lean(),
    ]);

    const summary = aggregationResult[0]?.summary[0] || {};
    const planRows = aggregationResult[0]?.planCounts || [];

    const usersByPlan = {
      free: 0,
      pro: 0,
      studio: 0,
    };

    for (const row of planRows) {
      if (row._id && Object.prototype.hasOwnProperty.call(usersByPlan, row._id)) {
        usersByPlan[row._id] = row.count;
      }
    }

    return {
      stats: {
        totalUsers: summary.totalUsers || 0,
        activeUsers: summary.activeUsers || 0,
        inactiveUsers: summary.inactiveUsers || 0,
        adminUsers: summary.adminUsers || 0,
        customerUsers: summary.customerUsers || 0,
        usersByPlan,
      },
      recentRegistrations: recentUsers.map(formatAdminUser),
    };
  },

  async listUsers(query = {}) {
    const page = parsePositiveInt(query.page, 'page', DEFAULT_PAGE);
    const requestedLimit = parsePositiveInt(query.limit, 'limit', DEFAULT_LIMIT);
    const limit = Math.min(requestedLimit, MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filter = {};

    if (query.search !== undefined && query.search !== '') {
      if (typeof query.search !== 'string') {
        throw ApiError.badRequest('Invalid search query parameter');
      }
      if (query.search.trim()) {
        const safePattern = escapeRegex(query.search.trim().slice(0, 100));
        const searchRegex = new RegExp(safePattern, 'i');
        filter.$or = [{ name: searchRegex }, { email: searchRegex }];
      }
    }

    if (query.role !== undefined && query.role !== '') {
      if (typeof query.role !== 'string') {
        throw ApiError.badRequest('Invalid role filter. Allowed values: user, admin');
      }
      const role = query.role.trim().toLowerCase();
      if (role && !ALLOWED_ROLES.has(role)) {
        throw ApiError.badRequest('Invalid role filter. Allowed values: user, admin');
      }
      if (role) filter.role = role;
    }

    if (query.plan !== undefined && query.plan !== '') {
      if (typeof query.plan !== 'string') {
        throw ApiError.badRequest(
          'Invalid plan filter. Allowed values: free, pro, studio'
        );
      }
      const plan = query.plan.trim().toLowerCase();
      if (plan && !ALLOWED_PLANS.has(plan)) {
        throw ApiError.badRequest(
          'Invalid plan filter. Allowed values: free, pro, studio'
        );
      }
      if (plan) filter.plan = plan;
    }

    if (query.isActive !== undefined && query.isActive !== '') {
      const normalized = String(query.isActive).trim().toLowerCase();
      if (normalized !== 'true' && normalized !== 'false') {
        throw ApiError.badRequest(
          'Invalid isActive filter. Allowed values: true, false'
        );
      }
      filter.isActive = normalized === 'true';
    }

    const [users, total] = await Promise.all([
      User.find(filter, SAFE_USER_FIELDS)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return {
      users: users.map(formatAdminUser),
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  },

  async getUserById(userId) {
    if (
      typeof userId !== 'string' ||
      !OBJECT_ID_REGEX.test(userId) ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      throw ApiError.badRequest('Invalid user ID format');
    }

    const user = await User.findById(userId, SAFE_USER_FIELDS).lean();
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return formatAdminUser(user);
  },
};
