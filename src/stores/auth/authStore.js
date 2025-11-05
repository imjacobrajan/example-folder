import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getUser, setUser, removeUser, logout as authLogout } from '../../helpers/auth/authHelper';
import { setToken, removeToken, getToken } from '../../helpers/auth/tokenHelper';
import authService from '../../services/auth/authService';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: getUser() || null,
      isAuthenticated: !!getToken(),
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(credentials);
          if (response.data?.user) {
            set({ 
              user: response.data.user, 
              isAuthenticated: true, 
              isLoading: false,
              error: null,
            });
          }
          return response;
        } catch (error) {
          set({ 
            error: error.message || 'Login failed', 
            isLoading: false,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.register(userData);
          if (response.data?.user) {
            set({ 
              user: response.data.user, 
              isAuthenticated: true, 
              isLoading: false,
              error: null,
            });
          }
          return response;
        } catch (error) {
          set({ 
            error: error.message || 'Registration failed', 
            isLoading: false,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await authService.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          authLogout();
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false,
            error: null,
          });
        }
      },

      updateProfile: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.updateProfile(userData);
          if (response.data) {
            setUser(response.data);
            set({ 
              user: response.data, 
              isLoading: false,
              error: null,
            });
          }
          return response;
        } catch (error) {
          set({ 
            error: error.message || 'Update failed', 
            isLoading: false,
          });
          throw error;
        }
      },

      getProfile: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.getProfile();
          if (response.data) {
            setUser(response.data);
            set({ 
              user: response.data, 
              isLoading: false,
              error: null,
            });
          }
          return response;
        } catch (error) {
          set({ 
            error: error.message || 'Failed to fetch profile', 
            isLoading: false,
          });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;

