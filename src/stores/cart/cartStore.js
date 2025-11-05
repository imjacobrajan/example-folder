import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateCartTotals, addCartItem, updateCartItem, removeCartItem } from '../../helpers/cart/cartHelper';
import cartService from '../../services/cart/cartService';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      shippingFee: 0,
      discount: 0,
      finalTotal: 0,
      isLoading: false,
      error: null,

      updateTotals: () => {
        const { items, shippingFee, discount } = get();
        const totals = calculateCartTotals(items, shippingFee, discount);
        set(totals);
      },

      addItem: async (product, quantity = 1) => {
        set({ isLoading: true, error: null });
        try {
          const newItem = {
            productId: product.id,
            product,
            quantity,
            price: product.discountPrice || product.price,
            subtotal: (product.discountPrice || product.price) * quantity,
          };

          try {
            await cartService.addItem(newItem);
          } catch (error) {
            console.warn('API add failed, adding locally:', error);
          }

          const updatedItems = addCartItem(get().items, newItem);
          set({ items: updatedItems });
          get().updateTotals();
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error.message || 'Failed to add item', 
            isLoading: false,
          });
          throw error;
        }
      },

      updateItem: async (productId, updates) => {
        set({ isLoading: true, error: null });
        try {
          const item = get().items.find(item => item.productId === productId);
          if (!item) {
            throw new Error('Item not found in cart');
          }

          try {
            await cartService.updateItem(item.id, updates);
          } catch (error) {
            console.warn('API update failed, updating locally:', error);
          }

          const updatedItems = updateCartItem(get().items, productId, updates);
          set({ items: updatedItems });
          get().updateTotals();
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error.message || 'Failed to update item', 
            isLoading: false,
          });
          throw error;
        }
      },

      removeItem: async (productId) => {
        set({ isLoading: true, error: null });
        try {
          const item = get().items.find(item => item.productId === productId);
          
          if (item?.id) {
            try {
              await cartService.removeItem(item.id);
            } catch (error) {
              console.warn('API remove failed, removing locally:', error);
            }
          }

          const updatedItems = removeCartItem(get().items, productId);
          set({ items: updatedItems });
          get().updateTotals();
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error.message || 'Failed to remove item', 
            isLoading: false,
          });
          throw error;
        }
      },

      clearCart: async () => {
        set({ isLoading: true, error: null });
        try {
          await cartService.clearCart();
          set({ 
            items: [], 
            totalItems: 0,
            totalPrice: 0,
            shippingFee: 0,
            discount: 0,
            finalTotal: 0,
            isLoading: false,
          });
        } catch (error) {
          set({ 
            error: error.message || 'Failed to clear cart', 
            isLoading: false,
          });
          throw error;
        }
      },

      setShippingFee: (fee) => {
        set({ shippingFee: fee });
        get().updateTotals();
      },

      setDiscount: (discount) => {
        set({ discount });
        get().updateTotals();
      },

      loadCart: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await cartService.getCart();
          if (response.data) {
            const cart = response.data;
            set({
              items: cart.items || [],
              shippingFee: cart.shippingFee || 0,
              discount: cart.discount || 0,
            });
            get().updateTotals();
          }
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error.message || 'Failed to load cart', 
            isLoading: false,
          });
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ 
        items: state.items, 
        shippingFee: state.shippingFee,
        discount: state.discount,
      }),
    }
  )
);

export default useCartStore;

