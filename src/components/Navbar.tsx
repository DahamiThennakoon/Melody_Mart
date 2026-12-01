import {assets} from '../assets/assets'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const mobileLinks = [
  { page: 'Header', label: 'Home' },
  { page: 'Instruments', label: 'Instruments' },
  { page: 'Rentals', label: 'Rentals' },
  { page: 'BuySell', label: 'Buy & Sell' },
  { page: 'Deals', label: 'Deals' },
  { page: 'About', label: 'About' },
];

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  setCategory: (category: string) => void;
}

const Navbar = ({ activePage, setActivePage, setCategory }: NavbarProps)=>{
    const [showMobileMenu, setShowMobileMenu] = useState(false)
useEffect(() =>{
       if(showMobileMenu){
         document.body.style.overflow='hidden'
       }else{
         document.body.style.overflow='auto'
       }
       return ()=>{
        document.body.style.overflow='auto'
       };
},[showMobileMenu])
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, pageName: string) => {
        e.preventDefault();
        setCategory('All');
        setActivePage(pageName);
        setShowMobileMenu(false);
    };
    return(
        <div className='left-0 w-full z-10 bg-white'>
            <div className='container mx-auto flex justify-end md:justify-between items-center py-2 md:py-4 px-4 md:px-20 lg:px-32 bg-transparent'>
                <ul className='hidden md:flex gap-7'>
                    <a href="#Header" onClick={(e) => handleNavClick(e, 'Header')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'Header' ? 'text-purple-600 font-bold' : ''} `}>
                        <img src={assets.home_icon} className='w-3' alt="" /> Home </a>
                    
                    <a href="#Instruments" onClick={(e) => handleNavClick(e, 'Instruments')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'Instruments' ? 'text-purple-600 font-bold' : ''}`}>
                        <img src={assets.instrument_icon} className='w-3' alt="" />Instruments</a>
                    
                    <a href="#Rentals" onClick={(e) => handleNavClick(e, 'Rentals')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'Rentals' ? 'text-purple-600 font-bold' : ''}`}>
                        <img src={assets.rental_icon} className='w-3' alt="" />Rentals</a>
                    
                    <a href="#Buy & sell" onClick={(e) => handleNavClick(e, 'BuySell')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'BuySell' ? 'text-purple-600 font-bold' : ''}`}>
                        <img src={assets.price_tag} className='w-3 invert-0' alt="" />Buy & Sell</a>
                    
                    <a href="#Deals" onClick={(e) => handleNavClick(e, 'Deals')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'Deals' ? 'text-purple-600 font-bold' : ''}`}>
                        <img src={assets.deals_icon} className='w-3' alt="" />Deals</a>
                    
                    <a href="#About" onClick={(e) => handleNavClick(e, 'About')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'About' ? 'text-purple-600 font-bold' : ''}`}>
                        <img src={assets.about_us} className='w-3' alt="" />About</a>
                </ul>
                <button onClick={() => setShowMobileMenu(true)} aria-label='Open menu' className='md:hidden cursor-pointer'>
                    <Menu className='w-7 h-7 text-gray-800'/>
                </button>
            </div>

            {/*_______mobile-menu________*/}
            {showMobileMenu && (
                <div className='md:hidden fixed inset-0 z-50 bg-white overflow-y-auto'>
                    <div className='flex justify-end p-5'>
                        <button onClick={() => setShowMobileMenu(false)} aria-label='Close menu' className='cursor-pointer'>
                            <X className='w-7 h-7 text-gray-800'/>
                        </button>
                    </div>
                    <ul className='flex flex-col items-center gap-3 px-5 text-lg font-medium'>
                        {mobileLinks.map(({ page, label }) => (
                            <li key={page}>
                                <a
                                    href={`#${page}`}
                                    onClick={(e) => handleNavClick(e, page)}
                                    className={`inline-block px-6 py-2 rounded-full ${activePage === page ? 'bg-purple-100 text-purple-700' : 'text-gray-800'}`}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar