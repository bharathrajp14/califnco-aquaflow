import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, CATEGORIES } from './data/products.js';
import { loadDb, saveDb, subscribeDb, newId } from './services/store.js';
import { notify, makeNotifications } from './services/notifications.js';
import { payWithRazorpay, razorpayConfigured } from './services/payments.js';
import { firebaseConfigured, requestPushToken, watchForegroundPush } from './services/firebase.js';
import {
  cloudMode, cloudLogin, cloudLogout, watchAuth, watchData,
  cloudPlaceOrder, cloudBookService, cloudSetServiceStatus,
  cloudSetOrderStatus, cloudApplyDealer, cloudDecideDealer,
  cloudSeedProducts, cloudSavePushToken,
} from './services/cloud.js';

const EMPTY_DB = { users: [], orders: [], serviceBookings: [], dealerApplications: [], notifications: [] };

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const priceFor = (p, user) => (user?.role === 'Dealer' ? p.wholesalePrice : p.price);
const bulkDiscount = (qty) => (qty >= 50 ? 0.10 : qty >= 20 ? 0.05 : 0);

export default function App() {
  const [db, setDb] = useState(() => (cloudMode ? EMPTY_DB : loadDb()));
  const [user, setUser] = useState(() => {
    if (cloudMode) return null; // Firebase Auth restores the session
    try { return JSON.parse(sessionStorage.getItem('aquaflow-user')); } catch { return null; }
  });
  const [authReady, setAuthReady] = useState(!cloudMode);
  // Notifications created by this device (customer-side events cannot be
  // written to Firestore under the rules — only Admin writes there).
  const [localNotifs, setLocalNotifs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aquaflow-local-notifs')) || []; } catch { return []; }
  });
  const [readIds, setReadIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aquaflow-read-notifs')) || []; } catch { return []; }
  });
  const [view, setView] = useState('catalog');
  const [dark, setDark] = useState(() => localStorage.getItem('aquaflow-dark') === '1');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [detail, setDetail] = useState(null);
  const [zoom, setZoom] = useState(false);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aquaflow-cart')) || {}; } catch { return {}; }
  });
  const [toast, setToast] = useState('');
  const [lastOrder, setLastOrder] = useState(null);
  const [paying, setPaying] = useState(false);
  const toastTimer = useRef(null);

  // Demo mode: cross-tab local store. Cloud mode: Firestore onSnapshot.
  useEffect(() => (cloudMode ? undefined : subscribeDb(setDb)), []);
  useEffect(() => {
    if (!cloudMode) return undefined;
    return watchAuth((profile) => {
      setAuthReady(true);
      setUser(profile);
      if (profile) setView((v) => (v === 'catalog' && profile.role === 'Admin' ? 'admin' : v));
    });
  }, []);
  useEffect(() => {
    if (!cloudMode || !user) return undefined;
    return watchData(
      user,
      (partial) => setDb((prev) => ({ ...prev, ...partial })),
      (err) => showToast(`Firestore: ${err.message}`),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.role]);
  useEffect(() => {
    if (!cloudMode) return undefined;
    return watchForegroundPush(({ title, body }) => showToast(`${title} — ${body}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { localStorage.setItem('aquaflow-local-notifs', JSON.stringify(localNotifs)); }, [localNotifs]);
  useEffect(() => { localStorage.setItem('aquaflow-read-notifs', JSON.stringify(readIds)); }, [readIds]);
  useEffect(() => { localStorage.setItem('aquaflow-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('aquaflow-dark', dark ? '1' : '0');
  }, [dark]);

  const updateDb = (next) => { setDb(next); saveDb(next); };
  const addLocalNotifications = (event) =>
    setLocalNotifs((prev) => [...makeNotifications(event), ...prev].slice(0, 60));
  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  };

  const cartItems = useMemo(() => Object.entries(cart)
    .map(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return null;
      const unit = priceFor(p, user);
      const discount = user?.role === 'Dealer' ? bulkDiscount(qty) : 0;
      return { ...p, qty, unit, discount, lineTotal: unit * qty * (1 - discount) };
    }).filter(Boolean), [cart, user]);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.lineTotal, 0);

  const addToCart = (p, qty = 1) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + qty }));
    showToast(`${p.name} added to cart`);
  };
  const setQty = (id, qty) => setCart((c) => {
    const next = { ...c };
    if (qty <= 0) delete next[id]; else next[id] = qty;
    return next;
  });

  const login = (u) => {
    setUser(u);
    if (!cloudMode) sessionStorage.setItem('aquaflow-user', JSON.stringify(u));
    setView(u.role === 'Admin' ? 'admin' : 'catalog');
    showToast(`Welcome, ${u.name} (${u.role})`);
  };
  const logout = async () => {
    if (cloudMode) await cloudLogout().catch(() => {});
    setUser(null);
    setDb(cloudMode ? EMPTY_DB : db);
    sessionStorage.removeItem('aquaflow-user');
    setView('catalog');
  };

  // ---- actions: Firestore in cloud mode, local store in demo mode ----
  const placeOrder = async (order, notifyEvent) => {
    if (cloudMode) {
      await cloudPlaceOrder(order);
      addLocalNotifications(notifyEvent);
    } else {
      updateDb(notify({ ...db, orders: [order, ...db.orders] }, notifyEvent));
    }
  };
  const bookService = async (booking, notifyEvent) => {
    if (cloudMode) {
      await cloudBookService(booking);
      addLocalNotifications(notifyEvent);
    } else {
      updateDb(notify({ ...db, serviceBookings: [booking, ...db.serviceBookings] }, notifyEvent));
    }
  };
  const setServiceStatus = async (id, status) => {
    if (cloudMode) await cloudSetServiceStatus(id, status);
    else updateDb({ ...db, serviceBookings: db.serviceBookings.map((b) => (b.id === id ? { ...b, status } : b)) });
  };
  const setOrderStatus = async (order, status) => {
    if (cloudMode) {
      await cloudSetOrderStatus(order, status);
    } else {
      updateDb(notify(
        { ...db, orders: db.orders.map((o) => (o.id === order.id ? { ...o, status } : o)) },
        { to: order.customerName, title: `Order ${order.id} ${status}`, body: `Your AquaFlow order status is now ${status}.` },
      ));
    }
    showToast(`${order.id} → ${status}`);
  };
  const decideDealer = async (application, status) => {
    if (cloudMode) {
      await cloudDecideDealer(application, status);
      showToast(status === 'Approved'
        ? `Approved ${application.shopName} — they can now login as Dealer`
        : `${application.shopName} ${status.toLowerCase()}`);
      return;
    }
    let users = db.users;
    if (status === 'Approved' && !users.some((u) => u.email === application.email)) {
      users = [...users, {
        id: newId('u-dealer'), name: application.shopName, email: application.email, password: 'dealer123',
        role: 'Dealer', phone: application.phone, referral: 'DEALER50', dealerStatus: 'Approved',
      }];
      showToast(`Approved ${application.shopName} — login ${application.email} / dealer123`);
    } else {
      showToast(`${application.shopName} ${status.toLowerCase()}`);
    }
    updateDb({
      ...db, users,
      dealerApplications: db.dealerApplications.map((d) => (d.id === application.id ? { ...d, status } : d)),
    });
  };

  if (!authReady) {
    return <div className="login-wrap"><section className="card login-card"><h1>💧 AquaFlow</h1><p className="muted">Connecting to Firebase…</p></section></div>;
  }
  if (!user) {
    return (
      <LoginScreen
        db={db} updateDb={updateDb} onLogin={login} dark={dark} setDark={setDark}
        showToast={showToast} toast={toast}
      />
    );
  }

  const myOrders = db.orders.filter((o) => user.role === 'Admin' || o.userId === user.id);
  const allNotifications = [...localNotifs, ...db.notifications]
    .filter((n, i, arr) => arr.findIndex((x) => x.id === n.id) === i)
    .map((n) => ({ ...n, read: n.read || readIds.includes(n.id) }))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const unread = allNotifications.filter((n) => !n.read).length;
  const needsRoleSetup = cloudMode && user.intendedRole
    && user.intendedRole !== 'Customer' && user.role === 'Customer';

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setView('catalog')}>
          <span className="brand-drop">💧</span> AquaFlow
          <small>{user.role} · {user.name}</small>
        </button>
        <nav className="topnav">
          <button className={view === 'catalog' ? 'active' : ''} onClick={() => setView('catalog')}>Shop</button>
          <button className={view === 'orders' ? 'active' : ''} onClick={() => setView('orders')}>Orders</button>
          <button className={view === 'service' ? 'active' : ''} onClick={() => setView('service')}>Service</button>
          {user.role === 'Admin' && (
            <button className={view === 'admin' ? 'active' : ''} onClick={() => setView('admin')}>Admin Panel</button>
          )}
          <button className={view === 'notifications' ? 'active' : ''} onClick={() => setView('notifications')}>
            Alerts{unread ? ` (${unread})` : ''}
          </button>
          <button className={view === 'profile' ? 'active' : ''} onClick={() => setView('profile')}>Profile</button>
        </nav>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>{dark ? '☀️' : '🌙'}</button>
          <button className="cart-btn" onClick={() => setView('cart')}>🛒 Cart{cartCount ? ` · ${cartCount}` : ''}</button>
          <button className="ghost-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="mode-banner">
        {cloudMode
          ? 'Live mode: Firebase Auth + Firestore sync (orders appear in Admin and Firestore with the same ID, no refresh).'
          : 'Demo mode: live sync, payments and notifications are simulated locally. Add Firebase/Razorpay keys in .env.local to go live (README).'}
        {razorpayConfigured ? ' Razorpay Test Mode key detected.' : ''}
      </div>
      {needsRoleSetup && (
        <div className="mode-banner">
          ⚠️ One-time setup: this {user.intendedRole} demo account was created in Firebase
          with role Customer (security rules block self-promotion). In Firebase Console →
          Firestore → users → the doc with email {user.email} → edit role to
          “{user.intendedRole}”, then logout and login again. See README §4.
        </div>
      )}

      <main className="main">
        {view === 'catalog' && (
          <Catalog
            user={user} search={search} setSearch={setSearch} category={category}
            setCategory={setCategory} sort={sort} setSort={setSort}
            onDetail={(p) => { setDetail(p); setZoom(false); }} onAdd={addToCart}
          />
        )}
        {view === 'cart' && (
          <Cart items={cartItems} subtotal={subtotal} user={user} setQty={setQty}
            onCheckout={() => setView('checkout')} onShop={() => setView('catalog')} />
        )}
        {view === 'checkout' && (
          <Checkout
            user={user} items={cartItems} subtotal={subtotal} paying={paying}
            onBack={() => setView('cart')}
            onPlaceOrder={async (form, total) => {
              setPaying(true);
              try {
                const pay = await payWithRazorpay({
                  amountInr: total, name: user.name, email: user.email, phone: user.phone,
                });
                const order = {
                  id: newId('ORD'), userId: user.id, customerName: user.name, role: user.role,
                  items: cartItems.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.unit })),
                  total, status: 'Placed',
                  payment: pay.mode === 'demo'
                    ? `Demo payment (simulated) · ${pay.paymentId}`
                    : `Razorpay Test · ${pay.paymentId}`,
                  address: form.address, lat: form.lat, lng: form.lng,
                  createdAt: new Date().toISOString(),
                };
                await placeOrder(order, {
                  to: user.email, title: `Order ${order.id} confirmed`,
                  body: `${inr(total)} · ${order.items.length} item(s) · Delivery to ${form.address}`,
                });
                setCart({});
                setLastOrder(order);
                setView('success');
              } catch (err) {
                showToast(err.message || 'Payment failed');
              } finally { setPaying(false); }
            }}
          />
        )}
        {view === 'success' && lastOrder && (
          <section className="card success-card">
            <div className="success-icon">✅</div>
            <h2>Order placed successfully</h2>
            <p><strong>Order ID:</strong> {lastOrder.id}</p>
            <p><strong>Total:</strong> {inr(lastOrder.total)} · <strong>Payment:</strong> {lastOrder.payment}</p>
            <p>This order is already visible in the Admin Panel{cloudMode ? ' and in Firestore (orders collection, same ID)' : ''} and notifications centre — no refresh needed.</p>
            <div className="row">
              <button className="primary" onClick={() => setView('orders')}>View order history</button>
              {user.role === 'Admin' && <button onClick={() => setView('admin')}>Open Admin Panel</button>}
              <button onClick={() => setView('notifications')}>See notifications</button>
            </div>
          </section>
        )}
        {view === 'orders' && <Orders orders={myOrders} user={user} />}
        {view === 'service' && (
          <ServiceDesk user={user} db={db} onBook={bookService} onSetStatus={setServiceStatus} showToast={showToast} admin={false} />
        )}
        {view === 'admin' && user.role === 'Admin' && (
          <AdminPanel
            db={db} showToast={showToast} onSetOrderStatus={setOrderStatus}
            onDecideDealer={decideDealer} onSetServiceStatus={setServiceStatus} onBook={bookService}
          />
        )}
        {view === 'notifications' && (
          <section>
            <h2>Notifications centre</h2>
            <p className="muted">Push (FCM), email (EmailJS) and SMS (TextBee) events. {cloudMode
              ? 'Admin order-status updates arrive here live from Firestore; your own order/service events are logged on this device. Email/SMS delivery is simulated until EmailJS/TextBee are connected.'
              : 'In demo mode they are logged here as simulated; connect the providers for real delivery.'}</p>
            {allNotifications.map((n) => (
              <article key={n.id} className={`card notif ${n.read ? '' : 'unread'}`}>
                <div><span className="chip">{n.channel}</span> <span className="muted">{new Date(n.createdAt).toLocaleString('en-IN')}</span></div>
                <strong>{n.title}</strong>
                <p>{n.body}</p>
                <small className="muted">To: {n.to}</small>
              </article>
            ))}
            <button onClick={() => setReadIds(allNotifications.map((n) => n.id))}>
              Mark all read
            </button>
          </section>
        )}
        {view === 'profile' && (
          <section className="card">
            <h2>Profile</h2>
            <p><strong>{user.name}</strong> · {user.role}</p>
            <p>{user.email} · {user.phone}</p>
            {user.role === 'Dealer' && <p>Dealer status: <strong>{user.dealerStatus || 'Approved'}</strong> · Wholesale pricing active · Bulk discount: 5% on 20+, 10% on 50+ units per item.</p>}
            <h3>Refer &amp; earn</h3>
            <p>Share your referral code — friends get ₹100 off their first order over ₹999 (code <code>WELCOME100</code> at checkout).</p>
            <div className="row">
              <code className="referral">{user.referral}</code>
              <button onClick={() => { navigator.clipboard?.writeText(user.referral); showToast('Referral code copied'); }}>Copy code</button>
            </div>
            {cloudMode && (
              <>
                <h3>Push notifications (FCM)</h3>
                <button onClick={async () => {
                  try {
                    const token = await requestPushToken();
                    if (!token) return showToast('Push permission not granted or not supported here');
                    await cloudSavePushToken(user.id, token);
                    showToast('Push enabled — FCM token saved to your Firestore profile');
                  } catch (err) { showToast(`Push setup failed: ${err.message}`); }
                }}>Enable push notifications</button>
              </>
            )}
            <h3>Appearance</h3>
            <button onClick={() => setDark(!dark)}>{dark ? 'Switch to light mode' : 'Switch to dark mode'}</button>
          </section>
        )}
      </main>

      {detail && (
        <div className="lightbox" role="dialog" aria-label={detail.name} onClick={() => setDetail(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setDetail(null)}>✕</button>
            <div className={`lightbox-img ${zoom ? 'zoomed' : ''}`} onClick={() => setZoom(!zoom)} title="Click to zoom">
              <img src={detail.image} alt={detail.name} />
            </div>
            <p className="muted center">{zoom ? 'Click image to zoom out' : 'Click image to zoom in'}</p>
            <h2>{detail.name}</h2>
            <p>{detail.blurb}</p>
            <p>⭐ {detail.rating} · {detail.warranty} · Stock: {detail.stock}</p>
            <p className="price-row">
              <strong>{inr(priceFor(detail, user))}</strong>
              {user.role === 'Dealer'
                ? <span className="muted"> wholesale (retail {inr(detail.price)})</span>
                : <span className="muted"> <s>{inr(detail.mrp)}</s></span>}
            </p>
            <div className="row">
              <button className="primary" onClick={() => addToCart(detail, 1)}>Add to cart</button>
              {user.role === 'Dealer' && (
                <>
                  <button onClick={() => addToCart(detail, 20)}>Bulk +20 (5% off)</button>
                  <button onClick={() => addToCart(detail, 50)}>Bulk +50 (10% off)</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {paying && <div className="paying-overlay">Processing payment…</div>}
      {toast && <div className="toast">{toast}</div>}

      <nav className="bottomnav">
        <button onClick={() => setView('catalog')}>🏠<span>Shop</span></button>
        <button onClick={() => setView('cart')}>🛒<span>Cart{cartCount ? ` ${cartCount}` : ''}</span></button>
        <button onClick={() => setView('orders')}>📦<span>Orders</span></button>
        <button onClick={() => setView('service')}>🔧<span>Service</span></button>
        {user.role === 'Admin'
          ? <button onClick={() => setView('admin')}>🛠️<span>Admin</span></button>
          : <button onClick={() => setView('profile')}>👤<span>Profile</span></button>}
      </nav>
    </div>
  );
}

function LoginScreen({ db, updateDb, onLogin, dark, setDark, showToast, toast }) {
  const [email, setEmail] = useState('customer@demo.in');
  const [password, setPassword] = useState('demo123');
  const [mode, setMode] = useState('login');
  const [busy, setBusy] = useState(false);
  const [dealerForm, setDealerForm] = useState({ shopName: '', owner: '', email: '', phone: '', city: '' });
  const [dealerPassword, setDealerPassword] = useState('dealer123');

  const submit = async (e) => {
    e.preventDefault();
    if (cloudMode) {
      setBusy(true);
      try {
        onLogin(await cloudLogin(email, password));
      } catch (err) {
        showToast(err.message || 'Login failed');
      } finally { setBusy(false); }
      return;
    }
    const u = db.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
    if (!u) return showToast('Invalid email or password — use a demo account below');
    if (u.role === 'Dealer' && u.dealerStatus !== 'Approved') {
      return showToast('Dealer account pending admin approval');
    }
    onLogin(u);
  };

  const applyDealer = async (e) => {
    e.preventDefault();
    if (cloudMode) {
      setBusy(true);
      try {
        await cloudApplyDealer(dealerForm, dealerPassword);
        showToast('Dealer application submitted to Firestore — admin can approve it in the Admin Panel');
        setMode('login');
      } catch (err) {
        showToast(err.message || 'Application failed');
      } finally { setBusy(false); }
      return;
    }
    const application = {
      id: newId('DLR-APP'), ...dealerForm, status: 'Pending', createdAt: new Date().toISOString(),
    };
    updateDb({ ...db, dealerApplications: [application, ...db.dealerApplications] });
    showToast('Dealer application submitted — admin can approve it in the Admin Panel');
    setMode('login');
  };

  return (
    <div className="login-wrap">
      <button className="icon-btn login-theme" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>{dark ? '☀️' : '🌙'}</button>
      <section className="card login-card">
        <h1>💧 AquaFlow</h1>
        <p className="muted">Water purifiers, dispensers, pumps, filters &amp; spares — for customers and dealers.</p>
        {mode === 'login' ? (
          <form onSubmit={submit} className="form">
            <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
            <button className="primary big" type="submit" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
            {cloudMode && <p className="muted small">Firebase Auth login. Demo accounts are created automatically on first use.</p>}
          </form>
        ) : (
          <form onSubmit={applyDealer} className="form">
            <h2>Apply as Dealer</h2>
            {['shopName', 'owner', 'email', 'phone', 'city'].map((f) => (
              <label key={f}>{f === 'shopName' ? 'Shop name' : f[0].toUpperCase() + f.slice(1)}
                <input value={dealerForm[f]} required
                  onChange={(e) => setDealerForm({ ...dealerForm, [f]: e.target.value })} />
              </label>
            ))}
            {cloudMode && (
              <label>Password for your dealer login
                <input type="password" value={dealerPassword} required minLength="6"
                  onChange={(e) => setDealerPassword(e.target.value)} />
              </label>
            )}
            <button className="primary big" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit dealer application'}</button>
            <button type="button" onClick={() => setMode('login')}>Back to login</button>
          </form>
        )}
        <div className="demo-box">
          <strong>Demo accounts (tap to fill)</strong>
          {[
            ['Customer', 'customer@demo.in', 'demo123'],
            ['Dealer', 'dealer@demo.in', 'dealer123'],
            ['Admin', 'admin@demo.in', 'admin123'],
          ].map(([role, e, p]) => (
            <button key={role} className="demo-account" onClick={() => { setEmail(e); setPassword(p); setMode('login'); }}>
              {role}: {e} / {p}
            </button>
          ))}
          {mode === 'login' && (
            <button className="link-btn" onClick={() => setMode('dealer')}>New dealer? Apply for wholesale account →</button>
          )}
        </div>
      </section>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Catalog({ user, search, setSearch, category, setCategory, sort, setSort, onDetail, onAdd }) {
  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      (category === 'All' || p.category === category) &&
      (p.name + p.category + p.blurb).toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price-low') list = [...list].sort((a, b) => priceFor(a, user) - priceFor(b, user));
    if (sort === 'price-high') list = [...list].sort((a, b) => priceFor(b, user) - priceFor(a, user));
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sort, user]);

  return (
    <section>
      <div className="hero">
        <h1>{user.role === 'Dealer' ? 'Wholesale catalog' : 'Pure water for every home'}</h1>
        <p>{PRODUCTS.length} products · {user.role === 'Dealer'
          ? 'Wholesale prices shown. Extra 5% off on 20+, 10% off on 50+ units per item.'
          : 'Free installation guidance · Service booking · Genuine spares'}</p>
      </div>
      <div className="toolbar">
        <input className="search" placeholder="Search purifiers, filters, pumps…"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="popular">Popular</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c} className={`chip-btn ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
            {c} ({c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length})
          </button>
        ))}
      </div>
      <div className="grid">
        {products.map((p, i) => (
          <article key={p.id} className="card product" style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <button className="product-img" onClick={() => onDetail(p)} aria-label={`View ${p.name}`}>
              <img src={p.image} alt={p.name} loading="lazy" />
              {p.badge && <span className="badge">{p.badge}</span>}
            </button>
            <h3>{p.name}</h3>
            <p className="muted small">{p.blurb}</p>
            <p className="small">⭐ {p.rating} · {p.category}</p>
            <p className="price-row">
              <strong>{inr(priceFor(p, user))}</strong>
              {user.role === 'Dealer'
                ? <span className="save"> wholesale · retail {inr(p.price)}</span>
                : <span className="muted"> <s>{inr(p.mrp)}</s></span>}
            </p>
            <div className="row">
              <button className="primary" onClick={() => onAdd(p, 1)}>Add to cart</button>
              {user.role === 'Dealer' && <button onClick={() => onAdd(p, 20)}>Bulk +20</button>}
            </div>
          </article>
        ))}
      </div>
      {products.length === 0 && <p className="card center">No products match your search.</p>}
    </section>
  );
}

function Cart({ items, subtotal, user, setQty, onCheckout, onShop }) {
  if (!items.length) {
    return (
      <section className="card center">
        <h2>Your cart is empty</h2>
        <button className="primary" onClick={onShop}>Browse products</button>
      </section>
    );
  }
  return (
    <section>
      <h2>Cart {user.role === 'Dealer' ? '(wholesale / bulk)' : ''}</h2>
      {items.map((i) => (
        <article key={i.id} className="card cart-row">
          <img src={i.image} alt={i.name} />
          <div className="grow">
            <strong>{i.name}</strong>
            <p className="muted small">{inr(i.unit)} each
              {i.discount ? ` · bulk discount ${i.discount * 100}% applied` : ''}</p>
            <div className="qty">
              <button onClick={() => setQty(i.id, i.qty - 1)}>−</button>
              <input type="number" min="0" value={i.qty}
                onChange={(e) => setQty(i.id, parseInt(e.target.value || '0', 10))} aria-label={`Quantity for ${i.name}`} />
              <button onClick={() => setQty(i.id, i.qty + 1)}>+</button>
              {user.role === 'Dealer' && <button onClick={() => setQty(i.id, i.qty + 20)}>+20</button>}
            </div>
          </div>
          <strong>{inr(i.lineTotal)}</strong>
        </article>
      ))}
      <section className="card summary">
        <p>Subtotal <strong>{inr(subtotal)}</strong></p>
        <p className="muted small">Delivery free above ₹999 · GST included</p>
        <button className="primary big" onClick={onCheckout}>Proceed to checkout</button>
      </section>
    </section>
  );
}

function Checkout({ user, items, subtotal, paying, onBack, onPlaceOrder }) {
  const [form, setForm] = useState({
    name: user.name, phone: user.phone,
    address: 'Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore',
    lat: '11.0168', lng: '76.9558', coupon: '',
  });
  const delivery = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const couponOff = form.coupon.trim().toUpperCase() === 'WELCOME100' && subtotal > 999 ? 100 : 0;
  const total = Math.max(0, subtotal + delivery - couponOff);
  const lat = parseFloat(form.lat) || 11.0168;
  const lng = parseFloat(form.lng) || 76.9558;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02}%2C${lat - 0.015}%2C${lng + 0.02}%2C${lat + 0.015}&layer=mapnik&marker=${lat}%2C${lng}`;

  if (!items.length) return <section className="card center"><h2>Cart is empty</h2><button onClick={onBack}>Back</button></section>;

  return (
    <section>
      <h2>Checkout</h2>
      <div className="checkout-grid">
        <form className="card form" onSubmit={(e) => { e.preventDefault(); onPlaceOrder(form, total); }}>
          <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></label>
          <label>Delivery address
            <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required rows="2" />
          </label>
          <div className="row">
            <label className="grow">Latitude<input value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} /></label>
            <label className="grow">Longitude<input value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })} /></label>
          </div>
          <div className="row">
            <button type="button" onClick={() => setForm({ ...form, lat: '11.0168', lng: '76.9558', address: 'Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore' })}>
              📍 Gandhipuram, Coimbatore
            </button>
            <button type="button" onClick={() => setForm({ ...form, lat: '13.0206', lng: '80.2206', address: 'Saidapet, Chennai' })}>
              📍 Saidapet, Chennai
            </button>
            <button type="button" onClick={() => navigator.geolocation?.getCurrentPosition(
              (pos) => setForm((f) => ({ ...f, lat: pos.coords.latitude.toFixed(5), lng: pos.coords.longitude.toFixed(5) })),
              () => alert('Location permission denied — type coordinates or use a preset.'),
            )}>Use my location</button>
          </div>
          <iframe title="Delivery location map (OpenStreetMap)" className="map" src={mapSrc} loading="lazy" />
          <label>Coupon (try WELCOME100)
            <input value={form.coupon} onChange={(e) => setForm({ ...form, coupon: e.target.value })} />
          </label>
          <button className="primary big" type="submit" disabled={paying}>
            {paying ? 'Processing…' : `Pay ${inr(total)} with Razorpay${razorpayConfigured ? ' (Test Mode)' : ' (Demo)'}`}
          </button>
          <p className="muted small">
            {razorpayConfigured
              ? 'Razorpay Test Mode: pay with test card 5267 3181 8797 5449 (Razorpay domestic test Mastercard; 4111 fails as international), any future expiry, any CVV.'
              : 'No Razorpay key configured — this is a simulated demo payment. Add VITE_RAZORPAY_KEY_ID=rzp_test_… for real test checkout.'}
          </p>
          <button type="button" onClick={onBack}>Back to cart</button>
        </form>
        <aside className="card summary">
          <h3>Order summary</h3>
          {items.map((i) => (
            <p key={i.id} className="summary-line"><span>{i.name} × {i.qty}</span><strong>{inr(i.lineTotal)}</strong></p>
          ))}
          <hr />
          <p className="summary-line"><span>Subtotal</span><span>{inr(subtotal)}</span></p>
          <p className="summary-line"><span>Delivery</span><span>{delivery ? inr(delivery) : 'Free'}</span></p>
          {couponOff > 0 && <p className="summary-line"><span>Coupon WELCOME100</span><span>−{inr(couponOff)}</span></p>}
          <p className="summary-line total"><span>Total</span><strong>{inr(total)}</strong></p>
        </aside>
      </div>
    </section>
  );
}

function Orders({ orders, user }) {
  return (
    <section>
      <h2>{user.role === 'Admin' ? 'All orders' : 'My order history'}</h2>
      {orders.length === 0 && <p className="card center">No orders yet.</p>}
      {orders.map((o) => (
        <article key={o.id} className="card">
          <div className="row space">
            <strong>{o.id}</strong>
            <span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span>
          </div>
          <p className="muted small">{new Date(o.createdAt).toLocaleString('en-IN')} · {o.customerName} ({o.role})</p>
          {o.items.map((i) => <p key={i.id} className="summary-line"><span>{i.name} × {i.qty}</span><span>{inr(i.price * i.qty)}</span></p>)}
          <p className="summary-line total"><span>Total</span><strong>{inr(o.total)}</strong></p>
          <p className="muted small">Payment: {o.payment}<br />Deliver to: {o.address}</p>
          <div className="timeline">
            {['Placed', 'Packed', 'Shipped', 'Delivered'].map((s) => (
              <span key={s} className={['Placed', 'Packed', 'Shipped', 'Delivered'].indexOf(o.status) >= ['Placed', 'Packed', 'Shipped', 'Delivered'].indexOf(s) ? 'done' : ''}>{s}</span>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

function ServiceDesk({ user, db, onBook, onSetStatus, showToast, admin }) {
  const [form, setForm] = useState({
    product: PRODUCTS[0].name, issue: 'Annual service', date: new Date().toISOString().slice(0, 10), slot: '10 AM – 12 PM',
  });
  const bookings = admin ? db.serviceBookings : db.serviceBookings.filter((b) => b.userId === user.id);

  const book = async (e) => {
    e.preventDefault();
    const booking = {
      id: newId('SRV'), userId: user.id, customerName: user.name, ...form,
      status: 'Scheduled', createdAt: new Date().toISOString(),
    };
    try {
      await onBook(booking, {
        to: user.email, title: `Service booked ${booking.id}`,
        body: `${form.product} · ${form.issue} · ${form.date} ${form.slot}`,
      });
      showToast(`Service booked: ${booking.id}`);
    } catch (err) { showToast(err.message || 'Booking failed'); }
  };

  const setStatus = async (id, status) => {
    try { await onSetStatus(id, status); } catch (err) { showToast(err.message || 'Update failed'); }
  };

  return (
    <section>
      <h2>{admin ? 'Service desk' : 'Book a service'}</h2>
      {!admin && (
        <form className="card form" onSubmit={book}>
          <label>Product
            <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>
              {PRODUCTS.filter((p) => ['Purifiers', 'Dispensers'].includes(p.category)).map((p) => (
                <option key={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
          <label>Issue / service
            <select value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })}>
              {['Annual service', 'Filter replacement', 'Installation', 'Low water flow', 'Leakage repair', 'Taste / smell issue'].map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <div className="row">
            <label className="grow">Date<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></label>
            <label className="grow">Time slot
              <select value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })}>
                {['10 AM – 12 PM', '12 – 2 PM', '2 – 4 PM', '4 – 6 PM'].map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
          </div>
          <button className="primary big" type="submit">Book service</button>
        </form>
      )}
      <h3>{admin ? 'All service bookings' : 'My service bookings'}</h3>
      {bookings.length === 0 && <p className="card center">No service bookings yet.</p>}
      {bookings.map((b) => (
        <article key={b.id} className="card">
          <div className="row space"><strong>{b.id}</strong><span className="status">{b.status}</span></div>
          <p>{b.product}</p>
          <p className="muted small">{b.issue} · {b.date} · {b.slot} · {b.customerName}</p>
          {admin && (
            <select value={b.status} onChange={(e) => setStatus(b.id, e.target.value)} aria-label={`Status for ${b.id}`}>
              {['Scheduled', 'Technician Assigned', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
            </select>
          )}
        </article>
      ))}
    </section>
  );
}

function AdminPanel({ db, showToast, onSetOrderStatus, onDecideDealer, onSetServiceStatus, onBook }) {
  const [tab, setTab] = useState('orders');
  const [seeding, setSeeding] = useState(false);
  const revenue = db.orders.reduce((s, o) => s + o.total, 0);
  const pendingDealers = db.dealerApplications.filter((d) => d.status === 'Pending').length;

  const setOrderStatus = async (order, status) => {
    try { await onSetOrderStatus(order, status); } catch (err) { showToast(err.message || 'Update failed'); }
  };
  const decideDealer = async (app, status) => {
    try { await onDecideDealer(app, status); } catch (err) { showToast(err.message || 'Update failed'); }
  };

  return (
    <section>
      <h2>Admin Panel</h2>
      <div className="stats">
        <div className="card stat"><strong>{db.orders.length}</strong><span>Orders</span></div>
        <div className="card stat"><strong>{inr(revenue)}</strong><span>Revenue{cloudMode ? '' : ' (demo)'}</span></div>
        <div className="card stat"><strong>{pendingDealers}</strong><span>Pending dealers</span></div>
        <div className="card stat"><strong>{db.serviceBookings.length}</strong><span>Service bookings</span></div>
        <div className="card stat"><strong>{PRODUCTS.length}</strong><span>Products</span></div>
      </div>
      <div className="chips">
        {[['orders', 'Orders'], ['dealers', `Dealers${pendingDealers ? ` (${pendingDealers} pending)` : ''}`], ['service', 'Service desk']].map(([id, label]) => (
          <button key={id} className={`chip-btn ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'orders' && db.orders.map((o) => (
        <article key={o.id} className="card">
          <div className="row space">
            <strong>{o.id}</strong>
            <select value={o.status} onChange={(e) => setOrderStatus(o, e.target.value)} aria-label={`Status for ${o.id}`}>
              {['Placed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <p className="muted small">{new Date(o.createdAt).toLocaleString('en-IN')} · {o.customerName} ({o.role}) · {o.payment}</p>
          {o.items.map((i) => <p key={i.id} className="summary-line"><span>{i.name} × {i.qty}</span><span>{inr(i.price * i.qty)}</span></p>)}
          <p className="summary-line total"><span>Total</span><strong>{inr(o.total)}</strong></p>
          <p className="muted small">Deliver to: {o.address}</p>
        </article>
      ))}

      {tab === 'dealers' && db.dealerApplications.map((d) => (
        <article key={d.id} className="card">
          <div className="row space"><strong>{d.shopName}</strong><span className="status">{d.status}</span></div>
          <p className="muted small">{d.owner} · {d.email} · {d.phone} · {d.city}</p>
          {d.status === 'Pending' && (
            <div className="row">
              <button className="primary" onClick={() => decideDealer(d, 'Approved')}>Approve dealer</button>
              <button className="danger" onClick={() => decideDealer(d, 'Rejected')}>Reject</button>
            </div>
          )}
        </article>
      ))}

      {tab === 'service' && (
        <ServiceDesk user={{ id: 'admin', name: 'Admin', email: 'admin@demo.in' }}
          db={db} onBook={onBook} onSetStatus={onSetServiceStatus} showToast={showToast} admin />
      )}
      {cloudMode && (
        <p>
          <button disabled={seeding} onClick={async () => {
            setSeeding(true);
            try {
              const n = await cloudSeedProducts(PRODUCTS);
              showToast(`Seeded ${n} products into Firestore products collection`);
            } catch (err) { showToast(err.message || 'Seeding failed'); } finally { setSeeding(false); }
          }}>{seeding ? 'Seeding…' : 'Seed catalog to Firestore (products collection)'}</button>
        </p>
      )}
      <p className="muted small">{cloudMode
        ? 'Live sync: orders/bookings created by customers or dealers appear here without refresh via Firestore onSnapshot, with the same document ID in the Firestore console.'
        : 'Live sync: orders/bookings created in customer or dealer view (even in another tab) appear here without refresh via the shared store; with Firebase configured this maps to Firestore onSnapshot.'}</p>
    </section>
  );
}
