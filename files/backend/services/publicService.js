import Project from '../models/Project.js';
import Testimonial from '../models/Testimonial.js';
import Widget from '../models/Widget.js';
import { ApiError } from '../utils/ApiError.js';

const PUBLIC_WIDGET_ID_REGEX = /^wdg_[a-f0-9]{24}$/;

function serializePublicConfig(cfg = {}) {
  return {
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
  };
}

function serializePublicWidget(widget) {
  return {
    publicId: widget.publicId,
    name: widget.name,
    designId: widget.designId,
    designName: widget.designName,
    widgetType: widget.widgetType,
    config: serializePublicConfig(widget.config),
  };
}

function serializePublicTestimonial(doc) {
  return {
    customerName: doc.customerName,
    customerRole: doc.customerRole || '',
    company: doc.company || '',
    content: doc.content,
    rating: doc.rating,
    avatarUrl: doc.avatarUrl || '',
    createdAt: doc.createdAt,
  };
}

/**
 * Unauthenticated public widget retrieval service.
 * Strictly strips internal IDs, emails, ownership fields, and non-published records.
 */
export const publicService = {
  async getPublishedWidgetByPublicId(publicId) {
    if (
      typeof publicId !== 'string' ||
      !PUBLIC_WIDGET_ID_REGEX.test(publicId.trim())
    ) {
      throw ApiError.badRequest('Invalid public widget identifier');
    }

    const normalizedPublicId = publicId.trim();

    const widget = await Widget.findOne({
      publicId: normalizedPublicId,
      status: 'published',
    })
      .select('publicId name designId designName widgetType config testimonialIds project')
      .lean();

    if (!widget) {
      throw ApiError.notFound('Widget not found');
    }

    const parentProjectExists = await Project.exists({ _id: widget.project });
    if (!parentProjectExists) {
      throw ApiError.notFound('Widget not found');
    }

    const visibleLimit = Math.min(
      Math.max(Number(widget.config?.visibleCount) || 3, 1),
      6
    );

    const testimonialFilter = {
      project: widget.project,
      status: 'published',
    };

    if (Array.isArray(widget.testimonialIds) && widget.testimonialIds.length > 0) {
      testimonialFilter._id = { $in: widget.testimonialIds };
    }

    const publicTestimonials = await Testimonial.find(testimonialFilter)
      .select('customerName customerRole company content rating avatarUrl createdAt -_id')
      .sort({ createdAt: -1, _id: -1 })
      .limit(visibleLimit)
      .lean();

    return {
      widget: serializePublicWidget(widget),
      testimonials: publicTestimonials.map(serializePublicTestimonial),
      meta: {
        totalTestimonials: publicTestimonials.length,
        visibleLimit,
      },
    };
  },
};
