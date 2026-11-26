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

const App = ()=> {
    const [activePage, setActivePage] = useState('Header');

  return (
    <div className = 'w-full overflow-hidden'>
      <Searchbar setActivePage={setActivePage}/>
      <Navbar activePage={activePage} setActivePage = {setActivePage}/>

      {activePage === 'Header' && <Header/>}
      {activePage === 'Instruments' && <Instruments/>}
      {activePage === 'Rentals' && <Rentals setActivePage={setActivePage}/>}
      {activePage === 'BuySell' && <BuySell setActivePage={setActivePage}/>}
      {activePage === 'Deals' && <Deals setActivePage={setActivePage}/>}
      {activePage === 'About' && <About setActivePage={setActivePage}/>}
      {activePage === 'Login' && <LoginPage/>}
      {activePage === 'Signup' && <RegisterPage setActivePage={setActivePage}/>}
    </div>
  )
}

export default App
