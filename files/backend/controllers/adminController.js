import { adminService } from '../services/adminService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAdminDashboard = asyncHandler(async (_req, res) => {
  const dashboard = await adminService.getDashboardStats();
  res.status(200).json({
    success: true,
    ...dashboard,
  });
});

export const getAdminUsers = asyncHandler(async (req, res) => {
  const result = await adminService.listUsers(req.query);
  res.status(200).json({
    success: true,
    ...result,
  });
});

export const getAdminUserById = asyncHandler(async (req, res) => {
  const user = await adminService.getUserById(req.params.id);
  res.status(200).json({
    success: true,
    user,
  });
});
