import mongoose from 'mongoose';

const platformOwnerSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      required: true,
      unique: true,
      default: 'SOLE_OWNER',
      immutable: true,
    },
    ownerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      immutable: true,
    },
    isInitialized: {
      type: Boolean,
      default: true,
      immutable: true,
    },
    initializedAt: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    failedAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    lockoutUntil: {
      type: Date,
      default: null,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const PlatformOwner = mongoose.model('PlatformOwner', platformOwnerSchema);

export default PlatformOwner;
