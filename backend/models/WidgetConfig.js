import mongoose from 'mongoose';

/**
 * Persists widget customization choices per project and serves as the contract
 * consumed by the public embed API and future embed.js runtime.
 */
const widgetConfigSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
      unique: true,
      index: true,
    },
    templateKey: {
      type: String,
      default: 'clean-grid',
      trim: true,
    },
    theme: {
      type: String,
      enum: ['light', 'dark', 'auto'],
      default: 'light',
    },
    accentColor: {
      type: String,
      default: '#4f46e5',
    },
    showRatings: {
      type: Boolean,
      default: true,
    },
    showAvatars: {
      type: Boolean,
      default: true,
    },
    maxItems: {
      type: Number,
      default: 6,
      min: 1,
      max: 50,
    },
    layoutSettings: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    version: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const WidgetConfig = mongoose.model('WidgetConfig', widgetConfigSchema);

export default WidgetConfig;
