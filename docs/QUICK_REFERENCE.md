# Restaurant Portal - Quick Reference Guide

**For:** Developers working on the restaurant portal  
**Version:** 1.0  
**Last Updated:** February 10, 2026

---

## Quick Start Commands

```bash
# Development
npm run dev                 # Start dev server with Turbopack
npm run build              # Production build
npm run start              # Start production server
npm run lint               # Run ESLint

# VS Code Task
# Press Cmd+Shift+P → "Tasks: Run Task" → "dev"
```

---

## File Structure Cheat Sheet

```
src/
├── app/restaurant/                    # Routes
│   ├── layout.tsx                    # Root layout + providers
│   ├── page.tsx                      # Redirects to /orders
│   ├── login/page.tsx                # Login page
│   ├── orders/page.tsx               # Order management
│   ├── menu/page.tsx                 # Menu management
│   └── settings/page.tsx             # Settings
│
├── components/restaurant/             # UI Components
│   ├── RestaurantLayout.tsx          # Main layout (336 lines)
│   ├── NotificationManager.tsx       # FCM handler
│   ├── auth/RestaurantLogin.tsx      # Login form
│   ├── orders/OrderManagement.tsx    # Orders UI (432 lines)
│   ├── menu/MenuManagement.tsx       # Menu tabs (148 lines)
│   └── settings/Settings.tsx         # Settings form (737 lines)
│
├── lib/                               # Core utilities
│   ├── api.ts                        # API client (754 lines) ⭐
│   ├── firebase.ts                   # Firebase config
│   ├── order-status-utils.tsx        # Status helpers
│   └── utils.ts                      # General utils
│
├── hooks/                             # Custom hooks
│   ├── useFirebaseNotifications.ts   # FCM hook
│   └── useAutoReload.ts              # Fallback reload
│
└── types/restaurant.ts                # All types (462 lines) ⭐
```

---

## Common Tasks

### Adding a New API Endpoint

```typescript
// 1. Add to lib/api.ts
export const newFeatureAPI = {
  getData: async () => {
    const restaurantId = getRestaurantId();
    if (!restaurantId) throw new Error('Restaurant ID not found');
    const response = await api.get(`/restaurants/${restaurantId}/feature/`);
    return response.data;
  },
  
  updateData: async (data: FeatureData) => {
    const restaurantId = getRestaurantId();
    const response = await api.patch(`/restaurants/${restaurantId}/feature/`, data);
    return response.data;
  },
};

// 2. Add types to types/restaurant.ts
export interface FeatureData {
  id: number;
  name: string;
  // ...
}

// 3. Use in component with React Query
const { data, isLoading } = useQuery({
  queryKey: ["feature-data"],
  queryFn: newFeatureAPI.getData,
});

const updateMutation = useMutation({
  mutationFn: newFeatureAPI.updateData,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["feature-data"] });
  },
});
```

### Creating a New Restaurant Page

```typescript
// 1. Create route: src/app/restaurant/newpage/page.tsx
"use client";
import RestaurantLayout from "@/components/restaurant/RestaurantLayout";
import NewPageComponent from "@/components/restaurant/NewPageComponent";

export default function NewPage() {
  return (
    <RestaurantLayout>
      <NewPageComponent />
    </RestaurantLayout>
  );
}

// 2. Create component: src/components/restaurant/NewPageComponent.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
// ... rest of component

// 3. Add to navigation in RestaurantLayout.tsx
const navigationItems = [
  // ... existing items
  {
    name: 'New Feature',
    href: '/restaurant/newpage',
    icon: IconName,
  },
];
```

### Adding Form Validation

```typescript
// Install Zod (recommended)
npm install zod

// Create schema
import { z } from 'zod';

const formSchema = z.object({
  email: z.string().email('Invalid email'),
  name: z.string().min(3, 'Name too short'),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price'),
});

// Use in component
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  const result = formSchema.safeParse(formData);
  if (!result.success) {
    setErrors(result.error.flatten().fieldErrors);
    return;
  }
  
  // Proceed with submission
  mutation.mutate(result.data);
};
```

### Debugging API Calls

```typescript
// Check what's being sent
console.log('🚀 Request:', {
  url: '/restaurants/1/orders/',
  method: 'GET',
  token: localStorage.getItem('restaurant_auth_token'),
  restaurantId: getRestaurantId(),
});

// Check response
const response = await ordersAPI.getOrders();
console.log('✅ Response:', response);

// Check error
try {
  await ordersAPI.getOrders();
} catch (error) {
  console.error('❌ Error:', {
    status: error.response?.status,
    data: error.response?.data,
    message: error.message,
  });
}
```

---

## Query Key Patterns

```typescript
// Orders
["orders"]                                    // All orders
["orders", "pending"]                         // Filtered by status
["orders", "pending", "2024-02-10"]          // With date filter
["orders", 123]                               // Single order

// Menu
["menu-data"]                                 // Consolidated data
["menu-items"]                                // Items only
["menu-items", categoryId]                    // By category

// Restaurant
["restaurant-profile"]                        // Profile data
["staff"]                                     // Staff list
["staff", staffId]                            // Single staff

// Settings
["cuisines"]                                  // Available cuisines
```

---

## Common Mutations

### Order Status Update

```typescript
const updateStatus = useMutation({
  mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
    ordersAPI.updateOrderStatus(id, status),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    toast.success('Order status updated');
  },
  onError: (error) => {
    toast.error(`Failed: ${error.message}`);
  },
});

updateStatus.mutate({ id: 123, status: OrderStatus.PREPARING });
```

### Menu Item Create/Update

```typescript
const createItem = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-data"] });
    setIsDialogOpen(false);
  },
});

createItem.mutate({
  name: "New Dish",
  price: "12.99",
  category_id: "1",
  image: imageFile,
});
```

### Profile Update

```typescript
const updateProfile = useMutation({
  mutationFn: restaurantAPI.updateProfile,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
  },
});

updateProfile.mutate({
  name: "Updated Name",
  opening_time: "09:00:00",
  is_active: true,
});
```

---

## Auth Helpers

```typescript
// Check if user is authenticated
const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('restaurant_auth_token');
};

// Get current user
const getCurrentUser = (): UserData | null => {
  const data = localStorage.getItem('restaurant_user_data');
  return data ? JSON.parse(data) : null;
};

// Get restaurant ID
const getRestaurantId = (): number | null => {
  const user = getCurrentUser();
  return user?.staff_details?.restaurant || null;
};

// Check if manager
const isManager = (): boolean => {
  const user = getCurrentUser();
  return user?.staff_details?.role === 'manager';
};

// Logout
const logout = () => {
  localStorage.clear();
  window.location.href = '/restaurant/login';
};
```

---

## Status Utilities

```typescript
import {
  getNextOrderStatuses,
  canRestaurantModifyOrderStatus,
  getOrderStatusLabel,
  OrderStatusBadge,
} from '@/lib/order-status-utils';

// Check if status can be modified
if (canRestaurantModifyOrderStatus(order.status)) {
  // Show action buttons
}

// Get next valid statuses
const nextStatuses = getNextOrderStatuses(order.status);
// Returns: [OrderStatus.ACCEPTED, OrderStatus.CANCELLED]

// Render status badge
<OrderStatusBadge status={order.status} />

// Get status label
const label = getOrderStatusLabel(OrderStatus.PREPARING);
// Returns: "Preparing"
```

---

## FCM Integration

```typescript
// Check if FCM is available
const { isSupported, token } = useFirebaseNotifications();

// Request permission
const requestPermission = async () => {
  const { requestPermission } = useFirebaseNotifications();
  await requestPermission();
};

// Listen for notifications
useFirebaseNotifications({
  onOrdersRefresh: () => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  },
});

// Send token to backend (done automatically on login)
await notificationsAPI.sendFCMToken(token, {
  userAgent: navigator.userAgent,
  platform: navigator.platform,
  deviceType: 'desktop',
});
```

---

## Formatting Utilities

```typescript
import { formatCurrency, formatDate, cn } from '@/lib/utils';

// Currency
formatCurrency("15.99")         // "$15.99"
formatCurrency(15.99)           // "$15.99"

// Date
formatDate("2024-02-10T10:30:00Z")  // "Feb 10, 2024 10:30 AM"

// Classnames
cn("base-class", condition && "conditional-class", {
  "active": isActive,
  "disabled": isDisabled,
})
```

---

## Error Handling Patterns

```typescript
// In mutations
const mutation = useMutation({
  mutationFn: someAPI.update,
  onError: (error) => {
    // Type-safe error handling
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      toast.error(`Update failed: ${message}`);
    } else {
      toast.error('An unexpected error occurred');
    }
  },
});

// In queries
const { data, error, isError } = useQuery({
  queryKey: ["data"],
  queryFn: someAPI.getData,
  retry: 1,
  onError: (error) => {
    console.error('Fetch failed:', error);
  },
});

if (isError) {
  return <ErrorDisplay message={error.message} />;
}
```

---

## Component Patterns

### Loading States

```typescript
if (isLoading) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-gray-500">Loading...</div>
    </div>
  );
}
```

### Empty States

```typescript
if (!data || data.length === 0) {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 mb-4">No items found</p>
      <Button onClick={() => setIsDialogOpen(true)}>
        Add First Item
      </Button>
    </div>
  );
}
```

### Form with Mutation

```typescript
const [formData, setFormData] = useState<FormData>({...});

const mutation = useMutation({
  mutationFn: api.submit,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["data"] });
    setIsDialogOpen(false);
    toast.success('Saved successfully');
  },
});

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  mutation.mutate(formData);
};

return (
  <form onSubmit={handleSubmit}>
    {/* Form fields */}
    <Button type="submit" disabled={mutation.isPending}>
      {mutation.isPending ? 'Saving...' : 'Save'}
    </Button>
  </form>
);
```

---

## Testing Tips

### Manual Testing Checklist

```markdown
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (error shown?)
- [ ] Logout and verify redirect
- [ ] Create order (via mobile app/admin)
- [ ] Update order status
- [ ] Check FCM notification received
- [ ] Add menu item with image
- [ ] Edit menu item
- [ ] Delete menu item
- [ ] Add staff member (manager only)
- [ ] Update restaurant settings
- [ ] Upload logo/banner
- [ ] Test on mobile screen size
- [ ] Test in incognito mode
- [ ] Test with FCM disabled
```

### Browser Console Checks

```javascript
// Verify auth
localStorage.getItem('restaurant_auth_token')
JSON.parse(localStorage.getItem('restaurant_user_data'))

// Check FCM
localStorage.getItem('fcm_token')
navigator.serviceWorker.getRegistrations()

// Force state
localStorage.setItem('DEBUG', 'true')
```

---

## Environment Variables

```env
# Required
NEXT_PUBLIC_API_URL=https://api.amalgbewa.com/api

# Firebase (all required)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=

# Optional
NEXT_PUBLIC_DEBUG=true
```

---

## Git Workflow

```bash
# Feature branch
git checkout -b feature/new-feature

# Commit with descriptive messages
git commit -m "feat: add order filtering by date"
git commit -m "fix: resolve FCM token refresh issue"
git commit -m "docs: update API documentation"

# Push and create PR
git push origin feature/new-feature

# Commit message prefixes:
# feat: new feature
# fix: bug fix
# docs: documentation
# style: formatting
# refactor: code restructuring
# test: adding tests
# chore: maintenance
```

---

## Useful VS Code Snippets

Add to `.vscode/snippets.code-snippets`:

```json
{
  "React Query Mutation": {
    "prefix": "rqmutation",
    "body": [
      "const ${1:name}Mutation = useMutation({",
      "  mutationFn: ${2:api}.${3:method},",
      "  onSuccess: () => {",
      "    queryClient.invalidateQueries({ queryKey: [\"${4:key}\"] });",
      "  },",
      "});"
    ]
  },
  
  "React Query": {
    "prefix": "rquery",
    "body": [
      "const { data: ${1:name}, isLoading } = useQuery({",
      "  queryKey: [\"${2:key}\"],",
      "  queryFn: ${3:api}.${4:method},",
      "});"
    ]
  }
}
```

---

## Performance Tips

```typescript
// 1. Memoize expensive calculations
const filteredData = useMemo(() => 
  data.filter(item => item.status === status),
  [data, status]
);

// 2. Prevent unnecessary rerenders
const MemoizedComponent = memo(ExpensiveComponent);

// 3. Lazy load components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Spinner />,
});

// 4. Debounce search inputs
const debouncedSearch = useDebounce(searchTerm, 300);

// 5. Configure React Query stale times
queryClient.setQueryDefaults(['orders'], {
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

---

## Resources

- **Documentation:** [docs/RESTAURANT_PORTAL_DOCUMENTATION.md](./RESTAURANT_PORTAL_DOCUMENTATION.md)
- **Code Review:** [docs/RESTAURANT_CODE_REVIEW.md](./RESTAURANT_CODE_REVIEW.md)
- **Order Status:** [ORDER_STATUS_UPDATE_SUMMARY.md](../ORDER_STATUS_UPDATE_SUMMARY.md)
- **Copilot Instructions:** [.github/copilot-instructions.md](../.github/copilot-instructions.md)

---

*Quick reference for rapid development. See full documentation for detailed explanations.*
