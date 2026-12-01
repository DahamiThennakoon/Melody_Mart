const API = 'http://localhost:5000/api/payments/start';
const SCRIPT = 'https://www.payhere.lk/lib/payhere-2.0.js';

interface PayHere {
  startPayment: (payment: Record<string, unknown>) => void;
  onCompleted: (orderId: string) => void;
  onDismissed: () => void;
  onError: (error: string) => void;
}

declare global {
  interface Window {
    payhere?: PayHere;
  }
}

// Load the PayHere script only when it is first needed
const loadPayHere = () =>
  new Promise<PayHere>((resolve, reject) => {
    if (window.payhere) {
      resolve(window.payhere);
      return;
    }
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.onload = () =>
      window.payhere ? resolve(window.payhere) : reject(new Error('PayHere did not load'));
    script.onerror = () => {
      script.remove();
      reject(new Error('Could not load PayHere. Check your internet connection'));
    };
    document.body.appendChild(script);
  });

export type PaymentType = 'order' | 'rental';

// Opens the PayHere window. Card details are typed there, never in our app
const payWithPayHere = async (type: PaymentType, id: string, token: string) => {
  let res: Response;
  try {
    res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ type, id }),
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const payment = await res.json().catch(() => null);
  if (!res.ok) throw new Error(payment?.message ?? 'Could not start the payment');

  const payhere = await loadPayHere();
  return new Promise<'completed' | 'dismissed'>((resolve, reject) => {
    payhere.onCompleted = () => resolve('completed');
    payhere.onDismissed = () => resolve('dismissed');
    payhere.onError = (error) => reject(new Error(error));
    // return_url and cancel_url stay empty, because the popup keeps us on this page
    payhere.startPayment({ ...payment, return_url: undefined, cancel_url: undefined });
  });
};

export default payWithPayHere;
