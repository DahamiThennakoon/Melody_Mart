import { useState } from 'react';
import { ShoppingCart, Tag, Search, Heart, Handshake, Sparkles, Guitar, Keyboard, Drum, Music2, Wind, Music } from 'lucide-react';
import PageHero from './PageHero';
import { heroImages, buySellData } from '../assets/pagesData';
import type { WishlistApi } from '../hooks/useWishlist';
import type { CartApi } from '../hooks/useCart';

const categories = [
  { name: 'All', icon: Sparkles },
  { name: 'Guitars', icon: Guitar },
  { name: 'Keyboards', icon: Keyboard },
  { name: 'Drums & Percussion', icon: Drum },
  { name: 'Violins', icon: Music2 },
  { name: 'Wind Instruments', icon: Wind },
  { name: 'Others', icon: Music },
];

const inputClass =
  'w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500';

interface BuySellProps {
  setActivePage: (page: string) => void;
  wishlistApi: WishlistApi;
  cartApi: CartApi;
}

const BuySell = ({ setActivePage, wishlistApi, cartApi }: BuySellProps) => {
  const { addToCart, getQty } = cartApi;
  // Shared wishlist from App.tsx
  const { toggleWishlist, isLiked } = wishlistApi;
  const [tab, setTab] = useState<'buy' | 'sell'>('buy');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [openId, setOpenId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const filtered = buySellData
    .filter(
      (item) =>
        (selectedCategory === 'All' || item.category === selectedCategory) &&
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return b.id - a.id;
    });

  const handleSell = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('Form eka hari. Backend eka connect karama listing eka save wenawa.');
  };

  const tabClass = (name: 'buy' | 'sell') =>
    `flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
      tab === name ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-200'
    }`;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <PageHero
        title="Buy & Sell"
        highlight="Instruments"
        subtitle="Buy new or sell your used instruments easily."
        breadcrumb="Buy & Sell"
        image={heroImages.buySell}
        setActivePage={setActivePage}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 space-y-6">
        {/*buy / sell tabs*/}
        <div className="max-w-md mx-auto flex bg-purple-100 rounded-xl">
          <button onClick={() => setTab('buy')} className={tabClass('buy')}>
            <ShoppingCart className="w-4 h-4" /> Buy Instruments
          </button>
          <button onClick={() => setTab('sell')} className={tabClass('sell')}>
            <Tag className="w-4 h-4" /> Sell Instruments
          </button>
        </div>

        {tab === 'buy' ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/*categories*/}
            <aside className="w-full lg:w-64 shrink-0">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2.5 mb-4">
                Categories
              </h3>
              <ul className="space-y-1.5">
                {categories.map(({ name, icon: Icon }) => (
                  <li key={name}>
                    <button
                      onClick={() => setSelectedCategory(name)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        selectedCategory === name
                          ? 'bg-purple-100 text-purple-700 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <main className="flex-1">
              {/*search and sort*/}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search for instruments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`${inputClass} pl-10`}
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm cursor-pointer"
                >
                  <option value="newest">Sort by: Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {filtered.length === 0 && (
                <p className="text-center text-sm text-gray-500 py-12">No instruments found.</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="relative bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <button
                      onClick={() =>
                        toggleWishlist({ key: `buy-${item.id}`, name: item.name, price: item.price, image: item.image })
                      }
                      className="absolute top-3.5 right-3.5 text-gray-400 hover:text-red-500 z-10 cursor-pointer"
                    >
                      <Heart className={`w-5 h-5 ${isLiked(`buy-${item.id}`) ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                    <div className="h-36 flex items-center justify-center my-3">
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain hover:scale-105 transition duration-300" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-gray-900 truncate">{item.name}</h2>
                      <p className="text-sm font-bold text-purple-700 mt-1">Rs. {item.price.toLocaleString()}</p>
                      {openId === item.id && (
                        <p className="text-xs text-gray-500 mt-1">Category: {item.category}</p>
                      )}
                      <button
                        onClick={() => setOpenId(openId === item.id ? null : item.id)}
                        className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-full transition cursor-pointer"
                      >
                        {openId === item.id ? 'Hide Details' : 'View Details'}
                      </button>
                      {/* Only one unit is available for each listing */}
                      <button
                        onClick={() =>
                          addToCart({ key: `buy-${item.id}`, name: item.name, price: item.price, image: item.image, maxQty: 1 })
                        }
                        disabled={getQty(`buy-${item.id}`) > 0}
                        className="mt-2 w-full border border-purple-600 text-purple-700 hover:bg-purple-50 text-xs font-semibold py-2.5 rounded-full transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {getQty(`buy-${item.id}`) > 0 ? 'In Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </main>
          </div>
        ) : (
          /*sell form*/
          <form onSubmit={handleSell} className="max-w-xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900">List your instrument</h2>
            <input required placeholder="Instrument name" className={inputClass} />
            <select required defaultValue="" className={inputClass}>
              <option value="" disabled>Select category</option>
              {categories.slice(1).map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
            <input required type="number" min={1} placeholder="Price (Rs.)" className={inputClass} />
            <textarea required rows={4} placeholder="Description and condition" className={inputClass} />
            <input required type="file" accept="image/*" className={inputClass} />
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2.5 rounded-full cursor-pointer">
              Submit Listing
            </button>
            {message && <p className="text-sm text-purple-700 text-center">{message}</p>}
          </form>
        )}

        {/*sell banner*/}
        {tab === 'buy' && (
          <div className="bg-gradient-to-r from-purple-100 to-purple-200 rounded-2xl px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <Handshake className="w-11 h-11 text-purple-700 shrink-0" />
              <div>
                <h3 className="text-base font-bold text-gray-900">Sell Your Instrument</h3>
                <p className="text-sm text-gray-600">Give your instrument a new home!</p>
              </div>
            </div>
            <button
              onClick={() => setTab('sell')}
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-7 py-2.5 rounded-full cursor-pointer"
            >
              Start Selling
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuySell;
