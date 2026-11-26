import { useState } from 'react';
import { Heart, Gift, ArrowRight } from 'lucide-react';
import PageHero from './PageHero';
import { heroImages, dealsData } from '../assets/pagesData';

const tabs = ['All', 'Discounts', 'Rental Offers', 'Bundle Deals'];

interface DealsProps {
  setActivePage: (page: string) => void;
}

const Deals = ({ setActivePage }: DealsProps) => {
  const [activeTab, setActiveTab] = useState('All');
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            // discount % eka price walin calculate wenawa
            const discount = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
            return (
              <div key={item.id} className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition text-center">
                <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                  -{discount}%
                </span>
                <button
                  onClick={() => toggleWishlist(item.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-red-500 z-10 cursor-pointer"
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(item.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
                <div className="h-44 flex items-center justify-center my-3">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain hover:scale-105 transition duration-300" />
                </div>
                <h2 className="text-sm font-bold text-gray-900">{item.name}</h2>
                <div className="flex items-baseline justify-center gap-3 mt-2">
                  <span className="text-sm text-gray-400 line-through">Rs. {item.oldPrice.toLocaleString()}</span>
                  <span className="text-lg font-bold text-gray-900">Rs. {item.price.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => setActivePage('Instruments')}
                  className="mt-4 px-8 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-full cursor-pointer"
                >
                  Shop Now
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
