import axios from 'axios';
// import Cookies from 'js-cookie';

// Base API configuration
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.amalgbewa.com/api'; 
console.log('API Base URL:', API_BASE_URL);
// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable cookies for cross-origin requests
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken'
});

// api.interceptors.request.use((config) => {
//     // Django sets the CSRF token in a cookie named 'csrftoken'
//     const csrftoken = Cookies.get('csrftoken');

//     if (csrftoken) {
//         config.headers['X-CSRFToken'] = csrftoken;
//     }
//     return config;
// }, (error) => {
//     return Promise.reject(error);
// });

// Helper function to get restaurant ID from user data
const getRestaurantId = (): number | null => {
  if (typeof window === 'undefined') return null;
  
  const userData = localStorage.getItem('restaurant_user_data');
  if (!userData) return null;
  
  try {
    const user = JSON.parse(userData);
    return user.staff_details?.restaurant || null;
  } catch {
    return null;
  }
};

// Request interceptor to add auth token and logging
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (you can also use cookies or other storage)
    const token = typeof window !== 'undefined' ? localStorage.getItem('restaurant_auth_token') : null;
    
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }

    // Log outgoing requests for debugging
    console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data,
      params: config.params,
      headers: config.headers
    });
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    // Log successful responses for debugging
    console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url}`, {
      status: response.status,
      data: response.data
    });
    return response;
  },
  (error) => {
    // Enhanced error logging
    console.error('❌ API Error:', {
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      headers: error.response?.headers,
      message: error.message,
      requestData: error.config?.data
    });

    // If unauthorized, clear token and redirect to login
    if (error.response?.status === 401) {
      console.error('🔒 Unauthorized - clearing tokens and redirecting to login');
      if (typeof window !== 'undefined') {
        localStorage.removeItem('restaurant_auth_token');
        localStorage.removeItem('restaurant_user_data');
        window.location.href = '/restaurant/login';
      }
    }

    // For other errors, provide more context
    if (error.response) {
      // Server responded with error status
      console.error(`🚨 Server Error ${error.response.status}:`, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('📡 Network Error - No response received:', error.request);
    } else {
      // Something else happened
      console.error('⚠️ Request Error:', error.message);
    }

    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  // Login restaurant user
  login: async (credentials: {
    email: string; 
    password: string; 
    user_type: string
    fcm_token?: string; // fcm token from 
    device_info?: {
      userAgent?: string;
      platform?: string;
      deviceType?: 'mobile' | 'desktop' | 'tablet';
    };
  }) => {
    // rename credentials to match the expected format - identifer, password, user_type
    const { email, password, user_type, fcm_token, device_info } = credentials;
    const data = {
      identifier: email,
      password,
      user_type, // e.g., 'restaurant_staff'
      fcm_token: localStorage.getItem('fcm_token') || fcm_token, // Use localStorage if available
      device_info: fcm_token ? {
        user_agent: device_info?.userAgent || (typeof window !== 'undefined' ? window.navigator.userAgent : ''),
        platform: device_info?.platform || (typeof window !== 'undefined' ? window.navigator.platform : ''),
        device_type: device_info?.deviceType || 'desktop',
        timestamp: new Date().toISOString(),
      } : undefined,
    };
    const response = await api.post('/users/sign-in/', data);
    console.log('Login response:', response.data);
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
    const response = await api.post('/restaurants/auth/register/', data);
    return response.data;
  },

  // Verify token
  verifyToken: async () => {
    const response = await api.get('/restaurants/auth/verify/');
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await api.post('/restaurants/auth/logout/');
    return response.data;
  },
};

// Cuisines API calls
export const cuisinesAPI = {
  // Get all available cuisines
  getAll: async () => {
    const response = await api.get('/cuisines/');
    return response.data;
  },
};

// Restaurant profile API calls
export const restaurantAPI = {
  // Get restaurant profile
  getProfile: async () => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/`);
    console.log('Get Profile response:', response.data);
    return response.data;
  },
  
  // Staff management API calls
  staff: {
    // Get all staff members
    getAll: async () => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.get(`/restaurants/${restaurantId}/staff/`);
      return response.data;
    },
    
    // Get a single staff member
    getOne: async (staffId: string) => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.get(`/restaurants/${restaurantId}/staff/${staffId}/`);
      return response.data;
    },
    
    // Add a new staff member
    add: async (data: {
      email: string;
      password: string;
      first_name: string;
      last_name: string;
      role?: 'staff' | 'manager';
    }) => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.post(`/restaurants/${restaurantId}/staff/`, data);
      return response.data;
    },
    
    // Update a staff member
    update: async (staffId: string, data: {
      first_name?: string;
      last_name?: string;
      email?: string;
      role?: 'staff' | 'manager';
    }) => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.put(`/restaurants/${restaurantId}/staff/${staffId}/`, data);
      return response.data;
    },
    
    // Delete a staff member
    remove: async (staffId: string) => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.delete(`/restaurants/${restaurantId}/staff/${staffId}/`);
      return response.data;
    },
    
    // Change staff password
    changePassword: async (staffId: string, data: { new_password: string }) => {
      const restaurantId = getRestaurantId();
      if (!restaurantId) throw new Error('Restaurant ID not found');
      const response = await api.post(`/restaurants/${restaurantId}/staff/${staffId}/change-password/`, data);
      return response.data;
    },
  },

  // Update restaurant profile
  updateProfile: async (data: {
    name?: string;
    description?: string;
    phone_number?: string;
    email?: string;
    delivery_fee?: string;
    min_order_value?: string;
    average_delivery_time_minutes?: number;
    is_active?: boolean;
    opening_time?: string;
    closing_time?: string;
    own_riders?: boolean;
    cuisines?: number[]; // This will be sent as cuisine_ids to the API
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    // Transform cuisines to cuisine_ids for the API
    const apiData = {
      ...data,
      cuisine_ids: data.cuisines, // Map cuisines array to cuisine_ids
    };
    
    // Remove the original cuisines field since we're sending cuisine_ids
    delete apiData.cuisines;
    
    const response = await api.patch(`/restaurants/${restaurantId}/`, apiData);
    return response.data;
  },

  // Upload restaurant logo
  uploadLogo: async (file: File) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const formData = new FormData();
    formData.append('logo', file);
    
    const response = await api.patch(`/restaurants/${restaurantId}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Upload restaurant banner
  uploadBanner: async (file: File) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const formData = new FormData();
    formData.append('banner_image', file);
    
    const response = await api.patch(`/restaurants/${restaurantId}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Menu API calls
export const menuAPI = {
  // Get all menu data (consolidated) - items, categories, options, choices
  getMenuData: async () => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/menu/`);
    return response.data;
  },

  // Create menu item
  createMenuItem: async (data: {
    name: string;
    description?: string;
    price: string;
    category_id: string;
    is_available?: boolean;
    image?: File | string;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    // If image is a string URL, send as JSON, otherwise use FormData
    if (typeof data.image === 'string' || !data.image) {
      const response = await api.post(`/restaurants/${restaurantId}/menu/items/`, {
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

      const response = await api.post(`/restaurants/${restaurantId}/menu/items/`, formData, {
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
    price?: string;
    category?: string; // Category ID as string
    is_available?: boolean;
    image?: File | string;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    // If image is a string URL, send as JSON, otherwise use FormData
    if (typeof data.image === 'string' || !data.image) {
      const response = await api.put(`/restaurants/${restaurantId}/menu/items/${id}/`, {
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

      const response = await api.put(`/restaurants/${restaurantId}/menu/items/${id}/`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }
  },

  // Delete menu item
  deleteMenuItem: async (id: number) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.delete(`/restaurants/${restaurantId}/menu/items/${id}/`);
    return response.data;
  },

  // Get menu categories (legacy - consider removing if consolidated in getMenuData)
  getCategories: async () => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    console.log('Fetching categories for restaurant:', restaurantId);
    const response = await api.get(`/restaurants/${restaurantId}/categories/`);
    console.log('Get categories response:', response.data);
    return response.data;
  },

  // Create menu category (legacy - consider removing if consolidated)
  createCategory: async (data: {
    name: string;
    description?: string;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    console.log('Creating category for restaurant:', restaurantId, 'with data:', data);
    
    // Include restaurant ID in the payload
    const categoryData = {
      ...data,
      restaurant: restaurantId
    };
    
    const response = await api.post(`/restaurants/${restaurantId}/categories/`, categoryData);
    console.log('Create category response:', response.data);
    return response.data;
  },

  // Update menu category (legacy - consider removing if consolidated)
  updateCategory: async (id: number, data: {
    name?: string;
    description?: string;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    console.log('Updating category', id, 'for restaurant:', restaurantId, 'with data:', data);
    
    // Include restaurant ID in the payload for consistency
    const categoryData = {
      ...data,
      restaurant: restaurantId
    };
    
    const response = await api.patch(`/restaurants/${restaurantId}/categories/${id}/`, categoryData);
    console.log('Update category response:', response.data);
    return response.data;
  },

  // Delete menu category (legacy - consider removing if consolidated)
  deleteCategory: async (id: number) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    console.log('Deleting category', id, 'for restaurant:', restaurantId);
    const response = await api.delete(`/restaurants/${restaurantId}/categories/${id}/`);
    console.log('Delete category response:', response.data);
    return response.data;
  },

  // Create menu item option
  createMenuItemOption: async (menuItemId: number, data: {
    name: string;
    description?: string;
    is_required: boolean;
    min_selections: number;
    max_selections: number;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const optionData = {
      ...data,
      menu_item: menuItemId
    };
    
    const response = await api.post(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/`, optionData);
    return response.data;
  },

  // Update menu item option
  updateMenuItemOption: async (menuItemId: number, optionId: number, data: {
    name?: string;
    description?: string;
    is_required?: boolean;
    min_selections?: number;
    max_selections?: number;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const response = await api.put(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/${optionId}/`, data);
    return response.data;
  },

  // Delete menu item option
  deleteMenuItemOption: async (menuItemId: number, optionId: number) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.delete(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/${optionId}/`);
    return response.data;
  },

  // Create option choice
  createOptionChoice: async (menuItemId: number, optionId: number, data: {
    name: string;
    description?: string;
    price_modifier: string;
    is_available: boolean;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const choiceData = {
      ...data,
      option: optionId
    };
    
    const response = await api.post(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/${optionId}/choices/`, choiceData);
    return response.data;
  },

  // Update option choice
  updateOptionChoice: async (menuItemId: number, optionId: number, choiceId: number, data: {
    name?: string;
    description?: string;
    price_modifier?: string;
    is_available?: boolean;
    display_order?: number;
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const response = await api.put(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/${optionId}/choices/${choiceId}/`, data);
    return response.data;
  },

  // Delete option choice
  deleteOptionChoice: async (menuItemId: number, optionId: number, choiceId: number) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.delete(`/restaurants/${restaurantId}/menu/items/${menuItemId}/options/${optionId}/choices/${choiceId}/`);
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
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          params.append(key, value.toString());
        }
      });
    }

    const response = await api.get(`/restaurants/${restaurantId}/orders/?${params}`);
    console.log('Orders response:', response.data);
    return response.data;
  },

  // Get single order
  getOrder: async (id: number) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/orders/${id}/`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (id: number, status: string) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.patch(`/restaurants/${restaurantId}/orders/${id}/`, { status });
    console.log('Update status response')
    return response.data;
  },

  // Get order statistics
  getOrderStats: async (period?: string) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const params = period ? `?period=${period}` : '';
    const response = await api.get(`/restaurants/${restaurantId}/orders/stats/${params}`);
    return response.data;
  },
};

// TODO: setup analytics apis
// Analytics API calls
export const analyticsAPI = {
  // Get dashboard analytics
  getDashboardStats: async () => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/analytics/dashboard/`);
    return response.data;
  },

  // Get revenue analytics
  getRevenueAnalytics: async (period: string = '7d') => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/analytics/revenue/?period=${period}`);
    return response.data;
  },

  // Get popular items
  getPopularItems: async (limit: number = 10) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/analytics/popular-items/?limit=${limit}`);
    return response.data;
  },
};

// Notifications API calls
export const notificationsAPI = {
  // Get notifications
  // getNotifications: async (page: number = 1, limit: number = 20) => {
  //   const restaurantId = getRestaurantId();
  //   if (!restaurantId) throw new Error('Restaurant ID not found');
  //   const response = await api.get(`/restaurants/${restaurantId}/notifications/?page=${page}&limit=${limit}`);
  //   return response.data;
  // },

  // // Mark notification as read
  // markAsRead: async (id: number) => {
  //   const restaurantId = getRestaurantId();
  //   if (!restaurantId) throw new Error('Restaurant ID not found');
  //   const response = await api.patch(`/restaurants/${restaurantId}/notifications/${id}/`, { is_read: true });
  //   return response.data;
  // },

  // // Mark all notifications as read
  // markAllAsRead: async () => {
  //   const restaurantId = getRestaurantId();
  //   if (!restaurantId) throw new Error('Restaurant ID not found');
  //   const response = await api.post(`/restaurants/${restaurantId}/notifications/mark-all-read/`);
  //   return response.data;
  // },

  // Send FCM token with user details (for token updates after login)
  sendFCMToken: async (fcmToken: string, deviceInfo?: {
    userAgent?: string;
    platform?: string;
    deviceType?: 'mobile' | 'desktop' | 'tablet';
  }) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    // Get current user data from localStorage
    const userData = typeof window !== 'undefined' ? localStorage.getItem('restaurant_user_data') : null;
    let user = null;
    
    if (userData) {
      try {
        user = JSON.parse(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }

    const payload = {
      fcm_token: fcmToken,
      user_id: user?.id,
      restaurant_id: restaurantId,
      user_details: {
        email: user?.email,
        first_name: user?.first_name,
        last_name: user?.last_name,
        role: user?.staff_details?.role,
        is_active: user?.is_active,
        is_manager: user?.staff_details?.role === 'manager',
      },
      device_info: {
        user_agent: deviceInfo?.userAgent || (typeof window !== 'undefined' ? window.navigator.userAgent : ''),
        platform: deviceInfo?.platform || (typeof window !== 'undefined' ? window.navigator.platform : ''),
        device_type: deviceInfo?.deviceType || 'desktop',
        timestamp: new Date().toISOString(),
      },
    };

    const response = await api.post(`/restaurants/${restaurantId}/fcm-tokens/`, payload);
    return response.data;
  },

  // Update FCM token (in case token is refreshed)
  updateFCMToken: async (oldToken: string, newToken: string) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const payload = {
      old_token: oldToken,
      new_token: newToken,
      timestamp: new Date().toISOString(),
    };

    const response = await api.patch(`/users/update-fcm-token/`, payload);
    return response.data;
  },

  // Remove FCM token (when user logs out or disables notifications)
  removeFCMToken: async (fcmToken: string) => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    
    const response = await api.delete(`/restaurants/${restaurantId}/fcm-tokens/`, {
      data: { fcm_token: fcmToken }
    });
    return response.data;
  },
};

// Export the configured axios instance for custom requests
export default api;
