import { authService } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getCustomerProfile = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user?.id);
  res.status(200).json({
    success: true,
    user,
  });
});
