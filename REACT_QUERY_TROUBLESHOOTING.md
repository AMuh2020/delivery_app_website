# React Query Troubleshooting Guide

## 🚨 Common Issues and Solutions

### 1. "No QueryClient set" Error

**Problem**: Components trying to use React Query hooks without a QueryClient provider.

**Solution**:
```typescript
// Wrap your component with RestaurantQueryProvider
<RestaurantQueryProvider>
  <YourComponent />
</RestaurantQueryProvider>
```

**Example from project**:
```typescript
// ✅ Correct - Login page wrapped with provider
export default function LoginPage() {
  return (
    <RestaurantQueryProvider>
      <RestaurantLogin />
    </RestaurantQueryProvider>
  );
}
```

### 2. Data Not Updating After Mutation

**Problem**: UI doesn't reflect changes after creating/updating data.

**Solution**: Invalidate relevant queries after successful mutations.

```typescript
// ✅ Correct - Invalidate queries after mutation
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['menu-items'] });
  },
});
```

### 3. Infinite Re-renders

**Problem**: Component re-renders continuously due to query key changes.

**Solution**: Use stable query keys and dependencies.

```typescript
// ❌ Incorrect - Object recreated on every render
const { data } = useQuery({
  queryKey: ['orders', { status: orderStatus }],
  queryFn: () => orderAPI.getOrders({ status: orderStatus }),
});

// ✅ Correct - Stable query key
const { data } = useQuery({
  queryKey: ['orders', orderStatus],
  queryFn: () => orderAPI.getOrders({ status: orderStatus }),
});
```

### 4. Stale Data Showing

**Problem**: Old data displays even after updates.

**Solution**: Configure appropriate stale time or force refetch.

```typescript
// Option 1: Reduce stale time
const { data } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
  staleTime: 0, // Always consider stale
});

// Option 2: Force refetch
const { data, refetch } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});

// Manually refetch when needed
refetch();
```

### 5. Network Errors Not Handled

**Problem**: Network errors crash the component or show poor UX.

**Solution**: Implement proper error handling.

```typescript
// ✅ Correct - Handle errors gracefully
const { data, error, isError, isLoading } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});

if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error: {error.message}</div>;
```

### 6. Dependent Queries Running Too Early

**Problem**: Queries run before dependencies are available.

**Solution**: Use the `enabled` option.

```typescript
// ✅ Correct - Wait for restaurant data
const { data: restaurant } = useQuery({
  queryKey: ['restaurant'],
  queryFn: restaurantAPI.getProfile,
});

const { data: menu } = useQuery({
  queryKey: ['menu', restaurant?.id],
  queryFn: () => menuAPI.getMenuByRestaurant(restaurant.id),
  enabled: !!restaurant?.id, // Only run if restaurant exists
});
```

### 7. Authentication Errors

**Problem**: API calls fail with 401 errors after token expiration.

**Solution**: Handle authentication errors globally.

```typescript
// ✅ Correct - Handle auth errors in mutations
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onError: (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      router.push('/restaurant/login');
    }
  },
});
```

### 8. Memory Leaks

**Problem**: Queries continue running after component unmount.

**Solution**: React Query handles this automatically, but you can cancel manually if needed.

```typescript
// Manual cancellation (usually not needed)
useEffect(() => {
  return () => {
    queryClient.cancelQueries({ queryKey: ['menu-items'] });
  };
}, []);
```

### 9. DevTools Not Showing

**Problem**: React Query DevTools not visible in development.

**Solution**: Ensure DevTools are included in development.

```typescript
// Check RestaurantQueryProvider.tsx
{process.env.NODE_ENV === 'development' && (
  <ReactQueryDevtools initialIsOpen={false} />
)}
```

### 10. Background Refetch Not Working

**Problem**: Data doesn't update when switching browser tabs.

**Solution**: Check refetch configuration.

```typescript
// ✅ Correct - Enable background refetch
const { data } = useQuery({
  queryKey: ['orders'],
  queryFn: orderAPI.getOrders,
  refetchOnWindowFocus: true,
  refetchOnMount: true,
  refetchOnReconnect: true,
});
```

## 🔍 Debugging Tips

### 1. Use React Query DevTools

```typescript
// DevTools show:
// - Query status (loading, error, success)
// - Query data
// - Cache contents
// - Background refetch activity
```

### 2. Check Query State

```typescript
const queryClient = useQueryClient();
const queryState = queryClient.getQueryState(['menu-items']);
console.log('Query State:', queryState);
```

### 3. Monitor Cache

```typescript
const cachedData = queryClient.getQueryData(['menu-items']);
console.log('Cached Data:', cachedData);
```

### 4. Log API Calls

```typescript
// In api.ts - Add request/response interceptors
api.interceptors.request.use(config => {
  console.log('API Request:', config);
  return config;
});

api.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

## 📋 Debugging Checklist

- [ ] QueryClient provider is wrapped around components
- [ ] Query keys are stable (not recreated on every render)
- [ ] Mutations invalidate relevant queries
- [ ] Error handling is implemented
- [ ] Loading states are shown
- [ ] Authentication errors are handled
- [ ] Dependent queries use `enabled` option
- [ ] Network errors are gracefully handled
- [ ] DevTools are enabled in development
- [ ] Background refetch is configured correctly

## 🛠️ Common Fixes

### Force Refetch All Queries
```typescript
queryClient.invalidateQueries();
```

### Clear All Cache
```typescript
queryClient.clear();
```

### Retry Failed Query
```typescript
const { refetch } = useQuery({
  queryKey: ['menu-items'],
  queryFn: menuAPI.getMenuItems,
});

// Manually retry
refetch();
```

### Reset Query Client
```typescript
queryClient.resetQueries();
```

## 🎯 Performance Tips

1. **Use appropriate stale time** to reduce unnecessary requests
2. **Implement background refetch** for real-time data
3. **Use optimistic updates** for instant feedback
4. **Prefetch data** for anticipated user actions
5. **Remove unused queries** to free memory
6. **Use query cancellation** for expensive operations

## 📞 Getting Help

If you're still having issues:

1. Check the [React Query documentation](https://tanstack.com/query/latest)
2. Review the [GitHub issues](https://github.com/TanStack/query/issues)
3. Look at the project's implementation in:
   - `src/components/providers/RestaurantQueryProvider.tsx`
   - `src/lib/api.ts`
   - `src/components/restaurant/*/` (example implementations)

## 🔧 Project-Specific Notes

### API Configuration
- Base URL: Set in `.env.local` as `NEXT_PUBLIC_API_URL`
- Authentication: Token-based with automatic header injection
- Error handling: Centralized in `api.ts`

### Query Keys Convention
- `['menu-items']` - All menu items
- `['menu-categories']` - Menu categories
- `['orders']` - Orders list
- `['order', orderId]` - Specific order
- `['restaurant-profile']` - Restaurant profile
- `['analytics']` - Analytics data

### Mutation Patterns
- Always invalidate relevant queries on success
- Handle authentication errors globally
- Show loading states during mutations
- Implement optimistic updates where appropriate
