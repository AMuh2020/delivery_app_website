import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/types/restaurant";

/**
 * Configuration for order status badges
 */
export const statusConfig: Record<OrderStatus, { 
  variant: "outline" | "secondary" | "destructive", 
  color: string, 
  label: string 
}> = {
  [OrderStatus.PENDING]: { variant: "outline", color: "text-yellow-600", label: "Pending" },
  [OrderStatus.ACCEPTED]: { variant: "outline", color: "text-blue-600", label: "Accepted" },
  [OrderStatus.CONFIRMED]: { variant: "outline", color: "text-blue-600", label: "Confirmed" },
  [OrderStatus.PREPARING]: { variant: "outline", color: "text-purple-600", label: "Preparing" },
  [OrderStatus.READY]: { variant: "outline", color: "text-green-600", label: "Ready for Pickup" },
  [OrderStatus.PICKED_UP]: { variant: "secondary", color: "text-orange-600", label: "Picked Up (Driver)" },
  [OrderStatus.DELIVERED]: { variant: "secondary", color: "text-green-700", label: "Delivered" },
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
    case OrderStatus.CONFIRMED:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED];
    case OrderStatus.PREPARING:
      return [OrderStatus.READY, OrderStatus.CANCELLED];
    case OrderStatus.READY:
      return []; // Restaurant cannot change status beyond READY
    case OrderStatus.PICKED_UP:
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
    OrderStatus.CONFIRMED,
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
    case OrderStatus.PICKED_UP:
      return "Driver has picked up order";
    case OrderStatus.DELIVERED:
      return "Order has been delivered";
    case OrderStatus.CANCELLED:
      return "Order was cancelled";
    default:
      return null;
  }
};
