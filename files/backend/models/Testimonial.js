import mongoose from 'mongoose';
import { isValidHttpUrl } from './Project.js';
import { EMAIL_REGEX } from './User.js';

export const ALLOWED_TESTIMONIAL_STATUSES = ['published', 'pending', 'hidden'];

function isOptionalHttpUrl(value) {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  return isValidHttpUrl(value);
}

function isOptionalEmail(value) {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  return typeof value === 'string' && EMAIL_REGEX.test(value.trim().toLowerCase());
}

const testimonialSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project reference is required'],
      immutable: true,
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      minlength: [2, 'Customer name must be at least 2 characters long'],
      maxlength: [100, 'Customer name cannot exceed 100 characters'],
    },
    customerRole: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'Customer role cannot exceed 100 characters'],
    },
    company: {
      type: String,
      trim: true,
      default: '',
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    customerEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
      maxlength: [160, 'Customer email cannot exceed 160 characters'],
      validate: {
        validator: isOptionalEmail,
        message: 'Please provide a valid customer email address',
      },
    },
    content: {
      type: String,
      required: [true, 'Testimonial content is required'],
      trim: true,
      minlength: [5, 'Testimonial content must be at least 5 characters long'],
      maxlength: [1500, 'Testimonial content cannot exceed 1500 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
      default: 5,
      validate: {
        validator: Number.isInteger,
        message: 'Rating must be a whole number between 1 and 5',
      },
    },
    avatarUrl: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2048, 'Avatar URL is too long'],
      validate: {
        validator: isOptionalHttpUrl,
        message: 'Avatar URL must be a valid http:// or https:// URL',
      },
    },
    status: {
      type: String,
      enum: {
        values: ALLOWED_TESTIMONIAL_STATUSES,
        message: 'Invalid testimonial status. Allowed values: published, pending, hidden',
      },
      default: 'published',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        ret.project = ret.project?.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

testimonialSchema.index({ project: 1, createdAt: -1 });
testimonialSchema.index({ project: 1, status: 1, createdAt: -1 });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;
