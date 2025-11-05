import { create } from 'zustand';

const useUIStore = create((set) => ({
  modals: {
    cart: false,
    login: false,
    register: false,
    product: false,
    order: false,
  },

  toasts: [],

  theme: 'light',

  loading: {
    global: false,
    products: false,
    cart: false,
  },

  sidebarOpen: false,

  mobileMenuOpen: false,

  openModal: (modalName) => {
    set((state) => ({
      modals: { ...state.modals, [modalName]: true },
    }));
  },

  closeModal: (modalName) => {
    set((state) => ({
      modals: { ...state.modals, [modalName]: false },
    }));
  },

  closeAllModals: () => {
    set((state) => ({
      modals: Object.keys(state.modals).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {}),
    }));
  },

  addToast: (toast) => {
    const id = Date.now().toString();
    const newToast = {
      id,
      ...toast,
      timestamp: Date.now(),
    };
    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    if (toast.duration !== 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, toast.duration || 3000);
    }

    return id;
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },

  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('theme', theme);
    }
  },

  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      return { theme: newTheme };
    });
  },

  setLoading: (key, value) => {
    set((state) => ({
      loading: { ...state.loading, [key]: value },
    }));
  },

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  setSidebarOpen: (open) => {
    set({ sidebarOpen: open });
  },

  toggleMobileMenu: () => {
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen }));
  },

  setMobileMenuOpen: (open) => {
    set({ mobileMenuOpen: open });
  },
}));

export default useUIStore;

