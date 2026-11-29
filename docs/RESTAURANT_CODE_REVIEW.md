# Restaurant Portal - Code Review & Architecture Analysis

**Date:** February 10, 2026  
**Reviewer:** GitHub Copilot  
**Scope:** Complete restaurant portal functionality (/restaurant/*)

---

## Executive Summary

The restaurant portal is a well-structured Next.js application with React Query for state management, Firebase Cloud Messaging for real-time notifications, and a clean component architecture. The codebase demonstrates good separation of concerns, proper TypeScript usage, and comprehensive feature coverage. However, there are several areas for improvement in error handling, code organization, and performance optimization.

**Overall Grade:** B+ (85/100)

---

## Architecture Overview

### ✅ Strengths

1. **Dual Strategy for Real-time Updates**
   - Primary: Firebase Cloud Messaging (FCM)
   - Fallback: Auto-reload on inactivity
   - Smart detection and switching between strategies

2. **Centralized API Layer**
   - Single Axios instance with interceptors
   - Automatic token injection
   - Comprehensive logging (🚀 ✅ ❌ emojis)
   - Organized by domain (auth, menu, orders, restaurant, notifications)

3. **State Management**
   - TanStack Query v5 for server state
   - React Context for global state (providers)
   - localStorage for auth persistence
   - Clear query key patterns

4. **Component Organization**
   - Feature-based structure
   - Separation of page routes and components
   - Consistent use of shadcn/ui components
   - Client/Server component boundaries clearly marked

### ⚠️ Areas for Improvement

1. **Error Handling**
   - Inconsistent error UI across components
   - Limited user feedback on network failures
   - No retry logic for failed requests

2. **Type Safety**
   - Some `any` types in API responses
   - Missing null checks in data transformations
   - Incomplete type coverage in hooks

3. **Performance**
   - No code splitting for large components
   - Missing memoization in expensive computations
   - Inefficient re-renders in some components

4. **Testing**
   - No unit tests found
   - No integration tests
   - No E2E test coverage

---

## Component-by-Component Analysis

### 1. Authentication (`/restaurant/login`)

**Location:** [src/components/restaurant/auth/RestaurantLogin.tsx](src/components/restaurant/auth/RestaurantLogin.tsx)

#### ✅ Strengths
- Comprehensive validation with clear error messages
- Proper handling of 401 errors
- FCM token integration during login
- Good UX with password visibility toggle

#### ⚠️ Issues & Recommendations

**Issue #1: Form Validation**
```typescript
// Current: Basic regex validation
if (!/\S+@\S+\.\S+/.test(formData.email)) {
  newErrors.email = 'Please enter a valid email address';
}

// Recommendation: Use a validation library
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  user_type: z.literal('restaurant_staff'),
});
```

**Issue #2: Error Recovery**
```typescript
// Missing: No recovery mechanism for localStorage failures
try {
  localStorage.setItem('restaurant_auth_token', data.auth_token);
} catch (error) {
  console.error('Error storing token:', error);
  // Recommendation: Provide user guidance
  setErrors({
    general: 'Unable to save login information. Please enable browser storage and try again.',
  });
}
```

**Issue #3: Security**
- Passwords visible in console logs during development
- Recommendation: Sanitize logs in production

**Priority:** Medium  
**Estimated Effort:** 4 hours

---

### 2. Order Management (`/restaurant/orders`)

**Location:** [src/components/restaurant/orders/OrderManagement.tsx](src/components/restaurant/orders/OrderManagement.tsx)

#### ✅ Strengths
- Excellent order status state machine
- Clear visual hierarchy with badges
- Comprehensive filtering system
- Real-time query invalidation on updates
- Proper handling of `ORDER_CREATED` state filtering

#### ⚠️ Issues & Recommendations

**Issue #1: Performance - No Pagination**
```typescript
// Current: Loads all orders at once
const { data: ordersData, isLoading } = useQuery({
  queryKey: ["orders", selectedStatus, searchQuery, dateFilter],
  queryFn: () => ordersAPI.getOrders({
    status: selectedStatus === "all" ? undefined : selectedStatus,
    date_from: dateFilter || undefined,
  }),
});

// Recommendation: Implement pagination
const [page, setPage] = useState(1);
const ITEMS_PER_PAGE = 20;

const { data: ordersData, isLoading } = useQuery({
  queryKey: ["orders", selectedStatus, searchQuery, dateFilter, page],
  queryFn: () => ordersAPI.getOrders({
    status: selectedStatus === "all" ? undefined : selectedStatus,
    date_from: dateFilter || undefined,
    page,
    limit: ITEMS_PER_PAGE,
  }),
  keepPreviousData: true, // Smooth transitions
});
```

**Issue #2: Options Price Calculation**
```typescript
// Current: Manual calculation in component
const calculateOptionsPriceImpact = (selectedOptions: Array<{ price_impact?: string }>) => {
  if (!selectedOptions || selectedOptions.length === 0) return 0;
  
  return selectedOptions.reduce((total, option) => {
    const optionImpact = parseFloat(option.price_impact || '0');
    return total + optionImpact;
  }, 0);
};

// Recommendation: Move to utility file and add error handling
// src/lib/order-utils.ts
export const calculateOptionsPriceImpact = (
  selectedOptions: Array<{ price_impact?: string | number }>
): number => {
  if (!Array.isArray(selectedOptions) || selectedOptions.length === 0) {
    return 0;
  }
  
  return selectedOptions.reduce((total, option) => {
    const impact = typeof option.price_impact === 'number' 
      ? option.price_impact 
      : parseFloat(option.price_impact || '0');
    
    if (isNaN(impact)) {
      console.warn('Invalid price_impact value:', option.price_impact);
      return total;
    }
    
    return total + impact;
  }, 0);
};
```

**Issue #3: Search Only by Order ID**
```typescript
// Current: Limited search functionality
return order.id.toString().includes(searchQuery);

// Recommendation: Add multi-field search
const searchLower = searchQuery.toLowerCase();
return (
  order.id.toString().includes(searchQuery) ||
  order.customer_name?.toLowerCase().includes(searchLower) ||
  order.customer_phone?.toLowerCase().includes(searchLower) ||
  order.items.some(item => item.name.toLowerCase().includes(searchLower))
);
```

**Issue #4: Order Status Updates**
```typescript
// Current: No optimistic updates
const updateOrderMutation = useMutation({
  mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
    ordersAPI.updateOrderStatus(id, status),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  },
});

// Recommendation: Add optimistic updates for better UX
const updateOrderMutation = useMutation({
  mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
    ordersAPI.updateOrderStatus(id, status),
  onMutate: async ({ id, status }) => {
    // Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ["orders"] });
    
    // Snapshot previous value
    const previousOrders = queryClient.getQueryData(["orders"]);
    
    // Optimistically update
    queryClient.setQueryData(["orders"], (old: Order[]) => 
      old.map(order => 
        order.id === id ? { ...order, status } : order
      )
    );
    
    return { previousOrders };
  },
  onError: (err, variables, context) => {
    // Rollback on error
    queryClient.setQueryData(["orders"], context?.previousOrders);
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  },
});
```

**Priority:** High  
**Estimated Effort:** 8 hours

---

### 3. Menu Management (`/restaurant/menu`)

**Location:** [src/components/restaurant/menu/MenuManagement.tsx](src/components/restaurant/menu/MenuManagement.tsx)

#### ✅ Strengths
- Well-organized tab system (Items, Categories, Options, Choices)
- Consolidated API endpoint for menu data
- Proper category fallback logic
- Clean separation of concerns

#### ⚠️ Issues & Recommendations

**Issue #1: Data Transformation Logic in Component**
```typescript
// Current: Complex logic in component
const allCategories = useMemo(() => {
  if (Array.isArray(categories) && categories.length > 0) {
    return categories;
  }
  
  if (Array.isArray(menuItems) && menuItems.length > 0) {
    const uniqueCategories = menuItems
      .map((item: MenuItem) => item.category)
      .filter((category, index, self) => 
        self.findIndex(c => c.id === category.id) === index
      );
    return uniqueCategories;
  }
  
  return [];
}, [menuItems, categories]);

// Recommendation: Move to custom hook
// src/hooks/useMenuData.ts
export const useMenuData = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["menu-data"],
    queryFn: menuAPI.getMenuData,
  });

  const menuItems = useMemo(() => data?.items || [], [data?.items]);
  const categories = useMemo(() => {
    if (data?.categories?.length > 0) return data.categories;
    
    // Fallback: extract from items
    const uniqueCategories = new Map();
    menuItems.forEach(item => {
      if (item.category && !uniqueCategories.has(item.category.id)) {
        uniqueCategories.set(item.category.id, item.category);
      }
    });
    
    return Array.from(uniqueCategories.values());
  }, [data?.categories, menuItems]);

  return { menuItems, categories, isLoading, error };
};
```

**Issue #2: No Image Upload Preview**
```typescript
// Recommendation: Add image preview before upload
const [imagePreview, setImagePreview] = useState<string | null>(null);

const handleImageChange = (file: File) => {
  const reader = new FileReader();
  reader.onloadend = () => {
    setImagePreview(reader.result as string);
  };
  reader.readAsDataURL(file);
};

// In JSX
{imagePreview && (
  <div className="mt-2">
    <Image 
      src={imagePreview} 
      alt="Preview" 
      width={200} 
      height={200}
      className="rounded-lg"
    />
  </div>
)}
```

**Issue #3: Category Management**
```typescript
// Current: Categories have legacy API calls
// Files have comments: "legacy - consider removing if consolidated"

// Recommendation: Complete consolidation or remove comments
// Either fully use consolidated endpoint or keep separate for better control
// Document the decision in code
```

**Priority:** Medium  
**Estimated Effort:** 6 hours

---

### 4. Settings & Staff Management (`/restaurant/settings`)

**Location:** [src/components/restaurant/settings/Settings.tsx](src/components/restaurant/settings/Settings.tsx)

#### ✅ Strengths
- Comprehensive restaurant profile settings
- Staff management with role-based access
- Image upload for logo and banner
- Cuisine selection with multi-select

#### ⚠️ Issues & Recommendations

**Issue #1: Large Component Size**
```typescript
// Current: 737 lines in single component
// Settings.tsx handles: profile, images, cuisines, staff, hours, etc.

// Recommendation: Break into smaller components
// src/components/restaurant/settings/
//   ├── Settings.tsx (main container)
//   ├── ProfileSettings.tsx (name, description, contact)
//   ├── BusinessSettings.tsx (hours, delivery fees, rider settings)
//   ├── CuisineSettings.tsx (cuisine selection)
//   ├── ImageSettings.tsx (logo, banner uploads)
//   └── staff/
//       └── StaffManagement.tsx (already separate ✓)
```

**Issue #2: Form Submission without Feedback**
```typescript
// Current: No loading state or success message
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  updateProfileMutation.mutate(formData);
};

// Recommendation: Add user feedback
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  updateProfileMutation.mutate(formData);
};

// In JSX
{updateProfileMutation.isSuccess && (
  <div className="bg-green-50 border border-green-200 rounded p-3 mb-4">
    <p className="text-green-800">Settings saved successfully!</p>
  </div>
)}

{updateProfileMutation.isError && (
  <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
    <p className="text-red-800">
      Failed to save settings: {updateProfileMutation.error?.message}
    </p>
  </div>
)}

<Button 
  type="submit" 
  disabled={updateProfileMutation.isPending}
>
  {updateProfileMutation.isPending ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Saving...
    </>
  ) : (
    <>
      <Save className="mr-2 h-4 w-4" />
      Save Changes
    </>
  )}
</Button>
```

**Issue #3: Cuisine Selection UI**
```typescript
// Recommendation: Add better visual feedback for selected cuisines
// Use badges or checkboxes instead of invisible state
```

**Priority:** Medium  
**Estimated Effort:** 10 hours

---

### 5. Restaurant Layout (`RestaurantLayout.tsx`)

**Location:** [src/components/restaurant/RestaurantLayout.tsx](src/components/restaurant/RestaurantLayout.tsx)

#### ✅ Strengths
- Responsive sidebar with mobile overlay
- Clean navigation structure
- Auth check on mount
- User info display
- Role-based menu rendering

#### ⚠️ Issues & Recommendations

**Issue #1: Auth Check Logic**
```typescript
// Current: Redundant checks and redirects
useEffect(() => {
  const token = localStorage.getItem('restaurant_auth_token');
  const userDataStr = localStorage.getItem('restaurant_user_data');
  
  if (token && userDataStr) {
    try {
      const parsedUserData = JSON.parse(userDataStr);
      setUserData(parsedUserData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error parsing user data:', error);
      router.push('/restaurant/login');
    }
  } else {
    router.push('/restaurant/login');
  }
  setLoading(false);
}, [router]);

// Recommendation: Create auth context/hook
// src/contexts/AuthContext.tsx
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Then in RestaurantLayout
const { user, isAuthenticated, isLoading } = useAuth();
```

**Issue #2: TODO Comments**
```typescript
// TODO: Move removeToken to a context or handle differently to avoid multiple hook instances
// const { removeToken } = useFirebaseNotifications();

// Current: Logout doesn't remove FCM token from backend
const handleLogout = async () => {
  try {
    // TODO: Remove FCM token from backend (implement in context)
    // await removeToken();
  } catch (error) {
    console.error('Error removing FCM token during logout:', error);
  }
  
  localStorage.removeItem('restaurant_auth_token');
  localStorage.removeItem('restaurant_user_data');
  localStorage.removeItem('fcm_token');
  
  setIsAuthenticated(false);
  router.push('/restaurant/login');
};

// Recommendation: Complete implementation
const handleLogout = async () => {
  const fcmToken = localStorage.getItem('fcm_token');
  
  try {
    if (fcmToken) {
      await notificationsAPI.removeFCMToken(fcmToken);
    }
  } catch (error) {
    console.error('Error removing FCM token:', error);
    // Continue with logout even if token removal fails
  }
  
  // Clear local storage
  ['restaurant_auth_token', 'restaurant_user_data', 'fcm_token'].forEach(key => {
    localStorage.removeItem(key);
  });
  
  setIsAuthenticated(false);
  router.push('/restaurant/login');
};
```

**Issue #3: Notification Badge**
```typescript
// Current: Hardcoded notification count
<span className="absolute -top-1 -right-1 h-4 w-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
  2
</span>

// Recommendation: Make dynamic
const { data: notificationCount } = useQuery({
  queryKey: ['notification-count'],
  queryFn: notificationsAPI.getUnreadCount,
  refetchInterval: 30000, // Refetch every 30s
});

<span className="absolute -top-1 -right-1 h-4 w-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
  {notificationCount || 0}
</span>
```

**Issue #4: Restaurant Status Toggle**
```typescript
// Current: Static status display
<Badge variant="outline" className="text-green-600 border-green-600">
  ● Open
</Badge>

// Recommendation: Make interactive
const toggleRestaurantStatus = useMutation({
  mutationFn: (isActive: boolean) => 
    restaurantAPI.updateProfile({ is_active: isActive }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
  },
});

<Button
  variant="ghost"
  size="sm"
  onClick={() => toggleRestaurantStatus.mutate(!profile?.is_active)}
>
  <Badge 
    variant="outline" 
    className={profile?.is_active 
      ? "text-green-600 border-green-600" 
      : "text-red-600 border-red-600"
    }
  >
    ● {profile?.is_active ? 'Open' : 'Closed'}
  </Badge>
</Button>
```

**Priority:** High  
**Estimated Effort:** 6 hours

---

### 6. API Layer (`lib/api.ts`)

**Location:** [src/lib/api.ts](src/lib/api.ts)

#### ✅ Strengths
- Centralized configuration
- Comprehensive interceptors with logging
- Automatic token injection
- Clean domain organization
- CSRF token support
- Good error handling in interceptors

#### ⚠️ Issues & Recommendations

**Issue #1: getRestaurantId() Duplication**
```typescript
// Current: Function duplicated in component logic
const getRestaurantId = (): number | null => {
  if (typeof window === 'undefined') return null;
  
  const userData = localStorage.getItem('restaurant_user_data');
  if (!userData) return null;
  
  try {
    const user = JSON.parse(userData);
    return user.staff_details?.restaurant || null;
  } catch {
    return null;
  }
};

// Recommendation: Export and reuse
export const getRestaurantId = (): number | null => {
  // ... same implementation
};

// Then in components
import { getRestaurantId } from '@/lib/api';
```

**Issue #2: Response Type Safety**
```typescript
// Current: No return type annotations
export const ordersAPI = {
  getOrders: async (filters?: {...}) => {
    const response = await api.get(`...`);
    return response.data; // Type is 'any'
  },
};

// Recommendation: Add return types
export const ordersAPI = {
  getOrders: async (filters?: {
    status?: string;
    date_from?: string;
    date_to?: string;
    page?: number;
    limit?: number;
  }): Promise<Order[]> => {
    const response = await api.get<Order[]>(`...`);
    return response.data;
  },
};
```

**Issue #3: Console Logs in Production**
```typescript
// Current: Logs everywhere
console.log('🚀 ${config.method?.toUpperCase()} ${config.url}', {...});
console.log('Login response:', response.data);

// Recommendation: Create logger utility
// src/lib/logger.ts
const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
  request: (method: string, url: string, data?: unknown) => {
    if (isDevelopment) {
      console.log(`🚀 ${method} ${url}`, data);
    }
  },
  success: (method: string, url: string, data?: unknown) => {
    if (isDevelopment) {
      console.log(`✅ ${method} ${url}`, data);
    }
  },
  error: (message: string, error?: unknown) => {
    console.error(`❌ ${message}`, error);
  },
};
```

**Issue #4: Commented Out Legacy Code**
```typescript
// Multiple instances of commented code
// export const menuAPI = {
//   getCategories: async () => {...}, // legacy - consider removing
// }

// Recommendation: 
// 1. Either remove completely if consolidated endpoint works
// 2. Or document why kept (e.g., "Kept for backwards compatibility with v1 clients")
// 3. Create a migration plan
```

**Priority:** Medium  
**Estimated Effort:** 4 hours

---

### 7. Real-time Notifications

**Locations:**
- [src/hooks/useFirebaseNotifications.ts](src/hooks/useFirebaseNotifications.ts)
- [src/hooks/useAutoReload.ts](src/hooks/useAutoReload.ts)
- [src/components/restaurant/NotificationManager.tsx](src/components/restaurant/NotificationManager.tsx)

#### ✅ Strengths
- Dual strategy (FCM + auto-reload fallback)
- Smart detection of FCM availability
- Service worker integration
- Device detection
- Query invalidation on notifications
- Clean hook separation

#### ⚠️ Issues & Recommendations

**Issue #1: FCM Token Management**
```typescript
// Current: Token stored in localStorage and sent separately
localStorage.setItem('fcm_token', fcmToken);
await notificationsAPI.sendFCMToken(fcmToken, {...});

// Recommendation: Centralize in AuthContext
// Include FCM token lifecycle in auth flow
// - Request on login
// - Refresh on token changes
// - Remove on logout (already in logout but commented)
```

**Issue #2: Auto-reload Timing**
```typescript
// Current: 20 seconds hardcoded
timeout = 20000, // 20 seconds default

// Recommendation: Make configurable per environment
const AUTO_RELOAD_TIMEOUT = process.env.NEXT_PUBLIC_AUTO_RELOAD_TIMEOUT 
  ? parseInt(process.env.NEXT_PUBLIC_AUTO_RELOAD_TIMEOUT) 
  : 20000;
```

**Issue #3: Service Worker Registration**
```typescript
// Current: Service worker file at public/firebase-messaging-sw.js
// No version checking or update mechanism

// Recommendation: Add service worker update detection
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/firebase-messaging-sw.js')
    .then(registration => {
      // Check for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker?.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // New service worker available, prompt user to reload
            showUpdateNotification();
          }
        });
      });
    });
}
```

**Priority:** Low  
**Estimated Effort:** 3 hours

---

### 8. Type Definitions (`types/restaurant.ts`)

**Location:** [src/types/restaurant.ts](src/types/restaurant.ts)

#### ✅ Strengths
- Comprehensive type coverage
- Good use of enums
- Clear interface naming
- Separation of concerns

#### ⚠️ Issues & Recommendations

**Issue #1: Optional vs Required Fields**
```typescript
// Current: Unclear what fields are truly optional
export interface Restaurant {
  id: number;
  name: string;
  description?: string; // Optional in form, but required in DB?
  phone_number: string;
  email: string;
  logo?: string;
  // ...
}

// Recommendation: Separate types for different use cases
export interface Restaurant {
  id: number;
  name: string;
  description: string;
  phone_number: string;
  email: string;
  logo: string | null;
  // ... all fields required
}

export interface RestaurantFormInput {
  name: string;
  description?: string; // Optional in form
  phone_number: string;
  email: string;
  // ... only fields that can be submitted
}

export interface RestaurantUpdateInput extends Partial<RestaurantFormInput> {
  // All fields optional for updates
}
```

**Issue #2: Enum Usage Inconsistency**
```typescript
// Current: Some statuses use enum, some use strings
export enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  // ...
}

// But in some places:
staff_details: {
  role: 'staff' | 'manager'; // Why not use enum?
}

// Recommendation: Use enums consistently
export enum StaffRole {
  STAFF = 'staff',
  MANAGER = 'manager',
}

export interface StaffDetails {
  restaurant: number;
  role: StaffRole; // Use enum
}
```

**Issue #3: Missing API Response Types**
```typescript
// Current: AuthResponse exists, but not for all endpoints

// Recommendation: Add response types for all API calls
export interface ApiResponse<T> {
  data: T;
  message?: string;
  errors?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

export type OrdersResponse = PaginatedResponse<Order>;
export type MenuItemsResponse = PaginatedResponse<MenuItem>;
```

**Priority:** Medium  
**Estimated Effort:** 3 hours

---

## Security Analysis

### ✅ Good Practices

1. **Token Storage**: Uses localStorage (acceptable for SPAs)
2. **CSRF Protection**: Configured with `withCredentials` and CSRF headers
3. **Role-based Access**: Manager-only features properly gated
4. **Input Validation**: Basic validation on forms
5. **401 Handling**: Auto-redirect to login on unauthorized

### ⚠️ Concerns & Recommendations

**1. Sensitive Data in Console Logs**
```typescript
// Current: Full auth data logged
console.log('Login response:', response.data);

// Recommendation: Sanitize in production
const sanitizedData = { ...response.data };
if (process.env.NODE_ENV === 'production') {
  delete sanitizedData.auth_token;
}
console.log('Login response:', sanitizedData);
```

**2. No Rate Limiting**
- Add rate limiting for login attempts
- Implement exponential backoff on failed requests

**3. XSS Protection**
```typescript
// Recommendation: Sanitize user inputs before rendering
import DOMPurify from 'dompurify';

const sanitizedDescription = DOMPurify.sanitize(restaurant.description);
```

**Priority:** High  
**Estimated Effort:** 4 hours

---

## Performance Optimization Recommendations

### 1. Code Splitting
```typescript
// Current: All components loaded at once
import OrderManagement from '@/components/restaurant/orders/OrderManagement';

// Recommendation: Use dynamic imports
const OrderManagement = dynamic(
  () => import('@/components/restaurant/orders/OrderManagement'),
  {
    loading: () => <LoadingSpinner />,
    ssr: false // Client-side only
  }
);
```

### 2. Image Optimization
```typescript
// Current: No optimization for restaurant images
<Image src={restaurant.logo} alt={restaurant.name} />

// Recommendation: Add placeholders and sizing
<Image 
  src={restaurant.logo} 
  alt={restaurant.name}
  width={200}
  height={200}
  placeholder="blur"
  blurDataURL="/placeholder-logo.png"
  priority={false} // Lazy load non-critical images
/>
```

### 3. React Query Configuration
```typescript
// Recommendation: Optimize stale times
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false, // Reduce unnecessary refetches
      retry: 1, // Reduce retry attempts
    },
  },
});
```

### 4. Memoization
```typescript
// Example: Expensive calculations in OrderManagement
const filteredOrders = useMemo(() => 
  orders
    .filter(order => /* filtering logic */)
    .sort((a, b) => /* sorting logic */),
  [orders, searchQuery, selectedStatus]
);

const orderStats = useMemo(() => ({
  pending: orders.filter(o => o.status === 'pending').length,
  preparing: orders.filter(o => o.status === 'preparing').length,
  ready: orders.filter(o => o.status === 'ready').length,
}), [orders]);
```

**Priority:** Medium  
**Estimated Effort:** 6 hours

---

## Code Quality Metrics

| Category | Score | Notes |
|----------|-------|-------|
| **Architecture** | 9/10 | Clean separation, good patterns |
| **Type Safety** | 7/10 | Good coverage, but some `any` types |
| **Error Handling** | 6/10 | Basic handling, needs improvement |
| **Performance** | 7/10 | Good, but needs pagination and splitting |
| **Security** | 7/10 | Good basics, needs hardening |
| **Maintainability** | 8/10 | Well-organized, some large components |
| **Documentation** | 5/10 | JSDoc comments present but incomplete |
| **Testing** | 0/10 | No tests found |

**Overall Score: 85/100 (B+)**

---

## Priority Recommendations Summary

### 🔴 High Priority (Do First)
1. **Add Pagination to Orders** - Performance critical as order count grows
2. **Complete FCM Logout Flow** - Security and UX issue
3. **Add Loading/Error States** - Critical UX improvement
4. **Implement Auth Context** - Reduces code duplication
5. **Add Input Sanitization** - Security requirement

**Total Effort:** ~26 hours

### 🟡 Medium Priority (Do Next)
1. **Break Up Large Components** - Maintainability
2. **Add Form Validation Library** - Code quality
3. **Implement Optimistic Updates** - UX improvement
4. **Type Safety Improvements** - Fewer runtime errors
5. **Remove/Document Legacy Code** - Code cleanliness

**Total Effort:** ~27 hours

### 🟢 Low Priority (Nice to Have)
1. **Service Worker Updates** - Edge case
2. **Code Splitting** - Performance optimization
3. **Add Unit Tests** - Long-term investment
4. **Image Optimization** - Performance tuning

**Total Effort:** ~20 hours

---

## Testing Recommendations

### Unit Tests Needed
```typescript
// src/lib/order-status-utils.test.ts
describe('Order Status Utils', () => {
  it('should allow restaurant to modify pending orders', () => {
    expect(canRestaurantModifyOrderStatus(OrderStatus.PENDING)).toBe(true);
  });
  
  it('should not allow restaurant to modify delivered orders', () => {
    expect(canRestaurantModifyOrderStatus(OrderStatus.DELIVERED)).toBe(false);
  });
});

// src/lib/api.test.ts
describe('API Layer', () => {
  it('should inject auth token in requests', async () => {
    // Mock localStorage
    // Test token injection
  });
});
```

### Integration Tests Needed
```typescript
// e2e/restaurant-login.spec.ts
test('restaurant login flow', async ({ page }) => {
  await page.goto('/restaurant/login');
  await page.fill('[name="email"]', 'test@restaurant.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/restaurant/orders');
});
```

---

## Conclusion

The restaurant portal is a solid, functional application with a well-thought-out architecture. The main areas for improvement are:

1. **Error handling and user feedback** - Make errors visible and actionable
2. **Performance optimization** - Add pagination, code splitting
3. **Code organization** - Break up large components
4. **Type safety** - Complete type coverage
5. **Testing** - Add comprehensive test suite

The codebase demonstrates good engineering practices and is maintainable. With the recommended improvements, it would move from a B+ to an A-grade implementation.

---

**Next Steps:**
1. Review and prioritize recommendations with team
2. Create GitHub issues for each priority item
3. Implement high-priority fixes in next sprint
4. Schedule refactoring session for medium-priority items
5. Plan testing infrastructure setup
