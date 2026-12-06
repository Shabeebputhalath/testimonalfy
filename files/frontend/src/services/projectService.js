import { apiRequest } from './apiClient';

/**
 * Project & widget API client contract matching backend /api/projects/* routes.
 */
export const projectService = {
  listProjects() {
    return apiRequest('/projects', { method: 'GET' });
  },

  createProject(payload) {
    return apiRequest('/projects', {
      method: 'POST',
      body: payload,
    });
  },

  getProject(projectId) {
    return apiRequest(`/projects/${projectId}`, { method: 'GET' });
  },
};
