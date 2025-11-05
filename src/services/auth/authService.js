import apiClient from '../api/client';
import { API_ENDPOINTS } from '../../constants/routes/apiRoutes';
import { setToken, setRefreshToken } from '../../helpers/auth/tokenHelper';
import { setUser } from '../../helpers/auth/authHelper';

export const authService = {
  login: async (credentials) => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    if (response.data?.token) {
      setToken(response.data.token);
      if (response.data.refreshToken) {
        setRefreshToken(response.data.refreshToken);
      }
      if (response.data.user) {
        setUser(response.data.user);
      }
    }
    return response;
  },

  register: async (userData) => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    if (response.data?.token) {
      setToken(response.data.token);
      if (response.data.refreshToken) {
        setRefreshToken(response.data.refreshToken);
      }
      if (response.data.user) {
        setUser(response.data.user);
      }
    }
    return response;
  },

  logout: async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  getProfile: async () => {
    const response = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);
    if (response.data) {
      setUser(response.data);
    }
    return response;
  },

  updateProfile: async (userData) => {
    const response = await apiClient.put(API_ENDPOINTS.AUTH.UPDATE_PROFILE, userData);
    if (response.data) {
      setUser(response.data);
    }
    return response;
  },

  refreshToken: async () => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH);
    if (response.data?.token) {
      setToken(response.data.token);
    }
    return response;
  },
};

export default authService;

