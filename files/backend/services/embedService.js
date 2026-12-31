import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Embed service layer.
 * Builds public HTML snippets using the widget's publicId and configured backend base URL.
 */
export const embedService = {
  buildEmbedSnippet(publicId) {
    const safePublicId = String(publicId || '').trim();
    const scriptUrl = `${env.widgetBaseUrl}/embed.js`;
    return {
      scriptUrl,
      snippet: `<div class="testimonalfy-widget" data-public-id="${safePublicId}"></div>\n<script async src="${scriptUrl}"></script>`,
    };
  },

  async getPublicWidgetPayload(_publicKey) {
    throw ApiError.notImplemented(
      'Legacy key lookup deprecated; use /api/public/widgets/:publicId'
    );
  },
};
