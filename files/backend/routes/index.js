import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import adminRoutes from './adminRoutes.js';
import authRoutes from './authRoutes.js';
import customerRoutes from './customerRoutes.js';
import embedRoutes from './embedRoutes.js';
import projectRoutes from './projectRoutes.js';
import publicRoutes from './publicRoutes.js';
import testimonialRoutes from './testimonialRoutes.js';
import widgetRoutes from './widgetRoutes.js';

const router = Router();

router.get('/health', getHealth);
router.use('/auth', authRoutes);
router.use('/customer', customerRoutes);
router.use('/admin', adminRoutes);
router.use('/projects', projectRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/widgets', widgetRoutes);
router.use('/public', publicRoutes);
router.use('/embed', embedRoutes);

export default router;
