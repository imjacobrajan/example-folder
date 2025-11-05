import { useEffect } from 'react';
import useOrderStore from '../../stores/orders/orderStore';

export const useOrder = (orderId) => {
  const {
    order,
    isLoading,
    error,
    getOrder,
    cancelOrder,
    clearOrder,
    clearError,
  } = useOrderStore();

  useEffect(() => {
    if (orderId) {
      getOrder(orderId);
    }
    return () => {
      clearOrder();
    };
  }, [orderId]);

  return {
    order,
    isLoading,
    error,
    getOrder,
    cancelOrder,
    clearError,
  };
};

