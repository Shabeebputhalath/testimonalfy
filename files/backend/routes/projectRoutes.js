import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getMyProjects,
  getProjectById,
  updateProject,
} from '../controllers/projectController.js';
import { requireAuth, requireCustomer } from '../middleware/authMiddleware.js';
import { projectTestimonialsRouter } from './testimonialRoutes.js';
import { projectWidgetsRouter } from './widgetRoutes.js';

const router = Router();

router.use(requireAuth, requireCustomer);

router.use('/:projectId/testimonials', projectTestimonialsRouter);
router.use('/:projectId/widgets', projectWidgetsRouter);

router.post('/', createProject);
router.get('/', getMyProjects);
router.get('/:id', getProjectById);
router.patch('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;
