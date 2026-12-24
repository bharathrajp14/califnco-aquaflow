/**
 * Notification fan-out.
 *
 * Demo mode: every push/email/SMS that WOULD be sent is written to the
 * notifications centre (visible in the app) with its channel labelled
 * "simulated", so the recording can show the full flow honestly.
 *
 * Production: replace each branch with the real provider —
 *  - Push: Firebase Cloud Messaging (services/firebase.js requestPushToken)
 *  - Email: EmailJS (emailjs.send with your service/template ids)
 *  - SMS: TextBee (POST to their API with your device/API key)
 * Keys belong in .env / a backend, never hard-coded here.
 */
import { newId } from './store.js';

export function makeNotifications({ to, title, body }) {
  const channels = ['Push (FCM simulated)', 'Email (EmailJS simulated)', 'SMS (TextBee simulated)'];
  return channels.map((channel) => ({
    id: newId('ntf'), channel, to, title, body,
    createdAt: new Date().toISOString(), read: false,
  }));
}

export function notify(db, event) {
  return { ...db, notifications: [...makeNotifications(event), ...db.notifications] };
}
