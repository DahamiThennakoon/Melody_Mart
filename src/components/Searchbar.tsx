import { useState } from 'react';
import {assets} from '../assets/assets'

interface SearchbarProps{
    setActivePage: (page: string) => void;
}

const Searchbar = ({setActivePage}:SearchbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

const handleLoginClick = (e:React.MouseEvent<HTMLAnchorElement>) =>{
  e.preventDefault();
  setActivePage('Login');
  setIsOpen(false);
}

const handleSignupClick = (e:React.MouseEvent<HTMLAnchorElement>) =>{
    e.preventDefault();
    setActivePage('Signup');
    setIsOpen(false);
}
  return (
    <div className='bg-[#13111c] w-full text-white px-6 py-3 flex items-center justify-between border-b border-white/10'>
        
        {/*Logo*/}
        <div className='flex items-center gap-3 cursor-pointer'>
            <div>
                <img src={assets.logo} alt="" className='w-4 md:w-5 left-0 cursor-pointer'/>
            </div>
            <div className='flex flex-col'>
                <span className='text-xl font-bold tracking-tight'>MELODY <span className='text-purple-500'>MART</span>
                </span>
                <span className='text-[11px] text-gray-400 tracking-wide'>Play.Rent.Buy</span>
            </div>
        </div>
        
        {/*Search bar*/}
        <div className='flex-1 max-w-xl mx-8'>
            <div className='relative flex items-center w-full'>
                <img src={assets.search_icon} alt="" className='w-4 absolute left-4 pointer-events-none invert'/>
                <input type="text" placeholder='Search for instruments...' className='w-full bg-[#2b2838] text-sm text-gray-200 placeholder-gray-400 pl-11 pr-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition'/>
            </div>
        </div>

        {/*Cart and Login*/}
        <div className='flex gap-4'>
            <img src={assets.cart_icon} alt="" className='w-8 invert'/>
            <div className='relative'>
                <button onClick={() => setIsOpen(!isOpen)} className='hidden md:flex items-center gap-2 bg-purple-500 px-5 py-1.5 text-base font-medium rounded-full'>
                    <span>Login</span>
                    <span className='text-xs'><img src={assets.dropdown_arrow} alt="" className='w-4 invert'/></span>
                </button>
                {isOpen && (
                    <div className='absolute right-0 mt-2 w-40 bg-[#1e1b2e] border border-white/10 rounded-xl shadow-xl py-2 z-50 text-sm text-gray-200'>
                        <a href="#Login" onClick={handleLoginClick} className='block px-4 py-2 hover:bg-purple-500/20'>Login</a>
                        <a href="#Signup" onClick={handleSignupClick} className='block px-4 py-2 hover:bg-purple-500/20'>Signup</a>
                    </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default Searchbar
