"use client";

import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { 
  ShoppingBag, 
  DollarSign, 
  Clock, 
  TrendingUp,
  Users,
  Star,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Shield,
  UserCheck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import NotificationDisplay from '@/components/ui/NotificationDisplay';
import { analyticsAPI, ordersAPI } from '@/lib/api';
import { QUERY_KEYS, QUERY_OPTIONS } from '@/components/providers/RestaurantQueryProvider';
import { Order, OrderStatus, PopularItem } from '@/types/restaurant';
import { formatCurrency, formatDate, getCurrentUser, canAccessAnalytics, canManageOrders } from '@/lib/utils';

/**
 * Restaurant Dashboard Component
 * Main dashboard showing overview statistics, recent orders, and key metrics
 * Role-based access: Staff can see orders, Managers can see analytics
 */
export default function RestaurantDashboard() {
  const currentUser = getCurrentUser();
  const userRole = currentUser?.staff_details?.role || 'staff';
  const canViewAnalytics = canAccessAnalytics();
  const canViewOrders = canManageOrders();
  const queryClient = useQueryClient();

  // Handle new order notifications
  const handleNewOrder = (orderId: string) => {
    // Refresh orders and dashboard stats
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS.LIST({ limit: 10 }) });
    if (canViewAnalytics) {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ANALYTICS.DASHBOARD });
    }
    
    console.log("New order received on dashboard:", orderId);
  };

  // Handle order status update notifications
  const handleOrderStatusUpdate = (orderId: string, status: string) => {
    // Refresh orders and dashboard stats
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS.LIST({ limit: 10 }) });
    if (canViewAnalytics) {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ANALYTICS.DASHBOARD });
    }
    
    console.log("Order status updated on dashboard:", orderId, status);
  };

  // Fetch dashboard statistics (only for managers)
  const { data: dashboardStats, isLoading: statsLoading } = useQuery({
    queryKey: QUERY_KEYS.ANALYTICS.DASHBOARD,
    queryFn: analyticsAPI.getDashboardStats,
    ...QUERY_OPTIONS.REALTIME, // Refresh every 30 seconds
    enabled: canViewAnalytics, // Only fetch if user can view analytics
  });

  // Fetch recent orders (for both staff and managers)
  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: QUERY_KEYS.ORDERS.LIST({ limit: 10 }),
    queryFn: () => ordersAPI.getOrders({ limit: 10 }),
    ...QUERY_OPTIONS.REALTIME,
    enabled: canViewOrders, // Only fetch if user can manage orders
  });

  // Get order status color and icon 
  // Note: Dashboard uses background colors for visual impact, 
  // while OrderManagement uses outline badges from shared helper
  const getOrderStatusDisplay = (status: OrderStatus) => {
    const statusConfig = {
      [OrderStatus.ORDER_CREATED]: { 
        color: 'bg-gray-100 text-gray-800', 
        icon: Clock,
        label: 'Order Created'
      },
      [OrderStatus.PENDING_RESTAURANT_CONFIRMATION]: { 
        color: 'bg-yellow-100 text-yellow-800', 
        icon: AlertCircle,
        label: 'Awaiting Confirmation'
      },
      [OrderStatus.PENDING_PAYMENT]: { 
        color: 'bg-blue-100 text-blue-800', 
        icon: Clock,
        label: 'Pending Payment'
      },
      [OrderStatus.PAID]: { 
        color: 'bg-green-100 text-green-800', 
        icon: CheckCircle,
        label: 'Payment Confirmed'
      },
      [OrderStatus.ACCEPTED]: { 
        color: 'bg-blue-100 text-blue-800', 
        icon: CheckCircle,
        label: 'Restaurant Accepted'
      },
      [OrderStatus.ASSIGNED]: { 
        color: 'bg-indigo-100 text-indigo-800', 
        icon: Users,
        label: 'Assigned to Driver'
      },
      [OrderStatus.PREPARING]: { 
        color: 'bg-purple-100 text-purple-800', 
        icon: Clock,
        label: 'Preparing'
      },
      [OrderStatus.READY]: { 
        color: 'bg-green-100 text-green-800', 
        icon: CheckCircle,
        label: 'Ready for Pickup'
      },
      [OrderStatus.ON_THE_WAY]: { 
        color: 'bg-orange-100 text-orange-800', 
        icon: Users,
        label: 'On the Way'
      },
      [OrderStatus.DELIVERED]: { 
        color: 'bg-green-100 text-green-800', 
        icon: CheckCircle,
        label: 'Delivered'
      },
      [OrderStatus.CANCELLED_BY_CUSTOMER]: { 
        color: 'bg-red-100 text-red-800', 
        icon: XCircle,
        label: 'Cancelled by Customer'
      },
      [OrderStatus.CANCELLED_BY_RESTAURANT]: { 
        color: 'bg-red-100 text-red-800', 
        icon: XCircle,
        label: 'Cancelled by Restaurant'
      },
      [OrderStatus.CANCELLED_BY_DRIVER]: { 
        color: 'bg-red-100 text-red-800', 
        icon: XCircle,
        label: 'Cancelled by Driver'
      },
      [OrderStatus.CANCELLED_BY_SYSTEM]: { 
        color: 'bg-gray-100 text-gray-800', 
        icon: XCircle,
        label: 'Cancelled by System'
      },
    };

    return statusConfig[status] || statusConfig[OrderStatus.ORDER_CREATED];
  };

  // Stats cards data
  const statsCards = [
    {
      title: 'Total Orders',
      value: dashboardStats?.total_orders || 0,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'positive' as const,
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(dashboardStats?.total_revenue || 0),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+8%',
      changeType: 'positive' as const,
    },
    {
      title: 'Pending Orders',
      value: dashboardStats?.pending_orders || 0,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      change: '3 urgent',
      changeType: 'warning' as const,
    },
    {
      title: 'Average Order Value',
      value: formatCurrency(dashboardStats?.average_order_value || 0),
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+5%',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <NotificationDisplay 
        onNewOrder={handleNewOrder}
        onOrderStatusUpdate={handleOrderStatusUpdate}
      />

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {currentUser?.first_name || 'User'}! 
            {userRole === 'manager' && " You have full access to analytics and orders."}
            {userRole === 'staff' && " You can manage orders and view basic information."}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="text-blue-600 border-blue-600">
            {userRole === 'manager' ? (
              <>
                <Shield className="w-4 h-4 mr-2" />
                Manager
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4 mr-2" />
                Staff
              </>
            )}
          </Badge>
          <Badge variant="outline" className="text-green-600 border-green-600">
            ● Restaurant Open
          </Badge>
          {canViewOrders && <Button>View All Orders</Button>}
        </div>
      </div>

      {/* Role-based content */}
      {!canViewAnalytics && !canViewOrders && (
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Restricted</h3>
              <p className="text-gray-600">
                You don&apos;t have permission to view this content. Please contact your manager.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards - Only for managers */}
      {canViewAnalytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {statsLoading ? (
                        <span className="inline-block h-8 w-20 bg-gray-200 rounded animate-pulse" />
                      ) : (
                        stat.value
                      )}
                    </p>
                    <div className="flex items-center mt-2">
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 
                        stat.changeType === 'warning' ? 'text-yellow-600' : 
                        'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">vs last week</span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-full`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Recent Orders and Quick Actions */}
      {canViewOrders && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {ordersLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse" />
                        <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : ordersData?.results?.length > 0 ? (
                <div className="space-y-4">
                  {ordersData.results.map((order: Order) => {
                    const statusDisplay = getOrderStatusDisplay(order.status);
                    const StatusIcon = statusDisplay.icon;
                    
                    return (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              Order #{order.id.toString().padStart(4, "0")}
                            </p>
                            <p className="text-sm text-gray-500">
                              {formatDate(order.order_date || order.created_at)} • {order.items?.length || 0} items
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="font-medium text-gray-900">
                            {formatCurrency(order.total_amount)}
                          </span>
                          <Badge className={statusDisplay.color}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusDisplay.label}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No recent orders</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {canViewOrders && (
                <Link href="/restaurant/orders">
                  <Button className="w-full justify-start" variant="outline">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    View All Orders
                  </Button>
                </Link>
              )}
              {canViewAnalytics && (
                <>
                  <Link href="/restaurant/menu">
                    <Button className="w-full justify-start" variant="outline">
                      <Clock className="h-4 w-4 mr-2" />
                      Manage Menu
                    </Button>
                  </Link>
                  {/* <Link href="/restaurant/categories">
                    <Button className="w-full justify-start" variant="outline">
                      <FolderOpen className="h-4 w-4 mr-2" />
                      Manage Categories
                    </Button>
                  </Link> */}
                  <Link href="/restaurant/analytics">
                    <Button className="w-full justify-start" variant="outline">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </Link>
                  <Link href="/restaurant/settings">
                    <Button className="w-full justify-start" variant="outline">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Restaurant Settings
                    </Button>
                  </Link>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Top Selling Items - Only for managers */}
      {canViewAnalytics && (
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
          </CardHeader>
          <CardContent>
            {dashboardStats?.top_selling_items?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dashboardStats.top_selling_items.map((item: PopularItem, index: number) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-600">#{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.menu_item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.total_orders} orders • {formatCurrency(item.total_revenue)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">Popular</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No sales data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
