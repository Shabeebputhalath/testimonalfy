import mongoose from 'mongoose';
import Project, { isValidHttpUrl } from '../models/Project.js';
import Testimonial, { ALLOWED_TESTIMONIAL_STATUSES } from '../models/Testimonial.js';
import { EMAIL_REGEX } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;
const PROTECTED_FIELDS = [
  'project',
  'projectId',
  'owner',
  'ownerId',
  'userId',
  'user',
  '_id',
  'id',
];

function assertValidObjectId(id, label = 'ID') {
  if (
    typeof id !== 'string' ||
    !OBJECT_ID_REGEX.test(id) ||
    !mongoose.Types.ObjectId.isValid(id)
  ) {
    throw ApiError.badRequest(`Invalid ${label} format`);
  }
}

function formatTestimonial(doc) {
  return {
    id: doc._id.toString(),
    project: doc.project.toString(),
    customerName: doc.customerName,
    customerRole: doc.customerRole || '',
    company: doc.company || '',
    customerEmail: doc.customerEmail || '',
    content: doc.content,
    rating: doc.rating,
    avatarUrl: doc.avatarUrl || '',
    status: doc.status,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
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

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function validateCustomerName(raw) {
  if (typeof raw !== 'string') {
    throw ApiError.badRequest('Customer name is required');
  }
  const trimmed = raw.trim();
  if (trimmed.length < 2 || trimmed.length > 100) {
    throw ApiError.badRequest(
      'Customer name must be between 2 and 100 characters'
    );
  }
  return trimmed;
}

function validateOptionalString(raw, fieldLabel, maxLength) {
  if (raw === undefined || raw === null) {
    return '';
  }
  if (typeof raw !== 'string') {
    throw ApiError.badRequest(`${fieldLabel} must be a string`);
  }
  const trimmed = raw.trim();
  if (trimmed.length > maxLength) {
    throw ApiError.badRequest(
      `${fieldLabel} cannot exceed ${maxLength} characters`
    );
  }
  return trimmed;
}

function validateOptionalEmail(raw) {
  if (raw === undefined || raw === null || raw === '') {
    return '';
  }
  if (typeof raw !== 'string') {
    throw ApiError.badRequest('Customer email must be a string');
  }
  const normalized = raw.trim().toLowerCase();
  if (normalized && !EMAIL_REGEX.test(normalized)) {
    throw ApiError.badRequest('Please provide a valid customer email address');
  }
  return normalized;
}

function validateContent(raw) {
  if (typeof raw !== 'string') {
    throw ApiError.badRequest('Testimonial content is required');
  }
  const trimmed = raw.trim();
  if (trimmed.length < 5 || trimmed.length > 1500) {
    throw ApiError.badRequest(
      'Testimonial content must be between 5 and 1500 characters'
    );
  }
  return trimmed;
}

function validateRating(raw, isRequired = false) {
  if (raw === undefined || raw === null) {
    if (isRequired) return 5;
    return undefined;
  }
  const numeric = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isInteger(numeric) || numeric < 1 || numeric > 5) {
    throw ApiError.badRequest('Rating must be a whole number between 1 and 5');
  }
  return numeric;
}

function validateAvatarUrl(raw) {
  if (raw === undefined || raw === null || raw === '') {
    return '';
  }
  if (typeof raw !== 'string' || !isValidHttpUrl(raw)) {
    throw ApiError.badRequest(
      'Avatar URL must be a valid http:// or https:// URL'
    );
  }
  return raw.trim();
}

function validateStatus(raw) {
  if (raw === undefined || raw === null || raw === '') {
    return 'published';
  }
  if (typeof raw !== 'string') {
    throw ApiError.badRequest('Status must be a string');
  }
  const normalized = raw.trim().toLowerCase();
  if (!ALLOWED_TESTIMONIAL_STATUSES.includes(normalized)) {
    throw ApiError.badRequest(
      'Invalid status. Allowed values: published, pending, hidden'
    );
  }
  return normalized;
}

async function requireOwnedProject(userId, projectId) {
  assertValidObjectId(userId, 'owner ID');
  assertValidObjectId(projectId, 'project ID');

  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  }).lean();

  if (!project) {
    throw ApiError.notFound('Project not found');
  }

  return project;
}

async function requireOwnedTestimonial(userId, testimonialId) {
  assertValidObjectId(userId, 'owner ID');
  assertValidObjectId(testimonialId, 'testimonial ID');

  const testimonial = await Testimonial.findById(testimonialId).lean();
  if (!testimonial) {
    throw ApiError.notFound('Testimonial not found');
  }

  const ownedProject = await Project.exists({
    _id: testimonial.project,
    owner: userId,
  });

  if (!ownedProject) {
    throw ApiError.notFound('Testimonial not found');
  }

  return testimonial;
}

/**
 * Customer-scoped Testimonial CRUD service layer.
 * Enforces ownership strictly through the parent Project's owner reference.
 */
export const testimonialService = {
  async createTestimonial(userId, projectId, payload) {
    const ownedProject = await requireOwnedProject(userId, projectId);

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid testimonial payload');
    }

    const customerName = validateCustomerName(payload.customerName);
    const customerRole = validateOptionalString(
      payload.customerRole,
      'Customer role',
      100
    );
    const company = validateOptionalString(payload.company, 'Company', 120);
    const customerEmail = validateOptionalEmail(payload.customerEmail);
    const content = validateContent(payload.content);
    const rating = validateRating(payload.rating, true);
    const avatarUrl = validateAvatarUrl(payload.avatarUrl);
    const status = validateStatus(payload.status);

    // Bind exclusively to verified project._id from route params; ignore any body project/owner fields.
    const testimonial = await Testimonial.create({
      project: ownedProject._id,
      customerName,
      customerRole,
      company,
      customerEmail,
      content,
      rating,
      avatarUrl,
      status,
    });

    return formatTestimonial(testimonial);
  },

  async listProjectTestimonials(userId, projectId, query = {}) {
    const ownedProject = await requireOwnedProject(userId, projectId);

    const page = parsePositiveInt(query.page, 'page', DEFAULT_PAGE);
    const requestedLimit = parsePositiveInt(query.limit, 'limit', DEFAULT_LIMIT);
    const limit = Math.min(requestedLimit, MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filter = { project: ownedProject._id };

    if (query.status !== undefined && query.status !== '') {
      if (typeof query.status !== 'string') {
        throw ApiError.badRequest('Invalid status filter');
      }
      const normalized = query.status.trim().toLowerCase();
      if (!ALLOWED_TESTIMONIAL_STATUSES.includes(normalized)) {
        throw ApiError.badRequest(
          'Invalid status filter. Allowed values: published, pending, hidden'
        );
      }
      filter.status = normalized;
    }

    if (query.search !== undefined && query.search !== '') {
      if (typeof query.search !== 'string') {
        throw ApiError.badRequest('Invalid search query parameter');
      }
      const trimmed = query.search.trim().slice(0, 100);
      if (trimmed) {
        const regex = new RegExp(escapeRegex(trimmed), 'i');
        filter.$or = [
          { customerName: regex },
          { company: regex },
          { content: regex },
        ];
      }
    }

    const [docs, total] = await Promise.all([
      Testimonial.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Testimonial.countDocuments(filter),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return {
      testimonials: docs.map(formatTestimonial),
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  },

  async getTestimonialById(userId, testimonialId) {
    const testimonial = await requireOwnedTestimonial(userId, testimonialId);
    return formatTestimonial(testimonial);
  },

  async updateTestimonial(userId, testimonialId, payload) {
    const existing = await requireOwnedTestimonial(userId, testimonialId);

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid update payload');
    }

    for (const protectedKey of PROTECTED_FIELDS) {
      if (protectedKey in payload) {
        throw ApiError.badRequest(
          `Protected field '${protectedKey}' cannot be modified`
        );
      }
    }

    const updates = {};

    if ('customerName' in payload) {
      updates.customerName = validateCustomerName(payload.customerName);
    }
    if ('customerRole' in payload) {
      updates.customerRole = validateOptionalString(
        payload.customerRole,
        'Customer role',
        100
      );
    }
    if ('company' in payload) {
      updates.company = validateOptionalString(payload.company, 'Company', 120);
    }
    if ('customerEmail' in payload) {
      updates.customerEmail = validateOptionalEmail(payload.customerEmail);
    }
    if ('content' in payload) {
      updates.content = validateContent(payload.content);
    }
    if ('rating' in payload) {
      updates.rating = validateRating(payload.rating, false);
    }
    if ('avatarUrl' in payload) {
      updates.avatarUrl = validateAvatarUrl(payload.avatarUrl);
    }
    if ('status' in payload) {
      updates.status = validateStatus(payload.status);
    }

    if (Object.keys(updates).length === 0) {
      throw ApiError.badRequest('Provide at least one updatable field');
    }

    const updated = await Testimonial.findOneAndUpdate(
      { _id: existing._id, project: existing.project },
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      throw ApiError.notFound('Testimonial not found');
    }

    return formatTestimonial(updated);
  },

  async deleteTestimonial(userId, testimonialId) {
    const existing = await requireOwnedTestimonial(userId, testimonialId);

    const deleted = await Testimonial.findOneAndDelete({
      _id: existing._id,
      project: existing.project,
    }).lean();

    if (!deleted) {
      throw ApiError.notFound('Testimonial not found');
    }

    return formatTestimonial(deleted);
  },
};
