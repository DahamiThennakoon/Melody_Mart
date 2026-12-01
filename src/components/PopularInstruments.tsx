import { ArrowRight } from 'lucide-react';
import { instrumentsData } from '../assets/assets';

interface PopularInstrumentsProps {
  setActivePage: (page: string) => void;
  setCategory: (category: string) => void;
}

const PopularInstruments = ({ setActivePage, setCategory }: PopularInstrumentsProps) => {
  // take maximum 4 items (popular: true)
  const popularItems = instrumentsData.filter((item) => item.popular).slice(0, 4);

  const handleViewAll = () => {
    setCategory('All');
    setActivePage('Instruments');
  };
  
  const handleViewDetails = (category: string) => {
    setCategory(category);
    setActivePage('Instruments');
  };

  return (
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-12">
      {/* Header Row: Title & View All Button */}
      <div className="flex items-center justify-between gap-3 mb-4 md:mb-8">
        <div>
          <h2 className="text-xl md:text-3xl font-bold text-gray-900">
            Popular <span className="text-purple-600">Instruments</span>
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-1">
            Most loved instruments by our musicians
          </p>
        </div>

        {/* View All Button -> Instruments page */}
        <button
          onClick={handleViewAll}
          className="shrink-0 whitespace-nowrap flex items-center gap-1 md:gap-2 text-xs md:text-sm font-semibold text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 md:px-5 py-2 md:py-2.5 rounded-full transition cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Product Grid:grid grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-5 */}
      <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-5">
        {popularItems.map((item) => (
          <div
            key={item.id}
            className="relative w-full min-w-0 bg-white rounded-2xl border border-gray-200 p-2 lg:p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            {/* Popular Badge */}
            <span className="absolute top-2 left-2 lg:top-3 lg:left-3 bg-purple-600 text-white text-[9px] lg:text-[11px] px-1.5 lg:px-2.5 py-0.5 font-semibold rounded-full z-10">
              Popular
            </span>

            {/* Instrument Image */}
            <div className="h-20 lg:h-36 flex items-center justify-center mt-6 mb-2 lg:my-3 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-contain hover:scale-105 transition duration-300"
              />
            </div>

            {/* Info & Button */}
            <div>
              <span className="block text-[9px] lg:text-xs text-gray-400 truncate">
                {item.category}
              </span>
              <h3 className="text-[11px] lg:text-sm font-bold text-gray-900 truncate">
                {item.name}
              </h3>

              <div className="flex flex-wrap items-baseline gap-x-2 mt-1">
                <span className="text-[11px] lg:text-sm font-bold text-purple-700">
                  Rs. {item.price.toLocaleString()}
                </span>
                {item.oldPrice && (
                  <span className="text-[9px] lg:text-xs text-gray-400 line-through">
                    Rs. {item.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <button
                onClick={() => handleViewDetails(item.category)}
                className="mt-2 lg:mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white text-[10px] lg:text-xs font-semibold py-1.5 lg:py-2.5 rounded-full transition cursor-pointer"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularInstruments;
