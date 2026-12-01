import { useState } from 'react';
import { CalendarDays, ShieldCheck, Headphones, Music, Music2 } from 'lucide-react';
import PageHero from './PageHero';
import { heroImages, rentalsData } from '../assets/pagesData';
import RentalForm from './RentalForm';
import type { RentalsApi } from '../hooks/useRentals';

const features = [
  { title: 'Flexible Rental Periods', text: 'Rent for days, weeks or months.', icon: CalendarDays },
  { title: 'Well-Maintained Instruments', text: 'Quality you can trust.', icon: ShieldCheck },
  { title: 'Affordable Prices', text: 'Get the best value.', icon: Headphones },
];

interface RentalsProps {
  setActivePage: (page: string) => void;
  rentalsApi: RentalsApi;
}

const Rentals = ({ setActivePage, rentalsApi }: RentalsProps) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = rentalsData.find((item) => item.id === selectedId);

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <PageHero
        title="Instrument"
        highlight="Rentals"
        subtitle="Rent your favorite instruments with ease."
        breadcrumb="Rentals"
        image={heroImages.rentals}
        setActivePage={setActivePage}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 space-y-6">
        <div className="flex flex-col lg:flex-row gap-5">
          {/*features*/}
          <aside className="w-full lg:w-72 shrink-0 bg-purple-100/70 rounded-2xl p-6 flex flex-col justify-around gap-6">
            {features.map(({ title, text, icon: Icon }) => (
              <div key={title} className="flex items-center gap-4">
                <Icon className="w-9 h-9 text-purple-600 shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{title}</h3>
                  <p className="text-xs text-gray-600 mt-1">{text}</p>
                </div>
              </div>
            ))}
          </aside>

          {/*rental cards*/}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-5">
            {rentalsData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 min-w-0 p-2.5 lg:p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="h-24 lg:h-44 flex items-center justify-center mb-3">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain hover:scale-105 transition duration-300" />
                </div>
                <div>
                  <h2 className="text-xs lg:text-sm truncate font-bold text-gray-900">{item.name}</h2>
                  <p className="mt-1 text-[10px] lg:text-xs text-gray-500">
                    <span className="text-sm lg:text-base font-bold text-purple-700">Rs. {item.pricePerWeek.toLocaleString()}</span> / week
                  </p>
                  <button
                    onClick={() => setSelectedId(item.id)}
                    className="mt-3 bg-purple-600 hover:bg-purple-700 text-white text-[11px] lg:text-xs w-full font-semibold py-2.5 rounded-full transition cursor-pointer shadow-sm"
                  >
                    Rent Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selected && (
          <RentalForm
            key={selected.id}
            instrument={selected}
            onClose={() => setSelectedId(null)}
            rentalsApi={rentalsApi}
          />
        )}

        {/*bottom banner*/}
        <div className="bg-gradient-to-r from-purple-100 to-purple-300 rounded-2xl px-8 py-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <CalendarDays className="w-10 h-10 text-purple-600 shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Make Your Music Dreams Come True!</h3>
              <p className="text-sm text-gray-600">Rent today and play your favorite music.</p>
            </div>
          </div>
          <div className="hidden md:flex items-end gap-4 text-purple-600">
            <Music2 className="w-7 h-7" />
            <Music className="w-10 h-10" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rentals;
