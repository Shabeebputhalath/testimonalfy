import { ownerAuthService } from '../services/ownerAuthService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const ownerLogin = asyncHandler(async (req, res, next) => {
  try {
    const clientIp =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.ip ||
      req.socket?.remoteAddress ||
      '';

    const result = await ownerAuthService.loginWithPasskey(req.body, {
      ipAddress: clientIp,
      userAgent: req.headers['user-agent'] || '',
    });

    res.status(200).json({
      success: true,
      message: 'Owner session unlocked',
      ...result,
    });
  } catch (error) {
    if (error?.retryAfter) {
      res.setHeader('Retry-After', String(error.retryAfter));
    }
    return next(error);
  }
});

export const ownerLogout = asyncHandler(async (req, res) => {
  await ownerAuthService.logoutOwnerSession(req.ownerSessionId);
  res.status(200).json({
    success: true,
    message: 'Owner session closed successfully',
  });
});
