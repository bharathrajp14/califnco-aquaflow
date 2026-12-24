/**
 * Cloud data layer — real Firebase Auth + Firestore.
 *
 * Active only when VITE_FIREBASE_* env vars are set (see firebase.js).
 * Without them the app uses the local demo store in services/store.js,
 * so the repo still runs end-to-end with no keys.
 *
 * Collections (rules: /firebase/firestore.rules):
 *   users/{uid}            profile + role (Customer | Dealer | Admin)
 *   orders/{orderId}       userId = auth uid, status starts 'Placed'
 *   serviceBookings/{id}   userId = auth uid
 *   dealerApplications/{id} uid of applicant, status Pending/Approved/Rejected
 *   notifications/{id}     written by Admin, read by owner (userId) / Admin
 *   products/{id}          public read, Admin write (seeded from Admin Panel)
 *
 * Role seeding note: the published rules only allow a signed-in user to
 * self-create users/{uid} with role 'Customer' (so nobody can self-promote).
 * The demo dealer/admin accounts therefore sign up as Customer on first
 * login and an Admin (or Bharath in the Firebase console) promotes the
 * role field once — see README §4. The UI detects this state and shows
 * the exact steps instead of pretending the account is already Admin.
 */
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getFirebase, firebaseConfigured } from './firebase.js';
import { DEMO_USERS, newId } from './store.js';

export const cloudMode = firebaseConfigured;

const demoProfileFor = (email) =>
  DEMO_USERS.find((u) => u.email.toLowerCase() === String(email).trim().toLowerCase());

function profileFromDoc(uid, data, email) {
  return {
    id: uid,
    name: data.name || email,
    email: data.email || email,
    phone: data.phone || '',
    role: data.role || 'Customer',
    referral: data.referral || 'AQUA100',
    dealerStatus: data.dealerStatus,
    intendedRole: data.intendedRole,
  };
}

/** Fetch users/{uid}; create it (role Customer, per rules) on first login. */
async function ensureProfile(authUser) {
  const { db } = getFirebase();
  const ref = doc(db, 'users', authUser.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return profileFromDoc(authUser.uid, snap.data(), authUser.email);

  const demo = demoProfileFor(authUser.email);
  const data = {
    name: demo?.name || authUser.email.split('@')[0],
    email: authUser.email,
    phone: demo?.phone || '',
    // Rules only allow self-create with role Customer. Dealer/Admin demo
    // accounts are promoted once in the console (README §4); intendedRole
    // makes that doc easy to find and lets the UI show setup guidance.
    role: 'Customer',
    intendedRole: demo?.role || 'Customer',
    referral: demo?.referral || 'AQUA100',
    ...(demo?.role === 'Dealer' ? { dealerStatus: 'Approved' } : {}),
    createdAt: new Date().toISOString(),
  };
  await setDoc(ref, data);
  return profileFromDoc(authUser.uid, data, authUser.email);
}

/**
 * Sign in with Firebase Auth. Demo accounts are auto-registered on first
 * use (sign-in fails -> create account -> seed profile), so the tap-to-fill
 * demo logins keep working on a fresh Firebase project.
 */
export async function cloudLogin(email, password) {
  const { auth } = getFirebase();
  const cleanEmail = email.trim().toLowerCase();
  let cred;
  try {
    cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  } catch (err) {
    if (!demoProfileFor(cleanEmail)) throw friendlyAuthError(err);
    try {
      cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    } catch (createErr) {
      // Account exists but sign-in failed => wrong password.
      if (createErr.code === 'auth/email-already-in-use') {
        throw new Error('Invalid email or password for this demo account');
      }
      throw friendlyAuthError(createErr);
    }
  }
  const profile = await ensureProfile(cred.user);
  if (profile.role === 'Dealer' && profile.dealerStatus === 'Pending') {
    await signOut(auth);
    throw new Error('Dealer account pending admin approval');
  }
  return profile;
}

function friendlyAuthError(err) {
  const map = {
    'auth/invalid-credential': 'Invalid email or password',
    'auth/user-not-found': 'No account for this email — use a demo account below',
    'auth/wrong-password': 'Invalid email or password',
    'auth/weak-password': 'Password must be at least 6 characters',
    'auth/email-already-in-use': 'This email already has an account — login instead',
    'auth/network-request-failed': 'Network error — check your connection and retry',
  };
  return new Error(map[err?.code] || err?.message || 'Login failed');
}

/** Restore session on reload. cb(profile|null). Returns unsubscribe. */
export function watchAuth(cb) {
  const { auth } = getFirebase();
  return onAuthStateChanged(auth, async (authUser) => {
    if (!authUser) return cb(null);
    try {
      cb(await ensureProfile(authUser));
    } catch {
      cb(null);
    }
  });
}

export async function cloudLogout() {
  const { auth } = getFirebase();
  await signOut(auth);
}

const byNewest = (a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
const snapList = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byNewest);

/**
 * Live Firestore subscriptions for the signed-in user. Calls onData with
 * partial db slices ({orders}, {serviceBookings}, ...) as snapshots arrive,
 * so an order placed as customer appears in the admin view without refresh.
 * Admin subscribes to whole collections; Customer/Dealer to their own docs
 * (matching the security rules). Returns an unsubscribe-all function.
 */
export function watchData(user, onData, onError) {
  const { db } = getFirebase();
  const isAdmin = user.role === 'Admin';
  const own = (name) =>
    isAdmin ? collection(db, name) : query(collection(db, name), where('userId', '==', user.id));
  const subs = [
    onSnapshot(own('orders'), (s) => onData({ orders: snapList(s) }), onError),
    onSnapshot(own('serviceBookings'), (s) => onData({ serviceBookings: snapList(s) }), onError),
    onSnapshot(own('notifications'), (s) => onData({ notifications: snapList(s) }), onError),
  ];
  if (isAdmin) {
    subs.push(
      onSnapshot(collection(db, 'dealerApplications'),
        (s) => onData({ dealerApplications: snapList(s) }), onError),
      onSnapshot(collection(db, 'users'),
        (s) => onData({ users: s.docs.map((d) => profileFromDoc(d.id, d.data(), d.data().email)) }), onError),
    );
  } else {
    onData({ dealerApplications: [], users: [user] });
  }
  return () => subs.forEach((unsub) => unsub());
}

/** Order doc id = order.id, so app, admin panel and Firestore show one ID. */
export async function cloudPlaceOrder(order) {
  const { db } = getFirebase();
  await setDoc(doc(db, 'orders', order.id), order);
}

export async function cloudBookService(booking) {
  const { db } = getFirebase();
  await setDoc(doc(db, 'serviceBookings', booking.id), booking);
}

export async function cloudSetServiceStatus(id, status) {
  const { db } = getFirebase();
  await updateDoc(doc(db, 'serviceBookings', id), { status });
}

/**
 * Admin order-status change + real notification docs for the customer.
 * (Rules: only Admin can create notifications, so customer-side events are
 * logged locally in the notifications centre; admin events land in
 * Firestore and appear live in the customer's centre.)
 */
export async function cloudSetOrderStatus(order, status) {
  const { db } = getFirebase();
  await updateDoc(doc(db, 'orders', order.id), { status });
  const channels = ['Push (FCM)', 'Email (EmailJS simulated)', 'SMS (TextBee simulated)'];
  await Promise.all(channels.map((channel) => addDoc(collection(db, 'notifications'), {
    userId: order.userId,
    channel,
    to: order.customerName,
    title: `Order ${order.id} ${status}`,
    body: `Your AquaFlow order status is now ${status}.`,
    createdAt: new Date().toISOString(),
    read: false,
  })));
}

/**
 * Dealer application. Rules require a signed-in user to create the
 * application, so the applicant gets a Firebase Auth account first
 * (role Customer until an Admin approves and promotes them to Dealer).
 * Signs back out afterwards so the login screen stays the entry point.
 */
export async function cloudApplyDealer(form, password) {
  const { auth, db } = getFirebase();
  const email = form.email.trim().toLowerCase();
  let cred;
  try {
    cred = await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    if (err.code !== 'auth/email-already-in-use') throw friendlyAuthError(err);
    try {
      cred = await signInWithEmailAndPassword(auth, email, password);
    } catch (signInErr) {
      throw friendlyAuthError(signInErr);
    }
  }
  try {
    await ensureProfile(cred.user);
    const application = {
      uid: cred.user.uid,
      shopName: form.shopName,
      owner: form.owner,
      email,
      phone: form.phone,
      city: form.city,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const ref = await addDoc(collection(db, 'dealerApplications'), application);
    return { id: ref.id, ...application };
  } finally {
    await signOut(auth).catch(() => {});
  }
}

/**
 * Admin approve/reject. Approving also promotes the applicant's
 * users/{uid} doc to role Dealer (rules allow Admin updates), so their
 * next login gets wholesale pricing — no console step needed.
 */
export async function cloudDecideDealer(application, status) {
  const { db } = getFirebase();
  await updateDoc(doc(db, 'dealerApplications', application.id), { status });
  if (status === 'Approved' && application.uid) {
    await updateDoc(doc(db, 'users', application.uid), {
      role: 'Dealer',
      dealerStatus: 'Approved',
      name: application.shopName,
      phone: application.phone,
    });
  }
}

/** Seed the 54-product catalog into Firestore (Admin only per rules). */
export async function cloudSeedProducts(products) {
  const { db } = getFirebase();
  const batch = writeBatch(db);
  products.forEach((p) => batch.set(doc(db, 'products', p.id), { ...p }));
  await batch.commit();
  return products.length;
}

/** Save the FCM registration token on the user's profile doc. */
export async function cloudSavePushToken(uid, token) {
  const { db } = getFirebase();
  await updateDoc(doc(db, 'users', uid), { fcmToken: token });
}

export { newId };
