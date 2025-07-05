import { Metadata } from "next";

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
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}
