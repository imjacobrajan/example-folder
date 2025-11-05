import { useState } from 'react';
import useCartStore from '../../stores/cart/cartStore';
import useUIStore from '../../stores/ui/uiStore';
import { isProductInStock } from '../../helpers/products/productHelper';
import { SUCCESS_MESSAGES } from '../../constants/messages/successMessages';

export const useAddToCart = () => {
  const [quantity, setQuantity] = useState(1);
  const { addItem, isLoading } = useCartStore();
  const { addToast } = useUIStore();

  const handleAddToCart = async (product, selectedQuantity = null) => {
    const qty = selectedQuantity || quantity;
    
    if (!isProductInStock(product, qty)) {
      addToast({
        type: 'error',
        message: 'Product is out of stock',
      });
      return { success: false };
    }

    try {
      await addItem(product, qty);
      addToast({
        type: 'success',
        message: SUCCESS_MESSAGES.CART_ITEM_ADDED,
      });
      return { success: true };
    } catch (error) {
      addToast({
        type: 'error',
        message: error.message || 'Failed to add item to cart',
      });
      return { success: false, error };
    }
  };

  return {
    quantity,
    setQuantity,
    handleAddToCart,
    isLoading,
  };
};

