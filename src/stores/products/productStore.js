import { create } from 'zustand';
import productService from '../../services/products/productService';

const useProductStore = create((set, get) => ({
  products: [],
  product: null,
  categories: [],
  brands: [],
  filters: {
    category: '',
    brand: '',
    minPrice: null,
    maxPrice: null,
    search: '',
    inStock: false,
  },
  sortBy: 'name',
  sortOrder: 'asc',
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  },
  isLoading: false,
  error: null,

  setFilters: (filters) => {
    set({ filters: { ...get().filters, ...filters } });
  },

  setSort: (sortBy, sortOrder = 'asc') => {
    set({ sortBy, sortOrder });
  },

  setPagination: (pagination) => {
    set({ pagination: { ...get().pagination, ...pagination } });
  },

  getProducts: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const { filters, sortBy, sortOrder, pagination } = get();
      const queryParams = {
        ...params,
        ...filters,
        sortBy,
        sortOrder,
        page: pagination.page,
        limit: pagination.limit,
      };
      
      const response = await productService.getProducts(queryParams);
      if (response.data) {
        set({
          products: response.data.products || response.data || [],
          pagination: {
            page: response.data.page || pagination.page,
            limit: response.data.limit || pagination.limit,
            total: response.data.total || 0,
            totalPages: response.data.totalPages || 0,
          },
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Failed to fetch products', 
        isLoading: false,
      });
      throw error;
    }
  },

  getProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.getProduct(id);
      if (response.data) {
        set({ 
          product: response.data, 
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Failed to fetch product', 
        isLoading: false,
      });
      throw error;
    }
  },

  searchProducts: async (query, params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.searchProducts(query, params);
      if (response.data) {
        set({
          products: response.data.products || response.data || [],
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Search failed', 
        isLoading: false,
      });
      throw error;
    }
  },

  getCategories: async () => {
    try {
      const response = await productService.getCategories();
      if (response.data) {
        set({ categories: response.data });
      }
      return response;
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  getBrands: async () => {
    try {
      const response = await productService.getBrands();
      if (response.data) {
        set({ brands: response.data });
      }
      return response;
    } catch (error) {
      console.error('Failed to fetch brands:', error);
    }
  },

  clearProduct: () => {
    set({ product: null });
  },

  clearError: () => {
    set({ error: null });
  },
}));

export default useProductStore;

