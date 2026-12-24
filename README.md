# AquaFlow — Califnco Round 1 Assignment

**Candidate:** Bharath Raj P · **Role:** Software Developer (Fresher)
**Deadline:** Saturday 26 December 2026, 3:09 PM IST

An e-commerce water-purifier app (Customer + Dealer + Admin) plus a daily
AI Instagram-posting automation, built with AI coding assistance as the
assignment allows.

> **Honest status:** With no keys the repo runs end-to-end in local demo
> mode. With the `VITE_FIREBASE_*` env vars set (live Vercel deployment),
> the app uses **real Firebase Auth + Firestore**: logins are Firebase
> Email/Password accounts, orders/service bookings/dealer applications are
> Firestore documents, and admin/customer views sync live via `onSnapshot`
> with the same order ID in app, admin panel and Firestore console.
> On 24 Dec 2026 Bharath created the free Firebase project
> `califnco-aquaflow` (Spark plan: Email/Password Auth enabled, Firestore
> in asia-south1 production mode with role-based rules published, Web app
> + FCM VAPID key registered) and a Razorpay **test** key; those values
> live only in the git-ignored `app/.env.local` and Vercel env vars, never
> in this repo. One-time manual step remains: the demo Dealer/Admin
> accounts are created as role `Customer` on first login (rules block
> self-promotion) and must be promoted once in the Firestore console —
> see §4. Email/SMS delivery is still simulated (logged in the
> notifications centre); FCM push token registration is wired (Profile →
> Enable push notifications) but sending needs the Firebase console or a
> backend. Instagram automation activates when its tokens are added.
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
Admin → Dealers for approve/reject. In demo mode approving creates a dealer
login (`<their email>` / `dealer123`). In Firebase mode the applicant sets
their own password when applying (a Firebase Auth account is created), and
admin approval promotes their `users/{uid}` doc to role Dealer, so their
next login gets wholesale pricing.

In Firebase mode the three demo accounts above are auto-registered on
first login. Customer works immediately; Dealer/Admin need the one-time
console role promotion in §4 (the app shows a setup banner until then).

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
dealer approve/reject, service desk, stats, and a button to seed the
54-product catalog into the Firestore `products` collection. Orders placed
in customer/dealer view appear in admin **without refresh** — in Firebase
mode via Firestore `onSnapshot` (same order document ID in the console);
in demo mode via the cross-tab local store.

**Notifications:** order/service events write Push (FCM), Email (EmailJS)
and SMS (TextBee) entries to the notifications centre. In Firebase mode,
admin order-status updates are real Firestore `notifications` docs that
appear live in the customer's centre, and Profile → *Enable push
notifications* registers a real FCM token on `users/{uid}` (sending a push
still needs the Firebase console campaign or a backend). Email/SMS
delivery remains simulated until EmailJS/TextBee are connected.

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
    services/store.js        Demo data layer: local store w/ cross-tab sync
    services/cloud.js        Live data layer: Firebase Auth + Firestore
                             onSnapshot (active when env vars are set)
    services/firebase.js     Firebase init + FCM push token (env-gated)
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

## 4. Firebase live mode (free Spark plan) — Bharath's account

Already done 24 Dec 2026 for project `califnco-aquaflow`: Email/Password
Auth enabled, Firestore created (production mode, asia-south1), role-based
rules from `firebase/firestore.rules` published, Web app config + FCM
VAPID key in `app/.env.local` / Vercel env vars. When those env vars are
present the app automatically uses Firebase Auth + Firestore
(`src/services/cloud.js`); without them it falls back to demo mode.

**One-time demo-role promotion (required before recording):** the rules
only let a user self-create `users/{uid}` with role `Customer`, so nobody
can self-promote to Admin. Therefore:
1. Open the live app and login once as `dealer@demo.in` / `dealer123`,
   logout, then login once as `admin@demo.in` / `admin123`, logout.
   (This creates both Firebase Auth accounts + their user docs; the app
   shows a yellow setup banner because the role is still Customer.)
2. console.firebase.google.com → project `califnco-aquaflow` → Build →
   Firestore Database → Data → `users` collection.
3. Open the doc whose `email` is `admin@demo.in` → edit field `role`:
   `Customer` → `Admin` → Update.
4. Open the doc whose `email` is `dealer@demo.in` → edit `role` →
   `Dealer` (its `dealerStatus` is already `Approved`) → Update.
5. Login again in the app: Admin sees the Admin Panel and all orders;
   Dealer sees wholesale prices. Customer (`customer@demo.in`) needs no
   promotion.
6. Optional, for the recording's Firestore side-by-side: login as Admin →
   Admin Panel → **Seed catalog to Firestore** to fill the `products`
   collection with all 54 products.

New dealer applicants do **not** need this console step — admin approval
in the app promotes them automatically.

## 5. Razorpay Test Mode — Bharath's account

1. dashboard.razorpay.com → sign up → toggle **Test Mode**.
2. Settings → API Keys → Generate Test Key → copy the `rzp_test_…` Key ID.
3. Put it in `app/.env.local` as `VITE_RAZORPAY_KEY_ID` and restart.
4. Checkout now opens real Razorpay; pay with test card
   `5267 3181 8797 5449 (Razorpay domestic test Mastercard; 4111 fails as international)`, any future expiry, any CVV.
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
| 0:40–1:05 | Add to cart → checkout → pick address on OpenStreetMap → apply WELCOME100 → Razorpay test payment (domestic test card 5267…) → success screen with order ID. |
| 1:05–1:25 | **Sync proof:** switch to admin panel (already logged in, second tab/device) — same order already there via Firestore `onSnapshot`, no refresh. Switch to Firestore console → `orders` collection — same order ID document. Hold 5s each. |
| 1:25–1:40 | Notifications centre: push/email/SMS entries for the order. Admin changes order status → notification appears live in the customer's centre (Firestore `notifications`). |
| 1:40–2:05 | Dealer: admin approves a pending dealer application → dealer logs in with the password they set when applying → wholesale prices → bulk add 50 filters → bulk order → dealer order history. |
| 2:05–2:20 | Service booking as customer → appears in admin service desk → admin assigns/completes. |
| 2:20–2:40 | Automation: n8n workflow with schedule trigger + past scheduled execution → the Instagram post (AI image + caption/hashtags). Mention WhatsApp Status if done. |

Before recording, do the one-time demo-role promotion (§4) and one full
rehearsal order on the live URL. If Instagram automation is not yet
connected, show the n8n workflow + generated sample post and state clearly
in the submission what is demo vs live — honesty scores better than a
broken live claim.

## 8. Submission checklist

- [x] Firebase project created, rules published, `.env.local` filled (§4)
- [x] Demo Dealer/Admin roles promoted in Firestore console (§4, done 25 Dec)
- [x] Razorpay test key added; rehearsal order ORD-MY1WRTS363 verified live in Admin + Firestore (§5)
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
| Live order sync customer → admin | ✅ Firestore `onSnapshot` in live mode; cross-tab store in demo mode | — |
| Auth roles | ✅ Firebase Auth + role docs in live mode; demo accounts offline | One-time console promotion for demo Dealer/Admin (§4) |
| Razorpay | ✅ Real Test Mode checkout when key set; demo payment otherwise | — |
| Maps/address | ✅ OpenStreetMap live embed | — |
| Push/email/SMS | ✅ FCM token registration + Firestore notifications; email/SMS logged as simulated | Backend/console to send push; EmailJS / TextBee keys |
| Daily Instagram automation | ✅ Script + n8n workflow + sample post | Meta token, IG Business account, AI keys |
| WhatsApp Status (bonus) | 📄 Documented (WAHA) | Secondary number + QR scan |
| Vercel deployment | ✅ Live: https://califnco-aquaflow.vercel.app | — |
| Android APK | 📄 Capacitor configured | Android Studio/SDK machine |
