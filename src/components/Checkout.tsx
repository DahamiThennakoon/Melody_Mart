import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import PaymentStep, { type PaymentMethod } from './PaymentStep';
import type { CartApi } from '../hooks/useCart';
import { placeOrder } from '../hooks/useOrders';
import fileToDataUrl from '../hooks/fileToDataUrl';
import PayNowButton from './PayNowButton';
import { assets } from '../assets/assets';

interface CheckoutProps {
  cartApi: CartApi;
  setActivePage: (page: string) => void;
  token: string | null;
}

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500';

const Checkout = ({ cartApi, setActivePage, token }: CheckoutProps) => {
  const { cart, total, clearCart } = cartApi;
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [details, setDetails] = useState({ fullName: '', phone: '', address: '', city: '' });
  // Keep the order summary, because the cart is cleared after payment
  const [order, setOrder] = useState<{ id: string; total: number; method: PaymentMethod } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setError('');
    setStep('payment');
  };

  // Save the order in the database. The cart is cleared only if it succeeds
  const handleComplete = async (method: PaymentMethod, receipt: File | null) => {
    if (!token) return;
    setSaving(true);
    setError('');
    try {
      const saved = await placeOrder(
        {
          ...details,
          items: cart.map(({ key, qty }) => ({ key, qty })),
          expectedTotal: total,
          paymentMethod: method,
          receipt: receipt ? await fileToDataUrl(receipt) : undefined,
        },
        token
      );
      setOrder({ id: saved.id, total: saved.total, method });
      clearCart();
      setStep('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order failed');
    } finally {
      setSaving(false);
    }
  };

  // Order received screen
  if (step === 'success' && order) {
    return (
      <div className="relative min-h-screen px-6 py-16">
        {/* Background image and dark overlay */}
        <img src={assets.Login_Hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center space-y-4">
          <ShieldCheck className="w-14 h-14 mx-auto text-green-600" />
          <h1 className="text-2xl font-bold text-gray-900">Order Received!</h1>
          <p className="text-sm text-gray-600">
            Thank you, {details.fullName}. Total: <strong>Rs. {order.total.toLocaleString()}</strong>
          </p>
          <p className="text-sm text-gray-600">
            {order.method === 'bank' ? 'Receipt uploaded, pending verification.' : 'Complete your card payment below.'}
          </p>
          {order.method === 'card' && <PayNowButton type="order" id={order.id} token={token} />}
          <button
            onClick={() => setActivePage('MyOrders')}
            className="w-full py-3 rounded-xl border border-purple-600 text-purple-700 text-sm font-semibold cursor-pointer"
          >
            View My Orders
          </button>
          <button
            onClick={() => setActivePage('Instruments')}
            className="w-full py-3 rounded-xl bg-purple-600 text-white text-sm font-semibold cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] text-center py-20 space-y-4">
        <p className="text-sm text-gray-500">Your cart is empty.</p>
        <button
          onClick={() => setActivePage('Instruments')}
          className="bg-purple-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
        >
          Browse Instruments
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-gray-800">
      {/* Background image and dark overlay */}
      <img src={assets.Login_Hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-16 py-10">
        <h1 className="text-3xl font-bold text-white mb-6">
          Check<span className="text-purple-400">out</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="flex-1 w-full bg-white rounded-2xl border border-gray-100 shadow-sm">
            {step === 'payment' ? (
              <div>
                {saving && <p className="px-6 pt-4 text-xs font-semibold text-purple-700">Saving your order...</p>}
                {error && <p className="px-6 pt-4 text-xs font-semibold text-red-600">{error}</p>}
                {/* disabled while saving, so it cannot be submitted twice */}
                <fieldset disabled={saving}>
                  <PaymentStep
                    amount={total}
                    label="Total to pay"
                    onBack={() => setStep('details')}
                    onComplete={handleComplete}
                  />
                </fieldset>
              </div>
            ) : (
              // Delivery details form
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <h2 className="text-lg font-bold">Delivery Details</h2>
                <input name="fullName" required maxLength={100} placeholder="Full name" value={details.fullName} onChange={handleChange} className={inputClass} />
                <input name="phone" type="tel" required pattern="(0|\+94) ?[0-9]{2} ?[0-9]{3} ?[0-9]{4}" placeholder="07XXXXXXXX or +947XXXXXXXX" value={details.phone} onChange={handleChange} className={inputClass} />
                <input name="address" required maxLength={200} placeholder="Address" value={details.address} onChange={handleChange} className={inputClass} />
                <input name="city" required maxLength={100} placeholder="City" value={details.city} onChange={handleChange} className={inputClass} />
                {!token && (
                  <p className="text-sm font-semibold text-red-600">
                    Please{' '}
                    <button type="button" onClick={() => setActivePage('Login')} className="underline cursor-pointer">
                      log in
                    </button>{' '}
                    to place an order.
                  </p>
                )}
                <button type="submit" disabled={!token} className="disabled:opacity-50 disabled:cursor-not-allowed w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold cursor-pointer">
                  Continue to Payment
                </button>
              </form>
            )}
          </div>

          {/* Order summary */}
          <div className="w-full lg:w-80 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-3">
            <h2 className="text-lg font-bold">Order Summary</h2>
            {cart.map((item) => (
              <div key={item.key} className="flex justify-between gap-3 text-sm text-gray-600">
                <span>{item.name} × {item.qty}</span>
                <span className="shrink-0">Rs. {(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold text-purple-700 border-t border-gray-100 pt-3">
              <span>Total</span>
              <span>Rs. {total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
