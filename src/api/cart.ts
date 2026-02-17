import apiClient from './client';
import { CartResponse } from '@/types';

export const cartApi = {
  // Get current cart
  getCart: async (): Promise<CartResponse> => {
    const response = await apiClient.get('/cart');
    return response.data;
  },

  // Add item to cart
  addToCart: async (product_id: number, quantity: number = 1): Promise<void> => {
    await apiClient.post('/cart/add', { product_id, quantity });
  },

  // Update cart item quantity
  updateCartItem: async (product_id: number, quantity: number): Promise<void> => {
    await apiClient.post('/cart/update', { product_id, quantity });
  },

  // Clear cart
  clearCart: async (): Promise<void> => {
    await apiClient.delete('/cart/clear');
  },
};
