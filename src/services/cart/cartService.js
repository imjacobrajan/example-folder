import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const cartService = {
  getCart: async () => {
    return apiClient.get(API_ENDPOINTS.CART.GET);
  },

  addItem: async (item) => {
    return apiClient.post(API_ENDPOINTS.CART.ADD_ITEM, item);
  },

  updateItem: async (itemId, updates) => {
    return apiClient.patch(API_ENDPOINTS.CART.UPDATE_ITEM(itemId), updates);
  },

  removeItem: async (itemId) => {
    return apiClient.delete(API_ENDPOINTS.CART.REMOVE_ITEM(itemId));
  },

  clearCart: async () => {
    return apiClient.post(API_ENDPOINTS.CART.CLEAR);
  },
};

export default cartService;

