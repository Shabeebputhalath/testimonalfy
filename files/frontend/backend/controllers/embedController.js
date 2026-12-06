import { embedService } from '../services/embedService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPublicWidgetPayload = asyncHandler(async (req, res) => {
  const payload = await embedService.getPublicWidgetPayload(req.params.publicKey);
  res.status(200).json({ success: true, data: payload });
});

export const getEmbedScriptPlaceholder = (_req, res) => {
  res
    .status(501)
    .type('application/javascript')
    .send('// embed.js bundle will be served from here once the widget runtime is built.\n');
};
