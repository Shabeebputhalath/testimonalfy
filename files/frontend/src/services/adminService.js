import { apiRequest, buildQueryString } from './apiClient';

/**
 * Super Admin read-only API client matching /api/admin/* endpoints.
 */
export const adminService = {
  getDashboard() {
    return apiRequest('/admin/dashboard', { method: 'GET' });
  },

  listUsers(query = {}) {
    return apiRequest(`/admin/users${buildQueryString(query)}`, {
      method: 'GET',
    });
  },

  getUserById(userId) {
    return apiRequest(`/admin/users/${userId}`, { method: 'GET' });
  },
};
