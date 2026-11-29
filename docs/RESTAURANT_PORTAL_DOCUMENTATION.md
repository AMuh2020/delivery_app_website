# Gbewa Restaurant Portal - Complete Documentation

**Version:** 1.0  
**Last Updated:** February 10, 2026  
**Status:** Production

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Getting Started](#getting-started)
4. [Features](#features)
5. [API Integration](#api-integration)
6. [State Management](#state-management)
7. [Real-time Updates](#real-time-updates)
8. [Authentication & Authorization](#authentication--authorization)
9. [Component Reference](#component-reference)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

---

## Overview

The Gbewa Restaurant Portal is a comprehensive management dashboard that allows restaurant partners to:
- Manage incoming orders in real-time
- Update menu items, categories, and customization options
- Manage staff accounts with role-based permissions
- Configure restaurant settings and business hours
- Track order history and status updates

### Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **UI Library:** React 19
- **Component System:** shadcn/ui (Radix primitives)
- **Styling:** Tailwind CSS 4
- **State Management:** TanStack Query v5
- **Notifications:** Firebase Cloud Messaging
- **API Client:** Axios
- **Icons:** Lucide React

---

## Architecture

### Application Structure

```
src/
├── app/restaurant/              # Next.js app routes
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Redirect to /orders
│   ├── login/                  # Login page
│   ├── orders/                 # Order management page
│   ├── menu/                   # Menu management page
│   └── settings/               # Settings page
│
├── components/restaurant/       # Restaurant components
│   ├── RestaurantLayout.tsx    # Main dashboard layout
│   ├── NotificationManager.tsx # FCM notification handler
│   ├── auth/                   # Authentication components
│   ├── orders/                 # Order management components
│   ├── menu/                   # Menu management components
│   └── settings/               # Settings components
│
├── lib/                        # Core utilities
│   ├── api.ts                  # Centralized API client
│   ├── firebase.ts             # Firebase configuration
│   ├── order-status-utils.tsx  # Order status helpers
│   └── utils.ts                # General utilities
│
├── hooks/                      # Custom React hooks
│   ├── useFirebaseNotifications.ts
│   └── useAutoReload.ts
│
└── types/                      # TypeScript definitions
    └── restaurant.ts           # All type definitions
```

### Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Restaurant Portal                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Next.js   │───▶│ React Query  │───▶│  Components  │  │
│  │ App Router  │    │   (State)    │    │     (UI)     │  │
│  └─────────────┘    └──────────────┘    └──────────────┘  │
│         │                   │                    │          │
│         ▼                   ▼                    ▼          │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   API Layer │◀───│  localStorage │───▶│     FCM      │  │
│  │  (Axios)    │    │   (Auth)     │    │(Notifications)│ │
│  └─────────────┘    └──────────────┘    └──────────────┘  │
│         │                                        │          │
└─────────┼────────────────────────────────────────┼─────────┘
          │                                        │
          ▼                                        ▼
┌─────────────────┐                    ┌──────────────────┐
│  Django REST    │                    │ Firebase Cloud   │
│   Backend API   │                    │   Messaging      │
└─────────────────┘                    └──────────────────┘
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Restaurant account created by platform admin
- Firebase project configured for FCM

### Environment Variables

Create a `.env.local` file:

```env
# Backend API
NEXT_PUBLIC_API_URL=https://api.amalgbewa.com/api

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
NEXT_PUBLIC_FIREBASE_VAPID_KEY=your_vapid_key
```

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### First-time Setup

1. **Login**: Navigate to `/restaurant/login`
2. **Enter credentials**: Use email and password provided by admin
3. **Grant notification permission**: Allow browser notifications for order updates
4. **Complete profile**: Go to Settings → Restaurant Profile
5. **Add menu items**: Navigate to Menu Management
6. **Configure hours**: Set business hours in Settings

---

## Features

### 1. Order Management

**Route:** `/restaurant/orders`

#### Features
- Real-time order updates via FCM
- Status filtering (Pending, Preparing, Ready, etc.)
- Search orders by ID
- Date range filtering
- Detailed order view with customer info and items
- Quick status update actions

#### Order Status Flow

Restaurant-controllable statuses:
```
pending_restaurant_confirmation
    ↓
accepted (or paid if payment happens first)
    ↓
preparing
    ↓
ready
```

Read-only statuses (managed by system/driver):
```
ready
    ↓
on_the_way
    ↓
delivered (or cancelled)
```

#### Usage

```typescript
// Filter orders by status
<Select value={selectedStatus} onValueChange={setSelectedStatus}>
  <SelectItem value="all">All Status</SelectItem>
  <SelectItem value="pending">Pending</SelectItem>
  <SelectItem value="preparing">Preparing</SelectItem>
  <SelectItem value="ready">Ready</SelectItem>
</Select>

// Update order status
const handleStatusUpdate = (orderId: number, newStatus: OrderStatus) => {
  updateOrderMutation.mutate({ id: orderId, status: newStatus });
};
```

#### Order Data Structure

```typescript
interface Order {
  id: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  status: OrderStatus;
  total_price: string;
  delivery_fee: string;
  items: OrderItem[];
  order_date: string;
  created_at: string;
  updated_at: string;
}

interface OrderItem {
  id: number;
  menu_item: {
    id: number;
    name: string;
    image: string;
  };
  quantity: number;
  unit_price: string;
  selected_options: Array<{
    option_name: string;
    choice_name: string;
    price_impact: string;
  }>;
}
```

---

### 2. Menu Management

**Route:** `/restaurant/menu`

#### Tab Structure

##### 2.1 Menu Items Tab
- Add, edit, delete menu items
- Upload item images
- Set prices and descriptions
- Mark items as available/unavailable
- Assign to categories

##### 2.2 Categories Tab
- Create menu categories (e.g., Appetizers, Main Course)
- Set display order
- Add category descriptions
- Manage category hierarchy

##### 2.3 Item Options Tab
- Create customization templates (e.g., Size, Spice Level)
- Set min/max selections
- Mark options as required/optional
- Assign to specific menu items

##### 2.4 Option Choices Tab
- Define specific choices (e.g., Large, Medium, Small)
- Set price modifiers (+$2.00, -$1.00)
- Control availability
- Set display order

#### Menu Data Flow

```typescript
// Consolidated endpoint fetches all menu data
const { data: menuData } = useQuery({
  queryKey: ["menu-data"],
  queryFn: menuAPI.getMenuData,
});

// Returns:
{
  items: MenuItem[],
  categories: MenuCategory[],
  options: MenuItemOption[],
  choices: OptionChoice[]
}
```

#### Creating a Menu Item

```typescript
// Example: Create a new menu item
const createMenuItem = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-data"] });
  },
});

createMenuItem.mutate({
  name: "Jollof Rice",
  description: "Traditional Nigerian rice dish",
  price: "15.99",
  category_id: "1",
  is_available: true,
  image: imageFile, // File object from input
});
```

---

### 3. Settings

**Route:** `/restaurant/settings`

#### 3.1 Restaurant Profile

Update basic information:
- Restaurant name
- Description
- Contact email and phone
- Logo and banner images
- Cuisine types

```typescript
const updateProfile = useMutation({
  mutationFn: restaurantAPI.updateProfile,
});

updateProfile.mutate({
  name: "Updated Restaurant Name",
  description: "New description",
  phone_number: "+234-xxx-xxx-xxxx",
  cuisines: [1, 2, 3], // Cuisine IDs
});
```

#### 3.2 Business Settings

Configure operational details:
- Opening and closing times
- Delivery fee
- Minimum order value
- Average delivery time
- Restaurant active status
- Own riders settings

```typescript
updateProfile.mutate({
  opening_time: "09:00:00",
  closing_time: "22:00:00",
  delivery_fee: "2.50",
  min_order_value: "10.00",
  average_delivery_time_minutes: 30,
  is_active: true,
  own_riders: false,
});
```

#### 3.3 Staff Management

**Requires Manager Role**

Features:
- Add new staff members
- Edit staff information
- Change staff passwords
- Delete staff accounts
- Assign roles (Staff or Manager)

```typescript
// Add new staff member
const addStaff = useMutation({
  mutationFn: restaurantAPI.staff.add,
});

addStaff.mutate({
  email: "staff@restaurant.com",
  password: "secure_password",
  first_name: "John",
  last_name: "Doe",
  role: StaffRole.STAFF,
});

// Update staff member
const updateStaff = useMutation({
  mutationFn: ({ id, data }) => restaurantAPI.staff.update(id, data),
});

updateStaff.mutate({
  id: "staff_id",
  data: {
    first_name: "Jane",
    role: StaffRole.MANAGER,
  },
});
```

---

## API Integration

### API Client Configuration

The application uses a centralized Axios instance with interceptors:

```typescript
// src/lib/api.ts

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // CSRF cookies
});

// Request interceptor - adds auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('restaurant_auth_token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Response interceptor - handles 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/restaurant/login';
    }
    return Promise.reject(error);
  }
);
```

### API Modules

#### Authentication API

```typescript
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post('/users/sign-in/', {
      identifier: credentials.email,
      password: credentials.password,
      user_type: 'restaurant_staff',
      fcm_token: localStorage.getItem('fcm_token'),
    });
    return response.data;
  },

  logout: async () => {
    await api.post('/restaurants/auth/logout/');
  },
};
```

#### Restaurant API

```typescript
export const restaurantAPI = {
  getProfile: async () => {
    const restaurantId = getRestaurantId();
    const response = await api.get(`/restaurants/${restaurantId}/`);
    return response.data;
  },

  updateProfile: async (data: RestaurantProfileForm) => {
    const restaurantId = getRestaurantId();
    const response = await api.patch(`/restaurants/${restaurantId}/`, data);
    return response.data;
  },

  uploadLogo: async (file: File) => {
    const restaurantId = getRestaurantId();
    const formData = new FormData();
    formData.append('logo', file);
    const response = await api.patch(`/restaurants/${restaurantId}/`, formData);
    return response.data;
  },
};
```

#### Orders API

```typescript
export const ordersAPI = {
  getOrders: async (filters?: OrderFilters) => {
    const restaurantId = getRestaurantId();
    const params = new URLSearchParams(filters);
    const response = await api.get(`/restaurants/${restaurantId}/orders/?${params}`);
    return response.data;
  },

  updateOrderStatus: async (id: number, status: OrderStatus) => {
    const restaurantId = getRestaurantId();
    const response = await api.patch(`/restaurants/${restaurantId}/orders/${id}/`, { status });
    return response.data;
  },
};
```

#### Menu API

```typescript
export const menuAPI = {
  // Consolidated endpoint
  getMenuData: async () => {
    const restaurantId = getRestaurantId();
    const response = await api.get(`/restaurants/${restaurantId}/menu/`);
    return response.data;
  },

  createMenuItem: async (data: MenuItemData) => {
    const restaurantId = getRestaurantId();
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    const response = await api.post(`/restaurants/${restaurantId}/menu/items/`, formData);
    return response.data;
  },

  updateMenuItem: async (id: number, data: Partial<MenuItemData>) => {
    const restaurantId = getRestaurantId();
    const response = await api.put(`/restaurants/${restaurantId}/menu/items/${id}/`, data);
    return response.data;
  },

  deleteMenuItem: async (id: number) => {
    const restaurantId = getRestaurantId();
    await api.delete(`/restaurants/${restaurantId}/menu/items/${id}/`);
  },
};
```

### Helper Function: getRestaurantId()

```typescript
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
```

---

## State Management

### React Query Configuration

```typescript
// src/app/restaurant/providers.tsx

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      refetchOnWindowFocus: true,
      retry: 1,
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

### Query Keys

Consistent query key patterns:

```typescript
// Orders
["orders"]                                    // All orders
["orders", status, search, date]              // Filtered orders
["orders", orderId]                           // Single order

// Menu
["menu-data"]                                 // Consolidated menu data
["menu-items"]                                // Menu items only
["menu-categories"]                           // Categories only

// Restaurant
["restaurant-profile"]                        // Restaurant profile
["staff"]                                     // Staff members
["cuisines"]                                  // Available cuisines
```

### Query Usage Examples

```typescript
// Fetch with automatic refetch
const { data: orders, isLoading, error } = useQuery({
  queryKey: ["orders", selectedStatus],
  queryFn: () => ordersAPI.getOrders({ status: selectedStatus }),
});

// Mutation with optimistic update
const updateOrder = useMutation({
  mutationFn: ({ id, status }) => ordersAPI.updateOrderStatus(id, status),
  onMutate: async ({ id, status }) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ["orders"] });
    
    // Snapshot previous value
    const previousOrders = queryClient.getQueryData(["orders"]);
    
    // Optimistically update
    queryClient.setQueryData(["orders"], (old: Order[]) => 
      old.map(order => order.id === id ? { ...order, status } : order)
    );
    
    return { previousOrders };
  },
  onError: (err, variables, context) => {
    // Rollback on error
    queryClient.setQueryData(["orders"], context?.previousOrders);
  },
  onSettled: () => {
    // Refetch after mutation
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  },
});
```

---

## Real-time Updates

### Dual Strategy Architecture

The application uses two strategies for real-time updates:

1. **Primary:** Firebase Cloud Messaging (FCM)
2. **Fallback:** Auto-reload on inactivity

### Firebase Cloud Messaging (FCM)

#### Setup

```typescript
// src/lib/firebase.ts

import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const requestPermissionAndGetToken = async (): Promise<string | null> => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
      });
      return token;
    }
    return null;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
```

#### Hook: useFirebaseNotifications

```typescript
// src/hooks/useFirebaseNotifications.ts

export const useFirebaseNotifications = (options = {}) => {
  const [token, setToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<NotificationPayload | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const { onOrdersRefresh } = options;

  // Check if FCM is supported
  useEffect(() => {
    setIsSupported(
      'serviceWorker' in navigator &&
      'PushManager' in window &&
      'Notification' in window
    );
  }, []);

  // Request permission and get token
  const requestPermission = async () => {
    if (!isSupported) return;
    
    const fcmToken = await requestPermissionAndGetToken();
    if (fcmToken) {
      setToken(fcmToken);
      localStorage.setItem('fcm_token', fcmToken);
      
      // Send to backend
      await notificationsAPI.sendFCMToken(fcmToken, {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        deviceType: 'desktop',
      });
    }
  };

  // Listen for foreground messages
  useEffect(() => {
    if (!isSupported) return;

    const unsubscribe = onMessageListener().then((payload) => {
      setNotification(payload);
      onOrdersRefresh?.(); // Trigger orders refresh
    });

    return () => unsubscribe;
  }, [isSupported, onOrdersRefresh]);

  return {
    token,
    notification,
    requestPermission,
    clearNotification: () => setNotification(null),
    isSupported,
  };
};
```

#### Service Worker

```javascript
// public/firebase-messaging-sw.js

importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "your_api_key",
  authDomain: "your_auth_domain",
  projectId: "your_project_id",
  storageBucket: "your_storage_bucket",
  messagingSenderId: "your_sender_id",
  appId: "your_app_id",
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('Background message received:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/images/GbeWa.png',
    badge: '/images/badge-icon.png',
    data: payload.data,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
```

### Auto-reload Fallback

When FCM is unavailable (unsupported browser, denied permission, etc.), the app falls back to auto-reload:

```typescript
// src/hooks/useAutoReload.ts

export function useAutoReload({
  timeout = 20000, // 20 seconds
  enabled = true,
  fcmToken,
  fcmSupported = true,
  serviceWorkerReady = true,
} = {}) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Only enable if FCM is not working
  const shouldAutoReload = enabled && !(fcmSupported && fcmToken && serviceWorkerReady);

  const resetTimer = useCallback(() => {
    if (!shouldAutoReload) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      console.log('Auto-reloading page (FCM fallback)...');
      window.location.reload();
    }, timeout);
  }, [shouldAutoReload, timeout]);

  useEffect(() => {
    if (!shouldAutoReload) return;

    const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
    activityEvents.forEach(event => {
      document.addEventListener(event, resetTimer, true);
    });

    resetTimer();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      activityEvents.forEach(event => {
        document.removeEventListener(event, resetTimer, true);
      });
    };
  }, [shouldAutoReload, resetTimer]);
}
```

### Notification Manager

```typescript
// src/components/restaurant/NotificationManager.tsx

export default function NotificationManager({ children }) {
  const queryClient = useQueryClient();
  
  const { notification, clearNotification } = useFirebaseNotifications({
    onOrdersRefresh: () => {
      console.log('🔄 FCM triggered orders refresh');
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  });

  return (
    <>
      {children}
      <NotificationToast
        notification={notification}
        onClear={clearNotification}
      />
    </>
  );
}
```

---

## Authentication & Authorization

### Login Flow

```
1. User enters email and password
2. Frontend sends POST to /users/sign-in/
   - Includes FCM token if available
   - Includes device info
3. Backend validates and returns AuthResponse
4. Frontend stores:
   - restaurant_auth_token (for API calls)
   - restaurant_user_data (user info + restaurant ID)
   - fcm_token (if not already stored)
5. Redirect to /restaurant/orders
```

### Token Storage

```typescript
// After successful login
localStorage.setItem('restaurant_auth_token', data.auth_token);
localStorage.setItem('restaurant_user_data', JSON.stringify({
  id: data.user_id,
  email: data.email,
  first_name: data.first_name,
  last_name: data.last_name,
  staff_details: {
    restaurant: data.staff_details.restaurant,
    role: data.staff_details.role,
  },
}));
```

### Auth Check

```typescript
// In RestaurantLayout.tsx
useEffect(() => {
  const token = localStorage.getItem('restaurant_auth_token');
  const userDataStr = localStorage.getItem('restaurant_user_data');
  
  if (token && userDataStr) {
    try {
      const userData = JSON.parse(userDataStr);
      setUserData(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error parsing user data:', error);
      router.push('/restaurant/login');
    }
  } else {
    router.push('/restaurant/login');
  }
}, [router]);
```

### Role-based Authorization

```typescript
// src/lib/utils.ts

export const isManager = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userDataStr = localStorage.getItem('restaurant_user_data');
  if (!userDataStr) return false;
  
  try {
    const userData = JSON.parse(userDataStr);
    return userData.staff_details?.role === 'manager';
  } catch {
    return false;
  }
};

// Usage in components
const isManagerRole = isManager();

// Conditional rendering
{isManagerRole && (
  <Link href="/restaurant/settings">Settings</Link>
)}

// Route protection
if (!isManagerRole) {
  return <div>Access denied. Manager role required.</div>;
}
```

### Logout Flow

```typescript
const handleLogout = async () => {
  const fcmToken = localStorage.getItem('fcm_token');
  
  try {
    // Remove FCM token from backend
    if (fcmToken) {
      await notificationsAPI.removeFCMToken(fcmToken);
    }
  } catch (error) {
    console.error('Error removing FCM token:', error);
  }
  
  // Clear all local storage
  localStorage.removeItem('restaurant_auth_token');
  localStorage.removeItem('restaurant_user_data');
  localStorage.removeItem('fcm_token');
  
  // Redirect to login
  router.push('/restaurant/login');
};
```

---

## Component Reference

### RestaurantLayout

**Purpose:** Main layout wrapper for all restaurant pages

**Props:**
```typescript
interface RestaurantLayoutProps {
  children: React.ReactNode;
}
```

**Features:**
- Responsive sidebar navigation
- Mobile menu overlay
- Auth verification
- User info display
- Logout functionality

**Usage:**
```tsx
<RestaurantLayout>
  <YourPageContent />
</RestaurantLayout>
```

### OrderManagement

**Purpose:** Complete order management interface

**Features:**
- Real-time order list
- Status filtering
- Search and date filters
- Order detail modal
- Status update actions

**Key Functions:**
```typescript
handleStatusUpdate(orderId: number, newStatus: OrderStatus): void
handleViewDetails(order: Order): void
```

### MenuManagement

**Purpose:** Four-tab menu management system

**Tabs:**
1. Menu Items
2. Categories
3. Item Options
4. Option Choices

**Data Flow:**
```typescript
const { data: menuData } = useQuery({
  queryKey: ["menu-data"],
  queryFn: menuAPI.getMenuData,
});
```

### Settings

**Purpose:** Restaurant settings and staff management

**Sections:**
- Restaurant Profile
- Business Settings
- Staff Management (managers only)

**Key Mutations:**
```typescript
updateProfileMutation: UseMutationResult
uploadLogoMutation: UseMutationResult
uploadBannerMutation: UseMutationResult
```

### NotificationManager

**Purpose:** Handle FCM notifications and display toasts

**Props:**
```typescript
interface NotificationManagerProps {
  children: React.ReactNode;
}
```

**Integration:**
```tsx
<NotificationManager>
  <RestaurantLayout>
    <PageContent />
  </RestaurantLayout>
</NotificationManager>
```

---

## Deployment

### Build Configuration

```json
// package.json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

### Environment Variables

Ensure all required variables are set in production:

```bash
# Vercel/Netlify
NEXT_PUBLIC_API_URL=https://api.amalgbewa.com/api
NEXT_PUBLIC_FIREBASE_API_KEY=...
# ... all other Firebase vars
```

### Production Checklist

- [ ] Environment variables configured
- [ ] Firebase project set up
- [ ] Service worker registered
- [ ] API endpoints verified
- [ ] HTTPS enabled
- [ ] Error logging configured
- [ ] Performance monitoring enabled

### Docker Deployment

```dockerfile
# Dockerfile.nextjs
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

---

## Troubleshooting

### Common Issues

#### 1. FCM Not Working

**Symptoms:**
- No notifications received
- Token not generated
- Console errors about service worker

**Solutions:**
```typescript
// Check browser support
if (!('serviceWorker' in navigator)) {
  console.error('Service workers not supported');
}

// Check permission
if (Notification.permission !== 'granted') {
  console.error('Notification permission not granted');
}

// Check token
const token = localStorage.getItem('fcm_token');
console.log('FCM Token:', token);

// Verify service worker registration
navigator.serviceWorker.getRegistrations().then(registrations => {
  console.log('Service workers:', registrations);
});
```

#### 2. 401 Unauthorized Errors

**Symptoms:**
- Redirected to login unexpectedly
- API calls failing

**Solutions:**
```typescript
// Verify token exists
const token = localStorage.getItem('restaurant_auth_token');
console.log('Auth token:', token ? 'Present' : 'Missing');

// Check token format
if (token && !token.startsWith('Token ')) {
  console.error('Invalid token format');
}

// Verify restaurant ID
const userData = JSON.parse(localStorage.getItem('restaurant_user_data'));
console.log('Restaurant ID:', userData?.staff_details?.restaurant);
```

#### 3. Query Not Updating

**Symptoms:**
- UI not refreshing after mutation
- Stale data displayed

**Solutions:**
```typescript
// Manual invalidation
queryClient.invalidateQueries({ queryKey: ["orders"] });

// Force refetch
queryClient.refetchQueries({ queryKey: ["orders"] });

// Reset query
queryClient.resetQueries({ queryKey: ["orders"] });

// Check React Query Devtools
// Enable in providers.tsx
<ReactQueryDevtools initialIsOpen={true} />
```

#### 4. Image Upload Failing

**Symptoms:**
- 413 Payload Too Large
- Image not displaying after upload

**Solutions:**
```typescript
// Check file size
const maxSize = 5 * 1024 * 1024; // 5MB
if (file.size > maxSize) {
  alert('File too large. Max size: 5MB');
  return;
}

// Check file type
const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
if (!allowedTypes.includes(file.type)) {
  alert('Invalid file type');
  return;
}

// Compress image before upload
import imageCompression from 'browser-image-compression';

const compressedFile = await imageCompression(file, {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
});
```

#### 5. Menu Items Not Displaying

**Symptoms:**
- Empty menu list
- Categories not loading

**Solutions:**
```typescript
// Check API response
const response = await menuAPI.getMenuData();
console.log('Menu data:', response);

// Verify data structure
console.log('Items:', response.items);
console.log('Categories:', response.categories);

// Check for errors
const { data, error } = useQuery({
  queryKey: ["menu-data"],
  queryFn: menuAPI.getMenuData,
});

if (error) {
  console.error('Menu fetch error:', error);
}
```

### Debug Mode

Enable comprehensive logging:

```typescript
// Add to .env.local
NEXT_PUBLIC_DEBUG=true

// In code
if (process.env.NEXT_PUBLIC_DEBUG === 'true') {
  console.log('Debug info:', {
    user: localStorage.getItem('restaurant_user_data'),
    token: localStorage.getItem('restaurant_auth_token'),
    fcmToken: localStorage.getItem('fcm_token'),
  });
}
```

### Browser Console Commands

Useful for debugging:

```javascript
// Clear all storage
localStorage.clear();
sessionStorage.clear();

// Check auth
JSON.parse(localStorage.getItem('restaurant_user_data'))

// Force logout
localStorage.removeItem('restaurant_auth_token');
window.location.href = '/restaurant/login';

// Check service worker
navigator.serviceWorker.getRegistrations().then(r => console.log(r));

// Request FCM permission
Notification.requestPermission().then(p => console.log(p));
```

---

## Appendix

### A. Type Definitions

See [src/types/restaurant.ts](../src/types/restaurant.ts) for complete type definitions.

### B. API Endpoints

See backend API documentation for complete endpoint reference.

### C. Order Status Reference

See [ORDER_STATUS_UPDATE_SUMMARY.md](../ORDER_STATUS_UPDATE_SUMMARY.md) for detailed status flow.

### D. Contributing

When adding new features:

1. Update TypeScript types in `src/types/restaurant.ts`
2. Add API functions to `src/lib/api.ts`
3. Create React Query hooks with proper query keys
4. Add components in appropriate directory
5. Update this documentation
6. Add JSDoc comments to functions
7. Test on multiple browsers

---

## Support

For technical support:
- **Email:** support@amalgbewa.com
- **Documentation:** https://docs.amalgbewa.com
- **GitHub:** https://github.com/AMuh2020/delivery_app_website

---

*Last updated: February 10, 2026*
