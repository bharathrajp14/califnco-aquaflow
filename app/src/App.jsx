import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, CATEGORIES } from './data/products.js';
import { loadDb, saveDb, subscribeDb, newId } from './services/store.js';
import { notify } from './services/notifications.js';
import { payWithRazorpay, razorpayConfigured } from './services/payments.js';
import { firebaseConfigured } from './services/firebase.js';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const priceFor = (p, user) => (user?.role === 'Dealer' ? p.wholesalePrice : p.price);
const bulkDiscount = (qty) => (qty >= 50 ? 0.10 : qty >= 20 ? 0.05 : 0);

export default function App() {
  const [db, setDb] = useState(loadDb);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('aquaflow-user')); } catch { return null; }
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

  useEffect(() => subscribeDb(setDb), []);
  useEffect(() => { localStorage.setItem('aquaflow-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('aquaflow-dark', dark ? '1' : '0');
  }, [dark]);

  const updateDb = (next) => { setDb(next); saveDb(next); };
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
    sessionStorage.setItem('aquaflow-user', JSON.stringify(u));
    setView(u.role === 'Admin' ? 'admin' : 'catalog');
    showToast(`Welcome, ${u.name} (${u.role})`);
  };
  const logout = () => { setUser(null); sessionStorage.removeItem('aquaflow-user'); setView('catalog'); };

  if (!user) {
    return <LoginScreen db={db} updateDb={updateDb} onLogin={login} dark={dark} setDark={setDark} showToast={showToast} toast={toast} />;
  }

  const myOrders = db.orders.filter((o) => user.role === 'Admin' || o.userId === user.id);
  const unread = db.notifications.filter((n) => !n.read).length;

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
        {firebaseConfigured
          ? 'Firebase configured — see README to switch the data layer from demo store to Firestore.'
          : 'Demo mode: live sync, payments and notifications are simulated locally. Add Firebase/Razorpay keys in .env.local to go live (README).'}
        {razorpayConfigured ? ' Razorpay Test Mode key detected.' : ''}
      </div>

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
                let next = { ...db, orders: [order, ...db.orders] };
                next = notify(next, {
                  to: user.email, title: `Order ${order.id} confirmed`,
                  body: `${inr(total)} · ${order.items.length} item(s) · Delivery to ${form.address}`,
                });
                updateDb(next);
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
            <p>This order is already visible in the Admin Panel and notifications centre — no refresh needed.</p>
            <div className="row">
              <button className="primary" onClick={() => setView('orders')}>View order history</button>
              {user.role === 'Admin' && <button onClick={() => setView('admin')}>Open Admin Panel</button>}
              <button onClick={() => setView('notifications')}>See notifications</button>
            </div>
          </section>
        )}
        {view === 'orders' && <Orders orders={myOrders} user={user} />}
        {view === 'service' && (
          <ServiceDesk user={user} db={db} updateDb={updateDb} showToast={showToast} admin={false} />
        )}
        {view === 'admin' && user.role === 'Admin' && (
          <AdminPanel db={db} updateDb={updateDb} showToast={showToast} />
        )}
        {view === 'notifications' && (
          <section>
            <h2>Notifications centre</h2>
            <p className="muted">Push (FCM), email (EmailJS) and SMS (TextBee) events. In demo mode they are logged here as simulated; connect the providers for real delivery.</p>
            {db.notifications.map((n) => (
              <article key={n.id} className={`card notif ${n.read ? '' : 'unread'}`}>
                <div><span className="chip">{n.channel}</span> <span className="muted">{new Date(n.createdAt).toLocaleString('en-IN')}</span></div>
                <strong>{n.title}</strong>
                <p>{n.body}</p>
                <small className="muted">To: {n.to}</small>
              </article>
            ))}
            <button onClick={() => updateDb({ ...db, notifications: db.notifications.map((n) => ({ ...n, read: true })) })}>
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
  const [dealerForm, setDealerForm] = useState({ shopName: '', owner: '', email: '', phone: '', city: '' });

  const submit = (e) => {
    e.preventDefault();
    const u = db.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
    if (!u) return showToast('Invalid email or password — use a demo account below');
    if (u.role === 'Dealer' && u.dealerStatus !== 'Approved') {
      return showToast('Dealer account pending admin approval');
    }
    onLogin(u);
  };

  const applyDealer = (e) => {
    e.preventDefault();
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
            <button className="primary big" type="submit">Login</button>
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
            <button className="primary big" type="submit">Submit dealer application</button>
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
              ? 'Razorpay Test Mode: pay with test card 4111 1111 1111 1111, any future expiry, any CVV.'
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

function ServiceDesk({ user, db, updateDb, showToast, admin }) {
  const [form, setForm] = useState({
    product: PRODUCTS[0].name, issue: 'Annual service', date: new Date().toISOString().slice(0, 10), slot: '10 AM – 12 PM',
  });
  const bookings = admin ? db.serviceBookings : db.serviceBookings.filter((b) => b.userId === user.id);

  const book = (e) => {
    e.preventDefault();
    const booking = {
      id: newId('SRV'), userId: user.id, customerName: user.name, ...form,
      status: 'Scheduled', createdAt: new Date().toISOString(),
    };
    let next = { ...db, serviceBookings: [booking, ...db.serviceBookings] };
    next = notify(next, {
      to: user.email, title: `Service booked ${booking.id}`,
      body: `${form.product} · ${form.issue} · ${form.date} ${form.slot}`,
    });
    updateDb(next);
    showToast(`Service booked: ${booking.id}`);
  };

  const setStatus = (id, status) => updateDb({
    ...db, serviceBookings: db.serviceBookings.map((b) => (b.id === id ? { ...b, status } : b)),
  });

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

function AdminPanel({ db, updateDb, showToast }) {
  const [tab, setTab] = useState('orders');
  const revenue = db.orders.reduce((s, o) => s + o.total, 0);
  const pendingDealers = db.dealerApplications.filter((d) => d.status === 'Pending').length;

  const setOrderStatus = (id, status) => {
    let next = { ...db, orders: db.orders.map((o) => (o.id === id ? { ...o, status } : o)) };
    const order = db.orders.find((o) => o.id === id);
    next = notify(next, {
      to: order?.customerName || 'customer', title: `Order ${id} ${status}`,
      body: `Your AquaFlow order status is now ${status}.`,
    });
    updateDb(next);
    showToast(`${id} → ${status}`);
  };

  const decideDealer = (app, status) => {
    let users = db.users;
    if (status === 'Approved' && !users.some((u) => u.email === app.email)) {
      users = [...users, {
        id: newId('u-dealer'), name: app.shopName, email: app.email, password: 'dealer123',
        role: 'Dealer', phone: app.phone, referral: 'DEALER50', dealerStatus: 'Approved',
      }];
      showToast(`Approved ${app.shopName} — login ${app.email} / dealer123`);
    } else {
      showToast(`${app.shopName} ${status.toLowerCase()}`);
    }
    updateDb({
      ...db, users,
      dealerApplications: db.dealerApplications.map((d) => (d.id === app.id ? { ...d, status } : d)),
    });
  };

  return (
    <section>
      <h2>Admin Panel</h2>
      <div className="stats">
        <div className="card stat"><strong>{db.orders.length}</strong><span>Orders</span></div>
        <div className="card stat"><strong>{inr(revenue)}</strong><span>Revenue (demo)</span></div>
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
            <select value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value)} aria-label={`Status for ${o.id}`}>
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
          db={db} updateDb={updateDb} showToast={showToast} admin />
      )}
      <p className="muted small">Live sync: orders/bookings created in customer or dealer view (even in another tab) appear here without refresh via the shared store; with Firebase configured this maps to Firestore onSnapshot.</p>
    </section>
  );
}
