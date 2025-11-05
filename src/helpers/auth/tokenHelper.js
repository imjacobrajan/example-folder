import { storage } from '../../utils/helpers/storageHelper';
import { APP_CONFIG } from '../../constants/config/appConfig';

export const getToken = () => {
  return storage.get(APP_CONFIG.TOKEN_KEY);
};

export const setToken = (token) => {
  return storage.set(APP_CONFIG.TOKEN_KEY, token);
};

export const removeToken = () => {
  return storage.remove(APP_CONFIG.TOKEN_KEY);
};

export const getRefreshToken = () => {
  return storage.get(APP_CONFIG.REFRESH_TOKEN_KEY);
};

export const setRefreshToken = (token) => {
  return storage.set(APP_CONFIG.REFRESH_TOKEN_KEY, token);
};

export const removeRefreshToken = () => {
  return storage.remove(APP_CONFIG.REFRESH_TOKEN_KEY);
};

export const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp > currentTime;
  } catch (error) {
    return false;
  }
};

export const clearAuthTokens = () => {
  removeToken();
  removeRefreshToken();
};

