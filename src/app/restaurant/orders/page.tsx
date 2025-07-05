import RestaurantLayout from "@/components/restaurant/RestaurantLayout";
import OrderManagement from "@/components/restaurant/orders/OrderManagement";

export default function OrdersPage() {
  return (
    <RestaurantLayout>
      <OrderManagement />
    </RestaurantLayout>
  );
}
