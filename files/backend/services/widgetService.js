import mongoose from 'mongoose';
import { DESIGN_MAP, SUPPORTED_WIDGET_TYPES } from '../config/designCatalog.js';
import { embedService } from './embedService.js';
import Project from '../models/Project.js';
import Testimonial from '../models/Testimonial.js';
import Widget, {
  ALLOWED_FONTS,
  ALLOWED_RADII,
  ALLOWED_SPACINGS,
  ALLOWED_THEMES,
  ALLOWED_WIDGET_STATUSES,
  HEX_COLOR_REGEX,
} from '../models/Widget.js';
import { ApiError } from '../utils/ApiError.js';

const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

const PROTECTED_WIDGET_FIELDS = [
  'project',
  'projectId',
  'owner',
  'ownerId',
  'userId',
  'user',
  '_id',
  'id',
  'publicId',
  'designName',
];

const ALLOWED_CONFIG_KEYS = new Set([
  'theme',
  'bgColor',
  'textColor',
  'accentColor',
  'fontFamily',
  'borderRadius',
  'spacing',
  'visibleCount',
  'showRating',
  'showName',
  'showCompany',
]);

function assertValidObjectId(id, label = 'ID') {
  if (
    typeof id !== 'string' ||
    !OBJECT_ID_REGEX.test(id) ||
    !mongoose.Types.ObjectId.isValid(id)
  ) {
    throw ApiError.badRequest(`Invalid ${label} format`);
  }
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

function formatWidget(doc) {
  const cfg = doc.config || {};
  return {
    id: doc._id.toString(),
    publicId: doc.publicId || null,
    project: doc.project.toString(),
    name: doc.name,
    designId: doc.designId,
    designName: doc.designName,
    widgetType: doc.widgetType,
    status: doc.status,
    config: {
      theme: cfg.theme || 'light',
      bgColor: cfg.bgColor || '#ffffff',
      textColor: cfg.textColor || '#111827',
      accentColor: cfg.accentColor || '#dc2626',
      fontFamily: cfg.fontFamily || 'Plus Jakarta Sans',
      borderRadius: cfg.borderRadius || 'rounded-2xl',
      spacing: cfg.spacing || 'balanced',
      visibleCount: cfg.visibleCount ?? 3,
      showRating: cfg.showRating ?? true,
      showName: cfg.showName ?? true,
      showCompany: cfg.showCompany ?? true,
    },
    testimonialIds: Array.isArray(doc.testimonialIds)
      ? doc.testimonialIds.map((id) => id.toString())
      : [],
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function validateWidgetName(rawName) {
  if (typeof rawName !== 'string') {
    throw ApiError.badRequest('Widget name is required');
  }
  const trimmed = rawName.trim();
  if (trimmed.length < 2 || trimmed.length > 120) {
    throw ApiError.badRequest(
      'Widget name must be between 2 and 120 characters'
    );
  }
  return trimmed;
}

function resolveDesignAndType(rawDesignId, rawWidgetType) {
  if (typeof rawDesignId !== 'string' || !rawDesignId.trim()) {
    throw ApiError.badRequest('designId is required');
  }

  const designId = rawDesignId.trim();
  const designMeta = DESIGN_MAP.get(designId);
  if (!designMeta) {
    throw ApiError.badRequest('Unsupported designId');
  }

  if (rawWidgetType !== undefined && rawWidgetType !== null && rawWidgetType !== '') {
    if (typeof rawWidgetType !== 'string') {
      throw ApiError.badRequest('widgetType must be a string');
    }
    const widgetType = rawWidgetType.trim();
    if (!SUPPORTED_WIDGET_TYPES.includes(widgetType)) {
      throw ApiError.badRequest('Unsupported widgetType');
    }
    if (widgetType !== designMeta.category) {
      throw ApiError.badRequest(
        `widgetType '${widgetType}' does not match design '${designMeta.id}' (${designMeta.category})`
      );
    }
  }

  return {
    designId: designMeta.id,
    designName: designMeta.name,
    widgetType: designMeta.category,
  };
}

function validateStatus(rawStatus, defaultValue = 'draft') {
  if (rawStatus === undefined || rawStatus === null || rawStatus === '') {
    return defaultValue;
  }
  if (typeof rawStatus !== 'string') {
    throw ApiError.badRequest('Status must be a string');
  }
  const normalized = rawStatus.trim().toLowerCase();
  if (!ALLOWED_WIDGET_STATUSES.includes(normalized)) {
    throw ApiError.badRequest(
      'Invalid status. Allowed values: draft, published, disabled'
    );
  }
  return normalized;
}

function getDefaultConfigForDesign(designId) {
  if (designId === 'dark-contrast-cards') {
    return {
      theme: 'dark',
      bgColor: '#7f1d1d',
      textColor: '#ffffff',
      accentColor: '#ef4444',
      fontFamily: 'Plus Jakarta Sans',
      borderRadius: 'rounded-2xl',
      spacing: 'balanced',
      visibleCount: 3,
      showRating: true,
      showName: true,
      showCompany: true,
    };
  }
  return {
    theme: 'light',
    bgColor: '#ffffff',
    textColor: '#111827',
    accentColor: '#dc2626',
    fontFamily: 'Plus Jakarta Sans',
    borderRadius: 'rounded-2xl',
    spacing: 'balanced',
    visibleCount: 3,
    showRating: true,
    showName: true,
    showCompany: true,
  };
}

function validateAndBuildConfig(rawConfig, baseConfig) {
  if (rawConfig === undefined) {
    return { ...baseConfig };
  }
  if (!rawConfig || typeof rawConfig !== 'object' || Array.isArray(rawConfig)) {
    throw ApiError.badRequest('Widget config must be a valid object');
  }

  const next = { ...baseConfig };

  for (const key of Object.keys(rawConfig)) {
    if (!ALLOWED_CONFIG_KEYS.has(key)) {
      throw ApiError.badRequest(`Unsupported config setting: ${key}`);
    }
  }

  if ('theme' in rawConfig) {
    if (typeof rawConfig.theme !== 'string' || !ALLOWED_THEMES.includes(rawConfig.theme)) {
      throw ApiError.badRequest(
        `Invalid theme. Allowed values: ${ALLOWED_THEMES.join(', ')}`
      );
    }
    next.theme = rawConfig.theme;
  }

  for (const colorKey of ['bgColor', 'textColor', 'accentColor']) {
    if (colorKey in rawConfig) {
      if (
        typeof rawConfig[colorKey] !== 'string' ||
        !HEX_COLOR_REGEX.test(rawConfig[colorKey].trim())
      ) {
        throw ApiError.badRequest(
          `${colorKey} must be a valid 6-digit hex color (e.g. #dc2626)`
        );
      }
      next[colorKey] = rawConfig[colorKey].trim().toLowerCase();
    }
  }

  if ('fontFamily' in rawConfig) {
    if (
      typeof rawConfig.fontFamily !== 'string' ||
      !ALLOWED_FONTS.includes(rawConfig.fontFamily)
    ) {
      throw ApiError.badRequest(
        `Invalid fontFamily. Allowed values: ${ALLOWED_FONTS.join(', ')}`
      );
    }
    next.fontFamily = rawConfig.fontFamily;
  }

  if ('borderRadius' in rawConfig) {
    if (
      typeof rawConfig.borderRadius !== 'string' ||
      !ALLOWED_RADII.includes(rawConfig.borderRadius)
    ) {
      throw ApiError.badRequest(
        `Invalid borderRadius. Allowed values: ${ALLOWED_RADII.join(', ')}`
      );
    }
    next.borderRadius = rawConfig.borderRadius;
  }

  if ('spacing' in rawConfig) {
    if (
      typeof rawConfig.spacing !== 'string' ||
      !ALLOWED_SPACINGS.includes(rawConfig.spacing)
    ) {
      throw ApiError.badRequest(
        `Invalid spacing. Allowed values: ${ALLOWED_SPACINGS.join(', ')}`
      );
    }
    next.spacing = rawConfig.spacing;
  }

  if ('visibleCount' in rawConfig) {
    const count = rawConfig.visibleCount;
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 1 || count > 6) {
      throw ApiError.badRequest('visibleCount must be an integer between 1 and 6');
    }
    next.visibleCount = count;
  }

  for (const boolKey of ['showRating', 'showName', 'showCompany']) {
    if (boolKey in rawConfig) {
      if (typeof rawConfig[boolKey] !== 'boolean') {
        throw ApiError.badRequest(`${boolKey} must be a boolean`);
      }
      next[boolKey] = rawConfig[boolKey];
    }
  }

  return next;
}

async function validateProjectTestimonials(rawIds, projectId) {
  if (rawIds === undefined) {
    return undefined;
  }
  if (!Array.isArray(rawIds)) {
    throw ApiError.badRequest('testimonialIds must be an array of IDs');
  }
  if (rawIds.length > 50) {
    throw ApiError.badRequest('Cannot attach more than 50 testimonials to a widget');
  }

  const uniqueIds = [...new Set(rawIds)];
  for (const id of uniqueIds) {
    assertValidObjectId(id, 'testimonial ID');
  }

  if (uniqueIds.length > 0) {
    const count = await Testimonial.countDocuments({
      _id: { $in: uniqueIds },
      project: projectId,
    });
    if (count !== uniqueIds.length) {
      throw ApiError.badRequest(
        'One or more selected testimonials do not belong to this project'
      );
    }
  }

  return uniqueIds;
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

async function requireOwnedWidget(userId, widgetId) {
  assertValidObjectId(userId, 'owner ID');
  assertValidObjectId(widgetId, 'widget ID');

  const widget = await Widget.findById(widgetId).lean();
  if (!widget) {
    throw ApiError.notFound('Widget not found');
  }

  const ownedProject = await Project.exists({
    _id: widget.project,
    owner: userId,
  });

  if (!ownedProject) {
    throw ApiError.notFound('Widget not found');
  }

  return widget;
}

/**
 * Customer-scoped Widget CRUD & Configuration service layer.
 * Enforces ownership strictly through the parent Project's owner reference.
 */
export const widgetService = {
  async createWidget(userId, projectId, payload) {
    const ownedProject = await requireOwnedProject(userId, projectId);

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid widget payload');
    }

    const name = validateWidgetName(payload.name);
    const { designId, designName, widgetType } = resolveDesignAndType(
      payload.designId,
      payload.widgetType
    );
    const status = validateStatus(payload.status, 'draft');
    const config = validateAndBuildConfig(
      payload.config,
      getDefaultConfigForDesign(designId)
    );
    const testimonialIds =
      (await validateProjectTestimonials(
        payload.testimonialIds,
        ownedProject._id
      )) || [];

    const widget = await Widget.create({
      project: ownedProject._id,
      name,
      designId,
      designName,
      widgetType,
      status,
      config,
      testimonialIds,
    });

    return formatWidget(widget);
  },

  async listWidgets(userId, projectId, query = {}) {
    const ownedProject = await requireOwnedProject(userId, projectId);

    const page = parsePositiveInt(query.page, 'page', DEFAULT_PAGE);
    const requestedLimit = parsePositiveInt(query.limit, 'limit', DEFAULT_LIMIT);
    const limit = Math.min(requestedLimit, MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filter = { project: ownedProject._id };

    if (query.status !== undefined && query.status !== '') {
      filter.status = validateStatus(query.status);
    }

    if (query.designId !== undefined && query.designId !== '') {
      if (typeof query.designId !== 'string' || !DESIGN_MAP.has(query.designId.trim())) {
        throw ApiError.badRequest('Invalid designId filter');
      }
      filter.designId = query.designId.trim();
    }

    if (query.search !== undefined && query.search !== '') {
      if (typeof query.search !== 'string') {
        throw ApiError.badRequest('Invalid search query parameter');
      }
      const trimmed = query.search.trim().slice(0, 100);
      if (trimmed) {
        const regex = new RegExp(escapeRegex(trimmed), 'i');
        filter.$or = [{ name: regex }, { designName: regex }];
      }
    }

    const [docs, total] = await Promise.all([
      Widget.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Widget.countDocuments(filter),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return {
      widgets: docs.map(formatWidget),
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  },

  async getWidgetById(userId, widgetId) {
    const widget = await requireOwnedWidget(userId, widgetId);
    return formatWidget(widget);
  },

  async updateWidget(userId, widgetId, payload) {
    const existing = await requireOwnedWidget(userId, widgetId);

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid update payload');
    }

    for (const protectedKey of PROTECTED_WIDGET_FIELDS) {
      if (protectedKey in payload) {
        throw ApiError.badRequest(
          `Protected field '${protectedKey}' cannot be modified`
        );
      }
    }

    const allowedKeys = new Set([
      'name',
      'designId',
      'widgetType',
      'status',
      'config',
      'testimonialIds',
    ]);
    for (const key of Object.keys(payload)) {
      if (!allowedKeys.has(key)) {
        throw ApiError.badRequest(`Unsupported field: ${key}`);
      }
    }

    const updates = {};

    if ('name' in payload) {
      updates.name = validateWidgetName(payload.name);
    }

    if ('designId' in payload || 'widgetType' in payload) {
      const targetDesignId =
        'designId' in payload ? payload.designId : existing.designId;
      const targetWidgetType =
        'widgetType' in payload ? payload.widgetType : undefined;
      const resolved = resolveDesignAndType(targetDesignId, targetWidgetType);
      updates.designId = resolved.designId;
      updates.designName = resolved.designName;
      updates.widgetType = resolved.widgetType;
    }

    if ('status' in payload) {
      updates.status = validateStatus(payload.status);
    }

    if ('config' in payload) {
      updates.config = validateAndBuildConfig(
        payload.config,
        existing.config || getDefaultConfigForDesign(existing.designId)
      );
    }

    if ('testimonialIds' in payload) {
      updates.testimonialIds = await validateProjectTestimonials(
        payload.testimonialIds,
        existing.project
      );
    }

    if (Object.keys(updates).length === 0) {
      throw ApiError.badRequest('Provide at least one updatable field');
    }

    const updated = await Widget.findOneAndUpdate(
      { _id: existing._id, project: existing.project },
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      throw ApiError.notFound('Widget not found');
    }

    return formatWidget(updated);
  },

  async deleteWidget(userId, widgetId) {
    const existing = await requireOwnedWidget(userId, widgetId);

    const deleted = await Widget.findOneAndDelete({
      _id: existing._id,
      project: existing.project,
    }).lean();

    if (!deleted) {
      throw ApiError.notFound('Widget not found');
    }

    return formatWidget(deleted);
  },

  async getWidgetEmbedCode(userId, widgetId) {
    const existing = await requireOwnedWidget(userId, widgetId);
    const { scriptUrl, snippet } = embedService.buildEmbedSnippet(
      existing.publicId
    );

    return {
      publicId: existing.publicId,
      status: existing.status,
      scriptUrl,
      snippet,
    };
  },
};
