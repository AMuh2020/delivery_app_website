import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/types/restaurant";

/**
 * Configuration for order status badges
 */
export const statusConfig: Record<OrderStatus, { 
  variant: "outline" | "secondary" | "destructive" | "default", 
  color: string, 
  label: string 
}> = {
  [OrderStatus.PENDING]: { variant: "outline", color: "text-yellow-600 border-yellow-300", label: "Pending" },
  [OrderStatus.ACCEPTED]: { variant: "outline", color: "text-blue-600 border-blue-300", label: "Restaurant Accepted" },
  [OrderStatus.ASSIGNED]: { variant: "outline", color: "text-indigo-600 border-indigo-300", label: "Assigned to Driver" },
  [OrderStatus.PAID]: { variant: "default", color: "text-green-700 bg-green-100", label: "Payment Confirmed" },
  [OrderStatus.PREPARING]: { variant: "outline", color: "text-purple-600 border-purple-300", label: "Preparing" },
  [OrderStatus.READY]: { variant: "outline", color: "text-green-600 border-green-300", label: "Ready for Pickup" },
  [OrderStatus.ON_THE_WAY]: { variant: "secondary", color: "text-orange-600 bg-orange-100", label: "On the Way" },
  [OrderStatus.DELIVERED]: { variant: "secondary", color: "text-green-700 bg-green-200", label: "Delivered" },
  [OrderStatus.CANCELLED]: { variant: "destructive", color: "text-white", label: "Cancelled" },
};

/**
 * Returns a styled badge component for order status
 */
export const getOrderStatusBadge = (status: OrderStatus) => {
  const config = statusConfig[status] || statusConfig[OrderStatus.PENDING];
  return (
    <Badge variant={config.variant} className={config.color}>
      {config.label}
    </Badge>
  );
};

/**
 * Returns available status transitions for restaurant (only up to READY)
 */
export const getNextOrderStatuses = (currentStatus: OrderStatus): OrderStatus[] => {
  switch (currentStatus) {
    case OrderStatus.PENDING:
      return [OrderStatus.ACCEPTED, OrderStatus.CANCELLED];
    case OrderStatus.ACCEPTED:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED];
    case OrderStatus.ASSIGNED:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED];
    case OrderStatus.PAID:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED];
    case OrderStatus.PREPARING:
      return [OrderStatus.READY, OrderStatus.CANCELLED];
    case OrderStatus.READY:
      return []; // Restaurant cannot change status beyond READY
    case OrderStatus.ON_THE_WAY:
    case OrderStatus.DELIVERED:
      return []; // Handled by driver, restaurant cannot change
    case OrderStatus.CANCELLED:
      return []; // Final status, cannot be changed
    default:
      return [];
  }
};

/**
 * Checks if restaurant can modify order status
 */
export const canRestaurantModifyOrderStatus = (status: OrderStatus): boolean => {
  return [
    OrderStatus.PENDING,
    OrderStatus.ACCEPTED,
    OrderStatus.ASSIGNED,
    OrderStatus.PAID,
    OrderStatus.PREPARING
  ].includes(status);
};

/**
 * Gets user-friendly action labels for status transitions
 */
export const getStatusActionLabel = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.ACCEPTED:
      return 'Accept Order';
    case OrderStatus.PREPARING:
      return 'Start Preparing';
    case OrderStatus.READY:
      return 'Mark as Ready';
    case OrderStatus.CANCELLED:
      return 'Cancel Order';
    default:
      return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
};

/**
 * Gets contextual messages for orders beyond restaurant control
 */
export const getOrderStatusMessage = (status: OrderStatus): string | null => {
  switch (status) {
    case OrderStatus.READY:
      return "Waiting for driver pickup";
    case OrderStatus.ASSIGNED:
      return "Driver has been assigned";
    case OrderStatus.PAID:
      return "Payment confirmed, ready to prepare";
    case OrderStatus.ON_THE_WAY:
      return "Driver is on the way to deliver";
    case OrderStatus.DELIVERED:
      return "Order has been delivered";
    case OrderStatus.CANCELLED:
      return "Order was cancelled";
    default:
      return null;
  }
};
