"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RestaurantPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace("/restaurant/orders");
  }, [router]);

  return null; // No UI rendered as we're redirecting
}
