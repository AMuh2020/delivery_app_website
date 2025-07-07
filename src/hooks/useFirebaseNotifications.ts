"use client";

import { useState, useEffect, useCallback } from "react";
import { requestPermissionAndGetToken, onMessageListener } from "@/lib/firebase";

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
  isSupported: boolean;
}

export const useFirebaseNotifications = (): UseFirebaseNotificationsReturn => {
  const [token, setToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<NotificationPayload | null>(null);
  const [isSupported, setIsSupported] = useState(false);

  // Check if FCM is supported
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSupported(
        "serviceWorker" in navigator &&
        "PushManager" in window &&
        "Notification" in window
      );
    }
  }, []);

  // Request permission and get token
  const requestPermission = useCallback(async () => {
    if (!isSupported) {
      console.log("FCM is not supported in this browser");
      return;
    }

    try {
      const fcmToken = await requestPermissionAndGetToken();
      if (fcmToken) {
        setToken(fcmToken);
        // You can send this token to your backend to associate with the restaurant
        console.log("FCM Token:", fcmToken);
        
        // TODO: Send token to your backend
        // await sendTokenToBackend(fcmToken);
      }
    } catch (error) {
      console.error("Error getting FCM token:", error);
    }
  }, [isSupported]);

  // Listen for foreground messages
  useEffect(() => {
    if (!isSupported) return;

    const unsubscribe = onMessageListener()
      .then((payload: any) => {
        console.log("Received foreground message:", payload);
        setNotification(payload);
        
        // Show browser notification if permission is granted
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
      })
      .catch((err) => console.log("Failed to receive foreground message:", err));

    return () => {
      // Cleanup if needed
    };
  }, [isSupported]);

  // Register service worker
  useEffect(() => {
    if (!isSupported) return;

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then((registration) => {
          console.log("Service Worker registration successful:", registration);
        })
        .catch((err) => {
          console.log("Service Worker registration failed:", err);
        });
    }
  }, [isSupported]);

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  return {
    token,
    notification,
    requestPermission,
    clearNotification,
    isSupported,
  };
};
