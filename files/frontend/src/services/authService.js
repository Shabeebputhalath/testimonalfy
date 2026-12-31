import { apiRequest } from './apiClient';

/**
 * Auth API client matching customer (/api/auth/*) and private owner (/api/admin/auth/*) routes.
 */
export const authService = {
  register(payload) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: payload,
      skipAuthHandler: true,
    });
  },

  login(payload) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: payload,
      skipAuthHandler: true,
    });
  },

  getMe() {
    return apiRequest('/auth/me', {
      method: 'GET',
      skipAuthHandler: true,
    });
  },

  ownerLogin(passkey) {
    return apiRequest('/admin/auth/owner-login', {
      method: 'POST',
      body: { passkey },
      skipAuthHandler: true,
    });
  },

  ownerLogout() {
    return apiRequest('/admin/auth/logout', {
      method: 'POST',
      skipAuthHandler: true,
    });
  },
};
