import { apiRequest, buildQueryString } from './apiClient';

/**
 * Customer-scoped Testimonial CRUD API client matching /api/projects/:projectId/testimonials
 * and /api/testimonials/:id.
 */
export const testimonialService = {
  listProjectTestimonials(projectId, query = {}) {
    return apiRequest(
      `/projects/${projectId}/testimonials${buildQueryString(query)}`,
      { method: 'GET' }
    );
  },

  createTestimonial(projectId, payload) {
    return apiRequest(`/projects/${projectId}/testimonials`, {
      method: 'POST',
      body: payload,
    });
  },

  getTestimonial(testimonialId) {
    return apiRequest(`/testimonials/${testimonialId}`, { method: 'GET' });
  },

  updateTestimonial(testimonialId, payload) {
    return apiRequest(`/testimonials/${testimonialId}`, {
      method: 'PATCH',
      body: payload,
    });
  },

  deleteTestimonial(testimonialId) {
    return apiRequest(`/testimonials/${testimonialId}`, {
      method: 'DELETE',
    });
  },
};
