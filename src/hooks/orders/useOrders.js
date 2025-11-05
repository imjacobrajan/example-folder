import { useEffect } from 'react';
import useOrderStore from '../../stores/orders/orderStore';

export const useOrders = () => {
  const {
    orders,
    pagination,
    isLoading,
    error,
    getOrders,
    setPagination,
    clearError,
  } = useOrderStore();

  useEffect(() => {
    getOrders();
  }, [pagination.page]);

  return {
    orders,
    pagination,
    isLoading,
    error,
    getOrders,
    setPagination,
    clearError,
  };
};

