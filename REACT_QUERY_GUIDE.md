# React Query Implementation Guide

## 📖 Overview

This documentation explains how React Query (TanStack Query) is implemented and used throughout the Gbewa restaurant dashboard system. React Query is a powerful data fetching and state management library that provides caching, synchronization, and background updates for server state.

## 🏗️ Architecture Overview

### Setup Structure
```
src/
├── components/providers/
│   └── RestaurantQueryProvider.tsx    # Query client setup
├── lib/
│   └── api.ts                        # API service layer
├── types/
│   └── restaurant.ts                 # TypeScript interfaces
└── components/restaurant/            # Components using queries
```

## 🔧 Configuration & Setup

### 1. Query Client Provider (`RestaurantQueryProvider.tsx`)

```tsx
"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

// Create a client with default options
const createQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Stale time - how long data is considered fresh
        staleTime: 1000 * 60 * 5, // 5 minutes
        // Cache time - how long data stays in cache after becoming stale
        gcTime: 1000 * 60 * 10, // 10 minutes
        // Retry failed requests
        retry: 3,
        // Retry delay with exponential backoff
        retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
        // Refetch on window focus
        refetchOnWindowFocus: true,
        // Refetch on mount if stale
        refetchOnMount: true,
      },
      mutations: {
        // Retry failed mutations
        retry: 1,
        // Retry delay for mutations
        retryDelay: 1000,
      },
    },
  });
};
```

**Key Configuration Options Explained:**

- **`staleTime`**: How long data is considered "fresh" and won't trigger a refetch
- **`gcTime`**: How long unused data stays in cache (formerly `cacheTime`)
- **`retry`**: Number of automatic retries on failed requests
- **`retryDelay`**: Exponential backoff for retry attempts
- **`refetchOnWindowFocus`**: Automatically refetch when user returns to tab
- **`refetchOnMount`**: Refetch stale data when component mounts

### 2. Provider Wrapper Pattern

The provider is used in two ways:

**For Dashboard Pages (via Layout):**
```tsx
// src/app/restaurant/layout.tsx - All dashboard pages get the provider
<RestaurantQueryProvider>
  <RestaurantLayout>
    {children}
  </RestaurantLayout>
</RestaurantQueryProvider>
```

**For Standalone Pages (like Login):**
```tsx
// src/app/restaurant/login/page.tsx
<RestaurantQueryProvider>
  <RestaurantLogin />
</RestaurantQueryProvider>
```

## 📡 API Service Layer

### 3. API Organization (`lib/api.ts`)

The API is organized into logical modules:

```tsx
// Base axios configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Authentication API
export const authAPI = {
  login: async (credentials) => { /* ... */ },
  logout: async () => { /* ... */ },
};

// Menu Management API
export const menuAPI = {
  getMenuItems: async () => { /* ... */ },
  createMenuItem: async (data) => { /* ... */ },
  updateMenuItem: async (id, data) => { /* ... */ },
  deleteMenuItem: async (id) => { /* ... */ },
  getCategories: async () => { /* ... */ },
};

// Orders API
export const ordersAPI = {
  getOrders: async (filters) => { /* ... */ },
  getOrder: async (id) => { /* ... */ },
  updateOrderStatus: async (id, status) => { /* ... */ },
};
```

**Key Features:**
- **Modular organization** by feature area
- **Consistent error handling** with interceptors
- **Automatic token injection** for authenticated requests
- **TypeScript interfaces** for all API calls

## 🔍 Data Fetching Patterns

### 4. Using `useQuery` for Data Fetching

**Basic Usage:**
```tsx
const { data: menuItems, isLoading, error } = useQuery({
  queryKey: ["menu-items"],
  queryFn: menuAPI.getMenuItems,
});
```

**With Parameters:**
```tsx
const { data: orders } = useQuery({
  queryKey: ["orders", selectedStatus, searchQuery, dateFilter],
  queryFn: () => ordersAPI.getOrders({
    status: selectedStatus === "all" ? undefined : selectedStatus,
    date_from: dateFilter || undefined,
  }),
});
```

**Query Key Strategy:**
- Use **descriptive arrays** for query keys
- Include **parameters** that affect the data
- Enables **automatic cache invalidation** when params change

### 5. Real Examples from the Dashboard

**Menu Management:**
```tsx
// Fetch menu items
const { data: menuItems = [], isLoading: isLoadingItems } = useQuery({
  queryKey: ["menu-items"],
  queryFn: menuAPI.getMenuItems,
});

// Fetch categories
const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
  queryKey: ["menu-categories"],
  queryFn: menuAPI.getCategories,
});
```

**Order Management with Filters:**
```tsx
const { data: ordersData, isLoading } = useQuery({
  queryKey: ["orders", selectedStatus, searchQuery, dateFilter],
  queryFn: () => ordersAPI.getOrders({
    status: selectedStatus === "all" ? undefined : selectedStatus,
    date_from: dateFilter || undefined,
  }),
});
```

**Analytics with Period Selection:**
```tsx
const { data: analytics, isLoading } = useQuery({
  queryKey: ["analytics", selectedPeriod],
  queryFn: () => analyticsAPI.getRevenueAnalytics(selectedPeriod),
});
```

## ✏️ Data Mutations

### 6. Using `useMutation` for Data Updates

**Basic Mutation Pattern:**
```tsx
const queryClient = useQueryClient();

const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    // Invalidate related queries to refetch fresh data
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
    // Close modal, reset form, etc.
    setIsAddDialogOpen(false);
    resetForm();
  },
  onError: (error) => {
    // Handle errors
    console.error('Failed to create item:', error);
  },
});
```

**Optimistic Updates Example:**
```tsx
const toggleAvailabilityMutation = useMutation({
  mutationFn: ({ id, is_available }) =>
    menuAPI.updateMenuItem(id, { is_available }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
  },
});

// Usage in component
const handleToggleAvailability = (id, currentStatus) => {
  toggleAvailabilityMutation.mutate({ 
    id, 
    is_available: !currentStatus 
  });
};
```

## 🔄 Cache Management

### 7. Query Invalidation Strategies

**Invalidate Specific Queries:**
```tsx
// After creating a menu item
queryClient.invalidateQueries({ queryKey: ["menu-items"] });

// After updating an order
queryClient.invalidateQueries({ queryKey: ["orders"] });
queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
```

**Invalidate Multiple Related Queries:**
```tsx
// After major changes that affect multiple areas
queryClient.invalidateQueries({ queryKey: ["menu"] });  // Matches all menu-* queries
queryClient.invalidateQueries({ queryKey: ["analytics"] });
```

### 8. Background Refetching

React Query automatically refetches data in these scenarios:

1. **Window Focus**: When user returns to the tab
2. **Component Mount**: When component mounts with stale data
3. **Network Reconnect**: When internet connection is restored
4. **Interval Refetching**: Can be configured for real-time data

```tsx
// Enable interval refetching for real-time data
const { data: orders } = useQuery({
  queryKey: ["orders"],
  queryFn: ordersAPI.getOrders,
  refetchInterval: 30000, // Refetch every 30 seconds
  refetchIntervalInBackground: true, // Continue even when tab not active
});
```

## 🎯 Advanced Patterns

### 9. Dependent Queries

```tsx
// First fetch restaurant profile
const { data: profile } = useQuery({
  queryKey: ["restaurant-profile"],
  queryFn: restaurantAPI.getProfile,
});

// Then fetch menu items only if restaurant ID is available
const { data: menuItems } = useQuery({
  queryKey: ["menu-items", profile?.id],
  queryFn: () => menuAPI.getMenuItems(profile.id),
  enabled: !!profile?.id, // Only run if profile.id exists
});
```

### 10. Error Handling Patterns

**Global Error Handling (in API interceptor):**
```tsx
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle authentication errors globally
      localStorage.removeItem('restaurant_token');
      window.location.href = '/restaurant/login';
    }
    return Promise.reject(error);
  }
);
```

**Component-Level Error Handling:**
```tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["menu-items"],
  queryFn: menuAPI.getMenuItems,
});

if (error) {
  return <div>Error loading menu items: {error.message}</div>;
}
```

## 🔄 Real-time Updates Setup

### 11. WebSocket Integration (Ready for Implementation)

```tsx
// Future WebSocket integration pattern
useEffect(() => {
  const socket = io(WEBSOCKET_URL);
  
  socket.on('new_order', (orderData) => {
    // Invalidate orders query to show new order
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    
    // Or optimistically add to cache
    queryClient.setQueryData(["orders"], (oldData) => {
      return {
        ...oldData,
        results: [orderData, ...oldData.results],
      };
    });
  });
  
  return () => socket.disconnect();
}, [queryClient]);
```

### 12. Push Notifications Integration

```tsx
// Firebase Cloud Messaging integration
useEffect(() => {
  messaging.onMessage((payload) => {
    // Refresh relevant data when notification received
    if (payload.data.type === 'new_order') {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}, [queryClient]);
```

## 🛠️ Development Tools

### 13. React Query DevTools

```tsx
// Enabled in development for debugging
{process.env.NODE_ENV === 'development' && (
  <ReactQueryDevtools 
    initialIsOpen={false} 
    position="bottom-right"
  />
)}
```

**DevTools Features:**
- **Query Inspector**: View all active queries and their state
- **Cache Explorer**: Examine cached data
- **Query Timeline**: See query lifecycle events
- **Network Indicators**: Monitor background refetches

## 📊 Performance Benefits

### 14. Why React Query Improves Performance

1. **Automatic Caching**: Reduces redundant API calls
2. **Background Updates**: Keeps data fresh without blocking UI
3. **Request Deduplication**: Multiple components requesting same data = single API call
4. **Stale-While-Revalidate**: Shows cached data instantly, updates in background
5. **Pagination Support**: Efficient handling of large datasets
6. **Offline Support**: Works with cached data when offline

### 15. Memory Management

React Query automatically:
- **Garbage collects** unused queries after `gcTime`
- **Deduplicates** identical requests
- **Cancels** in-flight requests when components unmount
- **Manages** query subscriptions efficiently

## 🚀 Best Practices

### 16. Query Key Conventions

```tsx
// ✅ Good: Hierarchical and descriptive
["restaurant", "menu", "items"]
["restaurant", "orders", { status: "pending", date: "2025-01-01" }]
["restaurant", "analytics", { period: "7d" }]

// ❌ Avoid: Generic or flat keys
["data"]
["items"]
["stuff"]
```

### 17. Error Boundaries

```tsx
// Wrap components with error boundaries for better UX
<ErrorBoundary fallback={<ErrorFallback />}>
  <RestaurantQueryProvider>
    <MenuManagement />
  </RestaurantQueryProvider>
</ErrorBoundary>
```

### 18. Loading States

```tsx
// Provide meaningful loading states
if (isLoading) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-gray-500">Loading menu items...</div>
    </div>
  );
}
```

## 🎯 Summary

React Query in the Gbewa restaurant dashboard provides:

1. **🚀 Performance**: Automatic caching and background updates
2. **🔄 Real-time Feel**: Background refetching keeps data fresh
3. **🛡️ Reliability**: Automatic retries and error handling
4. **🎨 Better UX**: Loading states and optimistic updates
5. **🧩 Scalability**: Easy to add new queries and mutations
6. **🔧 Developer Experience**: Excellent DevTools and TypeScript support

The implementation follows React Query best practices and is ready for production use with real-time features, offline support, and optimal performance characteristics.

## 📚 Additional Resources

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [React Query Best Practices](https://tkdodo.eu/blog/practical-react-query)
- [Error Handling in React Query](https://tkdodo.eu/blog/react-query-error-handling)
- [Testing React Query](https://tkdodo.eu/blog/testing-react-query)
