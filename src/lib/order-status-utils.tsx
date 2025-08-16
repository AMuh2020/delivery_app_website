import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/types/restaurant";

/**
 * Determines if restaurant can modify an order based on its current status
 */
export const canRestaurantModifyOrderStatus = (status: OrderStatus): boolean => {
  return [
    OrderStatus.PENDING_RESTAURANT_CONFIRMATION,
    OrderStatus.PAID,
    OrderStatus.ACCEPTED,
    OrderStatus.ASSIGNED,
    OrderStatus.PREPARING
  ].includes(status);
};

/**
 * Configuration for order status badges
 */
export const statusConfig: Record<OrderStatus, { 
  variant: "outline" | "secondary" | "destructive" | "default", 
  color: string, 
  label: string 
}> = {
  [OrderStatus.ORDER_CREATED]: { variant: "outline", color: "text-gray-600 border-gray-300", label: "Order Created" },
  [OrderStatus.PENDING_RESTAURANT_CONFIRMATION]: { variant: "outline", color: "text-yellow-600 border-yellow-300", label: "Awaiting Restaurant Confirmation" },
  [OrderStatus.PENDING_PAYMENT]: { variant: "outline", color: "text-blue-600 border-blue-300", label: "Pending Payment" },
  [OrderStatus.PAID]: { variant: "default", color: "text-green-700 bg-green-100", label: "Payment Confirmed" },
  [OrderStatus.ACCEPTED]: { variant: "outline", color: "text-blue-600 border-blue-300", label: "Restaurant Accepted" },
  [OrderStatus.ASSIGNED]: { variant: "outline", color: "text-indigo-600 border-indigo-300", label: "Driver Assigned" },
  [OrderStatus.PREPARING]: { variant: "outline", color: "text-purple-600 border-purple-300", label: "Preparing" },
  [OrderStatus.READY]: { variant: "outline", color: "text-orange-600 border-orange-300", label: "Ready for Pickup" },
  [OrderStatus.ON_THE_WAY]: { variant: "secondary", color: "text-teal-600 bg-teal-100", label: "On the Way" },
  [OrderStatus.DELIVERED]: { variant: "secondary", color: "text-green-700 bg-green-200", label: "Delivered" },
  [OrderStatus.CANCELLED_BY_CUSTOMER]: { variant: "destructive", color: "text-red-700 bg-red-100", label: "Cancelled by Customer" },
  [OrderStatus.CANCELLED_BY_RESTAURANT]: { variant: "destructive", color: "text-red-700 bg-red-100", label: "Cancelled by Restaurant" },
  [OrderStatus.CANCELLED_BY_DRIVER]: { variant: "destructive", color: "text-red-700 bg-red-100", label: "Cancelled by Driver" },
  [OrderStatus.CANCELLED_BY_SYSTEM]: { variant: "destructive", color: "text-gray-700 bg-gray-100", label: "Cancelled by System" },
};

/**
 * Returns available status transitions for restaurant
 */
export const getNextOrderStatuses = (currentStatus: OrderStatus): OrderStatus[] => {
  switch (currentStatus) {
    case OrderStatus.PENDING_RESTAURANT_CONFIRMATION:
      return [OrderStatus.ACCEPTED, OrderStatus.CANCELLED_BY_RESTAURANT];
    case OrderStatus.ACCEPTED:
    case OrderStatus.PAID:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED_BY_RESTAURANT];
    case OrderStatus.ASSIGNED:
      return [OrderStatus.PREPARING, OrderStatus.CANCELLED_BY_RESTAURANT];
    case OrderStatus.PREPARING:
      return [OrderStatus.READY, OrderStatus.CANCELLED_BY_RESTAURANT];
    case OrderStatus.ORDER_CREATED:
    case OrderStatus.PENDING_PAYMENT:
    case OrderStatus.READY:
    case OrderStatus.ON_THE_WAY:
    case OrderStatus.DELIVERED:
    case OrderStatus.CANCELLED_BY_CUSTOMER:
    case OrderStatus.CANCELLED_BY_RESTAURANT:
    case OrderStatus.CANCELLED_BY_DRIVER:
    case OrderStatus.CANCELLED_BY_SYSTEM:
      return []; // Restaurant cannot change these statuses
    default:
      return [];
  }
};

/**
 * Get human-readable label for an order status
 */
export const getOrderStatusLabel = (status: OrderStatus): string => {
  return statusConfig[status]?.label || status;
};

/**
 * Get appropriate badge variant for an order status
 */
export const getOrderStatusBadgeVariant = (status: OrderStatus) => {
  return statusConfig[status]?.variant || "outline";
};

/**
 * Get the appropriate action label for changing order status
 */
export const getStatusActionLabel = (fromStatus: OrderStatus, toStatus: OrderStatus): string => {
  switch (toStatus) {
    // case OrderStatus.PENDING_PAYMENT:
    //   return "Accept Order";
    case OrderStatus.ACCEPTED:
      return "Accept Order";
    case OrderStatus.PREPARING:
      return "Start Preparing";
    case OrderStatus.READY:
      return "Mark Ready";
    case OrderStatus.CANCELLED_BY_RESTAURANT:
      return "Cancel Order";
    default:
      return `Update to ${getOrderStatusLabel(toStatus)}`;
  }
};

/**
 * Determines if a status represents a cancelled order
 */
export const isOrderCancelled = (status: OrderStatus): boolean => {
  return [
    OrderStatus.CANCELLED_BY_CUSTOMER,
    OrderStatus.CANCELLED_BY_RESTAURANT,
    OrderStatus.CANCELLED_BY_DRIVER,
    OrderStatus.CANCELLED_BY_SYSTEM
  ].includes(status);
};

/**
 * Determines if an order is completed (delivered or cancelled)
 */
export const isOrderCompleted = (status: OrderStatus): boolean => {
  return status === OrderStatus.DELIVERED || isOrderCancelled(status);
};

/**
 * Get descriptive message for order status
 */
export const getOrderStatusMessage = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.ORDER_CREATED:
      return "Order has been created and is being processed";
    case OrderStatus.PENDING_RESTAURANT_CONFIRMATION:
      return "Waiting for restaurant to confirm the order";
    case OrderStatus.ACCEPTED:
      return "Order accepted by restaurant";
    case OrderStatus.PENDING_PAYMENT:
      return "Order confirmed, waiting for customer payment";
    case OrderStatus.PAID:
      return "Payment received, restaurant can start preparing the order";
    case OrderStatus.ASSIGNED:
      return "Driver assigned to order";
    case OrderStatus.PREPARING:
      return "Restaurant is preparing your order";
    case OrderStatus.READY:
      return "Order is ready for pickup";
    case OrderStatus.ON_THE_WAY:
      return "Driver is on the way with your order";
    case OrderStatus.DELIVERED:
      return "Order has been delivered successfully";
    case OrderStatus.CANCELLED_BY_CUSTOMER:
      return "Order was cancelled by the customer";
    case OrderStatus.CANCELLED_BY_RESTAURANT:
      return "Order was cancelled by the restaurant";
    case OrderStatus.CANCELLED_BY_DRIVER:
      return "Order was cancelled by the driver";
    case OrderStatus.CANCELLED_BY_SYSTEM:
      return "Order was cancelled by the system";
    default:
      console.log(`Unknown order status: ${status}`);
      return "Unknown status";
  }
};

/**
 * Component to render order status badge
 */
export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const config = statusConfig[status];
  
  return (
    <Badge 
      variant={config?.variant || "outline"}
      className={config?.color}
    >
      {config?.label || status}
    </Badge>
  );
};
