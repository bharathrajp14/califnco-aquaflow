/**
 * Data layer.
 *
 * DEMO MODE (default, no credentials needed): state lives in localStorage and
 * syncs across tabs/views via BroadcastChannel + the `storage` event, so an
 * order placed in the customer view appears in the admin view without refresh
 * — the same live-sync behaviour Firestore's onSnapshot gives in production.
 *
 * PRODUCTION: set the VITE_FIREBASE_* env vars (see .env.example + README) and
 * swap the read/write functions below for Firestore collections
 * (users / orders / serviceBookings / dealerApplications / notifications)
 * using the adapter in services/firebase.js and rules in /firebase/firestore.rules.
 * The UI only talks to this module, so no component changes are needed.
 */

const KEY = 'aquaflow-db-v1';
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('aquaflow-db') : null;

export const DEMO_USERS = [
  { id: 'u-customer', name: 'Bharath Raj P', email: 'customer@demo.in', password: 'demo123', role: 'Customer', phone: '9344518573', referral: 'BHARATH100' },
  { id: 'u-dealer', name: 'Sri Aqua Traders', email: 'dealer@demo.in', password: 'dealer123', role: 'Dealer', phone: '9876543210', referral: 'DEALER50', dealerStatus: 'Approved' },
  { id: 'u-admin', name: 'AquaFlow Admin', email: 'admin@demo.in', password: 'admin123', role: 'Admin', phone: '9000000000', referral: 'ADMIN' },
];

function seed() {
  const now = Date.now();
  return {
    users: DEMO_USERS,
    orders: [
      {
        id: 'ORD-DEMO1001', userId: 'u-customer', customerName: 'Bharath Raj P', role: 'Customer',
        items: [{ id: 'filter-01', name: 'AquaFlow RO Membrane 80 GPD', qty: 1, price: 1299 }],
        total: 1299, status: 'Delivered', payment: 'Razorpay Test · pay_demo1001',
        address: 'Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore',
        createdAt: new Date(now - 86400000 * 3).toISOString(),
      },
      {
        id: 'ORD-DEMO1002', userId: 'u-dealer', customerName: 'Sri Aqua Traders', role: 'Dealer',
        items: [{ id: 'filter-03', name: 'AquaFlow Sediment Filter 10 Inch', qty: 50, price: 251 }],
        total: 12550, status: 'Shipped', payment: 'Razorpay Test · pay_demo1002',
        address: 'Wholesale Market, Coimbatore', createdAt: new Date(now - 86400000).toISOString(),
      },
    ],
    serviceBookings: [
      {
        id: 'SRV-DEMO01', userId: 'u-customer', customerName: 'Bharath Raj P',
        product: 'AquaFlow Pure RO+UV 10L Wall Purifier', issue: 'Annual service + filter check',
        date: new Date(now + 86400000 * 2).toISOString().slice(0, 10), slot: '10 AM – 12 PM',
        status: 'Scheduled', createdAt: new Date(now - 3600000).toISOString(),
      },
    ],
    dealerApplications: [
      { id: 'DLR-APP01', shopName: 'City Water Solutions', owner: 'Ramesh K', email: 'ramesh@citywater.in', phone: '9843000000', city: 'Chennai', status: 'Pending', createdAt: new Date(now - 7200000).toISOString() },
      { id: 'DLR-APP02', shopName: 'Sri Aqua Traders', owner: 'Anitha S', email: 'dealer@demo.in', phone: '9876543210', city: 'Coimbatore', status: 'Approved', createdAt: new Date(now - 86400000 * 5).toISOString() },
    ],
    notifications: [
      { id: 'ntf-seed', channel: 'Push (FCM simulated)', to: 'customer@demo.in', title: 'Welcome to AquaFlow', body: 'Demo notifications appear here. Connect FCM/EmailJS/TextBee for real delivery.', createdAt: new Date(now - 3600000).toISOString(), read: false },
    ],
  };
}

export function loadDb() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* fall through to seed */ }
  const db = seed();
  localStorage.setItem(KEY, JSON.stringify(db));
  return db;
}

export function saveDb(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
  channel?.postMessage({ type: 'db-updated', at: Date.now() });
}

/** Subscribe to changes made in other tabs/views. Returns an unsubscribe fn. */
export function subscribeDb(onChange) {
  const fromChannel = () => onChange(loadDb());
  const fromStorage = (e) => { if (e.key === KEY) onChange(loadDb()); };
  channel?.addEventListener('message', fromChannel);
  window.addEventListener('storage', fromStorage);
  return () => {
    channel?.removeEventListener('message', fromChannel);
    window.removeEventListener('storage', fromStorage);
  };
}

export const newId = (prefix) =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
