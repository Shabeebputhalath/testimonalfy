import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Embed service layer.
 * Prepares public widget payload resolution and HTML <script> snippet generation
 * for the standalone embed.js client bundle.
 */
export const embedService = {
  /**
   * Builds the copy-pasteable script tag customers drop onto their websites.
   */
  buildEmbedSnippet(publicKey) {
    const scriptUrl = `${env.widgetBaseUrl}/embed.js`;
    return `<script src="${scriptUrl}" data-project-key="${publicKey}" async></script>`;
  },

  async getPublicWidgetPayload(_publicKey) {
    throw ApiError.notImplemented(
      'Public widget payload resolution will be implemented with embed.js'
    );
  },
};
