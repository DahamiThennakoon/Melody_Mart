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
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Row: Title & View All Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Popular <span className="text-purple-600">Instruments</span>
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Most loved instruments by our musicians
          </p>
        </div>

        {/* View All Button -> Instruments page */}
        <button
          onClick={handleViewAll}
          className="flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-5 py-2.5 rounded-full transition cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Product Grid:f lex flex-wrap justify-center gap-6 */}
      <div className="flex flex-wrap justify-center gap-6">
        {popularItems.map((item) => (
          <div
            key={item.id}
            className="w-full sm:w-[270px] bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between relative"
          >
            {/* Popular Badge */}
            <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full z-10">
              Popular
            </span>

            {/* Instrument Image */}
            <div className="h-32 sm:h-40 flex items-center justify-center my-3 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-contain hover:scale-105 transition duration-300"
              />
            </div>

            {/* Info & Button */}
            <div>
              <span className="text-[11px] font-medium text-gray-400">
                {item.category}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate mt-0.5">
                {item.name}
              </h3>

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
                onClick={()=>handleViewDetails(item.category)}
                className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-full transition cursor-pointer"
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
