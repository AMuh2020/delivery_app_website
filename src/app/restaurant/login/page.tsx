import RestaurantLogin from "@/components/restaurant/auth/RestaurantLogin";
import RestaurantQueryProvider from "@/components/providers/RestaurantQueryProvider";

export default function RestaurantLoginPage() {
  return (
    <RestaurantQueryProvider>
      <RestaurantLogin />
    </RestaurantQueryProvider>
  );
}
