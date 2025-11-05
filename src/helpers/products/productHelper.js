import { ProductStatus } from '../../types/entities/product';

export const isProductAvailable = (product) => {
  return product.status === ProductStatus.ACTIVE && product.stock > 0;
};

export const isProductInStock = (product, quantity = 1) => {
  return isProductAvailable(product) && product.stock >= quantity;
};

export const getProductPrice = (product) => {
  return product.discountPrice || product.price;
};

export const getProductDiscount = (product) => {
  if (!product.discountPrice) return 0;
  return Math.round(((product.price - product.discountPrice) / product.price) * 100);
};

export const filterProducts = (products, filters) => {
  return products.filter(product => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.minPrice && getProductPrice(product) < filters.minPrice) return false;
    if (filters.maxPrice && getProductPrice(product) > filters.maxPrice) return false;
    if (filters.inStock && !isProductAvailable(product)) return false;
    if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });
};

export const sortProducts = (products, sortBy = 'name', order = 'asc') => {
  return [...products].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === 'price') {
      aValue = getProductPrice(a);
      bValue = getProductPrice(b);
    }

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (order === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });
};

