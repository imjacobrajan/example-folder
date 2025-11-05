import { useEffect } from 'react';
import useCartStore from '../../stores/cart/cartStore';
import useAuthStore from '../../stores/auth/authStore';

export const useCart = () => {
  const { isAuthenticated } = useAuthStore();
  const {
    items,
    totalItems,
    totalPrice,
    shippingFee,
    discount,
    finalTotal,
    isLoading,
    error,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    setShippingFee,
    setDiscount,
    loadCart,
    clearError,
  } = useCartStore();

  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    }
  }, [isAuthenticated]);

  return {
    items,
    totalItems,
    totalPrice,
    shippingFee,
    discount,
    finalTotal,
    isLoading,
    error,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    setShippingFee,
    setDiscount,
    clearError,
  };
};

