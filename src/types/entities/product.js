export const ProductStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  OUT_OF_STOCK: 'out_of_stock',
};

export const productSchema = {
  id: null,
  name: '',
  description: '',
  price: 0,
  discountPrice: null,
  images: [],
  category: '',
  brand: '',
  stock: 0,
  status: ProductStatus.ACTIVE,
  rating: 0,
  reviewsCount: 0,
  sku: '',
  createdAt: null,
  updatedAt: null,
};

