// User types
export interface User {
  id: number;
  telegram_id: number;
  phone: string | null;
  full_name: string | null;
  role: 'user' | 'admin' | 'superadmin';
  created_at: string;
}

// Category types
export interface Category {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

// Product types
export interface Product {
  id: number;
  category_id: number | null;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_key: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface ProductListResponse {
  items: Product[];
  next_cursor: number | null;
  total?: number;
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartResponse {
  items: CartItem[];
  total_items: number;
  total_price: number;
}

// Order types
export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'ready' 
  | 'completed' 
  | 'cancelled' 
  | 'refunded';

export interface OrderItem {
  id: number;
  product_id: number | null;
  product_name: string;
  quantity: number;
  price_snapshot: number;
}

export interface Order {
  id: number;
  user_id: number | null;
  status: OrderStatus;
  total_price: number;
  phone: string | null;
  created_at: string;
  items: OrderItem[];
}

export interface CreateOrderRequest {
  idempotency_key: string;
  items: Array<{
    product_id: number;
    quantity: number;
  }>;
}

export interface CreateOrderResponse {
  order_id: number;
  status: string;
  total: number;
}
