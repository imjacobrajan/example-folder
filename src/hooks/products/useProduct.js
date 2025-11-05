import { useEffect } from 'react';
import useProductStore from '../../stores/products/productStore';

export const useProduct = (productId) => {
  const {
    product,
    isLoading,
    error,
    getProduct,
    clearProduct,
    clearError,
  } = useProductStore();

  useEffect(() => {
    if (productId) {
      getProduct(productId);
    }
    return () => {
      clearProduct();
    };
  }, [productId]);

  return {
    product,
    isLoading,
    error,
    getProduct,
    clearError,
  };
};

