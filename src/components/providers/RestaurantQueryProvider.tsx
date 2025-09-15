"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState, useEffect } from 'react';
import { useAutoReload } from '@/hooks/useAutoReload';
import { useFirebaseNotifications } from '@/hooks/useFirebaseNotifications';
import NotificationToast from '@/components/ui/NotificationToast';

// Create a client with default options
const createQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Stale time - how long data is considered fresh
        staleTime: 1000 * 60 * 5, // 5 minutes
        // Cache time - how long data stays in cache after becoming stale
        gcTime: 1000 * 60 * 10, // 10 minutes (was cacheTime in v4)
        // Retry failed requests
        retry: 3,
        // Retry delay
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

interface RestaurantQueryProviderProps {
  children: React.ReactNode;
}

/**
 * React Query Provider for Restaurant Dashboard
 * Provides data fetching, caching, and synchronization for restaurant features
 */
export default function RestaurantQueryProvider({ 
  children 
}: RestaurantQueryProviderProps) {
  // Create query client instance - ensures client is created only once
  const [queryClient] = useState(() => createQueryClient());

  // Get FCM status for smart auto-reload
  const { 
    token: fcmToken, 
    isSupported, 
    serviceWorkerReady,
    notification,
    clearNotification,
    isOnOrdersPage
  } = useFirebaseNotifications({
    onOrdersRefresh: () => {
      console.log('🔄 FCM triggered orders refresh from MAIN RestaurantQueryProvider');
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["restaurant-orders"] });
      console.log('✅ Orders queries invalidated from MAIN provider');
    }
  });

  // Auto-reload page after 10 seconds of inactivity (only when FCM isn't working)
  const { shouldAutoReload, isFCMWorking } = useAutoReload({
    enabled: true,
    fcmToken,
    fcmSupported: isSupported,
    serviceWorkerReady,
    onBeforeReload: () => {
      console.log('Auto-reloading restaurant dashboard (FCM fallback)...');
      // Optional: Clear query cache before reload
      queryClient.clear();
    }
  });

  // Log FCM status for debugging
  useEffect(() => {
    console.log('FCM Status:', {
      token: fcmToken ? 'Present' : 'None',
      supported: isSupported,
      serviceWorkerReady,
      fcmWorking: isFCMWorking,
      autoReloadActive: shouldAutoReload
    });
  }, [fcmToken, isSupported, serviceWorkerReady, isFCMWorking, shouldAutoReload]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      
      {/* Notification Toast */}
      <NotificationToast
        notification={notification}
        isOnOrdersPage={isOnOrdersPage}
        onClear={clearNotification}
      />
      
      {/* Show React Query DevTools in development */}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

// Query keys for consistent cache management
export const QUERY_KEYS = {
  // Authentication
  AUTH: {
    USER: ['auth', 'user'],
    VERIFY: ['auth', 'verify'],
  },
  
  // Restaurant profile
  RESTAURANT: {
    PROFILE: ['restaurant', 'profile'],
    STATS: ['restaurant', 'stats'],
  },
  
  // Menu management
  MENU: {
    ITEMS: ['menu', 'items'],
    CATEGORIES: ['menu', 'categories'],
    ITEM: (id: number) => ['menu', 'item', id],
  },
  
  // Orders management
  ORDERS: {
    LIST: (filters?: Record<string, unknown>) => ['orders', 'list', filters],
    ITEM: (id: number) => ['orders', 'item', id],
    STATS: ['orders', 'stats'],
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: ['analytics', 'dashboard'],
    REVENUE: (period: string) => ['analytics', 'revenue', period],
    POPULAR_ITEMS: ['analytics', 'popular-items'],
  },
  
  // Notifications
  NOTIFICATIONS: {
    LIST: ['notifications', 'list'],
    UNREAD_COUNT: ['notifications', 'unread-count'],
  },
} as const;

// Common query options
export const QUERY_OPTIONS = {
  // Orders that update frequently
  REALTIME: {
    refetchInterval: 30000, // 30 seconds
    staleTime: 1000 * 30, // 30 seconds
  },
  
  // Static data that rarely changes
  STATIC: {
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  },
  
  // User preferences and settings
  SETTINGS: {
    staleTime: 1000 * 60 * 10, // 10 minutes
    gcTime: 1000 * 60 * 30, // 30 minutes
  },
} as const;
