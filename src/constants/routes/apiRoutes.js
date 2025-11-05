const API_BASE = '/api/v1';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE}/auth/login`,
    REGISTER: `${API_BASE}/auth/register`,
    LOGOUT: `${API_BASE}/auth/logout`,
    REFRESH: `${API_BASE}/auth/refresh`,
    PROFILE: `${API_BASE}/auth/profile`,
    UPDATE_PROFILE: `${API_BASE}/auth/profile`,
  },
  
  PRODUCTS: {
    LIST: `${API_BASE}/products`,
    DETAIL: (id) => `${API_BASE}/products/${id}`,
    SEARCH: `${API_BASE}/products/search`,
    CATEGORIES: `${API_BASE}/products/categories`,
    BRANDS: `${API_BASE}/products/brands`,
  },
  
  CART: {
    GET: `${API_BASE}/cart`,
    ADD_ITEM: `${API_BASE}/cart/items`,
    UPDATE_ITEM: (id) => `${API_BASE}/cart/items/${id}`,
    REMOVE_ITEM: (id) => `${API_BASE}/cart/items/${id}`,
    CLEAR: `${API_BASE}/cart/clear`,
  },
  
  ORDERS: {
    LIST: `${API_BASE}/orders`,
    DETAIL: (id) => `${API_BASE}/orders/${id}`,
    CREATE: `${API_BASE}/orders`,
    CANCEL: (id) => `${API_BASE}/orders/${id}/cancel`,
  },
  
  PAYMENTS: {
    CREATE: `${API_BASE}/payments`,
    VERIFY: (id) => `${API_BASE}/payments/${id}/verify`,
  },
  
  REVIEWS: {
    LIST: (productId) => `${API_BASE}/products/${productId}/reviews`,
    CREATE: (productId) => `${API_BASE}/products/${productId}/reviews`,
    UPDATE: (productId, reviewId) => `${API_BASE}/products/${productId}/reviews/${reviewId}`,
    DELETE: (productId, reviewId) => `${API_BASE}/products/${productId}/reviews/${reviewId}`,
  },
};

