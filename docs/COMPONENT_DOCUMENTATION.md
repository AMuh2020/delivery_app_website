# Component Documentation

This document describes the main components in the Gbewa Restaurant Management System.

## Component Architecture

The application follows a modular component architecture with clear separation of concerns:

- **Pages**: Next.js App Router pages
- **Components**: Reusable UI components
- **Providers**: Context providers for global state
- **Types**: TypeScript type definitions
- **Utils**: Utility functions and helpers

## Main Components

### 1. RestaurantDashboard

**Location**: `src/components/restaurant/RestaurantDashboard.tsx`

**Purpose**: Main dashboard overview showing statistics, recent orders, and quick actions.

**Features**:
- Role-based access control (Staff vs Manager)
- Real-time statistics (orders, revenue, etc.)
- Recent orders display
- Quick action buttons
- Top-selling items (Manager only)

**Props**: None (uses context and queries)

**Dependencies**:
- React Query for data fetching
- Role-based permissions from utils
- Order and analytics APIs

**Usage**:
```tsx
import RestaurantDashboard from '@/components/restaurant/RestaurantDashboard';

<RestaurantDashboard />
```

### 2. OrderManagement

**Location**: `src/components/restaurant/orders/OrderManagement.tsx`

**Purpose**: Complete order management interface with filtering, search, and status updates.

**Features**:
- Order listing with pagination
- Status filtering and search
- Order status updates
- Detailed order view with customizations
- Menu item options and choices display
- Price breakdown with customizations

**Key Functions**:
- `getStatusBadge()`: Returns styled badge for order status
- `getNextStatus()`: Determines next possible status
- `calculateOptionsPriceImpact()`: Calculates total price impact of options
- `handleStatusUpdate()`: Updates order status

**State Management**:
- `selectedStatus`: Currently selected status filter
- `searchQuery`: Search query for filtering
- `dateFilter`: Date filter for orders
- `selectedOrder`: Currently selected order for details
- `isDetailDialogOpen`: Controls detail dialog visibility

**Usage**:
```tsx
import OrderManagement from '@/components/restaurant/orders/OrderManagement';

<OrderManagement />
```

### 3. RestaurantLogin

**Location**: `src/components/restaurant/auth/RestaurantLogin.tsx`

**Purpose**: Authentication interface for restaurant staff.

**Features**:
- Email/password login
- Form validation
- Error handling
- Loading states
- Redirect after successful login

**Form Fields**:
- Email (required)
- Password (required)
- User type (set to 'restaurant_staff')

### 4. MenuManagement

**Location**: `src/components/restaurant/menu/MenuManagement.tsx`

**Purpose**: Interface for managing restaurant menu items.

**Features**:
- Menu item listing
- Add/edit/delete items
- Category filtering
- Availability toggle
- Image upload
- Price management

### 5. Analytics

**Location**: `src/components/restaurant/analytics/Analytics.tsx`

**Purpose**: Analytics dashboard for managers.

**Features**:
- Revenue charts
- Order statistics
- Performance metrics
- Date range filtering
- Export capabilities

### 6. RestaurantLayout

**Location**: `src/components/restaurant/RestaurantLayout.tsx`

**Purpose**: Layout component for the restaurant dashboard.

**Features**:
- Navigation sidebar
- Role-based menu items
- User profile section
- Mobile responsive navigation
- Logout functionality

## Landing Page Components

### 1. HeroSection

**Location**: `src/components/sections/HeroSection.tsx`

**Purpose**: Main hero section of the landing page.

**Features**:
- App store download links
- Hero image/video
- Call-to-action buttons
- Responsive design

### 2. FeaturesSection

**Location**: `src/components/sections/FeaturesSection.tsx`

**Purpose**: Showcase app features.

**Features**:
- Feature cards
- Icons and descriptions
- Animated elements

### 3. RestaurantLogos

**Location**: `src/components/sections/RestaurantLogos.tsx`

**Purpose**: Scrolling restaurant logos section.

**Features**:
- Auto-scrolling logos
- Infinite scroll effect
- Partner restaurant branding

## Utility Components

### 1. RestaurantQueryProvider

**Location**: `src/components/providers/RestaurantQueryProvider.tsx`

**Purpose**: React Query configuration and global query settings.

**Features**:
- Query client configuration
- Default query options
- Query keys management
- Cache settings

**Query Keys**:
```typescript
export const QUERY_KEYS = {
  ORDERS: {
    LIST: (filters?: any) => ['orders', 'list', filters],
    DETAIL: (id: number) => ['orders', 'detail', id],
  },
  ANALYTICS: {
    DASHBOARD: ['analytics', 'dashboard'],
    REVENUE: (period: string) => ['analytics', 'revenue', period],
  },
  MENU: {
    LIST: (filters?: any) => ['menu', 'list', filters],
    DETAIL: (id: number) => ['menu', 'detail', id],
  },
  RESTAURANT: {
    PROFILE: ['restaurant', 'profile'],
  },
};
```

### 2. UI Components

**Location**: `src/components/ui/`

**Purpose**: Reusable UI components from shadcn/ui.

**Components**:
- `Button`: Customizable button component
- `Card`: Card layout component
- `Badge`: Status and label badges
- `Input`: Form input component
- `Select`: Dropdown select component
- `Table`: Data table component
- `Dialog`: Modal dialog component
- `Textarea`: Multi-line text input

## Type Definitions

### Core Types

**Location**: `src/types/restaurant.ts`

**Key Interfaces**:

```typescript
interface Order {
  id: number;
  restaurant_name: string;
  total_amount: string;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  order_date: string;
  items: OrderItem[];
  special_instructions?: string;
}

interface OrderItem {
  id: number;
  menu_item: MenuItem;
  quantity: number;
  unit_price: string;
  selected_options: SelectedOption[];
  special_instructions?: string;
}

interface SelectedOption {
  id: number;
  option_name: string;
  option_choices: OptionChoice[];
  price_impact: string;
}

interface OptionChoice {
  id: number;
  choice_name: string;
  choice_price_impact: string;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image?: string;
  category?: string;
  is_available?: boolean;
}

interface RestaurantUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  staff_details: {
    restaurant: number;
    role: 'staff' | 'manager';
  };
}
```

### Enums

```typescript
enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  PICKED_UP = 'picked_up',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

enum StaffRole {
  STAFF = 'staff',
  MANAGER = 'manager'
}
```

## State Management

### React Query Usage

The application uses React Query for server state management:

**Query Configuration**:
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: QUERY_KEYS.ORDERS.LIST({ status: 'pending' }),
  queryFn: () => ordersAPI.getOrders({ status: 'pending' }),
  refetchInterval: 30000, // 30 seconds
  staleTime: 5000, // 5 seconds
});
```

**Mutation Usage**:
```typescript
const updateOrderMutation = useMutation({
  mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
    ordersAPI.updateOrderStatus(id, status),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['orders'] });
  },
});
```

### Local State Patterns

**Form State**:
```typescript
const [formData, setFormData] = useState({
  email: '',
  password: '',
});

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // Handle form submission
};
```

**Dialog State**:
```typescript
const [isOpen, setIsOpen] = useState(false);
const [selectedItem, setSelectedItem] = useState<Item | null>(null);

const openDialog = (item: Item) => {
  setSelectedItem(item);
  setIsOpen(true);
};
```

## Styling Patterns

### Tailwind CSS Classes

**Layout**:
```css
.container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
.grid-layout: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
.flex-center: flex items-center justify-center
```

**Colors**:
```css
.primary: text-blue-600 bg-blue-50
.accent: text-orange-600 bg-orange-50
.success: text-green-600 bg-green-50
.warning: text-yellow-600 bg-yellow-50
.error: text-red-600 bg-red-50
```

**Status Badges**:
```css
.status-pending: bg-yellow-100 text-yellow-800
.status-accepted: bg-blue-100 text-blue-800
.status-preparing: bg-orange-100 text-orange-800
.status-ready: bg-green-100 text-green-800
.status-delivered: bg-green-100 text-green-800
.status-cancelled: bg-red-100 text-red-800
```

## Performance Considerations

### React Query Optimization

- **Stale Time**: Set appropriate stale times for different data types
- **Cache Time**: Configure cache times based on data freshness needs
- **Background Refetch**: Enable background refetching for real-time data
- **Query Invalidation**: Invalidate queries after mutations

### Component Optimization

- **Memoization**: Use React.memo for expensive components
- **Lazy Loading**: Implement lazy loading for large datasets
- **Virtual Scrolling**: Use virtual scrolling for large lists
- **Image Optimization**: Use Next.js Image component for optimized images

### Bundle Optimization

- **Code Splitting**: Split code by routes and features
- **Tree Shaking**: Remove unused code
- **Dynamic Imports**: Use dynamic imports for heavy components
- **Bundle Analysis**: Regular bundle size analysis

## Testing Patterns

### Component Testing

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import OrderManagement from './OrderManagement';

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = createTestQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('OrderManagement', () => {
  it('renders order list', () => {
    render(<OrderManagement />, { wrapper: TestWrapper });
    expect(screen.getByText('Order Management')).toBeInTheDocument();
  });
});
```

### API Testing

```typescript
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { ordersAPI } from './api';

const server = setupServer(
  rest.get('/api/restaurant/1/orders/', (req, res, ctx) => {
    return res(ctx.json({ results: [], count: 0 }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

## Security Considerations

### Authentication

- **Token Storage**: Store auth tokens securely
- **Token Expiry**: Handle token expiration
- **Role Validation**: Validate user roles on both client and server
- **Route Protection**: Protect routes based on authentication

### Data Validation

- **Input Validation**: Validate all user inputs
- **Type Safety**: Use TypeScript for type safety
- **Sanitization**: Sanitize user-generated content
- **API Validation**: Validate API responses

### Error Handling

- **Error Boundaries**: Implement error boundaries
- **Graceful Degradation**: Handle API failures gracefully
- **User Feedback**: Provide meaningful error messages
- **Logging**: Log errors for debugging

## Deployment Considerations

### Environment Variables

```bash
NEXT_PUBLIC_API_URL=https://api.gbewa.com
NEXT_PUBLIC_SOCKET_URL=https://socket.gbewa.com
NEXT_PUBLIC_FIREBASE_CONFIG=...
```

### Build Optimization

```bash
# Build command
npm run build

# Start production server
npm run start

# Analyze bundle
npm run analyze
```

### Performance Monitoring

- **Core Web Vitals**: Monitor LCP, FID, CLS
- **Error Tracking**: Use error tracking services
- **Performance Metrics**: Track page load times
- **User Analytics**: Monitor user behavior
```
