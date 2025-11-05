export const cartItemSchema = {
  id: null,
  productId: null,
  product: null,
  quantity: 1,
  price: 0,
  subtotal: 0,
};

export const cartSchema = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  shippingFee: 0,
  discount: 0,
  finalTotal: 0,
};

