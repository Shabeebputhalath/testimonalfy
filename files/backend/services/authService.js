import { ApiError } from '../utils/ApiError.js';

/**
 * Authentication service layer.
 * Keeps password hashing, JWT issuance, and user lookup isolated from controllers.
 */
export const authService = {
  async register(_payload) {
    throw ApiError.notImplemented('User registration service is not yet implemented');
  },

  async login(_payload) {
    throw ApiError.notImplemented('User login service is not yet implemented');
  },

  async getCurrentUser(_userId) {
    throw ApiError.notImplemented('Current user lookup is not yet implemented');
  },
};
