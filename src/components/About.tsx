import { ShoppingCart, CalendarDays, Tag, ArrowRight } from 'lucide-react';
import PageHero from './PageHero';
import { heroImages } from '../assets/pagesData';

const services = [
  { title: 'Buy', text: 'Find new and used instruments that fit your budget.', icon: ShoppingCart, page: 'Instruments' },
  { title: 'Rent', text: 'Rent instruments for days, weeks or months.', icon: CalendarDays, page: 'Rentals' },
  { title: 'Sell', text: 'List your used instrument and give it a new home.', icon: Tag, page: 'BuySell' },
];

interface AboutProps {
  setActivePage: (page: string) => void;
}

const About = ({ setActivePage }: AboutProps) => {
  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <PageHero
        title="About"
        highlight="Melody Mart"
        subtitle="Play. Rent. Buy. Everything for your music journey."
        breadcrumb="About"
        image={heroImages.about}
        setActivePage={setActivePage}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 space-y-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Who <span className="text-purple-600">We Are</span>
          </h2>
          <p className="text-gray-600 mt-4 leading-relaxed">
            Melody Mart is an online marketplace for musical instruments. Our goal is to make music
            accessible to everyone by bringing buyers, sellers and renters together in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map(({ title, text, icon: Icon, page }) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition text-center">
              <div className="w-14 h-14 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
                <Icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mt-4">{title}</h3>
              <p className="text-sm text-gray-600 mt-2">{text}</p>
              <button
                onClick={() => setActivePage(page)}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:text-purple-900 cursor-pointer"
              >
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
