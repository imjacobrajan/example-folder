import { apiClient } from './client';
import { getToken, getRefreshToken, setToken, removeToken } from '../../helpers/auth/tokenHelper';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';

export const setupRequestInterceptor = () => {
  const originalRequest = apiClient.request.bind(apiClient);
  
  apiClient.request = async function(endpoint, options = {}) {
    const token = getToken();
    if (token && options.headers) {
      options.headers.Authorization = `Bearer ${token}`;
    }
    return originalRequest(endpoint, options);
  };
};

export const setupResponseInterceptor = () => {
  const originalRequest = apiClient.request.bind(apiClient);
  
  apiClient.request = async function(endpoint, options = {}) {
    try {
      return await originalRequest(endpoint, options);
    } catch (error) {
      if (error.status === 401 && getRefreshToken()) {
        try {
          const response = await originalRequest(API_ENDPOINTS.AUTH.REFRESH, {
            method: 'POST',
            data: { refreshToken: getRefreshToken() },
          });
          
          if (response.data?.token) {
            setToken(response.data.token);
            return originalRequest(endpoint, options);
          }
        } catch (refreshError) {
          removeToken();
          window.location.href = '/login';
          throw refreshError;
        }
      }
      throw error;
    }
  };
};

export const initializeInterceptors = () => {
  setupRequestInterceptor();
  setupResponseInterceptor();
};

