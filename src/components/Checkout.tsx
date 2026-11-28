import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import PaymentStep, { type PaymentMethod } from './PaymentStep';
import type { CartApi } from '../hooks/useCart';
import { assets } from '../assets/assets';

interface CheckoutProps {
  cartApi: CartApi;
  setActivePage: (page: string) => void;
}

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500';

const Checkout = ({ cartApi, setActivePage }: CheckoutProps) => {
  const { cart, total, clearCart } = cartApi;
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [details, setDetails] = useState({ fullName: '', phone: '', address: '', city: '' });
  // Keep the order summary, because the cart is cleared after payment
  const [order, setOrder] = useState<{ total: number; method: PaymentMethod } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleComplete = (method: PaymentMethod) => {
    setOrder({ total, method });
    clearCart();
    setStep('success');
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
            {order.method === 'bank' ? 'Receipt attached, pending verification.' : 'Card payment (demo, not charged).'}
          </p>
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
              <PaymentStep
                amount={total}
                label="Total to pay"
                onBack={() => setStep('details')}
                onComplete={handleComplete}
              />
            ) : (
              // Delivery details form
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <h2 className="text-lg font-bold">Delivery Details</h2>
                <input name="fullName" required placeholder="Full name" value={details.fullName} onChange={handleChange} className={inputClass} />
                <input name="phone" type="tel" required pattern="(0|\+94) ?[0-9]{2} ?[0-9]{3} ?[0-9]{4}" placeholder="07XXXXXXXX or +947XXXXXXXX" value={details.phone} onChange={handleChange} className={inputClass} />
                <input name="address" required placeholder="Address" value={details.address} onChange={handleChange} className={inputClass} />
                <input name="city" required placeholder="City" value={details.city} onChange={handleChange} className={inputClass} />
                <button type="submit" className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold cursor-pointer">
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
