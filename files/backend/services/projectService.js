import mongoose from 'mongoose';
import Project, { isValidHttpUrl } from '../models/Project.js';
import { ApiError } from '../utils/ApiError.js';

const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

function assertValidObjectId(id, label = 'project ID') {
  if (
    typeof id !== 'string' ||
    !OBJECT_ID_REGEX.test(id) ||
    !mongoose.Types.ObjectId.isValid(id)
  ) {
    throw ApiError.badRequest(`Invalid ${label} format`);
  }
}

function formatProject(project) {
  return {
    id: project._id.toString(),
    name: project.name,
    websiteUrl: project.websiteUrl,
    description: project.description || '',
    owner: project.owner.toString(),
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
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

function validateProjectName(rawName) {
  if (typeof rawName !== 'string') {
    throw ApiError.badRequest('Project name is required');
  }
  const name = rawName.trim();
  if (name.length < 2 || name.length > 120) {
    throw ApiError.badRequest(
      'Project name must be between 2 and 120 characters'
    );
  }
  return name;
}

function validateWebsiteUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !isValidHttpUrl(rawUrl)) {
    throw ApiError.badRequest(
      'Website URL must be a valid http:// or https:// URL'
    );
  }
  return rawUrl.trim();
}

function validateDescription(rawDescription) {
  if (rawDescription === undefined || rawDescription === null) {
    return '';
  }
  if (typeof rawDescription !== 'string') {
    throw ApiError.badRequest('Description must be a string');
  }
  const description = rawDescription.trim();
  if (description.length > 500) {
    throw ApiError.badRequest('Description cannot exceed 500 characters');
  }
  return description;
}

/**
 * Customer-scoped Project CRUD service layer.
 * Every read and write is bound strictly to the authenticated owner ID.
 */
export const projectService = {
  async createProject(userId, payload) {
    assertValidObjectId(userId, 'owner ID');

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid project payload');
    }

    const name = validateProjectName(payload.name);
    const websiteUrl = validateWebsiteUrl(payload.websiteUrl);
    const description = validateDescription(payload.description);

    // Explicitly bind owner from authenticated user context; ignore any client-supplied owner fields.
    const project = await Project.create({
      name,
      websiteUrl,
      description,
      owner: userId,
    });

    return formatProject(project);
  },

  async getMyProjects(userId, query = {}) {
    assertValidObjectId(userId, 'owner ID');

    const page = parsePositiveInt(query.page, 'page', DEFAULT_PAGE);
    const requestedLimit = parsePositiveInt(query.limit, 'limit', DEFAULT_LIMIT);
    const limit = Math.min(requestedLimit, MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filter = { owner: userId };

    if (query.search !== undefined && query.search !== '') {
      if (typeof query.search !== 'string') {
        throw ApiError.badRequest('Invalid search query parameter');
      }
      const trimmed = query.search.trim().slice(0, 100);
      if (trimmed) {
        const regex = new RegExp(escapeRegex(trimmed), 'i');
        filter.$or = [{ name: regex }, { websiteUrl: regex }];
      }
    }

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Project.countDocuments(filter),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return {
      projects: projects.map(formatProject),
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  },

  async getProjectById(userId, projectId) {
    assertValidObjectId(userId, 'owner ID');
    assertValidObjectId(projectId, 'project ID');

    const project = await Project.findOne({
      _id: projectId,
      owner: userId,
    }).lean();

    if (!project) {
      throw ApiError.notFound('Project not found');
    }

    return formatProject(project);
  },

  async updateProject(userId, projectId, payload) {
    assertValidObjectId(userId, 'owner ID');
    assertValidObjectId(projectId, 'project ID');

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid update payload');
    }

    if ('owner' in payload || 'ownerId' in payload) {
      throw ApiError.badRequest('Project ownership cannot be modified');
    }

    const updates = {};

    if ('name' in payload) {
      updates.name = validateProjectName(payload.name);
    }

    if ('websiteUrl' in payload) {
      updates.websiteUrl = validateWebsiteUrl(payload.websiteUrl);
    }

    if ('description' in payload) {
      updates.description = validateDescription(payload.description);
    }

    if (Object.keys(updates).length === 0) {
      throw ApiError.badRequest(
        'Provide at least one updatable field: name, websiteUrl, or description'
      );
    }

    const updated = await Project.findOneAndUpdate(
      { _id: projectId, owner: userId },
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      throw ApiError.notFound('Project not found');
    }

    return formatProject(updated);
  },

  async deleteProject(userId, projectId) {
    assertValidObjectId(userId, 'owner ID');
    assertValidObjectId(projectId, 'project ID');

    const deleted = await Project.findOneAndDelete({
      _id: projectId,
      owner: userId,
    }).lean();

    if (!deleted) {
      throw ApiError.notFound('Project not found');
    }

    return formatProject(deleted);
  },
};
