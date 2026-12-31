import mongoose from 'mongoose';
import {
  SUPPORTED_DESIGN_IDS,
  SUPPORTED_WIDGET_TYPES,
} from '../config/designCatalog.js';
import { generatePublicKey } from '../utils/generatePublicKey.js';

export const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export const ALLOWED_WIDGET_STATUSES = ['draft', 'published', 'disabled'];
export const ALLOWED_THEMES = ['light', 'blush', 'dark'];
export const ALLOWED_FONTS = [
  'Plus Jakarta Sans',
  'Inter',
  'Georgia Serif',
  'Mono Editorial',
];
export const ALLOWED_RADII = [
  'rounded-none',
  'rounded-lg',
  'rounded-xl',
  'rounded-2xl',
  'rounded-3xl',
];
export const ALLOWED_SPACINGS = ['compact', 'balanced', 'spacious'];

const widgetConfigSubSchema = new mongoose.Schema(
  {
    theme: {
      type: String,
      enum: ALLOWED_THEMES,
      default: 'light',
    },
    bgColor: {
      type: String,
      default: '#ffffff',
      match: [HEX_COLOR_REGEX, 'bgColor must be a 6-digit hex color'],
    },
    textColor: {
      type: String,
      default: '#111827',
      match: [HEX_COLOR_REGEX, 'textColor must be a 6-digit hex color'],
    },
    accentColor: {
      type: String,
      default: '#dc2626',
      match: [HEX_COLOR_REGEX, 'accentColor must be a 6-digit hex color'],
    },
    fontFamily: {
      type: String,
      enum: ALLOWED_FONTS,
      default: 'Plus Jakarta Sans',
    },
    borderRadius: {
      type: String,
      enum: ALLOWED_RADII,
      default: 'rounded-2xl',
    },
    spacing: {
      type: String,
      enum: ALLOWED_SPACINGS,
      default: 'balanced',
    },
    visibleCount: {
      type: Number,
      min: 1,
      max: 6,
      default: 3,
      validate: {
        validator: Number.isInteger,
        message: 'visibleCount must be an integer between 1 and 6',
      },
    },
    showRating: {
      type: Boolean,
      default: true,
    },
    showName: {
      type: Boolean,
      default: true,
    },
    showCompany: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

const widgetSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project reference is required'],
      immutable: true,
    },
    publicId: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      immutable: true,
      trim: true,
      default: () => generatePublicKey('wdg'),
    },
    name: {
      type: String,
      required: [true, 'Widget name is required'],
      trim: true,
      minlength: [2, 'Widget name must be at least 2 characters long'],
      maxlength: [120, 'Widget name cannot exceed 120 characters'],
    },
    designId: {
      type: String,
      required: [true, 'Design ID is required'],
      trim: true,
      enum: {
        values: SUPPORTED_DESIGN_IDS,
        message: 'Unsupported design identifier',
      },
    },
    designName: {
      type: String,
      required: true,
      trim: true,
    },
    widgetType: {
      type: String,
      required: [true, 'Widget type is required'],
      trim: true,
      enum: {
        values: SUPPORTED_WIDGET_TYPES,
        message: 'Unsupported widget type',
      },
    },
    status: {
      type: String,
      enum: {
        values: ALLOWED_WIDGET_STATUSES,
        message: 'Invalid status. Allowed values: draft, published, disabled',
      },
      default: 'draft',
    },
    config: {
      type: widgetConfigSubSchema,
      default: () => ({}),
    },
    testimonialIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Testimonial',
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        ret.project = ret.project?.toString();
        ret.testimonialIds = Array.isArray(ret.testimonialIds)
          ? ret.testimonialIds.map((id) => id.toString())
          : [];
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

widgetSchema.index({ project: 1, createdAt: -1 });
widgetSchema.index({ project: 1, status: 1, createdAt: -1 });

const Widget = mongoose.model('Widget', widgetSchema);

export default Widget;
