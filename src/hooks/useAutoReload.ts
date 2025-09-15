"use client";

import { useEffect, useRef, useCallback } from 'react';

interface UseAutoReloadOptions {
  /** Inactivity timeout in milliseconds (default: 10000ms = 10 seconds) */
  timeout?: number;
  /** Whether auto-reload is enabled (default: true) */
  enabled?: boolean;
  /** Callback before reload (optional) */
  onBeforeReload?: () => void;
}

/**
 * Auto-reload hook that reloads the page after a period of inactivity
 * Useful as a fallback when real-time notifications aren't working
 */
export function useAutoReload({
  timeout = 20000, // 20 seconds default
  enabled = true,
  onBeforeReload,
}: UseAutoReloadOptions = {}) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimer = useCallback(() => {
    if (!enabled) return;

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Update last activity time
    lastActivityRef.current = Date.now();

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      console.log('Auto-reloading page due to inactivity...');
      onBeforeReload?.();
      window.location.reload();
    }, timeout);
  }, [enabled, timeout, onBeforeReload]);

  useEffect(() => {
    if (!enabled) return;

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
  }, [enabled, resetTimer]);

  // Return current status and manual controls
  return {
    lastActivity: lastActivityRef.current,
    resetTimer,
    isEnabled: enabled,
  };
}
