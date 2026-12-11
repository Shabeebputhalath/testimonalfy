import { Router } from 'express';
import {
  createProject,
  getProject,
  listProjects,
} from '../controllers/projectController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', listProjects);
router.post('/', createProject);
router.get('/:projectId', getProject);

export default router;
