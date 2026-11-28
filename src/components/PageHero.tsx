import { Home, ChevronRight } from 'lucide-react';

interface PageHeroProps {
  title: string;
  highlight: string;
  titleEnd?: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
  setActivePage: (page: string) => void;
}

const PageHero = ({ title, highlight, titleEnd, subtitle, breadcrumb, image, setActivePage }: PageHeroProps) => {
  return (
    <div className="relative bg-[#100820] text-white px-6 lg:px-16 min-h-[460px] flex items-center overflow-hidden">
      {/*purple glow*/}
      <div className="absolute -left-10 -top-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      {/*hero image*/}
      <img
        src={image}
        alt=""
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
          maskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
        }}
        className="absolute right-0 top-0 h-full w-auto max-w-full md:max-w-[65%] object-cover onject-right opacity-40 md:opacity-100 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          {title} <span className="text-purple-400">{highlight}</span> {titleEnd}
        </h1>
        <p className="text-gray-300 mt-4 text-base md:text-xl max-w-xl">{subtitle}</p>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm md:text-base text-gray-300 mt-8">
          <button
            onClick={() => setActivePage('Header')}
            className="flex items-center gap-2 hover:text-white cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-white font-medium">{breadcrumb}</span>
        </div>
      </div>
    </div>
  );
};

export default PageHero;
