import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';
import { cartApi } from '@/api';

interface CartStore {
  items: CartItem[];
  total_items: number;
  total_price: number;
  loading: boolean;
  
  // Actions
  fetchCart: () => Promise<void>;
  addItem: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  
  // Local optimistic updates
  optimisticAddItem: (product: Product, quantity: number) => void;
  optimisticUpdateQuantity: (productId: number, quantity: number) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total_items: 0,
      total_price: 0,
      loading: false,
      
      fetchCart: async () => {
        set({ loading: true });
        try {
          const cart = await cartApi.getCart();
          set({
            items: cart.items,
            total_items: cart.total_items,
            total_price: cart.total_price,
            loading: false,
          });
        } catch (error) {
          console.error('Failed to fetch cart:', error);
          set({ loading: false });
        }
      },
      
      addItem: async (product: Product, quantity = 1) => {
        // Optimistic update
        get().optimisticAddItem(product, quantity);
        
        try {
          await cartApi.addToCart(product.id, quantity);
          // Sync with backend
          await get().fetchCart();
        } catch (error) {
          console.error('Failed to add item:', error);
          // Revert optimistic update
          await get().fetchCart();
          throw error;
        }
      },
      
      updateQuantity: async (productId: number, quantity: number) => {
        // Optimistic update
        get().optimisticUpdateQuantity(productId, quantity);
        
        try {
          await cartApi.updateCartItem(productId, quantity);
          // Sync with backend
          await get().fetchCart();
        } catch (error) {
          console.error('Failed to update quantity:', error);
          // Revert
          await get().fetchCart();
          throw error;
        }
      },
      
      removeItem: async (productId: number) => {
        await get().updateQuantity(productId, 0);
      },
      
      clearCart: async () => {
        try {
          await cartApi.clearCart();
          set({ items: [], total_items: 0, total_price: 0 });
        } catch (error) {
          console.error('Failed to clear cart:', error);
          throw error;
        }
      },
      
      // Optimistic updates for better UX
      optimisticAddItem: (product: Product, quantity: number) => {
        const items = get().items;
        const existingItem = items.find(item => item.product.id === product.id);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
            total_items: get().total_items + quantity,
            total_price: get().total_price + (product.price * quantity),
          });
        } else {
          set({
            items: [...items, { product, quantity }],
            total_items: get().total_items + quantity,
            total_price: get().total_price + (product.price * quantity),
          });
        }
      },
      
      optimisticUpdateQuantity: (productId: number, quantity: number) => {
        const items = get().items;
        const item = items.find(i => i.product.id === productId);
        
        if (!item) return;
        
        const quantityDiff = quantity - item.quantity;
        const priceDiff = item.product.price * quantityDiff;
        
        if (quantity === 0) {
          set({
            items: items.filter(i => i.product.id !== productId),
            total_items: get().total_items - item.quantity,
            total_price: get().total_price - (item.product.price * item.quantity),
          });
        } else {
          set({
            items: items.map(i =>
              i.product.id === productId ? { ...i, quantity } : i
            ),
            total_items: get().total_items + quantityDiff,
            total_price: get().total_price + priceDiff,
          });
        }
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
        total_items: state.total_items,
        total_price: state.total_price,
      }),
    }
  )
);
