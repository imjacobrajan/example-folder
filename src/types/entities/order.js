export const OrderStatus = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

export const PaymentStatus = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

export const orderItemSchema = {
  id: null,
  productId: null,
  product: null,
  quantity: 0,
  price: 0,
  subtotal: 0,
};

export const orderSchema = {
  id: null,
  orderNumber: '',
  userId: null,
  items: [],
  shippingAddress: null,
  billingAddress: null,
  subtotal: 0,
  shippingFee: 0,
  discount: 0,
  tax: 0,
  total: 0,
  status: OrderStatus.PENDING,
  paymentStatus: PaymentStatus.PENDING,
  paymentMethod: '',
  createdAt: null,
  updatedAt: null,
};

