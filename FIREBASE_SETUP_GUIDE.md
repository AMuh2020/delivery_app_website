# Firebase Cloud Messaging Setup Guide

## Overview
This guide will help you set up Firebase Cloud Messaging (FCM) for push notifications in your Gbewa delivery app restaurant dashboard.

## Prerequisites
- Firebase project created at [Firebase Console](https://console.firebase.google.com/)
- Project configured for web app

## Setup Steps

### 1. Firebase Console Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click on "Project Settings" (gear icon)
4. In the "General" tab, scroll down to "Your apps"
5. If you haven't added a web app, click "Add app" and select web (</>) icon
6. Register your app with a nickname (e.g., "Gbewa Restaurant Dashboard")
7. Copy the Firebase SDK configuration

### 2. Environment Variables

1. Copy `.env.local.example` to `.env.local`
2. Fill in the Firebase configuration values from step 1:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

### 3. Cloud Messaging Setup

1. In Firebase Console, go to "Cloud Messaging" tab
2. If you haven't already, enable Cloud Messaging API
3. Under "Web configuration", generate a new key pair or use existing one
4. Copy the VAPID key and add it to your `.env.local`:
   ```env
   NEXT_PUBLIC_FIREBASE_VAPID_KEY=your_vapid_key_here
   ```

### 4. Service Worker Configuration

1. Update `/public/firebase-messaging-sw.js` with your Firebase config
2. Replace the placeholder values with your actual Firebase configuration:
   ```javascript
   const firebaseConfig = {
     apiKey: "your_actual_api_key",
     authDomain: "your_actual_auth_domain",
     projectId: "your_actual_project_id",
     storageBucket: "your_actual_storage_bucket",
     messagingSenderId: "your_actual_messaging_sender_id",
     appId: "your_actual_app_id",
     measurementId: "your_actual_measurement_id",
   };
   ```

## Implementation Details

### Components with FCM Integration

1. **Orders Page** (`/src/app/restaurant/orders/page.tsx`)
   - Displays real-time notifications for new orders
   - Shows order status updates
   - Automatically refreshes order list when notifications arrive

2. **Dashboard** (`/src/app/restaurant/page.tsx`)
   - Shows notifications for new orders and status updates
   - Refreshes dashboard statistics automatically
   - Accessible to both staff and managers

### Notification Types

The system handles these notification types:
- `new_order` - New order received
- `order_confirmed` - Order confirmed by restaurant
- `order_preparing` - Order being prepared
- `order_ready` - Order ready for pickup/delivery
- `order_out_for_delivery` - Order out for delivery
- `order_delivered` - Order delivered
- `order_cancelled` - Order cancelled

### FCM Token Management

- FCM tokens are automatically requested when users visit the orders or dashboard page
- Tokens should be sent to your backend to associate with restaurant/user accounts
- Tokens are refreshed automatically when needed

## Backend Integration

Your backend needs to:

1. **Store FCM Tokens**: Save tokens received from frontend
2. **Send Notifications**: Use Firebase Admin SDK to send notifications
3. **Trigger Events**: Send notifications when:
   - New orders are created
   - Order status changes
   - Important updates occur

### Example Backend Notification Send

```python
# Python example using Firebase Admin SDK
from firebase_admin import messaging

def send_order_notification(fcm_token, order_id, notification_type, message):
    message = messaging.Message(
        notification=messaging.Notification(
            title=f"Order #{order_id}",
            body=message,
        ),
        data={
            'orderId': str(order_id),
            'type': notification_type,
            'url': '/restaurant/orders'
        },
        token=fcm_token,
    )
    
    response = messaging.send(message)
    print(f'Successfully sent message: {response}')
```

## Testing

1. **Local Development**:
   - Run `npm run dev`
   - Open browser to `http://localhost:3000/restaurant/orders`
   - Allow notifications when prompted
   - Check browser console for FCM token

2. **Notification Testing**:
   - Use Firebase Console > Cloud Messaging > Send test message
   - Or use your backend to send test notifications
   - Test both foreground and background notifications

## Troubleshooting

### Common Issues

1. **No FCM Token Generated**:
   - Check if VAPID key is correctly set
   - Ensure notification permissions are granted
   - Check browser console for errors

2. **Service Worker Not Working**:
   - Ensure service worker is registered
   - Check if Firebase config in service worker matches your project
   - Verify service worker is accessible at `/firebase-messaging-sw.js`

3. **Notifications Not Received**:
   - Check if FCM token is being sent to backend
   - Verify Firebase project settings
   - Check browser notification permissions

### Browser Support

FCM works in:
- Chrome (desktop and mobile)
- Firefox (desktop and mobile)
- Safari (with some limitations)
- Edge

### Security Considerations

- Never expose Firebase private keys in frontend code
- Use Firebase Admin SDK on backend for sending notifications
- Validate FCM tokens on backend before storing
- Implement proper authentication for token management

## Next Steps

1. Set up Firebase project and get configuration
2. Update environment variables
3. Configure service worker with actual Firebase config
4. Test notification permissions and token generation
5. Implement backend FCM token storage and notification sending
6. Test end-to-end notification flow
