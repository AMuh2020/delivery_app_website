import { Metadata } from "next";
import RestaurantQueryProvider from "@/components/providers/RestaurantQueryProvider";

export const metadata: Metadata = {
  title: "Restaurant Dashboard - Gbewa",
  description: "Manage your restaurant orders, menu, and analytics with Gbewa's restaurant dashboard.",
};

export default function RestaurantRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RestaurantQueryProvider>
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    </RestaurantQueryProvider>
  );
}
