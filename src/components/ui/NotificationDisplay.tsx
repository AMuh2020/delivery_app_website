"use client";

import { useEffect } from "react";
import { Bell, X, CheckCircle, Clock, Truck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useFirebaseNotifications } from "@/hooks/useFirebaseNotifications";

interface NotificationDisplayProps {
  onNewOrder?: (orderId: string) => void;
  onOrderStatusUpdate?: (orderId: string, status: string) => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "new_order":
      return <Bell className="h-5 w-5 text-blue-500" />;
    case "order_accepted":
      return <CheckCircle className="h-5 w-5 text-blue-500" />;
    case "order_assigned":
      return <Truck className="h-5 w-5 text-indigo-500" />;
    case "order_paid":
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case "order_preparing":
      return <Clock className="h-5 w-5 text-purple-500" />;
    case "order_ready":
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case "order_on_the_way":
      return <Truck className="h-5 w-5 text-orange-500" />;
    case "order_delivered":
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    case "order_cancelled":
      return <AlertCircle className="h-5 w-5 text-red-500" />;
    default:
      return <Bell className="h-5 w-5 text-gray-500" />;
  }
};

const getNotificationColor = (type: string) => {
  switch (type) {
    case "new_order":
      return "bg-blue-50 border-blue-200";
    case "order_accepted":
      return "bg-blue-50 border-blue-200";
    case "order_assigned":
      return "bg-indigo-50 border-indigo-200";
    case "order_paid":
    case "order_ready":
    case "order_delivered":
      return "bg-green-50 border-green-200";
    case "order_preparing":
      return "bg-purple-50 border-purple-200";
    case "order_on_the_way":
      return "bg-orange-50 border-orange-200";
    case "order_cancelled":
      return "bg-red-50 border-red-200";
    default:
      return "bg-gray-50 border-gray-200";
  }
};

export default function NotificationDisplay({ 
  onNewOrder, 
  onOrderStatusUpdate 
}: NotificationDisplayProps) {
  const { 
    token, 
    notification, 
    requestPermission, 
    clearNotification, 
    isSupported 
  } = useFirebaseNotifications();

  // Handle notification data
  useEffect(() => {
    if (notification?.data) {
      const { orderId, type, status } = notification.data;
      
      if (type === "new_order" && orderId && onNewOrder) {
        onNewOrder(orderId);
      } else if (orderId && status && onOrderStatusUpdate) {
        onOrderStatusUpdate(orderId, status);
      }
    }
  }, [notification, onNewOrder, onOrderStatusUpdate]);

  // Auto-request permission on mount (you might want to do this on user interaction instead)
  useEffect(() => {
    if (isSupported && !token) {
      // You might want to show a prompt first before requesting permission
      // requestPermission();
    }
  }, [isSupported, token, requestPermission]);

  if (!isSupported) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {/* Permission Request */}
      {!token && (
        <Card className="w-80 shadow-lg border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <Bell className="h-5 w-5 text-orange-500 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-orange-900">Enable Notifications</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Get instant alerts for new orders and status updates
                </p>
                <Button 
                  size="sm" 
                  className="mt-2"
                  onClick={requestPermission}
                >
                  Enable Notifications
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Notification */}
      {notification && (
        <Card className={`w-80 shadow-lg ${getNotificationColor(notification.data?.type || "")}`}>
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              {getNotificationIcon(notification.data?.type || "")}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium text-gray-900">
                    {notification.notification?.title || "Order Update"}
                  </h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearNotification}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-700 mt-1">
                  {notification.notification?.body || "You have a new order update"}
                </p>
                {notification.data?.orderId && (
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="secondary" className="text-xs">
                      Order #{notification.data.orderId}
                    </Badge>
                    {notification.data.type && (
                      <Badge variant="outline" className="text-xs">
                        {notification.data.type.replace("_", " ").toUpperCase()}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
