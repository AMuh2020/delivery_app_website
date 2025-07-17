"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, Clock, CheckCircle, XCircle, Filter, Search, Calendar, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import NotificationDisplay from "@/components/ui/NotificationDisplay";
import { ordersAPI } from "@/lib/api";
import { Order, OrderStatus } from "@/types/restaurant";
import { formatCurrency, formatDate } from "@/lib/utils";
import { 
  getOrderStatusBadge, 
  getNextOrderStatuses, 
  canRestaurantModifyOrderStatus, 
  getStatusActionLabel,
  getOrderStatusMessage 
} from "@/lib/order-status-utils";

export default function OrderManagement() {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  const queryClient = useQueryClient();

  // Handle new order notifications
  const handleNewOrder = (orderId: string) => {
    // Refresh orders query to show new order
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    
    // Optionally show a toast or update UI to highlight new order
    console.log("New order received:", orderId);
  };

  // Handle order status update notifications
  const handleOrderStatusUpdate = (orderId: string, status: string) => {
    // Refresh orders query to show updated status
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    
    // Optionally show a toast or update UI to highlight updated order
    console.log("Order status updated:", orderId, status);
  };

  // Helper function to calculate total price impact of selected options
  const calculateOptionsPriceImpact = (selectedOptions: any[]) => {
    if (!selectedOptions || selectedOptions.length === 0) return 0;
    
    return selectedOptions.reduce((total, option) => {
      const optionImpact = parseFloat(option.price_impact || '0');
      return total + optionImpact;
    }, 0);
  };

  // Fetch orders with filters
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["orders", selectedStatus, searchQuery, dateFilter],
    queryFn: () => ordersAPI.getOrders({
      status: selectedStatus === "all" ? undefined : selectedStatus,
      date_from: dateFilter || undefined,
    }),
  });

  const orders = ordersData || [];

  // Filter and sort orders
  const filteredOrders = orders
    .filter((order: Order) => {
      // Only search by order ID
      return order.id.toString().includes(searchQuery);
    })
    .sort((a: Order, b: Order) => {
      // Sort by order_date (oldest first), fallback to created_at
      const dateA = new Date(a.order_date || a.created_at);
      const dateB = new Date(b.order_date || b.created_at);
      return dateB.getTime() - dateA.getTime();
    });

  // Update order status mutation
  const updateOrderMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
      ordersAPI.updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  // Status badge styling
  const getStatusBadge = getOrderStatusBadge;

  const handleStatusUpdate = (orderId: number, newStatus: OrderStatus) => {
    updateOrderMutation.mutate({ id: orderId, status: newStatus });
  };

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailDialogOpen(true);
  };

  // Get next available statuses for restaurant (only up to READY)
  const getNextStatuses = getNextOrderStatuses;

  // Check if restaurant can modify order status
  const canModifyOrderStatus = canRestaurantModifyOrderStatus;

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "accepted":
      case "assigned":
      case "paid":
      case "preparing":
        return <Clock className="h-4 w-4" />;
      case "ready":
      case "on_the_way":
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      case "cancelled":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <NotificationDisplay 
        onNewOrder={handleNewOrder}
        onOrderStatusUpdate={handleOrderStatusUpdate}
      />

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
          <p className="text-gray-600">Manage and track your restaurant orders</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-sm">
            {filteredOrders.length} orders
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger>
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="accepted">Restaurant Accepted</SelectItem>
            <SelectItem value="assigned">Assigned to Driver</SelectItem>
            <SelectItem value="paid">Payment Confirmed</SelectItem>
            <SelectItem value="preparing">Preparing</SelectItem>
            <SelectItem value="ready">Ready for Pickup</SelectItem>
            <SelectItem value="on_the_way">On the Way</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-80">Status & Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order: Order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">
                    #{order.id.toString().padStart(4, "0")}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {order.items?.length || 0} items
                      {order.items && order.items.length > 0 && (
                        <div className="text-xs text-gray-500 truncate max-w-xs">
                          {order.items.map((item) => {
                            const hasOptions = item.selected_options && item.selected_options.length > 0;
                            const optionsCount = hasOptions ? item.selected_options.reduce((count, option) => count + option.option_choices.length, 0) : 0;
                            const optionsText = hasOptions ? 
                              (optionsCount > 1 ? ` (${optionsCount} options)` : ' (customized)') : '';
                            return `${item.menu_item.name}${optionsText}`;
                          }).join(", ")}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(order.total_amount)}
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {formatDate(order.order_date || order.created_at)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {/* Status badge */}
                      {getStatusBadge(order.status)}
                      
                      {/* Quick action buttons for modifiable statuses */}
                      {canModifyOrderStatus(order.status) && (
                        <div className="flex items-center space-x-1">
                          {getNextStatuses(order.status).map((status) => (
                            <Button
                              key={status}
                              variant={status === OrderStatus.CANCELLED ? "destructive" : "outline"}
                              size="sm"
                              onClick={() => handleStatusUpdate(order.id, status)}
                              className="h-7 px-2 text-xs"
                            >
                              {getStatusActionLabel(status)}
                            </Button>
                          ))}
                        </div>
                      )}
                      
                      {/* Menu for more options */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {canModifyOrderStatus(order.status) && (
                            <>
                              <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                              {getNextStatuses(order.status).map((status) => (
                                <DropdownMenuItem
                                  key={status}
                                  onClick={() => handleStatusUpdate(order.id, status)}
                                  className={status === OrderStatus.CANCELLED ? 'text-red-600' : ''}
                                >
                                  {getStatusActionLabel(status)}
                                </DropdownMenuItem>
                              ))}
                              <DropdownMenuSeparator />
                            </>
                          )}
                          <DropdownMenuItem onClick={() => handleViewDetails(order)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredOrders.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No orders found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">Order Information</h3>
                <div className="mt-2 space-y-1">
                  <p><span className="font-medium">Order ID:</span> #{selectedOrder.id.toString().padStart(4, "0")}</p>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Status:</span> 
                    {getStatusBadge(selectedOrder.status)}
                    {canModifyOrderStatus(selectedOrder.status) && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            Update Status
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {getNextStatuses(selectedOrder.status).map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => {
                                handleStatusUpdate(selectedOrder.id, status);
                                setIsDetailDialogOpen(false);
                              }}
                              className={status === OrderStatus.CANCELLED ? 'text-red-600' : ''}
                            >
                              {getStatusActionLabel(status)}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                    {!canModifyOrderStatus(selectedOrder.status) && (
                      <div className="text-sm text-gray-500 italic">
                        {getOrderStatusMessage(selectedOrder.status)}
                      </div>
                    )}
                  </div>
                  <p><span className="font-medium">Date:</span> {formatDate(selectedOrder.order_date || selectedOrder.created_at)}</p>
                </div>
              </div>
              
              {selectedOrder.special_instructions && (
                <div>
                  <h3 className="font-semibold text-gray-900">Special Instructions</h3>
                  <p className="mt-2 text-gray-700">{selectedOrder.special_instructions}</p>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-gray-900">Order Items</h3>
                <div className="mt-2 border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrder.items?.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.menu_item.name}</div>
                              {item.special_instructions && (
                                <div className="text-sm text-gray-500">
                                  Note: {item.special_instructions}
                                </div>
                              )}
                              {item.selected_options && item.selected_options.length > 0 && (
                                <div className="text-sm border-l-2 border-gray-200 pl-2 mt-2">
                                  <div className="font-medium text-gray-700">Customizations:</div>
                                  {item.selected_options.map((option) => (
                                    <div key={option.id} className="mt-2 bg-gray-50 p-2 rounded">
                                      <div className="font-medium text-gray-800 mb-1">{option.option_name}</div>
                                      <div className="space-y-1">
                                        {option.option_choices.map((choice) => (
                                          <div key={choice.id} className="flex items-center justify-between text-sm pl-3">
                                            <span className="text-gray-600">• {choice.choice_name}</span>
                                            {parseFloat(choice.choice_price_impact) > 0 && (
                                              <span className="text-green-600 font-medium">+{formatCurrency(choice.choice_price_impact)}</span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                      {parseFloat(option.price_impact) > 0 && (
                                        <div className="text-xs text-gray-500 mt-1 pl-3">
                                          Option total: +{formatCurrency(option.price_impact)}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                  {calculateOptionsPriceImpact(item.selected_options) > 0 && (
                                    <div className="border-t border-gray-200 pt-2 mt-2">
                                      <div className="flex items-center justify-between text-sm font-medium">
                                        <span className="text-gray-700">Total Customizations:</span>
                                        <span className="text-green-600">+{formatCurrency(calculateOptionsPriceImpact(item.selected_options))}</span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>
                            <div className="text-right">
                              <div>{formatCurrency(item.unit_price)}</div>
                              {item.selected_options && item.selected_options.length > 0 && (
                                <div className="text-xs text-gray-500">
                                  Base: {formatCurrency(item.menu_item.price)}
                                  {calculateOptionsPriceImpact(item.selected_options) > 0 && (
                                    <div className="text-green-600">
                                      +{formatCurrency(calculateOptionsPriceImpact(item.selected_options))} options
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{formatCurrency(parseFloat(item.unit_price) * item.quantity)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-lg font-bold">{formatCurrency(selectedOrder.total_amount)}</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
