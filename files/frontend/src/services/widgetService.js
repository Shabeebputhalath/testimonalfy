import { apiRequest, buildQueryString } from './apiClient';

/**
 * Customer-scoped Widget Studio & Embed Code API client matching
 * /api/projects/:projectId/widgets and /api/widgets/:id*.
 */
export const widgetService = {
  listProjectWidgets(projectId, query = {}) {
    return apiRequest(
      `/projects/${projectId}/widgets${buildQueryString(query)}`,
      { method: 'GET' }
    );
  },

  createWidget(projectId, payload) {
    return apiRequest(`/projects/${projectId}/widgets`, {
      method: 'POST',
      body: payload,
    });
  },

  getWidget(widgetId) {
    return apiRequest(`/widgets/${widgetId}`, { method: 'GET' });
  },

  updateWidget(widgetId, payload) {
    return apiRequest(`/widgets/${widgetId}`, {
      method: 'PATCH',
      body: payload,
    });
  },

  deleteWidget(widgetId) {
    return apiRequest(`/widgets/${widgetId}`, {
      method: 'DELETE',
    });
  },

  getEmbedCode(widgetId) {
    return apiRequest(`/widgets/${widgetId}/embed-code`, {
      method: 'GET',
    });
  },
};
