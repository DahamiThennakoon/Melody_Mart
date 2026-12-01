import { useState } from 'react';
import {Home, ChevronRight, Search, Heart, Guitar, Keyboard, Drum, Music2, Wind, Sparkles, Music} from 'lucide-react';
import {assets, instrumentsData} from '../assets/assets'
import type { WishlistApi } from '../hooks/useWishlist';
import type { CartApi } from '../hooks/useCart';
import type { Product } from './ProductDetails';

{/*category list*/}
const categories = [
  { name: 'All', icon: Sparkles },
  { name: 'Guitars', icon: Guitar },
  { name: 'Keyboards', icon: Keyboard },
  { name: 'Drums & Percussion', icon: Drum },
  { name: 'Violins', icon: Music2 },
  { name: 'Wind Instruments', icon: Wind },
  { name: 'Others', icon: Music },
];

const Instruments = ({ initialCategory, initialSearch, wishlistApi, cartApi, onView }: { initialCategory:string; initialSearch:string; wishlistApi: WishlistApi; cartApi: CartApi; onView: (product: Product) => void }) => {
  const { addToCart, getQty } = cartApi;
  // filter, sort and wishlist
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(500000);
  const [sortBy, setSortBy] = useState('popularity');
  const { toggleWishlist, isLiked } = wishlistApi; // shared wishlist from App.tsx

  {/*Filter and sort*/}
  const filteredInstruments = instrumentsData
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesPrice = item.price <= maxPrice;
      return matchesCategory && matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return Number(b.popular) - Number(a.popular);
    });

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
        <div
        className="relative bg-[#100820] text-white px-6 lg:px-16 min-h-[460px] flex items-center overflow-hidden"
        id="Instrument">
        <div className="absolute -left-10 -top-10 w-80 h-100 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <img
          src={assets.InstrumentHero}
          alt="Instrument Hero"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
            maskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
          }}
          className="absolute right-0 h-full top-0 w-auto max-w-none object-contain pointer-events-none"
        />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <h1 className="text-5xl md:text-6xl lg:text-7xl) font-bold tracking-tight">
            Our <span className="text-purple-400">Instruments</span>
          </h1>
          <p className="text-gray-300 mt-4 text-base md:text-xl max-w-xl">
            Find the perfect instrument for your music journey.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm md:text-base text-gray-300 mt-8">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-white font-medium">Instruments</span>
          </div>
        </div>
      </div>
      
      {/*Main content*/}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 flex flex-col lg:flex-row gap-8">
        
        {/*left side : categories and price range*/}
        <aside className="w-full lg:w-64 shrink-0 space-y-4 lg:space-y-8 lg:sticky lg:top-4 lg:self-start">
          {/* Categories */}
          <div>
            <h3 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2.5 mb-4">
              Categories
            </h3>
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1.5 lg:overflow-visible lg:pb-0">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.name;
                return (
                  <li key={cat.name} className="shrink-0">
                    <button
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`lg:w-full whitespace-nowrap flex items-center gap-2 lg:gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        isActive
                          ? 'bg-purple-100 text-purple-700 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-purple-600' : 'text-gray-500'
                        }`}
                      />
                      <span>{cat.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2.5 mb-4">
              Price Range
            </h3>
            <input
              type="range"
              min={0}
              max={500000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <p className="text-xs font-semibold text-gray-700 mt-2">
              Rs. 0 – Rs. {maxPrice.toLocaleString()}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setMaxPrice(500000);
              }}
              className="mt-4 w-28 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2 rounded-full shadow-sm transition cursor-pointer"
            >
              Filter / Reset
            </button>
          </div>
        </aside>
        
        {/*right side : search bar,sort dropdown, product cards */}
        <main className="flex-1">

          {/*search bar, sort dropdown*/}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search instruments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="w-full sm:w-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
              >
                <option value="popularity">Sort by: Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredInstruments.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-12">No instruments found.</p>
          )}

          {/*item card grid*/}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {filteredInstruments.map((item, index) => {
              const itemId = item.id ?? index;
              const wishKey = `inst-${itemId}`;
              const view = () =>
                onView({ key: wishKey, name: item.name, price: item.price, oldPrice: item.oldPrice, image: item.image, category: item.category, maxQty: 10, from: 'Instruments' });
              return (
                <div
                  key={itemId}
                  className="bg-white min-w-0 rounded-2xl border border-gray-100 p-3 lg:p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between relative"
                >
                  {/* Popular Badge */}
                  {item.popular && (
                    <span className="absolute top-3.5 left-3.5 bg-purple-600 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full z-10">
                      Popular
                    </span>
                  )}

                  {/* Wishlist Heart Icon */}
                  <button
                    onClick={() =>
                      toggleWishlist({ key: wishKey, name: item.name, price: item.price, image: item.image })
                    }
                    className="absolute top-3.5 right-3.5 text-gray-400 hover:text-red-500 transition z-10 cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isLiked(wishKey) ? 'fill-red-500 text-red-500' : ''
                      }`}
                    />
                  </button>

                  {/* Product Image*/}
                  <div onClick={view} className="h-36 flex items-center justify-center my-3 overflow-hidden rounded-lg cursor-pointer">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* Card Bottom Info & Add to Cart Button */}
                  <div>
                    <h2 className="text-sm font-bold text-gray-900 truncate">
                      <button onClick={view} className="max-w-full truncate hover:text-purple-700 cursor-pointer">
                        {item.name}
                      </button>
                    </h2>

                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-bold text-purple-700">
                        Rs. {item.price.toLocaleString()}
                      </span>
                      {item.oldPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          Rs. {item.oldPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        addToCart({ key: wishKey, name: item.name, price: item.price, image: item.image, maxQty: 10 })
                      }
                      className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-full transition cursor-pointer shadow-sm"
                    >
                      {getQty(wishKey) > 0 ? `In Cart (${getQty(wishKey)})` : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Instruments
