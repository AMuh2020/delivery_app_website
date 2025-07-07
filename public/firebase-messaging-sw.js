// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here. Other Firebase libraries
// are not available in the service worker.
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyBQiEaiIYgwXBtM19P_IO4aiTdR_8ZEdlk",
  authDomain: "amal-delivery.firebaseapp.com",
  projectId: "amal-delivery",
  storageBucket: "amal-delivery.firebasestorage.app",
  messagingSenderId: "199143172529",
  appId: "1:199143172529:web:52ab2f710deb66d39cb590",
  measurementId: "G-2QVG1W49CZ",
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  // Customize notification here
  const notificationTitle = payload.notification?.title || 'New Order Update';
  const notificationOptions = {
    body: payload.notification?.body || 'You have a new order or status update',
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    tag: 'order-notification',
    data: {
      url: payload.data?.url || '/restaurant/orders',
      orderId: payload.data?.orderId,
      type: payload.data?.type
    },
    actions: [
      {
        action: 'view',
        title: 'View Order'
      },
      {
        action: 'dismiss',
        title: 'Dismiss'
      }
    ]
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click
self.addEventListener('notificationclick', function(event) {
  console.log('[firebase-messaging-sw.js] Notification click received.');

  event.notification.close();

  if (event.action === 'view') {
    // Open the app and navigate to orders page
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/restaurant/orders')
    );
  } else if (event.action === 'dismiss') {
    // Just close the notification
    event.notification.close();
  } else {
    // Default click - open the app
    event.waitUntil(
      clients.openWindow('/restaurant/orders')
    );
  }
});
