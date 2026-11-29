# Copilot Instructions for Gbewa Delivery App

## Project Overview
Gbewa ("bring it here" in Yoruba) is a dual-purpose Next.js application:
1. **Public Landing Page** - Marketing site with app store links and restaurant showcase
2. **Restaurant Dashboard** - Complete management system for restaurant partners to handle orders, menus, and operations

## Architecture

### Dual Application Structure
- **Public Routes** (`/`) - Landing page sections (Hero, Features, Restaurant Logos, Footer)
- **Restaurant Portal** (`/restaurant/*`) - Protected dashboard with authentication and real-time capabilities
- Both use Next.js App Router with TypeScript

### Backend Integration
- **Django REST API** - Backend at `https://api.amalgbewa.com/api` (configurable via `NEXT_PUBLIC_API_URL`)
- **Token-based Auth** - Uses Django Token Authentication with `Authorization: Token <token>` header
- **Centralized API Client** (`src/lib/api.ts`) - Axios instance with:
  - Auto-injected auth tokens from `localStorage.getItem('restaurant_auth_token')`
  - Restaurant ID extraction from `localStorage.getItem('restaurant_user_data')`
  - Automatic 401 redirect to `/restaurant/login`
  - CSRF token support (`withCredentials: true`)
  - Comprehensive request/response logging (🚀 outgoing, ✅ success, ❌ errors)

### State Management
- **TanStack Query v5** - All data fetching uses React Query with query keys:
  - `["orders", status, search, date]` - Order listings
  - `["menu-data"]` - Consolidated menu items, categories, options
  - `["restaurant-profile"]` - Current restaurant data
  - `["staff"]` - Staff member listings
- **QueryClientProvider** in `src/app/restaurant/providers.tsx` wraps restaurant routes
- **Devtools enabled** in development for debugging queries

### Real-time Updates (Dual Strategy)
1. **Firebase Cloud Messaging (FCM)** - Primary notification system
   - Config in `src/lib/firebase.ts` using env vars (`NEXT_PUBLIC_FIREBASE_*`)
   - Service worker at `public/firebase-messaging-sw.js`
   - Token stored in `localStorage.getItem('fcm_token')`
   - Hook: `useFirebaseNotifications()` in `src/hooks/useFirebaseNotifications.ts`
   - Sends FCM token to backend on login with device info

2. **Auto-reload Fallback** - When FCM unavailable
   - Hook: `useAutoReload()` in `src/hooks/useAutoReload.ts`
   - Only activates if `!fcmToken || !fcmSupported || !serviceWorkerReady`
   - Default 20s inactivity timeout before reload
   - Resets on user interaction (mouse, keyboard, scroll)

### Order Status System
**Documented in `ORDER_STATUS_UPDATE_SUMMARY.md`** - Reference for status flow logic

Restaurant-controllable states (via `src/lib/order-status-utils.tsx`):
- `pending` → `accepted` → `assigned` → `paid` → `preparing` → `ready`

Backend/driver-controlled states (read-only for restaurants):
- `ready` → `on_the_way` → `delivered` or `cancelled`

**Action labels** from `getStatusActionLabel()`:
- "Accept Order", "Start Preparing", "Mark as Ready", "Cancel Order"

**Filter important**: Orders in `ORDER_CREATED` state are hidden from restaurant view (see `OrderManagement.tsx`)

## Development Workflows

### Running the App
```bash
npm run dev  # Starts Next.js on port 3000 with Turbopack
# OR use VS Code task: "dev" (background task)
```

### Environment Variables Required
```env
NEXT_PUBLIC_API_URL=https://api.amalgbewa.com/api
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
NEXT_PUBLIC_FIREBASE_VAPID_KEY=...
```

### Authentication Flow
1. Login at `/restaurant/login` via `authAPI.login()` sends credentials + FCM token + device info
2. Backend returns `AuthResponse` with `auth_token` and `staff_details.restaurant` ID
3. Store in localStorage: `restaurant_auth_token` and `restaurant_user_data`
4. All API calls auto-inject token via interceptor
5. Logout clears tokens, removes FCM token from backend, redirects to login

### Role-Based Access
- **Staff Role**: Access to Orders and Menu tabs
- **Manager Role**: Additional access to Settings and Staff Management
- Check via `isManager()` utility in `src/lib/utils.ts`
- Layout in `RestaurantLayout.tsx` conditionally renders navigation based on role

## Code Patterns & Conventions

### API Organization in `src/lib/api.ts`
```typescript
export const restaurantAPI = { 
  getProfile: async () => { /* uses getRestaurantId() helper */ }
  staff: { getAll, add, update, remove, changePassword }
}
export const menuAPI = { getMenuData, createItem, updateItem, deleteItem, ... }
export const ordersAPI = { getOrders, updateOrderStatus, ... }
export const authAPI = { login, register, verifyToken, logout }
export const notificationsAPI = { sendFCMToken, removeFCMToken }
```

### Menu Management Structure
**Tab-based interface** in `MenuManagement.tsx`:
1. **Menu Items** - CRUD operations for dishes (name, price, description, category, image)
2. **Categories** - Organize items (e.g., "Appetizers", "Main Course")
3. **Item Options** - Customization templates (e.g., "Size", "Spice Level")
4. **Option Choices** - Specific selections with price impacts (e.g., "Large +$2.00")

**Consolidated endpoint**: `menuAPI.getMenuData()` returns `{ items, categories, options, choices }`

### Type Definitions
- **Central types**: `src/types/restaurant.ts`
- Key interfaces: `Restaurant`, `Order`, `MenuItem`, `MenuCategory`, `StaffMember`, `AuthResponse`
- Enums: `OrderStatus`, `StaffRole`

### Component Structure
- **Client components** require `"use client"` directive (all restaurant components)
- **Layout pattern**: `RestaurantLayout.tsx` wraps dashboard with sidebar navigation
- **Protected routes**: Check `localStorage` auth token in layout `useEffect`
- **Notifications**: `NotificationManager.tsx` handles FCM message display with `NotificationDisplay` and `NotificationToast` components

## Design System
- **Primary Color**: `#1565c0` (blue) - Main brand color
- **Accent Color**: `#de3802` (orange/red) - CTAs and highlights
- **UI Components**: shadcn/ui with Radix primitives
- **Icons**: Lucide React exclusively
- **Styling**: Tailwind CSS 4.x with utility-first approach
- **Responsive**: Mobile-first breakpoints (sm, md, lg, xl)

## Common Debugging Tips
- **API errors**: Check Network tab + console logs (🚀 ✅ ❌ emoji prefixes)
- **Auth issues**: Verify `restaurant_auth_token` and `restaurant_user_data` in localStorage
- **React Query**: Use devtools (shows query states, cache, network activity)
- **FCM not working**: Check `fcm_token` in localStorage + service worker registration
- **Order status**: Reference `ORDER_STATUS_UPDATE_SUMMARY.md` for allowed transitions
- **Missing restaurant ID**: API calls fail if `staff_details.restaurant` not in user data
