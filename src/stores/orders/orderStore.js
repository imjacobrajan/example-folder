import { create } from 'zustand';
import orderService from '../../services/orders/orderService';

const useOrderStore = create((set, get) => ({
  orders: [],
  order: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  },
  isLoading: false,
  error: null,

  setPagination: (pagination) => {
    set({ pagination: { ...get().pagination, ...pagination } });
  },

  getOrders: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const { pagination } = get();
      const queryParams = {
        ...params,
        page: pagination.page,
        limit: pagination.limit,
      };
      
      const response = await orderService.getOrders(queryParams);
      if (response.data) {
        set({
          orders: response.data.orders || response.data || [],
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
        error: error.message || 'Failed to fetch orders', 
        isLoading: false,
      });
      throw error;
    }
  },

  getOrder: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await orderService.getOrder(id);
      if (response.data) {
        set({ 
          order: response.data, 
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Failed to fetch order', 
        isLoading: false,
      });
      throw error;
    }
  },

  createOrder: async (orderData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await orderService.createOrder(orderData);
      if (response.data) {
        set({ 
          orders: [response.data, ...get().orders],
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Failed to create order', 
        isLoading: false,
      });
      throw error;
    }
  },

  cancelOrder: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await orderService.cancelOrder(id);
      if (response.data) {
        const updatedOrders = get().orders.map(order => 
          order.id === id ? { ...order, status: 'cancelled' } : order
        );
        set({ 
          orders: updatedOrders,
          order: get().order?.id === id ? { ...get().order, status: 'cancelled' } : get().order,
          isLoading: false,
          error: null,
        });
      }
      return response;
    } catch (error) {
      set({ 
        error: error.message || 'Failed to cancel order', 
        isLoading: false,
      });
      throw error;
    }
  },

  clearOrder: () => {
    set({ order: null });
  },

  clearError: () => {
    set({ error: null });
  },
}));

export default useOrderStore;

