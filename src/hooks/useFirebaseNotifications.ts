"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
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
}

export const useFirebaseNotifications = (): UseFirebaseNotificationsReturn => {
  const [token, setToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<NotificationPayload | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const [serviceWorkerReady, setServiceWorkerReady] = useState(false);
  
  const pathname = usePathname();
  const queryClient = useQueryClient();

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

    // Set up the message listener
    const setupMessageListener = async () => {
      try {
        const payload = await onMessageListener() as NotificationPayload;
        console.log("Received foreground message:", payload);
        setNotification(payload);
        
        // Check if we're on the orders page
        const isOnOrdersPage = pathname === '/restaurant/orders';
        
        if (isOnOrdersPage) {
          // If on orders page, refresh orders data instead of showing notification
          console.log("On orders page - refreshing orders data");
          queryClient.invalidateQueries({ queryKey: ["orders"] });
          queryClient.invalidateQueries({ queryKey: ["restaurant-orders"] });
        } else {
          // Show browser notification if permission is granted and not on orders page
          if (Notification.permission === "granted") {
            new Notification(
              payload.notification?.title || "New Order Update",
              {
                body: payload.notification?.body || "You have a new order update",
                icon: payload.notification?.icon || "/icon-192x192.png",
                tag: "order-notification",
                data: payload.data
              }
            );
          }
        }
      } catch (err) {
        console.log("Failed to receive foreground message:", err);
      }
    };

    setupMessageListener();
  }, [isSupported, pathname, queryClient]);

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
  };
};
