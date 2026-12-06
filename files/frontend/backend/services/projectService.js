import { ApiError } from '../utils/ApiError.js';

/**
 * Project service layer.
 * Handles website project creation, public key generation, and ownership scoping.
 */
export const projectService = {
  async listByOwner(_ownerId) {
    throw ApiError.notImplemented('Project listing service is not yet implemented');
  },

  async create(_ownerId, _payload) {
    throw ApiError.notImplemented('Project creation service is not yet implemented');
  },

  async getById(_ownerId, _projectId) {
    throw ApiError.notImplemented('Project lookup service is not yet implemented');
  },
};
