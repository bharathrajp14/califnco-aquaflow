/**
 * Firebase adapter (production path).
 *
 * The app runs in local demo mode until VITE_FIREBASE_* env vars are set.
 * When they are set, `getFirebase()` initialises Firebase Auth + Firestore +
 * FCM messaging. To go fully live, replace the localStorage functions in
 * services/store.js with Firestore reads/writes + onSnapshot listeners using
 * the collections and security rules documented in the README and
 * /firebase/firestore.rules. No UI component changes are required.
 */
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, getToken, isSupported } from 'firebase/messaging';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const firebaseConfigured = Boolean(config.apiKey && config.projectId);

let app = null;
export function getFirebase() {
  if (!firebaseConfigured) return null;
  if (!app) app = initializeApp(config);
  return { app, auth: getAuth(app), db: getFirestore(app) };
}

/** Request an FCM registration token (real push) when Firebase is configured. */
export async function requestPushToken() {
  if (!firebaseConfigured || !(await isSupported())) return null;
  const { app: fbApp } = getFirebase();
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return null;
  return getToken(getMessaging(fbApp), { vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY });
}
