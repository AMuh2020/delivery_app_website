// Authentication types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  address: string;
}

export interface AuthResponse {
  token: string;
  user: RestaurantUser;
}

// User types
export interface RestaurantUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  restaurant: Restaurant;
}

// Restaurant types
export interface Restaurant {
  id: number;
  name: string;
  description: string;
  phone: string;
  address: string;
  opening_hours: string;
  cuisine_type: string;
  is_active: boolean;
  image?: string;
  created_at: string;
  updated_at: string;
}

// Menu types
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  is_available: boolean;
  image?: string;
  created_at: string;
  updated_at: string;
}

export interface MenuCategory {
  id: number;
  name: string;
  description?: string;
  items_count: number;
}

// Order types
export interface Order {
  id: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  total_amount: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
  estimated_delivery_time?: string;
  actual_delivery_time?: string;
  special_instructions?: string;
}

export interface OrderItem {
  id: number;
  menu_item: MenuItem;
  quantity: number;
  price: number;
  subtotal: number;
  special_instructions?: string;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  PICKED_UP = 'picked_up',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

// Analytics types
export interface DashboardStats {
  total_orders: number;
  total_revenue: number;
  pending_orders: number;
  today_orders: number;
  today_revenue: number;
  average_order_value: number;
  top_selling_items: PopularItem[];
}

export interface RevenueAnalytics {
  period: string;
  data: {
    date: string;
    revenue: number;
    orders: number;
  }[];
  total_revenue: number;
  total_orders: number;
  growth_percentage: number;
}

export interface PopularItem {
  menu_item: MenuItem;
  total_orders: number;
  total_revenue: number;
}

// Notification types
export interface Notification {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  is_read: boolean;
  created_at: string;
  action_url?: string;
}

export enum NotificationType {
  NEW_ORDER = 'new_order',
  ORDER_UPDATE = 'order_update',
  PAYMENT_RECEIVED = 'payment_received',
  SYSTEM_ALERT = 'system_alert',
  PROMOTION = 'promotion',
}

// API Response types
export interface APIResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
  page: number;
  total_pages: number;
}

// Filter types
export interface OrderFilters {
  status?: OrderStatus;
  date_from?: string;
  date_to?: string;
  page?: number;
  limit?: number;
}

export interface MenuFilters {
  category?: string;
  is_available?: boolean;
  search?: string;
}

// Form types
export interface MenuItemForm {
  name: string;
  description: string;
  price: number;
  category: string;
  is_available: boolean;
  image?: File;
}

export interface RestaurantProfileForm {
  name: string;
  description: string;
  phone: string;
  address: string;
  opening_hours: string;
  cuisine_type: string;
  is_active: boolean;
}

// WebSocket types
export interface WebSocketMessage {
  type: string;
  data: Record<string, unknown>;
  timestamp: string;
}

export interface NewOrderMessage {
  type: 'new_order';
  data: Order;
  timestamp: string;
}

export interface OrderUpdateMessage {
  type: 'order_update';
  data: {
    order_id: number;
    status: OrderStatus;
    customer_name: string;
  };
  timestamp: string;
}

// Firebase FCM types
export interface FCMTokenData {
  token: string;
  device_type: 'web' | 'mobile';
  is_active: boolean;
}

// Error types
export interface APIError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// State types for React components
export interface RestaurantState {
  user: RestaurantUser | null;
  restaurant: Restaurant | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  filters: OrderFilters;
  totalCount: number;
  currentPage: number;
}

export interface MenuState {
  items: MenuItem[];
  categories: MenuCategory[];
  loading: boolean;
  error: string | null;
  filters: MenuFilters;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
}
