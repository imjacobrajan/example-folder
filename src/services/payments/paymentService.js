import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const paymentService = {
  createPayment: async (paymentData) => {
    return apiClient.post(API_ENDPOINTS.PAYMENTS.CREATE, paymentData);
  },

  verifyPayment: async (paymentId) => {
    return apiClient.post(API_ENDPOINTS.PAYMENTS.VERIFY(paymentId));
  },
};

export default paymentService;

