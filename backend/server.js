import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './config/db.js';
import env from './config/env.js';
import { getEmbedScriptPlaceholder } from './controllers/embedController.js';
import { appCors, publicEmbedCors } from './middleware/corsMiddleware.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import apiRoutes from './routes/index.js';

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(express.json({ limit: '1mb' }));

// Public embed.js script endpoint (accessible across customer domains)
app.get('/embed.js', publicEmbedCors, getEmbedScriptPlaceholder);

// SaaS dashboard & widget API routes
app.use('/api', (req, res, next) => {
  if (req.path.startsWith('/embed')) {
    return next();
  }
  return appCors(req, res, next);
});
app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(`[server] Listening on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('[server] Failed to start:', error.message);
    process.exit(1);
  }
}

startServer();

export default app;
