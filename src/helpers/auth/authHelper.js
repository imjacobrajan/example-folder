import { storage } from '../../utils/helpers/storageHelper';
import { APP_CONFIG } from '../../constants/config/appConfig';
import { getToken, removeToken, clearAuthTokens } from './tokenHelper';

export const getUser = () => {
  return storage.get(APP_CONFIG.USER_KEY);
};

export const setUser = (user) => {
  return storage.set(APP_CONFIG.USER_KEY, user);
};

export const removeUser = () => {
  return storage.remove(APP_CONFIG.USER_KEY);
};

export const isAuthenticated = () => {
  const token = getToken();
  return !!token;
};

export const logout = () => {
  clearAuthTokens();
  removeUser();
};

export const getAuthHeaders = () => {
  const token = getToken();
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

