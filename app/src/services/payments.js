/**
 * Razorpay checkout.
 *
 * Real test mode: set VITE_RAZORPAY_KEY_ID=rzp_test_... in .env.local and the
 * official Razorpay Checkout.js opens (pay with test card 5267 3181 8797 5449 (Razorpay domestic test Mastercard; 4111 fails as international),
 * any future expiry, any CVV). The key SECRET must never be in frontend code;
 * order creation + signature verification belong on a backend/Cloud Function.
 *
 * Demo mode (no key): resolves a clearly-labelled simulated payment so the
 * full order flow can be demonstrated offline.
 */

const KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

function loadCheckoutScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Razorpay checkout failed to load'));
    document.body.appendChild(script);
  });
}

export async function payWithRazorpay({ amountInr, name, email, phone }) {
  if (!KEY_ID) {
    // Simulated demo payment — labelled as such everywhere it is shown.
    await new Promise((r) => setTimeout(r, 900));
    return { mode: 'demo', paymentId: `pay_demo${Date.now().toString(36)}` };
  }
  await loadCheckoutScript();
  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: KEY_ID,
      amount: Math.round(amountInr * 100),
      currency: 'INR',
      name: 'AquaFlow',
      description: 'Water purifier store order (Test Mode)',
      prefill: { name, email, contact: phone },
      theme: { color: '#0e7490' },
      handler: (res) => resolve({ mode: 'razorpay-test', paymentId: res.razorpay_payment_id }),
      modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
    });
    rzp.open();
  });
}

export const razorpayConfigured = Boolean(KEY_ID);
