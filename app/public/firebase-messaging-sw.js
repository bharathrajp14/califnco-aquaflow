/* FCM background-message service worker.
   Public Firebase web config arrives via query params from
   services/firebase.js (a static SW file cannot read Vite env vars). */
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

const params = new URLSearchParams(self.location.search);
firebase.initializeApp({
  apiKey: params.get('apiKey'),
  authDomain: params.get('authDomain'),
  projectId: params.get('projectId'),
  messagingSenderId: params.get('messagingSenderId'),
  appId: params.get('appId'),
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'AquaFlow';
  self.registration.showNotification(title, {
    body: payload.notification?.body || '',
    icon: '/images/purifier-01.svg',
  });
});
