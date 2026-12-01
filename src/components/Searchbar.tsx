import { useState } from 'react';
import {assets} from '../assets/assets'
import { Heart, CalendarDays, Package, ShieldCheck, Tag, User } from 'lucide-react';
import type { AuthUser } from '../hooks/useAuth';

interface SearchbarProps{
    setActivePage: (page: string) => void;
    wishlistCount: number;
    cartCount: number;
    rentalCount: number;
    user: AuthUser | null;
    onLogout: () => void;
    onSearch: (query: string) => void;
}

const Searchbar = ({setActivePage, wishlistCount, cartCount, rentalCount, user, onLogout, onSearch}:SearchbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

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

const openPage = (page: string) => {
    setActivePage(page);
    setIsOpen(false);
}

const menuClass = 'md:hidden w-full text-left px-4 py-2 hover:bg-purple-500/20 cursor-pointer';

const handleLogout = () => {
    onLogout();
    setIsOpen(false);
    setActivePage('Header');
}
  return (
    <div className='bg-[#13111c] w-full text-white px-4 md:px-6 py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-y-3 border-b border-white/10'>
        
        {/*Logo*/}
        <div onClick={() => openPage('Header')} className='flex items-center gap-2 md:gap-3 cursor-pointer'>
            <div>
                <img src={assets.logo} alt="" className='w-9 md:w-11 cursor-pointer'/>
            </div>
            <div className='flex flex-col'>
                <span className='text-base md:text-xl font-bold tracking-tight whitespace-nowrap'>MELODY <span className='text-purple-500'>MART</span>
                </span>
                <span className='text-[11px] text-gray-400 tracking-wide'>Play.Rent.Buy</span>
            </div>
        </div>
        
        {/*Search bar*/}
        <form
            className='order-last w-full md:order-none md:w-auto md:flex-1 md:max-w-xl md:mx-8'
            onSubmit={(e) => { e.preventDefault(); onSearch(query.trim()); }}
        >
            <div className='relative flex items-center w-full'>
                <img src={assets.search_icon} alt="" className='w-4 absolute left-4 pointer-events-none invert'/>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label='Search instruments' placeholder='Search for instruments...' className='w-full bg-[#2b2838] text-sm text-gray-200 placeholder-gray-400 pl-11 pr-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition'/>
            </div>
        </form>

        {/*My rentals, Wishlist, Cart and Login*/}
        <div className='flex items-center gap-3 md:gap-4'>
            <button onClick={() => setActivePage('MyRentals')} className='hidden md:block relative cursor-pointer' aria-label='My rentals' title='My Rentals'>
                <CalendarDays className='w-7 h-7'/>
                {rentalCount > 0 && (
                    <span className='absolute -top-1 -right-2 bg-red-500 text-[10px] rounded-full px-1.5'>{rentalCount}</span>
                )}
            </button>
            <button onClick={() => setActivePage('MyOrders')} className='hidden md:block cursor-pointer' aria-label='My orders' title='My Orders'>
                <Package className='w-6 h-6' />
            </button>
            <button onClick={() => setActivePage('MyListings')} className='hidden md:block cursor-pointer' aria-label='My listings' title='My Listings'>
                <Tag className='w-6 h-6' />
            </button>
            {user?.role === 'admin' && (
            <button onClick={() => setActivePage('Admin')} className='hidden md:block cursor-pointer' aria-label='Admin' title='Admin Dashboard'>
                <ShieldCheck className='w-6 h-6' />
            </button>
            )}
            <button onClick={() => setActivePage('Wishlist')} className='relative cursor-pointer'>
                <Heart className='w-6 h-6'/>
                {wishlistCount > 0 && (
                    <span className='absolute -top-1 -right-2 bg-red-500 text-[10px] rounded-full px-1.5'>{wishlistCount}</span>
                )}
            </button>
            <button onClick={() => setActivePage('Cart')} className='relative cursor-pointer' aria-label='Cart'>
                <img src={assets.cart_icon} alt="" className='w-7 md:w-8 invert'/>
                {cartCount > 0 && (
                    <span className='absolute -top-1 -right-2 bg-red-500 text-[10px] rounded-full px-1.5'>{cartCount}</span>
                )}
            </button>
            <div className='relative'>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={user ? 'Account menu' : 'Login'}
                    title={user?.fullName}
                    className={`flex items-center justify-center bg-purple-500 rounded-full cursor-pointer ${
                        user ? 'w-9 h-9 md:w-10 md:h-10 text-lg font-bold' : 'w-9 h-9 md:w-auto md:h-auto md:gap-2 md:px-5 md:py-1.5 text-base font-medium'
                    }`}
                >
                    {user ? (
                        user.fullName.trim().charAt(0).toUpperCase()
                    ) : (
                        <>
                            <User className='w-5 h-5 md:hidden'/>
                            <span className='hidden md:inline'>Login</span>
                            <img src={assets.dropdown_arrow} alt="" className='hidden md:block w-4 invert'/>
                        </>
                    )}
                </button>
                {isOpen && (
                    <div className='absolute right-0 mt-2 w-40 bg-[#1e1b2e] border border-white/10 rounded-xl shadow-xl py-2 z-50 text-sm text-gray-200'>
                        {user ? (
                            <>
                                <p className='px-4 py-2 text-xs text-gray-400 truncate'>{user.email}</p>
                                {/* On phones these pages are opened from here */}
                                <button onClick={() => openPage('MyRentals')} className={menuClass}>My Rentals</button>
                                <button onClick={() => openPage('MyOrders')} className={menuClass}>My Orders</button>
                                <button onClick={() => openPage('MyListings')} className={menuClass}>My Listings</button>
                                {user.role === 'admin' && (
                                    <button onClick={() => openPage('Admin')} className={menuClass}>Admin Dashboard</button>
                                )}
                                <button onClick={handleLogout} className='w-full text-left px-4 py-2 hover:bg-purple-500/20 cursor-pointer'>Logout</button>
                            </>
                        ) : (
                            <>
                                <a href="#Login" onClick={handleLoginClick} className='block px-4 py-2 hover:bg-purple-500/20'>Login</a>
                                <a href="#Signup" onClick={handleSignupClick} className='block px-4 py-2 hover:bg-purple-500/20'>Signup</a>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default Searchbar
