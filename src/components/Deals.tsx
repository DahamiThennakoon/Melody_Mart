import { useState } from 'react';
import { Heart, Gift, ArrowRight } from 'lucide-react';
import PageHero from './PageHero';
import { heroImages, dealsData } from '../assets/pagesData';
import type { WishlistApi } from '../hooks/useWishlist';
import type { CartApi } from '../hooks/useCart';
import type { Product } from './ProductDetails';

const tabs = ['All', 'Discounts', 'Rental Offers', 'Bundle Deals'];

interface DealsProps {
  setActivePage: (page: string) => void;
  wishlistApi: WishlistApi;
  cartApi: CartApi;
  onView: (product: Product) => void;
}

const Deals = ({ setActivePage, wishlistApi, cartApi, onView }: DealsProps) => {
  const { addToCart, getQty } = cartApi;
  // shared wishlist from App.tsx
  const { toggleWishlist, isLiked } = wishlistApi;
  const [activeTab, setActiveTab] = useState('All');

  const filtered = dealsData.filter((item) => activeTab === 'All' || item.type === activeTab);

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <PageHero
        title="Amazing"
        highlight="Deals"
        subtitle="Get the best offers on your favorite instruments."
        breadcrumb="Deals"
        image={heroImages.deals}
        setActivePage={setActivePage}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 space-y-6">
        {/*filter tabs*/}
        <div className="flex gap-1.5 sm:gap-3 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 whitespace-nowrap px-3 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
                activeTab === tab ? 'bg-purple-600 text-white' : 'bg-purple-100 text-gray-700 hover:bg-purple-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-500 py-12">No deals available right now.</p>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
          {filtered.map((item) => {
            // calculate the discount % from the two prices
            const discount = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
            const view = () =>
              onView({ key: `deal-${item.id}`, name: item.name, price: item.price, oldPrice: item.oldPrice, image: item.image, maxQty: 10, from: 'Deals' });
            return (
              <div key={item.id} className="relative min-w-0 bg-white rounded-2xl border border-gray-100 p-2.5 lg:p-5 shadow-sm hover:shadow-md transition text-center flex flex-col">
                <span className="absolute top-2 left-2 lg:top-4 lg:left-4 bg-red-600 text-white text-[10px] lg:text-xs px-2 lg:px-3 font-bold py-1 rounded-full z-10">
                  -{discount}%
                </span>
                <button
                  onClick={() =>
                    toggleWishlist({ key: `deal-${item.id}`, name: item.name, price: item.price, image: item.image })
                  }
                  className="absolute top-2 right-2 lg:top-4 lg:right-4 text-gray-400 hover:text-red-500 z-10 cursor-pointer"
                >
                  <Heart className={`w-5 h-5 ${isLiked(`deal-${item.id}`) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
                <div onClick={view} className="h-24 lg:h-44 flex items-center justify-center mt-8 mb-2 lg:my-3 cursor-pointer">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain hover:scale-105 transition duration-300" />
                </div>
                <h2 className="text-xs lg:text-sm font-bold text-gray-900">
                  <button onClick={view} className="hover:text-purple-700 cursor-pointer">{item.name}</button>
                </h2>
                <div className="flex flex-wrap items-baseline justify-center gap-x-2 lg:gap-x-3 mt-2 mb-3">
                  <span className="text-[10px] lg:text-sm text-gray-400 line-through">Rs. {item.oldPrice.toLocaleString()}</span>
                  <span className="text-sm lg:text-lg font-bold text-gray-900">Rs. {item.price.toLocaleString()}</span>
                </div>
                <button
                  onClick={() =>
                    addToCart({ key: `deal-${item.id}`, name: item.name, price: item.price, image: item.image, maxQty: 10 })
                  }
                  className="mt-auto w-full lg:w-auto lg:self-center px-2 lg:px-8 bg-purple-600 hover:bg-purple-700 text-white text-[11px] lg:text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  {getQty(`deal-${item.id}`) > 0 ? `In Cart (${getQty(`deal-${item.id}`)})` : 'Add to Cart'}
                </button>
              </div>
            );
          })}
        </div>

        {/*bottom banner*/}
        <div className="bg-gradient-to-r from-[#100820] to-purple-900 text-white rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Gift className="w-12 h-12 text-purple-400 shrink-0" />
            <div>
              <h3 className="text-lg font-bold">Don't Miss These Deals!</h3>
              <p className="text-sm text-gray-300">Grab your favorite instruments at unbeatable prices.</p>
            </div>
          </div>
          <button
            onClick={() => setActivePage('Instruments')}
            className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-sm font-semibold px-7 py-2.5 rounded-full cursor-pointer"
          >
            Shop Deals <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Deals;
