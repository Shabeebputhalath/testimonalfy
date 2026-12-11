import { Router } from 'express';
import { getPublicWidgetPayload } from '../controllers/embedController.js';
import { publicEmbedCors } from '../middleware/corsMiddleware.js';

const router = Router();

router.use(publicEmbedCors);

// Public JSON payload endpoint consumed by future embed.js on customer sites.
router.get('/:publicKey/config', getPublicWidgetPayload);

export default router;
