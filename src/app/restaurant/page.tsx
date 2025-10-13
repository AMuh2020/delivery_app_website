// import RestaurantLayout from "@/components/restaurant/RestaurantLayout";
// import RestaurantDashboard from "@/components/restaurant/RestaurantDashboard";
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RestaurantPage() {
  // return (
  //   <RestaurantLayout>
  //     <RestaurantDashboard />
  //   </RestaurantLayout>
  // );
  const router = useRouter();
  
  useEffect(() => {
    router.replace("/restaurant/orders");
  }, [router]);

  return null; // No UI rendered as we're redirecting
}
