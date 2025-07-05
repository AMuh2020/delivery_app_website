import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (you can also use cookies or other storage)
    const token = typeof window !== 'undefined' ? localStorage.getItem('restaurant_token') : null;
    
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If unauthorized, clear token and redirect to login
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('restaurant_token');
        window.location.href = '/restaurant/login';
      }
    }
    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  // Login restaurant user
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/restaurant/auth/login/', credentials);
    return response.data;
  },

  // Register restaurant
  register: async (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
  }) => {
    const response = await api.post('/restaurant/auth/register/', data);
    return response.data;
  },

  // Verify token
  verifyToken: async () => {
    const response = await api.get('/restaurant/auth/verify/');
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await api.post('/restaurant/auth/logout/');
    return response.data;
  },
};

// Restaurant profile API calls
export const restaurantAPI = {
  // Get restaurant profile
  getProfile: async () => {
    const response = await api.get('/restaurant/profile/');
    return response.data;
  },

  // Update restaurant profile
  updateProfile: async (data: {
    name?: string;
    description?: string;
    phone?: string;
    address?: string;
    opening_hours?: string;
    cuisine_type?: string;
    is_active?: boolean;
  }) => {
    const response = await api.patch('/restaurant/profile/', data);
    return response.data;
  },

  // Upload restaurant image
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/restaurant/upload-image/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Menu API calls
export const menuAPI = {
  // Get menu items
  getMenuItems: async () => {
    const response = await api.get('/restaurant/menu/');
    return response.data;
  },

  // Create menu item
  createMenuItem: async (data: {
    name: string;
    description?: string;
    price: number;
    category: string;
    is_available?: boolean;
    image?: File | string;
  }) => {
    // If image is a string URL, send as JSON, otherwise use FormData
    if (typeof data.image === 'string' || !data.image) {
      const response = await api.post('/restaurant/menu/', {
        ...data,
        image: typeof data.image === 'string' ? data.image : undefined,
      });
      return response.data;
    } else {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          if (value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, value.toString());
          }
        }
      });

      const response = await api.post('/restaurant/menu/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }
  },

  // Update menu item
  updateMenuItem: async (id: number, data: {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    is_available?: boolean;
    image?: File | string;
  }) => {
    // If image is a string URL, send as JSON, otherwise use FormData
    if (typeof data.image === 'string' || !data.image) {
      const response = await api.patch(`/restaurant/menu/${id}/`, {
        ...data,
        image: typeof data.image === 'string' ? data.image : undefined,
      });
      return response.data;
    } else {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          if (value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, value.toString());
          }
        }
      });

      const response = await api.patch(`/restaurant/menu/${id}/`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }
  },

  // Delete menu item
  deleteMenuItem: async (id: number) => {
    const response = await api.delete(`/restaurant/menu/${id}/`);
    return response.data;
  },

  // Get menu categories
  getCategories: async () => {
    const response = await api.get('/restaurant/categories/');
    return response.data;
  },
};

// Orders API calls
export const ordersAPI = {
  // Get orders with filters
  getOrders: async (filters?: {
    status?: string;
    date_from?: string;
    date_to?: string;
    page?: number;
    limit?: number;
  }) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          params.append(key, value.toString());
        }
      });
    }

    const response = await api.get(`/restaurant/orders/?${params}`);
    return response.data;
  },

  // Get single order
  getOrder: async (id: number) => {
    const response = await api.get(`/restaurant/orders/${id}/`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (id: number, status: string) => {
    const response = await api.patch(`/restaurant/orders/${id}/`, { status });
    return response.data;
  },

  // Get order statistics
  getOrderStats: async (period?: string) => {
    const params = period ? `?period=${period}` : '';
    const response = await api.get(`/restaurant/orders/stats/${params}`);
    return response.data;
  },
};

// Analytics API calls
export const analyticsAPI = {
  // Get dashboard analytics
  getDashboardStats: async () => {
    const response = await api.get('/restaurant/analytics/dashboard/');
    return response.data;
  },

  // Get revenue analytics
  getRevenueAnalytics: async (period: string = '7d') => {
    const response = await api.get(`/restaurant/analytics/revenue/?period=${period}`);
    return response.data;
  },

  // Get popular items
  getPopularItems: async (limit: number = 10) => {
    const response = await api.get(`/restaurant/analytics/popular-items/?limit=${limit}`);
    return response.data;
  },
};

// Notifications API calls
export const notificationsAPI = {
  // Get notifications
  getNotifications: async (page: number = 1, limit: number = 20) => {
    const response = await api.get(`/restaurant/notifications/?page=${page}&limit=${limit}`);
    return response.data;
  },

  // Mark notification as read
  markAsRead: async (id: number) => {
    const response = await api.patch(`/restaurant/notifications/${id}/`, { is_read: true });
    return response.data;
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await api.post('/restaurant/notifications/mark-all-read/');
    return response.data;
  },
};

// Export the configured axios instance for custom requests
export default api;
