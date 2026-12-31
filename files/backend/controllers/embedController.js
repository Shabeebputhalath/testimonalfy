import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { embedService } from '../services/embedService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const embedScriptPath = path.resolve(__dirname, '../public/embed.js');

export const getPublicWidgetPayload = asyncHandler(async (req, res) => {
  const payload = await embedService.getPublicWidgetPayload(req.params.publicKey);
  res.status(200).json({ success: true, data: payload });
});

export const getEmbedScript = async (_req, res) => {
  try {
    const scriptContent = await fs.readFile(embedScriptPath, 'utf8');
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).send(scriptContent);
  } catch {
    res
      .status(500)
      .json({ success: false, message: 'Embed SDK is currently unavailable' });
  }
};
