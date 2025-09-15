import { initializeApp, getApps } from "firebase/app";
import { getMessaging, getToken, onMessage, Messaging, MessagePayload } from "firebase/messaging";

// Firebase configuration - you'll need to get these from your Firebase Console
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// // Initialize Firebase Cloud Messaging and get a reference to the service
let messaging: Messaging | null = null;

if (typeof window !== "undefined") {
    try {
      messaging = getMessaging(app);
    } catch (error) {
        console.error("Error initializing Firebase Messaging:", error);
    }
}

// VAPID key for web push - you'll get this from Firebase Console
const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

export { messaging, vapidKey };

// Request permission and get FCM token
export const requestPermissionAndGetToken = async (): Promise<string | null> => {
  if (!messaging || !vapidKey) {
    console.log("Messaging or VAPID key not available");
    return null;
  }

  try {
    // Request notification permission
    const permission = await Notification.requestPermission();
    
    if (permission === "granted") {
      console.log("Notification permission granted.");
      
      // Get registration token
      const currentToken = await getToken(messaging, {
        vapidKey: vapidKey,
      });
      
      if (currentToken) {
        console.log("Registration token available:", currentToken);
        return currentToken;
      } else {
        console.log("No registration token available.");
        return null;
      }
    } else {
      console.log("Unable to get permission to notify.");
      return null;
    }
  } catch (error) {
    console.error("An error occurred while retrieving token:", error);
    return null;
  }
};

// Listen for foreground messages
export const onMessageListener = (callback: (payload: MessagePayload) => void) => {
  if (!messaging) {
    console.log("Messaging not available");
    return () => {}; // Return empty cleanup function
  }
  
  console.log("Setting up message listener");
  const unsubscribe = onMessage(messaging, (payload) => {
    console.log("Message received in foreground:", payload);
    callback(payload);
  });
  
  return unsubscribe; // Return the unsubscribe function
};

export default app;
