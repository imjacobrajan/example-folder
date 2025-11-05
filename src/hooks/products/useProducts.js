import { useEffect } from 'react';
import useProductStore from '../../stores/products/productStore';

export const useProducts = () => {
  const {
    products,
    categories,
    brands,
    filters,
    sortBy,
    sortOrder,
    pagination,
    isLoading,
    error,
    getProducts,
    getCategories,
    getBrands,
    setFilters,
    setSort,
    setPagination,
    clearError,
  } = useProductStore();

  useEffect(() => {
    getProducts();
  }, [filters, sortBy, sortOrder, pagination.page]);

  useEffect(() => {
    getCategories();
    getBrands();
  }, []);

  return {
    products,
    categories,
    brands,
    filters,
    sortBy,
    sortOrder,
    pagination,
    isLoading,
    error,
    getProducts,
    setFilters,
    setSort,
    setPagination,
    clearError,
  };
};

