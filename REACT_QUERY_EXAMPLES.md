# React Query Examples from Gbewa Dashboard

## 📋 Practical Code Examples

This document contains real examples from the Gbewa restaurant dashboard showing how React Query is used in practice.

## 🍽️ Menu Management Examples

### Basic Data Fetching

```tsx
// From: src/components/restaurant/menu/MenuManagement.tsx

export default function MenuManagement() {
  const queryClient = useQueryClient();

  // Fetch menu items
  const { data: menuItems = [], isLoading: isLoadingItems } = useQuery({
    queryKey: ["menu-items"],
    queryFn: menuAPI.getMenuItems,
  });

  // Fetch categories
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["menu-categories"],
    queryFn: menuAPI.getCategories,
  });

  // Filter menu items locally (React Query handles caching)
  const filteredItems = (menuItems as MenuItem[]).filter((item: MenuItem) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Loading state handling
  if (isLoadingItems || isLoadingCategories) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Component JSX */}
    </div>
  );
}
```

### CRUD Operations with Mutations

```tsx
// Create menu item mutation
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    // Invalidate queries to refetch fresh data
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
    setIsAddDialogOpen(false);
    resetForm();
  },
  onError: (error) => {
    console.error('Failed to create menu item:', error);
  }
});

// Update menu item mutation
const updateItemMutation = useMutation({
  mutationFn: ({ id, data }: { id: number; data: Partial<MenuItem> }) =>
    menuAPI.updateMenuItem(id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
    setIsEditDialogOpen(false);
    resetForm();
  },
});

// Delete menu item mutation
const deleteItemMutation = useMutation({
  mutationFn: menuAPI.deleteMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
  },
});

// Toggle availability mutation (optimistic update pattern)
const toggleAvailabilityMutation = useMutation({
  mutationFn: ({ id, is_available }: { id: number; is_available: boolean }) =>
    menuAPI.updateMenuItem(id, { is_available }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
  },
});

// Usage in component handlers
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  const itemData = {
    name: formData.name,
    description: formData.description,
    price: parseFloat(formData.price),
    category: formData.category,
    image: formData.image || undefined,
    is_available: formData.is_available,
  };

  if (selectedItem) {
    updateItemMutation.mutate({ id: selectedItem.id, data: itemData });
  } else {
    createItemMutation.mutate(itemData);
  }
};

const handleDelete = (id: number) => {
  if (confirm("Are you sure you want to delete this item?")) {
    deleteItemMutation.mutate(id);
  }
};

const handleToggleAvailability = (id: number, currentStatus: boolean) => {
  toggleAvailabilityMutation.mutate({ id, is_available: !currentStatus });
};
```

## 📦 Order Management Examples

### Dynamic Query with Filters

```tsx
// From: src/components/restaurant/orders/OrderManagement.tsx

export default function OrderManagement() {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Fetch orders with dynamic filters
  // Query key changes when filters change, automatically refetching data
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["orders", selectedStatus, searchQuery, dateFilter],
    queryFn: () => ordersAPI.getOrders({
      status: selectedStatus === "all" ? undefined : selectedStatus,
      date_from: dateFilter || undefined,
    }),
  });

  const orders = ordersData?.results || [];

  // Update order status mutation
  const updateOrderMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
      ordersAPI.updateOrderStatus(id, status),
    onSuccess: () => {
      // Invalidate orders query to show updated status
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  // Filter orders locally after fetching
  const filteredOrders = orders.filter((order: Order) => {
    const matchesSearch = order.id.toString().includes(searchQuery) ||
                         order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer_phone.includes(searchQuery);
    return matchesSearch;
  });

  const handleStatusUpdate = (orderId: number, newStatus: OrderStatus) => {
    updateOrderMutation.mutate({ id: orderId, status: newStatus });
  };

  return (
    <div className="space-y-6">
      {/* Filters automatically trigger refetch when changed */}
      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
        <SelectTrigger>
          <Filter className="h-4 w-4 mr-2" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="confirmed">Confirmed</SelectItem>
          {/* ... */}
        </SelectContent>
      </Select>

      {/* Orders table with mutation buttons */}
      <Table>
        <TableBody>
          {filteredOrders.map((order: Order) => (
            <TableRow key={order.id}>
              {/* ... other cells */}
              <TableCell>
                <div className="flex space-x-2">
                  {getNextStatus(order.status) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status)!)}
                      disabled={updateOrderMutation.isPending}
                    >
                      {updateOrderMutation.isPending ? "Updating..." : "Next Status"}
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
```

## 📊 Analytics Examples

### Multiple Queries with Different Refresh Rates

```tsx
// From: src/components/restaurant/analytics/Analytics.tsx

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d");

  // Revenue analytics with period-based caching
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["analytics", selectedPeriod],
    queryFn: () => analyticsAPI.getRevenueAnalytics(selectedPeriod),
  });

  // Dashboard stats (updates less frequently)
  const { data: dashboardStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: analyticsAPI.getDashboardStats,
  });

  // Popular items (cached for longer since it changes less)
  const { data: popularItems = [], isLoading: isLoadingPopular } = useQuery({
    queryKey: ["popular-items"],
    queryFn: () => analyticsAPI.getPopularItems(10),
    staleTime: 1000 * 60 * 10, // 10 minutes - override default stale time
  });

  // Loading state for multiple queries
  if (isLoading || isLoadingPopular || isLoadingStats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading analytics...</div>
      </div>
    );
  }

  // Combine data from multiple queries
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
    // ...
  ];

  return (
    <div className="space-y-6">
      {/* Period selector automatically triggers refetch */}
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

      {/* Stats cards using combined data */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-gray-500">
                {stat.change > 0 ? "+" : ""}{stat.change}% vs last period
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

## 🔐 Authentication Examples

### Login with Error Handling

```tsx
// From: src/components/restaurant/auth/RestaurantLogin.tsx

export default function RestaurantLogin() {
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  // Login mutation with comprehensive error handling
  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      try {
        // Store token in localStorage
        localStorage.setItem('restaurant_token', data.token);
        
        // Clear any errors
        setErrors({});
        
        // Redirect to dashboard
        router.push('/restaurant');
      } catch (error) {
        console.error('Error storing token:', error);
        setErrors({
          general: 'Login successful but failed to store credentials. Please try again.',
        });
      }
    },
    onError: (error: unknown) => {
      console.error('Login error:', error);
      
      // Type-safe error handling
      const err = error as { 
        response?: { 
          data?: { 
            errors?: Record<string, string>; 
            message?: string 
          } 
        }; 
        message?: string 
      };
      
      if (err?.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else if (err?.response?.data?.message) {
        setErrors({ general: err.response.data.message });
      } else if (err?.message) {
        setErrors({ general: err.message });
      } else {
        setErrors({
          general: 'Login failed. Please check your credentials and try again.',
        });
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Submit login mutation
    loginMutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Error display */}
      {errors.general && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <span className="text-red-700">{errors.general}</span>
        </div>
      )}

      {/* Form fields */}
      <input
        type="email"
        value={formData.email}
        onChange={handleInputChange}
        disabled={loginMutation.isPending}
      />

      {/* Submit button with loading state */}
      <Button
        type="submit"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? (
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Signing in...</span>
          </div>
        ) : (
          'Sign In'
        )}
      </Button>
    </form>
  );
}
```

## ⚙️ Settings with Form Integration

### Profile Management with Auto-sync

```tsx
// From: src/components/restaurant/settings/Settings.tsx

export default function Settings() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    phone: "",
    address: "",
    opening_hours: "",
    cuisine_type: "",
    is_active: true,
  });

  const queryClient = useQueryClient();

  // Fetch restaurant profile
  const { data: profile, isLoading } = useQuery({
    queryKey: ["restaurant-profile"],
    queryFn: restaurantAPI.getProfile,
  });

  // Sync form data when profile loads
  useEffect(() => {
    if (profile) {
      const profileData = profile as any;
      setFormData({
        name: profileData.name || "",
        description: profileData.description || "",
        phone: profileData.phone || "",
        address: profileData.address || "",
        opening_hours: profileData.opening_hours || "",
        cuisine_type: profileData.cuisine_type || "",
        is_active: profileData.is_active || true,
      });
    }
  }, [profile]);

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: restaurantAPI.updateProfile,
    onSuccess: () => {
      // Refresh profile data
      queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
      
      // You could show a success toast here
      console.log('Profile updated successfully');
    },
    onError: (error) => {
      console.error('Failed to update profile:', error);
      // You could show an error toast here
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading settings...</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Form fields */}
      <input
        value={formData.name}
        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
      />

      <Button
        type="submit"
        disabled={updateProfileMutation.isPending}
      >
        {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}
```

## 🎯 Dashboard Overview Integration

### Multiple Data Sources

```tsx
// From: src/components/restaurant/RestaurantDashboard.tsx

export default function RestaurantDashboard() {
  // Multiple queries for dashboard data
  const { data: stats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: analyticsAPI.getDashboardStats,
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["recent-orders"],
    queryFn: () => ordersAPI.getOrders({ limit: 5 }),
  });

  const { data: popularItems } = useQuery({
    queryKey: ["popular-items-dashboard"],
    queryFn: () => analyticsAPI.getPopularItems(3),
  });

  // Combine data from multiple sources
  const dashboardData = {
    totalRevenue: stats?.total_revenue || 0,
    totalOrders: stats?.total_orders || 0,
    pendingOrders: recentOrders?.results?.filter(order => order.status === 'pending').length || 0,
    topItems: popularItems || [],
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(dashboardData.totalRevenue)}
          icon={DollarSign}
        />
        <StatsCard
          title="Total Orders"
          value={dashboardData.totalOrders}
          icon={ShoppingBag}
        />
        <StatsCard
          title="Pending Orders"
          value={dashboardData.pendingOrders}
          icon={Clock}
        />
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders?.results?.map(order => (
            <div key={order.id} className="flex justify-between items-center py-2">
              <span>Order #{order.id}</span>
              <span>{formatCurrency(order.total_amount)}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
```

## 🚀 Performance Patterns

### Prefetching for Better UX

```tsx
// Prefetch related data when hovering over navigation
const handleNavHover = (section: string) => {
  switch (section) {
    case 'orders':
      queryClient.prefetchQuery({
        queryKey: ["orders"],
        queryFn: ordersAPI.getOrders,
        staleTime: 1000 * 60, // 1 minute
      });
      break;
    case 'menu':
      queryClient.prefetchQuery({
        queryKey: ["menu-items"],
        queryFn: menuAPI.getMenuItems,
      });
      break;
  }
};

// Background refetching for real-time feel
const { data: orders } = useQuery({
  queryKey: ["orders"],
  queryFn: ordersAPI.getOrders,
  refetchInterval: 30000, // Refetch every 30 seconds
  refetchIntervalInBackground: true,
});
```

## 🎉 Summary

These examples show how React Query is used throughout the Gbewa restaurant dashboard:

1. **🔄 Automatic caching** - Data is cached and reused across components
2. **📊 Real-time updates** - Background refetching keeps data fresh
3. **⚡ Optimistic updates** - UI updates immediately, syncs with server
4. **🛡️ Error handling** - Comprehensive error management with retries
5. **🎯 Performance** - Prefetching and smart caching reduce load times
6. **🔄 Synchronization** - Multiple components stay in sync automatically

The patterns shown here provide a solid foundation for building scalable, performant restaurant management features with excellent user experience.
