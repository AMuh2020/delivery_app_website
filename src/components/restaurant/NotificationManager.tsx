"use client";

import { useQueryClient } from '@tanstack/react-query';
import { useFirebaseNotifications } from '@/hooks/useFirebaseNotifications';
import NotificationToast from '@/components/ui/NotificationToast';

interface NotificationManagerProps {
  children: React.ReactNode;
}

export default function NotificationManager({ children }: NotificationManagerProps) {
  const queryClient = useQueryClient();
  
  // Setup FCM notifications with orders refresh callback
  const { notification, clearNotification, isOnOrdersPage } = useFirebaseNotifications({
    onOrdersRefresh: () => {
        console.log('🔄 FCM triggered orders refresh');
      // Invalidate orders query when receiving notifications
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  });

  return (
    <>
      {children}
      
      {/* Notification Toast */}
      <NotificationToast
        notification={notification}
        isOnOrdersPage={isOnOrdersPage}
        onClear={clearNotification}
      />
    </>
  );
}