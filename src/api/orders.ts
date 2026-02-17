import apiClient from './client';
import { Order, CreateOrderRequest, CreateOrderResponse } from '@/types';

export const ordersApi = {
  // Create new order
  createOrder: async (request: CreateOrderRequest): Promise<CreateOrderResponse> => {
    const response = await apiClient.post('/orders/create', request);
    return response.data;
  },

  // Get user's orders
  getOrders: async (): Promise<Order[]> => {
    const response = await apiClient.get('/orders');
    return response.data;
  },

  // Get single order
  getOrder: async (id: number): Promise<Order> => {
    const response = await apiClient.get(`/orders/${id}`);
    return response.data;
  },
};
