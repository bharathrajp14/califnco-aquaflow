# AquaFlow — Califnco Round 1 Assignment

**Candidate:** Bharath Raj P · **Role:** Software Developer (Fresher)
**Deadline:** Saturday 26 December 2026, 3:09 PM IST

An e-commerce water-purifier app (Customer + Dealer + Admin) plus a daily
AI Instagram-posting automation, built with AI coding assistance as the
assignment allows.

> **Honest status:** Everything in this repo runs end-to-end **today in local
> demo mode** with no accounts or keys. On 24 Dec 2026 Bharath created the
> free Firebase project `califnco-aquaflow` (Spark plan: Email/Password Auth
> enabled, Firestore in asia-south1 production mode, Web app + FCM VAPID key
> registered) and a Razorpay **test** key; those values live only in the
> git-ignored `app/.env.local` (and later in Vercel env vars), never in this
> repo. EmailJS, TextBee and Instagram integrations are coded with clean
> plug-in points and activate when their credentials are added (steps below).
> Deployed live on Vercel (Hobby) on 24 Dec 2026:
> https://califnco-aquaflow.vercel.app — customer, dealer and admin all run
> from this URL. Nothing has been submitted or posted yet, and no
> credentials were invented.

---

## 1. Run it locally (2 minutes)

```bash
cd app
npm install
npm run dev          # http://localhost:5173
# production build check:
npm run build && npm run preview
```

Open it on a phone-sized window (or your phone on the same Wi-Fi via the
Network URL Vite prints) for the mobile-app experience. It is also an
installable PWA (manifest + service worker).

### Demo logins (tap-to-fill on the login screen)
| Role | Email | Password |
|---|---|---|
| Customer | `customer@demo.in` | `demo123` |
| Dealer | `dealer@demo.in` | `dealer123` |
| Admin | `admin@demo.in` | `admin123` |

New dealers can also apply from the login screen; the application appears in
Admin → Dealers for approve/reject. Approving creates a dealer login
(`<their email>` / `dealer123`).

## 2. What's implemented

**Customer:** 54-product catalog (14 purifiers, 8 dispensers, 8 pumps,
12 filters, 12 spares) with matching product visuals, search, category
filters, sorting, product detail with image lightbox/zoom, cart, checkout
with OpenStreetMap address picker (presets + geolocation + coordinates),
Razorpay checkout (real Test Mode when key is set, labelled demo payment
otherwise), coupon `WELCOME100`, order history with status timeline, service
booking, profile with referral code, dark mode, notifications centre.

**Dealer:** separate Dealer login, same catalog at wholesale prices
(~28% below retail), bulk add (+20/+50) with extra 5%/10% bulk discounts,
bulk cart quantities, own order history.

**Admin Panel:** live order management (status changes notify the customer),
dealer approve/reject, service desk, stats. Orders placed in customer/dealer
view appear in admin **without refresh** — open two tabs (customer in one,
admin in the other), place an order, and watch it arrive. In production this
same flow is Firestore `onSnapshot`.

**Notifications:** every order/service/status event writes Push (FCM),
Email (EmailJS) and SMS (TextBee) entries to the notifications centre —
labelled *simulated* in demo mode, real when providers are connected.

**Automation:** see `automation/README.md` — n8n workflow JSON + local
Python script that generates today's AI-style post (caption + hashtags +
image) and publishes via Meta Graph API once tokens exist. WAHA WhatsApp
Status bonus is documented there too.

**Polish (bonus):** animations, image lightbox/zoom, referral system, dark mode.

## 3. Architecture

```
app/
  src/
    App.jsx                  UI: login, catalog, cart, checkout, orders,
                             service, admin, notifications, profile
    data/products.js         54-product catalog (generated, see scripts/)
    services/store.js        Data layer: demo store w/ cross-tab live sync;
                             swap for Firestore without touching UI
    services/firebase.js     Firebase Auth/Firestore/FCM adapter (env-gated)
    services/payments.js     Razorpay Checkout (env-gated) + demo fallback
    services/notifications.js Push/Email/SMS fan-out (simulated in demo)
  scripts/generate_images.py Catalog + matching SVG product visuals generator
  public/                    PWA manifest, service worker, product images
  capacitor.config.json      Android wrapper config (see §6)
automation/
  daily_post.py              Daily post generator/publisher
  n8n-workflow.json          Importable scheduled n8n workflow
  products.json              Shared catalog for automation
firebase/
  firestore.rules            Role-based security rules
  firebase.json              Firestore + hosting config
```

Product images are clean generated SVG visuals whose shape, category and
label match each product name (regenerate with `npm run images`). For
photographic images, upload real/AI product photos to Cloudinary/ImgBB and
replace the `image` URLs in `products.js` — no code change needed.

## 4. Go live with Firebase (free Spark plan) — Bharath's account

1. console.firebase.google.com → Create project (e.g. `aquaflow-califnco`).
2. Build → Authentication → enable **Email/Password**.
3. Build → Firestore Database → Create (production mode, asia-south1).
4. Firestore → Rules → paste `firebase/firestore.rules` → Publish.
5. Project settings → Your apps → Web app → copy the config into
   `app/.env.local` (template: `app/.env.example`).
6. Cloud Messaging → Web Push certificates → generate key pair → put the
   public VAPID key in `VITE_FIREBASE_VAPID_KEY`.
7. In `src/services/store.js`, replace the localStorage functions with
   Firestore `collection`/`onSnapshot` calls (collections: `users`,
   `orders`, `serviceBookings`, `dealerApplications`, `notifications`;
   document shapes already match the demo store). `services/firebase.js`
   already initialises Auth/Firestore/FCM when env vars exist.
8. Seed `products` collection from `src/data/products.js` if you want the
   catalog in Firestore for the recording's side-by-side view.

## 5. Razorpay Test Mode — Bharath's account

1. dashboard.razorpay.com → sign up → toggle **Test Mode**.
2. Settings → API Keys → Generate Test Key → copy the `rzp_test_…` Key ID.
3. Put it in `app/.env.local` as `VITE_RAZORPAY_KEY_ID` and restart.
4. Checkout now opens real Razorpay; pay with test card
   `4111 1111 1111 1111`, any future expiry, any CVV.
   (Key *secret* never goes in frontend code; production order creation +
   signature verification need a small backend/Cloud Function.)

## 6. Deploy admin/app to Vercel + Android APK

**Vercel (assignment requires admin panel live on Vercel):**
1. Push this folder to a GitHub repo (Bharath's account).
2. vercel.com → Add New Project → import repo → **Root Directory: `app`**
   → Framework preset: Vite → Deploy.
3. Add the `VITE_FIREBASE_*` and `VITE_RAZORPAY_KEY_ID` env vars in
   Vercel → Settings → Environment Variables → Redeploy.
4. The deployed URL serves customer + dealer + admin (login as admin for
   the panel). Put this URL in the submission form.

**Android APK (Capacitor):**
```bash
cd app
npm run build
npx cap add android      # first time only (needs Android Studio / SDK)
npm run cap:sync
npx cap open android     # Run on device/emulator, or Build > Build APK
```
No Android device/SDK was available while building this, so the APK itself
still needs to be generated on Bharath's machine. The PWA install
("Add to Home screen") works immediately as a fallback demo.

## 7. Screen-recording script (~2:40, max 3:00)

Rehearse once first. Do not cut/speed up the sync segment. Hold ~5s per view.

| Time | Show |
|---|---|
| 0:00–0:15 | Overview: phone app + admin panel (Vercel) + Firestore console side by side. Say your name and what you built. |
| 0:15–0:40 | Customer login → scroll catalog (54 products) → search/filter → open a purifier → zoom image → toggle dark mode. |
| 0:40–1:05 | Add to cart → checkout → pick address on OpenStreetMap → apply WELCOME100 → Razorpay test payment (4111…) → success screen with order ID. |
| 1:05–1:25 | **Sync proof:** switch to admin panel — same order already there, no refresh. Switch to Firestore — same order ID document. Hold 5s each. |
| 1:25–1:40 | Notifications centre: push/email/SMS entries for the order. Admin changes order status → customer notification appears. |
| 1:40–2:05 | Dealer: admin approves a pending dealer → dealer login → wholesale prices → bulk add 50 filters → bulk order → dealer order history. |
| 2:05–2:20 | Service booking as customer → appears in admin service desk → admin assigns/completes. |
| 2:20–2:40 | Automation: n8n workflow with schedule trigger + past scheduled execution → the Instagram post (AI image + caption/hashtags). Mention WhatsApp Status if done. |

If Firebase/Vercel/Instagram are not yet connected, record the same flow in
demo mode (two tabs for sync) and state clearly in the submission what is
demo vs live — honesty scores better than a broken live claim.

## 8. Submission checklist

- [ ] Firebase project created, rules published, `.env.local` filled (§4)
- [ ] Razorpay test key added, test payment verified (§5)
- [x] Deployed on Vercel: https://califnco-aquaflow.vercel.app (§6)
- [ ] Android APK built/installed, or PWA installed on phone (§6)
- [ ] Instagram Business account + Meta token; one real scheduled post live
      (automation/README.md), or demo output ready to show
- [ ] Screen recording ≤3:00 following §7, sync segment uncut
- [ ] Recording + project links on Google Drive, **Anyone with the link**
- [ ] Submit via the official Round 1 Google Form before
      **Sat 26 Dec 2026, 3:09 PM IST** with: live app/admin URL, recording
      link, automation proof, and a short note on demo-vs-live parts
- [ ] Never pay any fee to anyone for this assignment

## 9. Real vs demo — at a glance

| Feature | In this repo now | Needs Bharath's account/key |
|---|---|---|
| Catalog/cart/checkout/orders/service/admin/dealer | ✅ Working | — |
| Live order sync customer → admin | ✅ Working (shared store, cross-tab) | Firestore for cross-device |
| Auth roles | ✅ Demo accounts | Firebase Auth |
| Razorpay | ✅ Code + demo payment | `rzp_test_` key for real test checkout |
| Maps/address | ✅ OpenStreetMap live embed | — |
| Push/email/SMS | ✅ Logged in notifications centre (simulated) | FCM / EmailJS / TextBee keys |
| Daily Instagram automation | ✅ Script + n8n workflow + sample post | Meta token, IG Business account, AI keys |
| WhatsApp Status (bonus) | 📄 Documented (WAHA) | Secondary number + QR scan |
| Vercel deployment | ✅ Live: https://califnco-aquaflow.vercel.app | — |
| Android APK | 📄 Capacitor configured | Android Studio/SDK machine |
