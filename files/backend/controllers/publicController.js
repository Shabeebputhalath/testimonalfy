import { publicService } from '../services/publicService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPublicWidget = asyncHandler(async (req, res) => {
  const payload = await publicService.getPublishedWidgetByPublicId(
    req.params.publicId
  );

  // Prevent stale private/hidden content caching across CDNs or browsers
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    success: true,
    ...payload,
  });
});
