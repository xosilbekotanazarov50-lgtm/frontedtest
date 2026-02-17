import apiClient from './client';
import { Product, ProductListResponse } from '@/types';

export const productsApi = {
  // Get products with pagination
  getProducts: async (params?: {
    cursor?: number;
    limit?: number;
    category_id?: number;
    search?: string;
  }): Promise<ProductListResponse> => {
    const response = await apiClient.get('/products', { params });
    return response.data;
  },

  // Get single product
  getProduct: async (id: number): Promise<Product> => {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  },

  // Search products
  searchProducts: async (query: string, limit = 20): Promise<{ items: Product[]; query: string }> => {
    const response = await apiClient.get('/products/search/fulltext', {
      params: { q: query, limit },
    });
    return response.data;
  },
};
