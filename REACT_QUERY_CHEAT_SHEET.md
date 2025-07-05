# React Query Cheat Sheet - Gbewa Dashboard

## 🚀 Quick Reference

### Basic Setup

```typescript
// Provider Setup
<RestaurantQueryProvider>
  <YourComponent />
</RestaurantQueryProvider>

// In Components
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
```

### Data Fetching

```typescript
// Basic Query
const { data, isLoading, error } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});

// Query with Parameters
const { data: orders } = useQuery({
  queryKey: ['orders', { status, date }],
  queryFn: () => orderAPI.getOrders({ status, date }),
});

// Conditional Query
const { data: orderDetails } = useQuery({
  queryKey: ['order', orderId],
  queryFn: () => orderAPI.getOrderById(orderId),
  enabled: !!orderId, // Only run if orderId exists
});
```

### Mutations

```typescript
// Basic Mutation
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['menu-items'] });
  },
  onError: (error) => {
    console.error('Failed to create item:', error);
  },
});

// Using Mutation
const handleCreate = (newItem) => {
  createItemMutation.mutate(newItem);
};

// Optimistic Update
const updateItemMutation = useMutation({
  mutationFn: menuAPI.updateMenuItem,
  onMutate: async (newItem) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ['menu-items'] });
    
    // Snapshot current value
    const previousItems = queryClient.getQueryData(['menu-items']);
    
    // Optimistically update
    queryClient.setQueryData(['menu-items'], (old) => 
      old.map(item => item.id === newItem.id ? newItem : item)
    );
    
    return { previousItems };
  },
  onError: (err, newItem, context) => {
    // Rollback on error
    queryClient.setQueryData(['menu-items'], context.previousItems);
  },
  onSettled: () => {
    // Refetch after error or success
    queryClient.invalidateQueries({ queryKey: ['menu-items'] });
  },
});
```

### Cache Management

```typescript
// Invalidate specific queries
queryClient.invalidateQueries({ queryKey: ['menu-items'] });

// Invalidate all queries starting with key
queryClient.invalidateQueries({ queryKey: ['orders'] });

// Set query data manually
queryClient.setQueryData(['menu-items'], newMenuItems);

// Remove query from cache
queryClient.removeQueries({ queryKey: ['menu-items'] });

// Prefetch data
queryClient.prefetchQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});
```

### Loading States

```typescript
// Multiple loading states
const { data: menuItems, isLoading: isLoadingItems } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});

const { data: categories, isLoading: isLoadingCategories } = useQuery({
  queryKey: ['categories'],
  queryFn: menuAPI.getCategories,
});

// Combined loading
const isLoading = isLoadingItems || isLoadingCategories;

// Mutation loading
const { mutate: createItem, isPending: isCreating } = useMutation({
  mutationFn: menuAPI.createMenuItem,
});
```

### Error Handling

```typescript
// Query error handling
const { data, error, isError } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
  retry: 3,
  retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
});

if (isError) {
  return <div>Error: {error.message}</div>;
}

// Mutation error handling
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onError: (error) => {
    if (error.response?.status === 401) {
      // Handle authentication error
      router.push('/restaurant/login');
    } else {
      // Handle other errors
      toast.error('Failed to create item');
    }
  },
});
```

### Common Patterns

```typescript
// Dependent Queries
const { data: restaurant } = useQuery({
  queryKey: ['restaurant'],
  queryFn: restaurantAPI.getProfile,
});

const { data: menu } = useQuery({
  queryKey: ['menu', restaurant?.id],
  queryFn: () => menuAPI.getMenuByRestaurant(restaurant.id),
  enabled: !!restaurant?.id,
});

// Infinite Queries (for pagination)
const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useInfiniteQuery({
  queryKey: ['orders'],
  queryFn: ({ pageParam = 0 }) => orderAPI.getOrders({ page: pageParam }),
  getNextPageParam: (lastPage, pages) => 
    lastPage.hasMore ? pages.length : undefined,
});

// Background Refetch
const { data, refetch } = useQuery({
  queryKey: ['orders'],
  queryFn: orderAPI.getOrders,
  refetchInterval: 30000, // Refetch every 30 seconds
});
```

### Configuration Options

```typescript
// Query Options
const queryOptions = {
  staleTime: 1000 * 60 * 5,        // 5 minutes
  gcTime: 1000 * 60 * 10,          // 10 minutes
  retry: 3,                        // Retry count
  refetchOnWindowFocus: true,      // Refetch on focus
  refetchOnMount: true,            // Refetch on mount
  refetchOnReconnect: true,        // Refetch on reconnect
  enabled: true,                   // Enable query
};

// Mutation Options
const mutationOptions = {
  retry: 1,                        // Retry count for mutations
  retryDelay: 1000,               // Retry delay
};
```

## 🎯 Best Practices

1. **Query Keys**: Use arrays for query keys with parameters
2. **Error Handling**: Always handle errors gracefully
3. **Loading States**: Show loading indicators for better UX
4. **Optimistic Updates**: Use for instant feedback
5. **Cache Invalidation**: Invalidate relevant queries after mutations
6. **Dependent Queries**: Use `enabled` for conditional queries
7. **Background Updates**: Use `refetchInterval` for real-time data

## 🔧 Debugging

```typescript
// Enable DevTools (already configured in provider)
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Check query state
const queryClient = useQueryClient();
const queryState = queryClient.getQueryState(['menu-items']);
console.log(queryState);

// Check cache
const cachedData = queryClient.getQueryData(['menu-items']);
console.log(cachedData);
```

## 📝 Notes

- React Query DevTools are available in development mode
- All queries are automatically cached and shared across components
- Mutations don't cache by default (use queries for that)
- Use `queryClient.invalidateQueries()` after successful mutations
- Error boundaries can catch query errors if needed
