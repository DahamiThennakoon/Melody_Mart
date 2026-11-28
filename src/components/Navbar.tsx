import {assets} from '../assets/assets'
import { useEffect, useState } from 'react'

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
            <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
                <ul className='hidden md:flex gap-7'>
                    <a href="#Header" onClick={(e) => handleNavClick(e, 'Header')} className={`cursor-pointer hover:text-gray-400 flex gap-1 items-center ${activePage === 'Header' ? 'text-purple-600 font-bold' : ''} `}>
                        <img src={assets.home_icon} className='w-3' alt="" /> Header </a>
                    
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
                <img onClick={() => setShowMobileMenu(true)} src={assets.menu_icon} alt="" className='md:hidden w-7 cursor-pointer invert mix-blend-lighten'/>
            </div>

            {/*_______mobile-menu________*/}
            <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
                <div className='flex justify-end p-6 cursor-pointer'>
                    <img onClick={() => setShowMobileMenu(false)} src={assets.cross_icon} alt="" className='w-6'/>
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                    <a onClick={(e)=> handleNavClick(e,'Header')} href="" className='px-4 py-2 rounded-full inline-block'>Home</a>
                    <a onClick={(e)=> handleNavClick(e,'Instruments')} href="" className='px-4 py-2 rounded-full inline-block'>About</a>
                    <a onClick={(e)=> handleNavClick(e,'Header')} href="" className='px-4 py-2 rounded-full inline-block'>Projects</a>
                    <a onClick={(e)=> handleNavClick(e,'Header')} href="" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
                </ul>
            </div>
        </div>
    )
}

export default Navbar