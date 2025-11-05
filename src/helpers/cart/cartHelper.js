import { calculateTotal } from '../../utils/formatters/priceFormatter';

export const calculateCartTotals = (items, shippingFee = 0, discount = 0) => {
  const totalPrice = calculateTotal(items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const finalTotal = totalPrice + shippingFee - discount;

  return {
    totalItems,
    totalPrice,
    shippingFee,
    discount,
    finalTotal,
  };
};

export const findCartItem = (items, productId) => {
  return items.find(item => item.productId === productId);
};

export const updateCartItem = (items, productId, updates) => {
  return items.map(item => 
    item.productId === productId 
      ? { ...item, ...updates }
      : item
  );
};

export const removeCartItem = (items, productId) => {
  return items.filter(item => item.productId !== productId);
};

export const addCartItem = (items, newItem) => {
  const existingItem = findCartItem(items, newItem.productId);
  if (existingItem) {
    return updateCartItem(items, newItem.productId, {
      quantity: existingItem.quantity + newItem.quantity,
    });
  }
  return [...items, newItem];
};

