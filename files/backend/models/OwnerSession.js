import mongoose from 'mongoose';

const ownerSessionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    ownerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
    ipAddress: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    userAgent: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Automatically expire stale owner session records from MongoDB
ownerSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const OwnerSession = mongoose.model('OwnerSession', ownerSessionSchema);

export default OwnerSession;
