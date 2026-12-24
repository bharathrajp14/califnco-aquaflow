# Califnco Round 1 — Submission Draft (for Bharath's review, NOT submitted)

Deadline: Saturday 26 December 2026, 3:09 PM IST
Form: https://forms.gle/scMnYUq4grrmzJrZ9

## Links to submit
- Live app + Admin Panel (Vercel): https://califnco-aquaflow.vercel.app
- GitHub repo: https://github.com/bharathrajp14/califnco-aquaflow
- Screen recording: <Drive link, Anyone with the link can view — after recording>
- Automation workflow: in repo at automation/n8n-workflow.json + automation/daily_post.py

## Demo logins (live URL)
- Customer: customer@demo.in / demo123
- Dealer: dealer@demo.in / dealer123
- Admin: admin@demo.in / admin123
- Razorpay test card (domestic): 5267 3181 8797 5449, any future expiry, any CVV

## What was built (honest summary for form)
AquaFlow — water-purifier e-commerce app (React + Vite PWA, Capacitor-ready
for Android) with Customer, Dealer and Admin roles on live Firebase
Auth + Firestore (project califnco-aquaflow, asia-south1) and Razorpay
Test Mode checkout. 54-product catalog, cart, OpenStreetMap address picker,
coupon, order history, service booking, dealer wholesale + bulk ordering,
admin order/dealer/service management, live order sync via Firestore
onSnapshot (same order ID in app, admin and Firestore — rehearsal order
ORD-MY1WRTS363), FCM push-token registration, notifications centre.
Admin panel deployed live on Vercel. Daily Instagram automation: n8n
workflow (schedule → Sheets → Groq caption → Hugging Face image → ImgBB →
Meta Graph API publish) + local Python version; sample AI-style post
generated in automation/output. Built with AI coding assistance as allowed.

## Honest demo vs live
- Live: Firebase Auth/Firestore, Vercel deployment, Razorpay test checkout.
- Demo/pending: Instagram publishing needs Meta/Instagram Business token
  (workflow + sample post ready); email/SMS are simulated notification
  entries; Android APK needs Android Studio build (PWA install works now);
  FCM sending via Firebase console (token registration wired).

## Still to do before submit
- [ ] Screen recording ≤3:00 (README §7 script), sync segment uncut
- [ ] Upload recording to Drive, Anyone-with-link, paste link above
- [ ] Bharath reviews this draft + form fields, then submit
