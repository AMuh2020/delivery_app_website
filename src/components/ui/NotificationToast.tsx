"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Bell, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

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

interface NotificationToastProps {
  notification: NotificationPayload | null;
  isOnOrdersPage: boolean;
  onClear: () => void;
}

export default function NotificationToast({ 
  notification, 
  isOnOrdersPage, 
  onClear 
}: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (notification) {
      setIsVisible(true);
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onClear();
        }, 300); // Wait for animation to complete
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [notification, onClear]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClear();
    }, 300); // Wait for animation to complete
  };

  const handleViewOrders = () => {
    router.push('/restaurant/orders');
    handleClose();
  };

  if (!notification) return null;

  return (
    <div 
      className={`fixed top-4 right-4 z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <Card className="w-80 shadow-lg border-l-4 border-l-blue-500 bg-white">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <Bell className="h-6 w-6 text-blue-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-900">
                {notification.notification?.title || "New Order Update"}
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                {notification.notification?.body || "You have a new order update"}
              </p>
              
              {/* Show "View Orders" button only if not on orders page */}
              {!isOnOrdersPage && (
                <div className="mt-3">
                  <Button
                    size="sm"
                    onClick={handleViewOrders}
                    className="text-xs"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View Orders
                  </Button>
                </div>
              )}

              {/* Show order details if available */}
              {notification.data?.orderId && (
                <div className="mt-2 text-xs text-gray-500">
                  Order #{notification.data.orderId}
                  {notification.data.status && (
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded">
                      {notification.data.status}
                    </span>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={handleClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}