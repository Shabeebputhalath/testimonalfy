import { Router } from 'express';
import {
  createTestimonial,
  deleteTestimonial,
  getTestimonialById,
  listProjectTestimonials,
  updateTestimonial,
} from '../controllers/testimonialController.js';
import { requireAuth, requireCustomer } from '../middleware/authMiddleware.js';

/**
 * Nested routes mounted under /api/projects/:projectId/testimonials
 */
export const projectTestimonialsRouter = Router({ mergeParams: true });
projectTestimonialsRouter.use(requireAuth, requireCustomer);
projectTestimonialsRouter.post('/', createTestimonial);
projectTestimonialsRouter.get('/', listProjectTestimonials);

/**
 * Standalone routes mounted under /api/testimonials
 */
const testimonialRoutes = Router();
testimonialRoutes.use(requireAuth, requireCustomer);
testimonialRoutes.get('/:id', getTestimonialById);
testimonialRoutes.patch('/:id', updateTestimonial);
testimonialRoutes.delete('/:id', deleteTestimonial);

export default testimonialRoutes;
