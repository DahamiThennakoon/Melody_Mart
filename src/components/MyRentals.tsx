import { CalendarDays } from 'lucide-react';
import type { RentalsApi } from '../hooks/useRentals';

interface MyRentalsProps {
  rentalsApi: RentalsApi;
  setActivePage: (page: string) => void;
}

const MyRentals = ({ rentalsApi, setActivePage }: MyRentalsProps) => {
  const { rentals, cancelRental } = rentalsApi;

  const handleCancel = (id: string) => {
    if (window.confirm('Cancel this rental request?')) cancelRental(id);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          My <span className="text-purple-600">Rentals</span>
        </h1>

        {rentals.length === 0 ? (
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
                <img src={r.image} alt={r.name} className="w-28 h-28 object-contain self-center" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold">{r.name}</h2>
                    <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-3 py-1 rounded-full">Pending</span>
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
                    <p><strong>Payment:</strong> {r.method === 'bank' ? 'Bank transfer (to be verified)' : 'Card (demo)'}</p>
                  </div>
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
