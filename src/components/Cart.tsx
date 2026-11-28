import { ShoppingCart, Trash2, Minus, Plus } from 'lucide-react';
import type { CartApi } from '../hooks/useCart';

interface CartProps {
  cartApi: CartApi;
  setActivePage: (page: string) => void;
}

const qtyButton =
  'w-8 h-8 flex items-center justify-center rounded-full bg-purple-100 text-purple-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

const Cart = ({ cartApi, setActivePage }: CartProps) => {
  const { cart, changeQty, removeFromCart, count, total } = cartApi;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-6xl mx-auto px-6 lg:px-16 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Shopping <span className="text-purple-600">Cart</span>
        </h1>

        {cart.length === 0 ? (
          // Empty state
          <div className="text-center py-20 space-y-4">
            <ShoppingCart className="w-12 h-12 mx-auto text-purple-300" />
            <p className="text-sm text-gray-500">Your cart is empty.</p>
            <button
              onClick={() => setActivePage('Instruments')}
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Browse Instruments
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Cart items */}
            <div className="flex-1 w-full space-y-4">
              {cart.map((item) => (
                <div key={item.key} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex flex-wrap items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                  <div className="flex-1 min-w-40">
                    <h2 className="text-sm font-bold text-gray-900">{item.name}</h2>
                    <p className="text-sm text-purple-700 font-semibold">Rs. {item.price.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button onClick={() => changeQty(item.key, -1)} disabled={item.qty <= 1} className={qtyButton} aria-label="Decrease quantity">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                    <button onClick={() => changeQty(item.key, 1)} disabled={item.qty >= item.maxQty} className={qtyButton} aria-label="Increase quantity">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm font-bold w-28 text-right">Rs. {(item.price * item.qty).toLocaleString()}</p>
                  <button onClick={() => removeFromCart(item.key)} className="text-gray-400 hover:text-red-600 cursor-pointer" aria-label="Remove item">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="w-full lg:w-80 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">Order Summary</h2>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Items</span>
                <span>{count}</span>
              </div>
              <div className="flex justify-between font-bold text-purple-700 border-t border-gray-100 pt-3">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
              <button
                onClick={() => setActivePage('Checkout')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-3 rounded-full cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
