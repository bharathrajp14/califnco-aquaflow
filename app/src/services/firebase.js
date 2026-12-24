/**
 * Firebase adapter.
 *
 * The app runs in local demo mode until VITE_FIREBASE_* env vars are set.
 * When they are set, services/cloud.js uses Firebase Auth + Firestore
 * (onSnapshot live sync) with the rules in /firebase/firestore.rules,
 * and this module also provides FCM web-push token registration.
 */
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, getToken, isSupported, onMessage } from 'firebase/messaging';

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

/**
 * Request an FCM registration token (real web push) when Firebase is
 * configured. The messaging service worker (public/firebase-messaging-sw.js)
 * receives the public web config via query params, since a static SW file
 * cannot read Vite env vars. Sending pushes still needs a backend/Admin SDK
 * or the Firebase console (Cloud Messaging campaign) — the token saved on
 * users/{uid} is what those senders target.
 */
export async function requestPushToken() {
  if (!firebaseConfigured || !(await isSupported())) return null;
  const { app: fbApp } = getFirebase();
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return null;
  const params = new URLSearchParams({
    apiKey: config.apiKey,
    authDomain: config.authDomain || '',
    projectId: config.projectId,
    messagingSenderId: config.messagingSenderId || '',
    appId: config.appId || '',
  });
  const registration = await navigator.serviceWorker.register(
    `/firebase-messaging-sw.js?${params.toString()}`,
  );
  return getToken(getMessaging(fbApp), {
    vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    serviceWorkerRegistration: registration,
  });
}

/** Foreground FCM messages -> callback({title, body}). Returns unsubscribe. */
export function watchForegroundPush(cb) {
  if (!firebaseConfigured) return () => {};
  let unsub = () => {};
  isSupported().then((ok) => {
    if (!ok) return;
    const { app: fbApp } = getFirebase();
    unsub = onMessage(getMessaging(fbApp), (payload) => {
      cb({
        title: payload.notification?.title || 'AquaFlow',
        body: payload.notification?.body || '',
      });
    });
  }).catch(() => {});
  return () => unsub();
}
