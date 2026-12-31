import { Router } from 'express';
import { getPublicWidget } from '../controllers/publicController.js';
import { publicEmbedCors } from '../middleware/corsMiddleware.js';
import { publicApiRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = Router();

router.use(publicEmbedCors);
router.use(publicApiRateLimiter);

router.get('/widgets/:publicId', getPublicWidget);

export default router;
