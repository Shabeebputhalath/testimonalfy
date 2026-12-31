import { apiRequest, buildQueryString } from './apiClient';

/**
 * Customer-owned Project CRUD API client matching /api/projects/*.
 */
export const projectService = {
  listProjects(query = {}) {
    return apiRequest(`/projects${buildQueryString(query)}`, { method: 'GET' });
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

  updateProject(projectId, payload) {
    return apiRequest(`/projects/${projectId}`, {
      method: 'PATCH',
      body: payload,
    });
  },

  deleteProject(projectId) {
    return apiRequest(`/projects/${projectId}`, {
      method: 'DELETE',
    });
  },
};
