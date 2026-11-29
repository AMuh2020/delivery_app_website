// Authentication types
export interface LoginCredentials {
  email: string;
  password: string;
  user_type: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  address: string;
}

// Cuisine types
export interface Cuisine {
  id: number;
  name: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuthResponse {
  message: string;
  auth_token: string;
  user_id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  user_type: 'restaurant_staff';
  staff_details: {
    restaurant: number;
    role: 'staff' | 'manager';
  };
}

// User types
export interface RestaurantUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  username: string;
  phone_number: string;
  user_type: 'restaurant_staff';
  staff_details: {
    restaurant: number;
    role: 'staff' | 'manager';
  };
  restaurant?: Restaurant;
}

// Role-based permissions
export enum StaffRole {
  STAFF = 'staff',
  MANAGER = 'manager',
}

// Staff types
export interface StaffMember {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  restaurant_name: string;
  staff_role: StaffRole;
  created_at: string;
}

export interface NewStaffMemberData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role?: StaffRole;
}

export interface UpdateStaffMemberData {
  first_name?: string;
  last_name?: string;
  email?: string;
  role?: StaffRole;
}

export interface ChangePasswordData {
  new_password: string;
}

// Restaurant types
export interface Restaurant {
  id: number;
  name: string;
  description?: string;
  phone_number: string;
  email: string;
  logo?: string;
  banner_image?: string;
  delivery_fee: string; // Decimal field as string
  min_order_value?: string; // Decimal field as string, optional
  average_delivery_time_minutes?: number;
  is_active: boolean;
  opening_time: string; // TimeField as string (HH:MM:SS format)
  closing_time: string; // TimeField as string (HH:MM:SS format)
  cuisines: Cuisine[]; // List of selected cuisine objects with id and name
  restaurant_address?: {
    id: number;
    street: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
    latitude?: number;
    longitude?: number;
  };
  created_at?: string;
  updated_at?: string;
}

// Menu types
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string; // Backend returns price as string
  category: MenuCategory; // Full category object, not just ID
  is_available: boolean;
  image?: string;
  created_at?: string;
  updated_at?: string;
  preparation_time_minutes?: number | null;
  is_vegetarian?: boolean;
  is_vegan?: boolean;
  is_gluten_free?: boolean;
  is_spicy?: boolean;
  restaurant?: number;
  options?: MenuItemOption[]; // Menu item options
}

export interface MenuCategory {
  id: number;
  name: string;
  description?: string;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
  restaurant?: number;
  items_count?: number; // This might be added by some endpoints
}

export interface MenuItemOption {
  id: number;
  name: string;
  description?: string;
  is_required: boolean;
  min_choices: number;
  max_choices: number;
  display_order?: number;
  menu_item: number;
  choices: MenuItemOptionChoice[];
  created_at?: string;
  updated_at?: string;
}

export interface MenuItemOptionChoice {
  id: number;
  name: string;
  description?: string;
  price_modifier: string; // Additional cost/discount
  is_available: boolean;
  is_default: boolean; // Whether this choice is selected by default
  display_order?: number;
  option: number;
  created_at?: string;
  updated_at?: string;
}

export interface MenuResponse {
  categories: MenuCategory[];
  items: MenuItem[];
}

// Order types
export interface Order {
  id: number;
  restaurant_name: string;
  total_amount: string;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  order_date: string; // Main order date field
  items: OrderItem[];
  
  // Optional fields that might be populated
  customer?: number;
  delivery_address?: number;
  restaurant?: number;
  driver?: number | null;
  subtotal_amount?: string;
  delivery_fee?: string;
  service_fee?: string;
  payment_status?: PaymentStatus;
  payment_method?: string | null;
  estimated_delivery_time?: string | null;
  actual_delivery_time?: string | null;
  special_instructions?: string | null;
  proof_of_delivery_image?: string | null;
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
}

export interface OrderItem {
  id: number;
  menu_item: MenuItem;
  quantity: number;
  unit_price: string;
  selected_options: SelectedOption[];
  
  // Legacy fields for backward compatibility
  price?: number;
  subtotal?: number;
  special_instructions?: string;
}

export interface SelectedOption {
  id: number;
  option_name: string;
  option_choices: OptionChoice[];
  price_impact: string;
}

export interface OptionChoice {
  id: number;
  choice_name: string;
  choice_price_impact: string;
}

export enum OrderStatus {
  ORDER_CREATED = "ORDER_CREATED",
  PENDING_RESTAURANT_CONFIRMATION = "PENDING_RESTAURANT_CONFIRMATION",
  PENDING_PAYMENT = "PENDING_PAYMENT",
  PAID = "PAID",
  ACCEPTED = "ACCEPTED",
  ASSIGNED = "ASSIGNED",
  PREPARING = "PREPARING",
  READY = "READY",
  ON_THE_WAY = "ON_THE_WAY",
  DELIVERED = "DELIVERED",
  CANCELLED_BY_CUSTOMER = "CANCELLED_BY_CUSTOMER",
  CANCELLED_BY_RESTAURANT = "CANCELLED_BY_RESTAURANT",
  CANCELLED_BY_DRIVER = "CANCELLED_BY_DRIVER",
  CANCELLED_BY_SYSTEM = "CANCELLED_BY_SYSTEM",
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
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
  category: string; // Category ID as string for forms
  is_available: boolean;
  image?: File;
}

export interface MenuItemUpdateData {
  name?: string;
  description?: string;
  price?: string;
  category?: string; // Category ID as string
  is_available?: boolean;
  image?: File | string;
}

export interface CategoryForm {
  name: string;
  description: string;
  display_order: number;
}

export interface CategoryUpdateData {
  name?: string;
  description?: string;
  display_order?: number;
}

export interface RestaurantProfileForm {
  name: string;
  description?: string;
  phone_number: string;
  email: string;
  delivery_fee: string;
  min_order_value?: string;
  average_delivery_time_minutes?: number;
  is_active: boolean;
  opening_time: string;
  closing_time: string;
  own_riders: boolean;
  own_riders_delivery_fee: string; // Delivery fee when restaurant uses own riders
  rider_cash_on_delivery: boolean; // Enable/disable cash payment to driver
  cuisines: number[]; // Array of cuisine IDs instead of names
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
