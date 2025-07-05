"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { analyticsAPI } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

// Define interfaces for analytics data
interface PopularItem {
  id: number;
  name: string;
  orders_count: number;
  total_revenue: number;
  price: number;
}

interface OrderStatusDistribution {
  status: string;
  count: number;
}

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d");

  // Fetch analytics data
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["analytics", selectedPeriod],
    queryFn: () => analyticsAPI.getRevenueAnalytics(selectedPeriod),
  });

  // Fetch dashboard stats
  const { data: dashboardStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: analyticsAPI.getDashboardStats,
  });

  // Fetch popular items
  const { data: popularItems = [], isLoading: isLoadingPopular } = useQuery({
    queryKey: ["popular-items"],
    queryFn: () => analyticsAPI.getPopularItems(10),
  });

  if (isLoading || isLoadingPopular || isLoadingStats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading analytics...</div>
      </div>
    );
  }

  const stats = [
    {
      name: "Total Revenue",
      value: formatCurrency(analytics?.total_revenue || dashboardStats?.total_revenue || 0),
      change: analytics?.revenue_change || 0,
      icon: DollarSign,
    },
    {
      name: "Total Orders",
      value: analytics?.total_orders || dashboardStats?.total_orders || 0,
      change: analytics?.orders_change || 0,
      icon: ShoppingBag,
    },
    {
      name: "New Customers",
      value: analytics?.new_customers || dashboardStats?.new_customers || 0,
      change: analytics?.customers_change || 0,
      icon: Users,
    },
    {
      name: "Avg Order Value",
      value: formatCurrency(analytics?.avg_order_value || dashboardStats?.avg_order_value || 0),
      change: analytics?.avg_order_change || 0,
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track your restaurant&apos;s performance and insights</p>
        </div>
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="flex items-center mt-1">
                {stat.change > 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                )}
                <span
                  className={`text-sm ${
                    stat.change > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change > 0 ? "+" : ""}{stat.change}%
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Popular Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Popular Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(popularItems as PopularItem[]).map((item: PopularItem, index: number) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center">
                        {index + 1}
                      </Badge>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.orders_count} orders</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{formatCurrency(item.total_revenue)}</div>
                    <div className="text-sm text-gray-500">{formatCurrency(item.price)} each</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(analytics?.order_status_distribution || []).map((status: OrderStatusDistribution) => (
                <div key={status.status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                    <span className="capitalize">{status.status.replace("_", " ")}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{status.count}</span>
                    <span className="text-sm text-gray-500">
                      ({((status.count / (analytics?.total_orders || 1)) * 100).toFixed(1)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {analytics?.average_preparation_time || 0}
              </div>
              <div className="text-sm text-gray-500">Avg Prep Time (min)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {analytics?.customer_satisfaction || 0}%
              </div>
              <div className="text-sm text-gray-500">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {analytics?.repeat_customers || 0}%
              </div>
              <div className="text-sm text-gray-500">Repeat Customers</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
