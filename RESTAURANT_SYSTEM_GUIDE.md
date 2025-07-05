# 🍕 Gbewa Restaurant Management System

This document explains the restaurant management system integrated into the Gbewa delivery app website.

## 🏗️ Architecture Overview

The restaurant system is built as a separate section of the Next.js website that connects to your Django REST Framework backend. It provides a complete dashboard for restaurants to manage their operations.

### Tech Stack:
- **Frontend**: Next.js 14+ with TypeScript
- **Backend**: Django REST Framework (your existing setup)
- **State Management**: React Query (@tanstack/react-query)
- **Real-time**: WebSockets + Firebase Cloud Messaging
- **Authentication**: DRF Token Authentication (JWT ready)
- **UI**: shadcn/ui + Tailwind CSS

## 📁 File Structure

```
src/
├── app/restaurant/                   # Restaurant pages
│   ├── layout.tsx                    # Restaurant layout wrapper
│   ├── page.tsx                      # Main dashboard page
│   ├── login/page.tsx               # Login page
│   ├── orders/page.tsx              # Orders management (to be created)
│   ├── menu/page.tsx                # Menu management (to be created)
│   └── settings/page.tsx            # Settings page (to be created)
│
├── components/restaurant/            # Restaurant components
│   ├── RestaurantLayout.tsx         # Main layout with sidebar
│   ├── RestaurantDashboard.tsx      # Dashboard overview
│   ├── auth/                        # Authentication components
│   │   └── RestaurantLogin.tsx      # Login form
│   ├── orders/                      # Order management components (to be created)
│   ├── menu/                        # Menu management components (to be created)
│   └── analytics/                   # Analytics components (to be created)
│
├── components/providers/             # Context providers
│   └── RestaurantQueryProvider.tsx  # React Query setup
│
├── lib/
│   ├── api.ts                       # API functions for Django backend
│   └── utils.ts                     # Utility functions
│
├── types/
│   └── restaurant.ts                # TypeScript types
│
└── .env.local                       # Environment variables
```

## 🔗 API Integration

### Backend Endpoints Required

Your Django REST Framework backend should implement these endpoints:

#### Authentication
```python
# urls.py
urlpatterns = [
    path('restaurant/auth/login/', RestaurantLoginView.as_view()),
    path('restaurant/auth/register/', RestaurantRegisterView.as_view()),
    path('restaurant/auth/verify/', RestaurantVerifyTokenView.as_view()),
    path('restaurant/auth/logout/', RestaurantLogoutView.as_view()),
]
```

#### Restaurant Management
```python
urlpatterns = [
    path('restaurant/profile/', RestaurantProfileView.as_view()),
    path('restaurant/upload-image/', RestaurantImageUploadView.as_view()),
]
```

#### Menu Management
```python
urlpatterns = [
    path('restaurant/menu/', MenuItemListCreateView.as_view()),
    path('restaurant/menu/<int:pk>/', MenuItemDetailView.as_view()),
    path('restaurant/categories/', MenuCategoryListView.as_view()),
]
```

#### Orders Management
```python
urlpatterns = [
    path('restaurant/orders/', OrderListView.as_view()),
    path('restaurant/orders/<int:pk>/', OrderDetailView.as_view()),
    path('restaurant/orders/stats/', OrderStatsView.as_view()),
]
```

#### Analytics
```python
urlpatterns = [
    path('restaurant/analytics/dashboard/', DashboardStatsView.as_view()),
    path('restaurant/analytics/revenue/', RevenueAnalyticsView.as_view()),
    path('restaurant/analytics/popular-items/', PopularItemsView.as_view()),
]
```

#### Notifications
```python
urlpatterns = [
    path('restaurant/notifications/', NotificationListView.as_view()),
    path('restaurant/notifications/<int:pk>/', NotificationDetailView.as_view()),
    path('restaurant/notifications/mark-all-read/', MarkAllReadView.as_view()),
]
```

## 🔧 Setup Instructions

### 1. Configure Environment Variables

Update `.env.local` with your backend URLs:

```bash
# Your Django backend URL
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Firebase configuration (for push notifications)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id

# WebSocket URL (for real-time updates)
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

### 2. Run the Development Server

```bash
npm run dev
```

### 3. Access the Restaurant Portal

- **Main site**: http://localhost:3000
- **Restaurant portal**: http://localhost:3000/restaurant
- **Restaurant login**: http://localhost:3000/restaurant/login

## 🎯 Features Implemented

### ✅ Completed Features:

1. **Authentication System**
   - Login form with validation
   - Token-based authentication
   - Auto-redirect to dashboard
   - Logout functionality

2. **Dashboard Overview**
   - Key statistics (orders, revenue, etc.)
   - Recent orders list
   - Top selling items
   - Quick action buttons

3. **Layout & Navigation**
   - Responsive sidebar navigation
   - Mobile-friendly design
   - Logo integration points
   - Status indicators

4. **API Integration**
   - Complete API service layer
   - React Query for data fetching
   - Error handling
   - Loading states

5. **TypeScript Support**
   - Complete type definitions
   - Type-safe API calls
   - Interface definitions

### 🚧 Features to Implement:

1. **Order Management**
   - Order list with filters
   - Order details view
   - Status updates
   - Real-time notifications

2. **Menu Management**
   - Add/edit menu items
   - Categories management
   - Image uploads
   - Availability toggles

3. **Analytics Dashboard**
   - Revenue charts
   - Order trends
   - Popular items analysis
   - Performance metrics

4. **Settings & Profile**
   - Restaurant profile editing
   - Operating hours
   - Notification preferences
   - Account settings

5. **Real-time Features**
   - WebSocket connection
   - Live order updates
   - Push notifications
   - Sound alerts

## 🔐 Authentication Flow

```typescript
// 1. User logs in
const loginData = await authAPI.login({ email, password });

// 2. Token is stored
localStorage.setItem('restaurant_token', loginData.token);

// 3. Token is included in all API calls
// (handled automatically by axios interceptor)

// 4. If token expires, user is redirected to login
// (handled by response interceptor)
```

## 📡 Real-time Updates

### WebSocket Integration (to be implemented)

```typescript
// WebSocket connection for real-time order updates
const ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL}/restaurant/`);

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  switch (data.type) {
    case 'new_order':
      // Show notification for new order
      // Update orders list
      break;
    case 'order_update':
      // Update specific order status
      break;
  }
};
```

### Firebase Cloud Messaging (to be implemented)

```typescript
// FCM for push notifications when restaurant is offline
import { messaging } from '@/lib/firebase';

const token = await messaging.getToken();
// Send token to your Django backend
await api.post('/restaurant/fcm-token/', { token });
```

## 🎨 UI Components

All components are built with:
- **shadcn/ui**: Consistent, accessible components
- **Tailwind CSS**: Utility-first styling
- **Lucide Icons**: Beautiful, consistent icons
- **Responsive Design**: Mobile-first approach

### Color Scheme:
- **Primary**: #1565c0 (Blue)
- **Accent**: #de3802 (Orange/Red)
- **Success**: Green variants
- **Warning**: Yellow/Orange variants
- **Error**: Red variants

## 📱 Mobile Responsiveness

The restaurant dashboard is fully responsive:
- **Desktop**: Full sidebar navigation
- **Tablet**: Collapsible sidebar
- **Mobile**: Slide-out navigation drawer

## 🚀 Deployment

### Production Setup:

1. **Update Environment Variables**:
```bash
NEXT_PUBLIC_API_URL=https://your-backend.com/api
NEXT_PUBLIC_WS_URL=wss://your-backend.com/ws
```

2. **Build and Deploy**:
```bash
npm run build
npm start
```

3. **CORS Configuration** (Django):
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "https://your-frontend-domain.com",
]
```

## 🔍 Testing

### API Testing:
```bash
# Test login endpoint
curl -X POST http://localhost:8000/api/restaurant/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email": "test@restaurant.com", "password": "password"}'
```

### Component Testing:
```bash
# Run tests (when implemented)
npm run test
```

## 📚 Next Steps

1. **Complete remaining pages** (orders, menu, analytics, settings)
2. **Implement WebSocket connection** for real-time updates
3. **Add Firebase Cloud Messaging** for push notifications
4. **Create comprehensive test suite**
5. **Add data visualization** with charts and graphs
6. **Implement advanced filtering** and search
7. **Add bulk operations** for menu and orders
8. **Create mobile app** using React Native (future)

## 🆘 Troubleshooting

### Common Issues:

1. **API Connection Failed**:
   - Check `NEXT_PUBLIC_API_URL` in `.env.local`
   - Ensure Django backend is running
   - Check CORS settings

2. **Authentication Errors**:
   - Verify token format in Django
   - Check token expiration settings
   - Ensure proper header format

3. **Build Errors**:
   - Run `npm install` to update dependencies
   - Check TypeScript errors
   - Verify all imports are correct

### Getting Help:

- Check browser console for errors
- Review network requests in DevTools
- Check Django backend logs
- Review React Query DevTools (in development)

---

**Happy restaurant managing! 🍽️**
