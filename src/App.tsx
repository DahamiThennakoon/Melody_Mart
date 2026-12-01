import { useState } from "react";
import Header from "./components/Header"
import About from "./components/About"
import Instruments from "./components/Instruments"
import Rentals from "./components/Rentals";
import BuySell from "./components/BuySell";
import Deals from "./components/Deals";
import LoginPage from "./components/LoginPage";
import Searchbar from "./components/Searchbar";
import Navbar from "./components/Navbar";
import RegisterPage from "./components/RegisterPage";
import Wishlist from "./components/Wishlist";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import useWishlist from "./hooks/useWishlist";
import useCart from "./hooks/useCart";
import Footer from "./components/Footer";
import Features from "./components/Features";
import Categories from "./components/Categories";
import PopularInstruments from "./components/PopularInstruments";
import useRentals from "./hooks/useRentals";
import MyRentals from "./components/MyRentals";
import useAuth from "./hooks/useAuth";
import MyOrders from './components/MyOrders';
import Admin from './components/Admin';
import MyListings from './components/MyListings';
import ProductDetails, { type Product } from './components/ProductDetails';

const App = ()=> {
    const [activePage, setActivePage] = useState('Header');
    const [category, setCategory] = useState('All');
    const wishlistApi = useWishlist();
    const cartApi = useCart();
    const auth = useAuth();
    const rentalsApi = useRentals(auth.token);
    const [searchTerm, setSearchTerm] = useState('');
    const [product, setProduct] = useState<Product | null>(null);

    const openProduct = (item: Product) => {
      setProduct(item);
      setActivePage('Product');
      window.scrollTo(0, 0);
    };

    // Forget the search after leaving the Instruments page
    if (activePage !== 'Instruments' && searchTerm) setSearchTerm('');

    const handleSearch = (query: string) => {
      setSearchTerm(query);
      setCategory('All');
      setActivePage('Instruments');
    };
    
  return (
    <div className = 'w-full overflow-x-clip'>
      <Searchbar setActivePage={setActivePage} rentalCount={rentalsApi.rentals.length} wishlistCount={wishlistApi.wishlist.length} 
      cartCount={cartApi.count} user={auth.user} onLogout={auth.logout} onSearch={handleSearch} />
      <Navbar activePage={activePage} setActivePage = {setActivePage} setCategory={setCategory}/>

      {activePage === 'Header' && (
        <>
           <Header setActivePage={setActivePage}/>
           <Features/>
           <Categories setActivePage={setActivePage} setCategory={setCategory}/>
           <PopularInstruments setActivePage={setActivePage} setCategory={setCategory}/>
        </>
      )}
      {activePage === 'Instruments' && <Instruments initialCategory={category} wishlistApi={wishlistApi} cartApi={cartApi}
        key={searchTerm} initialSearch={searchTerm} onView={openProduct}/>}
      {activePage === 'Rentals' && <Rentals setActivePage={setActivePage} rentalsApi={rentalsApi}/>}
      {activePage === 'BuySell' && <BuySell setActivePage={setActivePage} wishlistApi={wishlistApi} cartApi={cartApi} token={auth.token} onView={openProduct}/>}
      {activePage === 'Deals' && <Deals setActivePage={setActivePage} wishlistApi={wishlistApi} cartApi={cartApi} onView={openProduct}/>}
      {activePage === 'About' && <About setActivePage={setActivePage}/>}
      {activePage === 'Wishlist' && <Wishlist setActivePage={setActivePage} wishlistApi={wishlistApi}/>}
      {activePage === 'Cart' && <Cart setActivePage={setActivePage} cartApi={cartApi}/>}
      {activePage === 'Checkout' && <Checkout setActivePage={setActivePage} cartApi={cartApi} token={auth.token}/>}
      {activePage === 'MyOrders' && <MyOrders token={auth.token} setActivePage={setActivePage}/>}
      {activePage === 'Login' && <LoginPage setActivePage={setActivePage} onLogin={auth.login}/>}
      {activePage === 'Signup' && <RegisterPage setActivePage={setActivePage}/>}
      {activePage === 'MyRentals' && <MyRentals setActivePage={setActivePage} rentalsApi={rentalsApi}/>}{activePage === 'MyOrders' && <MyOrders token={auth.token} setActivePage={setActivePage}/>}
      {activePage === 'Admin' && <Admin token={auth.token} user={auth.user} setActivePage={setActivePage}/>}
      {activePage === 'MyListings' && <MyListings token={auth.token} setActivePage={setActivePage}/>}
      {activePage === 'Product' && <ProductDetails product={product} cartApi={cartApi} wishlistApi={wishlistApi} setActivePage={setActivePage}/>}

      <Footer setActivePage={setActivePage}/>
    </div>
  )
}

export default App
