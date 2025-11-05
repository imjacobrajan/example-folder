import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const reviewService = {
  getReviews: async (productId, params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    const endpoint = queryParams 
      ? `${API_ENDPOINTS.REVIEWS.LIST(productId)}?${queryParams}`
      : API_ENDPOINTS.REVIEWS.LIST(productId);
    return apiClient.get(endpoint);
  },

  createReview: async (productId, reviewData) => {
    return apiClient.post(API_ENDPOINTS.REVIEWS.CREATE(productId), reviewData);
  },

  updateReview: async (productId, reviewId, reviewData) => {
    return apiClient.put(API_ENDPOINTS.REVIEWS.UPDATE(productId, reviewId), reviewData);
  },

  deleteReview: async (productId, reviewId) => {
    return apiClient.delete(API_ENDPOINTS.REVIEWS.DELETE(productId, reviewId));
  },
};

export default reviewService;

