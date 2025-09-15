"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { requestPermissionAndGetToken, onMessageListener } from "@/lib/firebase";
import { notificationsAPI } from "@/lib/api";

interface NotificationPayload {
  notification?: {
    title?: string;
    body?: string;
    icon?: string;
  };
  data?: {
    orderId?: string;
    type?: string;
    status?: string;
    url?: string;
  };
}

interface UseFirebaseNotificationsReturn {
  token: string | null;
  notification: NotificationPayload | null;
  requestPermission: () => Promise<void>;
  clearNotification: () => void;
  removeToken: () => Promise<void>;
  isSupported: boolean;
  shouldShowPermissionPrompt: boolean;
  serviceWorkerReady: boolean;
  isOnOrdersPage: boolean;
}

interface UseFirebaseNotificationsOptions {
  onOrdersRefresh?: () => void;
}

export const useFirebaseNotifications = (
  options: UseFirebaseNotificationsOptions = {}
): UseFirebaseNotificationsReturn => {
  const [token, setToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<NotificationPayload | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const [serviceWorkerReady, setServiceWorkerReady] = useState(false);
  
  const pathname = usePathname();
  const { onOrdersRefresh } = options;

  // Check if FCM is supported and load existing token
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSupported(
        "serviceWorker" in navigator &&
        "PushManager" in window &&
        "Notification" in window
      );

      // Load existing FCM token from localStorage
      const storedToken = localStorage.getItem('fcm_token');
      if (storedToken) {
        setToken(storedToken);
        console.log("Loaded existing FCM token from localStorage:", storedToken);
      }
    }
  }, []);

  // Request permission and get token
  const requestPermission = useCallback(async () => {
    if (!isSupported) {
      console.log("FCM is not supported in this browser");
      return;
    }

    // Check if we already have permission and a stored token
    if (Notification.permission === "granted" && token) {
      console.log("Already have permission and token:", token);
      return;
    }

    try {
      const fcmToken = await requestPermissionAndGetToken();
      if (fcmToken) {
        setToken(fcmToken);
        // Store token in localStorage
        localStorage.setItem('fcm_token', fcmToken);
        console.log("FCM Token obtained and stored:", fcmToken);
        
        // Detect device type
        const getDeviceType = (): 'mobile' | 'desktop' | 'tablet' => {
          const userAgent = navigator.userAgent.toLowerCase();
          if (/mobile|android|iphone|ipad|tablet/.test(userAgent)) {
            if (/ipad|tablet/.test(userAgent)) return 'tablet';
            return 'mobile';
          }
          return 'desktop';
        };

        // Send token to backend with user details
        try {
          await notificationsAPI.sendFCMToken(fcmToken, {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            deviceType: getDeviceType(),
          });
          console.log("FCM token successfully sent to backend");
        } catch (error) {
          console.error("Error sending FCM token to backend:", error);
          // Don't prevent the token from being set even if backend fails
        }
      }
    } catch (error) {
      console.error("Error getting FCM token:", error);
    }
  }, [isSupported, token]);

  // Listen for foreground messages
  useEffect(() => {
    if (!isSupported) return;

    console.log("Setting up FCM message listener");
    
    // Set up the message listener with callback
    const unsubscribe = onMessageListener((payload: NotificationPayload) => {
      console.log("Received foreground message:", payload);
      setNotification(payload);
      
      // Check if we're on the orders page
      const isOnOrdersPage = pathname === '/restaurant/orders';
      
      if (isOnOrdersPage) {
        // If on orders page, refresh orders data
        console.log("On orders page - refreshing orders data");
        onOrdersRefresh?.();
      }
      
      // Always show browser notification for all pages
      if (Notification.permission === "granted") {
        new Notification(
          payload.notification?.title || "New Order Update",
          {
            body: payload.notification?.body || "You have a new order update",
            icon: payload.notification?.icon || "/images/GbeWa.png",
            tag: "order-notification",
            data: payload.data
          }
        );
      }
    });

    // Cleanup function
    return () => {
      console.log("Cleaning up FCM message listener");
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, [isSupported, pathname, onOrdersRefresh]);

  // Register service worker and track readiness
  useEffect(() => {
    if (!isSupported) return;

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then((registration) => {
          console.log("Service Worker registration successful:", registration);
          setServiceWorkerReady(true);
        })
        .catch((err) => {
          console.log("Service Worker registration failed:", err);
          setServiceWorkerReady(false);
        });
    }
  }, [isSupported]);

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // Check if we should show the permission prompt
  const shouldShowPermissionPrompt = 
    isSupported && 
    !token && 
    Notification.permission !== "granted" && 
    Notification.permission !== "denied";

  // Check if we're currently on the orders page
  const isOnOrdersPage = pathname === '/restaurant/orders';

  // Remove FCM token from backend (useful for logout)
  const removeToken = useCallback(async () => {
    if (!token) {
      console.log("No token to remove");
      return;
    }

    try {
      await notificationsAPI.removeFCMToken(token);
      console.log("FCM token successfully removed from backend");
      setToken(null);
      // Remove token from localStorage
      localStorage.removeItem('fcm_token');
    } catch (error) {
      console.error("Error removing FCM token from backend:", error);
    }
  }, [token]);

  return {
    token,
    notification,
    requestPermission,
    clearNotification,
    removeToken,
    isSupported,
    shouldShowPermissionPrompt,
    serviceWorkerReady,
    isOnOrdersPage,
  };
};
