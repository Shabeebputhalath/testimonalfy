import { Router } from 'express';
import {
  getAdminDashboard,
  getAdminUserById,
  getAdminUsers,
} from '../controllers/adminController.js';
import { ownerLogin, ownerLogout } from '../controllers/ownerAuthController.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { createRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = Router();

const ownerLoginRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  envMaxKey: 'OWNER_RATE_LIMIT_MAX',
  envWindowKey: 'OWNER_RATE_LIMIT_WINDOW_MS',
  message:
    'Too many owner authentication attempts from this IP. Please wait before trying again.',
});

// Dedicated private passkey login endpoint for the sole platform owner
router.post('/auth/owner-login', ownerLoginRateLimiter, ownerLogin);

// All subsequent /api/admin/* endpoints strictly require an active verified owner session
router.use(requireAuth, requireAdmin);

router.post('/auth/logout', ownerLogout);
router.get('/dashboard', getAdminDashboard);
router.get('/users', getAdminUsers);
router.get('/users/:id', getAdminUserById);

export default router;
