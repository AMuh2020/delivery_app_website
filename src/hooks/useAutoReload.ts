"use client";

import { useEffect, useRef, useCallback } from 'react';

interface UseAutoReloadOptions {
  /** Inactivity timeout in milliseconds (default: 10000ms = 10 seconds) */
  timeout?: number;
  /** Whether auto-reload is enabled (default: true) */
  enabled?: boolean;
  /** Callback before reload (optional) */
  onBeforeReload?: () => void;
  /** FCM token - if present, indicates FCM is working */
  fcmToken?: string | null;
  /** Whether FCM is supported in this browser */
  fcmSupported?: boolean;
  /** Whether service worker is registered and ready */
  serviceWorkerReady?: boolean;
}

/**
 * Auto-reload hook that reloads the page after a period of inactivity
 * Only reloads when FCM notifications aren't working as a fallback
 */
export function useAutoReload({
  timeout = 20000, // 20 seconds default
  enabled = true,
  onBeforeReload,
  fcmToken,
  fcmSupported = true,
  serviceWorkerReady = true,
}: UseAutoReloadOptions = {}) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  // Determine if FCM is working properly
  const isFCMWorking = fcmSupported && fcmToken && serviceWorkerReady;
  
  // Only enable auto-reload if FCM is not working
  const shouldAutoReload = enabled && !isFCMWorking;

  const resetTimer = useCallback(() => {
    if (!shouldAutoReload) return;

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Update last activity time
    lastActivityRef.current = Date.now();

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      console.log('Auto-reloading page due to inactivity (FCM fallback)...');
      onBeforeReload?.();
      window.location.reload();
    }, timeout);
  }, [shouldAutoReload, timeout, onBeforeReload]);

  useEffect(() => {
    if (!shouldAutoReload) {
      // Clear any existing timer when FCM is working
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      return;
    }

    // Events that indicate user activity
    const activityEvents = [
      'mousedown',
      'mousemove', 
      'keypress',
      'scroll',
      'touchstart',
      'click',
      'focus',
    ];

    // Add event listeners
    activityEvents.forEach(event => {
      document.addEventListener(event, resetTimer, true);
    });

    // Start the initial timer
    resetTimer();

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      activityEvents.forEach(event => {
        document.removeEventListener(event, resetTimer, true);
      });
    };
  }, [shouldAutoReload, resetTimer]);

  // Return current status and manual controls
  return {
    lastActivity: lastActivityRef.current,
    resetTimer,
    isEnabled: shouldAutoReload,
    isFCMWorking,
    shouldAutoReload,
  };
}
