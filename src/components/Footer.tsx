import { Music, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: string) => void;
}

const links = [
  { label: 'Home', page: 'Header' },
  { label: 'Instruments', page: 'Instruments' },
  { label: 'Rentals', page: 'Rentals' },
  { label: 'Buy & Sell', page: 'BuySell' },
  { label: 'Deals', page: 'Deals' },
  { label: 'About', page: 'About' },
];

const accountLinks = [
  { label: 'Login', page: 'Login' },
  { label: 'Register', page: 'Signup' },
  { label: 'My Wishlist', page: 'Wishlist' },
  { label: 'My Cart', page: 'Cart' },
];

const Footer = ({ setActivePage }: FooterProps) => {
  // Open the page and scroll back to the top
  const goTo = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLinks = (title: string, items: typeof links) => (
    <div>
      <h3 className="text-base font-bold mb-4">{title}</h3>
      <ul className="space-y-2">
        {items.map((link) => (
          <li key={link.page}>
            <button onClick={() => goTo(link.page)} className="text-sm text-gray-400 hover:text-purple-400 cursor-pointer">
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-[#13111c] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2">
            <Music className="w-6 h-6 text-purple-500" />
            <span className="text-xl font-bold">MELODY <span className="text-purple-500">MART</span></span>
          </div>
          <p className="text-sm text-gray-400 mt-3">
            Play. Rent. Buy. Your marketplace for musical instruments.
          </p>
        </div>

        {renderLinks('Quick Links', links)}
        {renderLinks('Account', accountLinks)}

        {/* Contact details*/}
        <div>
          <h3 className="text-base font-bold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-purple-400" /> Sri Lanka</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-purple-400" /> 011 000 0000</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-purple-400" /> info@example.com</li>
          </ul>
        </div>
      </div>

      <p className="border-t border-white/10 text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} Melody Mart. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
