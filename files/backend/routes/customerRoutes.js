import { Router } from 'express';
import { getCustomerProfile } from '../controllers/customerController.js';
import {
  requireAuth,
  requireCustomer,
} from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth, requireCustomer);

router.get('/profile', getCustomerProfile);

export default router;
