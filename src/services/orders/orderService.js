import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const orderService = {
  getOrders: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    const endpoint = queryParams 
      ? `${API_ENDPOINTS.ORDERS.LIST}?${queryParams}`
      : API_ENDPOINTS.ORDERS.LIST;
    return apiClient.get(endpoint);
  },

  getOrder: async (id) => {
    return apiClient.get(API_ENDPOINTS.ORDERS.DETAIL(id));
  },

  createOrder: async (orderData) => {
    return apiClient.post(API_ENDPOINTS.ORDERS.CREATE, orderData);
  },

  cancelOrder: async (id) => {
    return apiClient.post(API_ENDPOINTS.ORDERS.CANCEL(id));
  },
};

export default orderService;

