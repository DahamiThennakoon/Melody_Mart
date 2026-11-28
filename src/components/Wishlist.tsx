import { Heart, Trash2 } from 'lucide-react';
import type { WishlistApi } from '../hooks/useWishlist';

interface WishlistProps {
  wishlistApi: WishlistApi;
  setActivePage: (page: string) => void;
}

const Wishlist = ({ wishlistApi, setActivePage }: WishlistProps) => {
  const { wishlist, toggleWishlist } = wishlistApi;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          My <span className="text-purple-600">Wishlist</span>
        </h1>

        {wishlist.length === 0 ? (
          // Empty state
          <div className="text-center py-20 space-y-4">
            <Heart className="w-12 h-12 mx-auto text-purple-300" />
            <p className="text-sm text-gray-500">Your wishlist is empty.</p>
            <button
              onClick={() => setActivePage('Instruments')}
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Browse Instruments
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlist.map((item) => (
              <div key={item.key} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex flex-col justify-between">
                <div className="h-36 flex items-center justify-center mb-3">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-gray-900 truncate">{item.name}</h2>
                  <p className="text-sm font-bold text-purple-700 mt-1">Rs. {item.price.toLocaleString()}</p>
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="mt-3 w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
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

export default Wishlist;
