import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './config/db.js';
import env from './config/env.js';
import { getEmbedScript } from './controllers/embedController.js';
import { appCors, publicEmbedCors } from './middleware/corsMiddleware.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import apiRoutes from './routes/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
const frontendIndexPath = path.join(frontendDistPath, 'index.html');

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(express.json({ limit: '1mb' }));

// Public embed.js script endpoint (accessible across customer domains)
app.get('/embed.js', publicEmbedCors, getEmbedScript);

// SaaS dashboard & widget API routes
app.use('/api', (req, res, next) => {
  if (req.path.startsWith('/embed') || req.path.startsWith('/public')) {
    return next();
  }
  return appCors(req, res, next);
});
app.use('/api', async (_req, _res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
});
app.use('/api', apiRoutes);
app.use('/api', notFoundHandler);

// Serve the built React frontend from the same host in single-deployment mode
if (fs.existsSync(frontendIndexPath)) {
  app.use(express.static(frontendDistPath));
  app.get(/^(?!\/api(?:\/|$)|\/embed\.js$).*/, (_req, res) => {
    res.sendFile(frontendIndexPath);
  });
}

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

if (!process.env.VERCEL) {
  startServer();
}

export default app;
