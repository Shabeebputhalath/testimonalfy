import { apiRequest } from './apiClient';

/**
 * Auth API client contract matching backend /api/auth/* routes.
 */
export const authService = {
  register(payload) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: payload,
    });
  },

  login(payload) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: payload,
    });
  },

  getMe() {
    return apiRequest('/auth/me', {
      method: 'GET',
    });
  },
};
