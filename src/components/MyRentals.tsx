import { CalendarDays } from 'lucide-react';
import { rentalsData } from '../assets/pagesData';
import type { RentalsApi } from '../hooks/useRentals';
import PayNowButton from './PayNowButton';

interface MyRentalsProps {
  rentalsApi: RentalsApi;
  setActivePage: (page: string) => void;
}

const MyRentals = ({ rentalsApi, setActivePage }: MyRentalsProps) => {
  const { rentals, cancelRental, loading, error, isLoggedIn } = rentalsApi;

  const handleCancel = async (id: string) => {
    if (!window.confirm('Cancel this rental request?')) return;
    try {
      await cancelRental(id);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Could not cancel');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          My <span className="text-purple-600">Rentals</span>
        </h1>

        {!isLoggedIn ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-sm text-gray-500">Please log in to see your rentals.</p>
            <button
              onClick={() => setActivePage('Login')}
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Log In
            </button>
          </div>
        ) : loading ? (
          <p className="text-center py-20 text-sm text-gray-500">Loading your rentals...</p>
        ) : error ? (
          <p className="text-center py-20 text-sm font-semibold text-red-600">{error}</p>
        ) : rentals.length === 0 ? (
          // Empty state
          <div className="text-center py-20 space-y-4">
            <CalendarDays className="w-12 h-12 mx-auto text-purple-300" />
            <p className="text-sm text-gray-500">You have no rentals yet.</p>
            <button
              onClick={() => setActivePage('Rentals')}
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Browse Rentals
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {rentals.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col sm:flex-row gap-5">
                <img
                  src={rentalsData.find((item) => item.id === r.itemId)?.image}
                  alt={r.name}
                  className="w-28 h-28 object-contain self-center"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold">{r.name}</h2>
                    <span className="text-xs font-semibold capitalize bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{r.status}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600 mt-3">
                    <p><strong>Rental ID:</strong> {r.id}</p>
                    <p><strong>Renter:</strong> {r.fullName}</p>
                    <p><strong>Phone:</strong> {r.phone}</p>
                    <p><strong>Duration:</strong> {r.days} days</p>
                    <p><strong>Start:</strong> {r.startDate}</p>
                    <p><strong>Return:</strong> {r.endDate}</p>
                    <p><strong>Total:</strong> Rs. {r.total.toLocaleString()}</p>
                    <p><strong>Advance:</strong> Rs. {r.advance.toLocaleString()}</p>
                    <p><strong>Payment:</strong> {r.method === 'bank' ? 'Bank transfer (to be verified)' : `Card: ${r.paymentStatus ?? 'unpaid'}`}</p>
                  </div>
                  {r.method === 'card' && (r.paymentStatus ?? 'unpaid') !== 'paid' && r.paymentStatus !== 'chargedback' && (
                    <div className="mt-4">
                      <PayNowButton type="rental" id={r.id} token={rentalsApi.token} />
                    </div>
                  )}
                  <button
                    onClick={() => handleCancel(r.id)}
                    className="mt-4 text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 px-5 py-2 rounded-full cursor-pointer"
                  >
                    Cancel Rental
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRentals;
