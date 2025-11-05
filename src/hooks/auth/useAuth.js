import { useEffect } from 'react';
import useAuthStore from '../../stores/auth/authStore';

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    getProfile,
    clearError,
  } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && !user) {
      getProfile();
    }
  }, [isAuthenticated, user]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    getProfile,
    clearError,
  };
};

