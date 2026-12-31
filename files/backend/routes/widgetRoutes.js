import { Router } from 'express';
import {
  createWidget,
  deleteWidget,
  getWidgetById,
  getWidgetEmbedCode,
  listWidgets,
  updateWidget,
} from '../controllers/widgetController.js';
import { requireAuth, requireCustomer } from '../middleware/authMiddleware.js';

/**
 * Nested routes mounted under /api/projects/:projectId/widgets
 */
export const projectWidgetsRouter = Router({ mergeParams: true });
projectWidgetsRouter.use(requireAuth, requireCustomer);
projectWidgetsRouter.post('/', createWidget);
projectWidgetsRouter.get('/', listWidgets);

/**
 * Standalone routes mounted under /api/widgets
 */
const widgetRoutes = Router();
widgetRoutes.use(requireAuth, requireCustomer);
widgetRoutes.get('/:id/embed-code', getWidgetEmbedCode);
widgetRoutes.get('/:id', getWidgetById);
widgetRoutes.patch('/:id', updateWidget);
widgetRoutes.delete('/:id', deleteWidget);

export default widgetRoutes;
