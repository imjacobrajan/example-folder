import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const productService = {
  getProducts: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    const endpoint = queryParams 
      ? `${API_ENDPOINTS.PRODUCTS.LIST}?${queryParams}`
      : API_ENDPOINTS.PRODUCTS.LIST;
    return apiClient.get(endpoint);
  },

  getProduct: async (id) => {
    return apiClient.get(API_ENDPOINTS.PRODUCTS.DETAIL(id));
  },

  searchProducts: async (query, params = {}) => {
    const searchParams = { q: query, ...params };
    const queryParams = new URLSearchParams(searchParams).toString();
    return apiClient.get(`${API_ENDPOINTS.PRODUCTS.SEARCH}?${queryParams}`);
  },

  getCategories: async () => {
    return apiClient.get(API_ENDPOINTS.PRODUCTS.CATEGORIES);
  },

  getBrands: async () => {
    return apiClient.get(API_ENDPOINTS.PRODUCTS.BRANDS);
  },

  getProductsByCategory: async (category, params = {}) => {
    const queryParams = new URLSearchParams({ category, ...params }).toString();
    return apiClient.get(`${API_ENDPOINTS.PRODUCTS.LIST}?${queryParams}`);
  },

  getProductsByBrand: async (brand, params = {}) => {
    const queryParams = new URLSearchParams({ brand, ...params }).toString();
    return apiClient.get(`${API_ENDPOINTS.PRODUCTS.LIST}?${queryParams}`);
  },
};

export default productService;

