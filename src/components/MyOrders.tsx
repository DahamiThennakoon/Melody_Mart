import { Package } from 'lucide-react';
import { useMyOrders } from '../hooks/useOrders';
import PayNowButton from './PayNowButton';

interface MyOrdersProps {
  token: string | null;
  setActivePage: (page: string) => void;
}

const buttonClass =
  'bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer';

const MyOrders = ({ token, setActivePage }: MyOrdersProps) => {
  const { orders, loading, error } = useMyOrders(token);

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          My <span className="text-purple-600">Orders</span>
        </h1>

        {!token ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-sm text-gray-500">Please log in to see your orders.</p>
            <button onClick={() => setActivePage('Login')} className={buttonClass}>Log In</button>
          </div>
        ) : loading ? (
          <p className="text-center py-20 text-sm text-gray-500">Loading your orders...</p>
        ) : error ? (
          <p className="text-center py-20 text-sm font-semibold text-red-600">{error}</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <Package className="w-12 h-12 mx-auto text-purple-300" />
            <p className="text-sm text-gray-500">You have no orders yet.</p>
            <button onClick={() => setActivePage('Instruments')} className={buttonClass}>Browse Instruments</button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString('en-CA')} • Order ID: {order._id}
                  </p>
                  <span className="text-xs font-semibold capitalize bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>
                {order.items.map((item) => (
                  <div key={item.key} className="flex justify-between gap-3 text-sm">
                    <span>{item.name} × {item.qty}</span>
                    <span className="shrink-0">Rs. {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-purple-700 border-t border-gray-100 pt-3">
                  <span>Total</span>
                  <span>Rs. {order.total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500">
                  Deliver to: {order.address}, {order.city} •{' '}
                  {order.paymentMethod === 'bank' ? 'Bank transfer (to be verified)' : `Card: ${order.paymentStatus ?? 'unpaid'}`}
                </p>
                {order.paymentMethod === 'card' && order.status !== 'cancelled' &&
                  (order.paymentStatus ?? 'unpaid') !== 'paid' && order.paymentStatus !== 'chargedback' && (
                    <PayNowButton type="order" id={order._id} token={token} />
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
