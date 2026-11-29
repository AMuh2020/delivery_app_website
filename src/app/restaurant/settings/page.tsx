"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import RestaurantLayout from "@/components/restaurant/RestaurantLayout";
import Settings from "@/components/restaurant/settings/Settings";
import { isManager } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();

  // Check if the user is a manager
  useEffect(() => {
    if (!isManager()) {
      // router.push("/restaurant");
      // Redirect non-managers to the orders page (dashboard disabled)
      router.push("/restaurant/orders");
    }
  }, [router]);

  return (
    <RestaurantLayout>
      {isManager() ? (
        <Settings />
      ) : (
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Access denied. Only managers can access settings.</div>
        </div>
      )}
    </RestaurantLayout>
  );
}
