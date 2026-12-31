import { apiRequest } from './apiClient';

/**
 * Customer profile API client matching /api/customer/profile.
 */
export const customerService = {
  getProfile() {
    return apiRequest('/customer/profile', { method: 'GET' });
  },
};
