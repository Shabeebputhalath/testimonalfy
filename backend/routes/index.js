import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import authRoutes from './authRoutes.js';
import embedRoutes from './embedRoutes.js';
import projectRoutes from './projectRoutes.js';

const router = Router();

router.get('/health', getHealth);
router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/embed', embedRoutes);

export default router;
