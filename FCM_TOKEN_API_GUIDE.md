# FCM Token API Integration

## Overview
This document explains how to use the new FCM token API endpoints for managing push notifications in the restaurant dashboard.

## API Endpoints

### 1. Send FCM Token
**Function**: `notificationsAPI.sendFCMToken(fcmToken, deviceInfo?)`

Sends the FCM token along with user details to the backend for storage and association.

```typescript
import { notificationsAPI } from '@/lib/api';

// Basic usage (automatically detects device info)
await notificationsAPI.sendFCMToken(fcmToken);

// With custom device info
await notificationsAPI.sendFCMToken(fcmToken, {
  userAgent: navigator.userAgent,
  platform: navigator.platform,
  deviceType: 'desktop' // 'mobile' | 'desktop' | 'tablet'
});
```

**Payload sent to backend:**
```json
{
  "fcm_token": "your-fcm-token-here",
  "user_id": 123,
  "restaurant_id": 456,
  "user_details": {
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "manager",
    "is_active": true,
    "is_manager": true
  },
  "device_info": {
    "user_agent": "Mozilla/5.0...",
    "platform": "MacIntel",
    "device_type": "desktop",
    "timestamp": "2025-07-15T10:30:00.000Z"
  }
}
```

### 2. Update FCM Token
**Function**: `notificationsAPI.updateFCMToken(oldToken, newToken)`

Updates an existing FCM token (useful when tokens are refreshed).

```typescript
await notificationsAPI.updateFCMToken(oldToken, newToken);
```

### 3. Remove FCM Token
**Function**: `notificationsAPI.removeFCMToken(fcmToken)`

Removes the FCM token from the backend (useful for logout).

```typescript
await notificationsAPI.removeFCMToken(fcmToken);
```

## React Hook Integration

The `useFirebaseNotifications` hook has been updated to automatically handle FCM token management:

```typescript
import { useFirebaseNotifications } from '@/hooks/useFirebaseNotifications';

function MyComponent() {
  const { 
    token, 
    notification, 
    requestPermission, 
    clearNotification, 
    removeToken, 
    isSupported 
  } = useFirebaseNotifications();

  // Request permission (automatically sends token to backend)
  const handleEnableNotifications = async () => {
    await requestPermission();
  };

  // Remove token (useful for logout)
  const handleDisableNotifications = async () => {
    await removeToken();
  };

  return (
    <div>
      {!token ? (
        <button onClick={handleEnableNotifications}>
          Enable Notifications
        </button>
      ) : (
        <button onClick={handleDisableNotifications}>
          Disable Notifications
        </button>
      )}
    </div>
  );
}
```

## Automatic Token Management

The system automatically handles:

1. **Token Generation**: When `requestPermission()` is called
2. **Backend Storage**: Token is automatically sent to backend with user details
3. **Device Detection**: Automatically detects device type and platform
4. **Error Handling**: Graceful handling of backend errors
5. **Token Cleanup**: Provides `removeToken()` for cleanup

## Backend Requirements

Your backend should implement these endpoints:

### POST `/api/restaurants/{restaurant_id}/fcm-tokens/`
**Purpose**: Store new FCM token with user details

**Expected Request Body:**
```json
{
  "fcm_token": "string",
  "user_id": "number",
  "restaurant_id": "number",
  "user_details": {
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "role": "string",
    "is_active": "boolean",
    "is_manager": "boolean"
  },
  "device_info": {
    "user_agent": "string",
    "platform": "string",
    "device_type": "string",
    "timestamp": "string"
  }
}
```

### PATCH `/api/restaurants/{restaurant_id}/fcm-tokens/update/`
**Purpose**: Update existing FCM token

**Expected Request Body:**
```json
{
  "old_token": "string",
  "new_token": "string",
  "timestamp": "string"
}
```

### DELETE `/api/restaurants/{restaurant_id}/fcm-tokens/`
**Purpose**: Remove FCM token

**Expected Request Body:**
```json
{
  "fcm_token": "string"
}
```

## Usage in Components

### Orders Page
```typescript
// Already integrated in OrderManagement component
// Token is automatically sent when user visits orders page
```

### Dashboard
```typescript
// Already integrated in RestaurantDashboard component
// Token is automatically sent when user visits dashboard
```

### Custom Components
```typescript
import { useFirebaseNotifications } from '@/hooks/useFirebaseNotifications';

function CustomComponent() {
  const { token, requestPermission, removeToken } = useFirebaseNotifications();

  useEffect(() => {
    // Auto-request permission when component mounts
    if (!token) {
      requestPermission();
    }
  }, [token, requestPermission]);

  // Handle logout
  const handleLogout = async () => {
    await removeToken(); // Clean up FCM token
    // ... other logout logic
  };

  return (
    <div>
      {/* Your component content */}
    </div>
  );
}
```

## Error Handling

The system includes comprehensive error handling:

```typescript
try {
  await notificationsAPI.sendFCMToken(fcmToken);
  console.log("Token sent successfully");
} catch (error) {
  console.error("Error sending token:", error);
  // Handle error (show toast, retry, etc.)
}
```

## Security Considerations

1. **Authentication**: All API calls require valid authentication token
2. **Restaurant Association**: Tokens are associated with specific restaurants
3. **User Validation**: User details are validated against current session
4. **Token Cleanup**: Tokens are properly removed on logout

## Testing

1. **Local Testing**: Use browser console to monitor token generation
2. **Backend Testing**: Verify tokens are stored correctly in your backend
3. **Notification Testing**: Test end-to-end notification flow
4. **Error Testing**: Test error scenarios (network issues, invalid tokens, etc.)

## Production Checklist

- [ ] Firebase project configured with correct domain
- [ ] Environment variables set correctly
- [ ] Backend endpoints implemented
- [ ] FCM tokens stored securely in database
- [ ] Notification sending implemented with Firebase Admin SDK
- [ ] Error handling implemented
- [ ] Logout token cleanup implemented
- [ ] Token refresh handling implemented (if needed)
- [ ] End-to-end testing completed
