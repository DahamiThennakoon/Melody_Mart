import header_img from './header.png'
import header_2 from './header_2.jpg'
import logo from './logo.jpg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.svg'
import image_1 from './image_1.jpg'
import search_icon from './search_icon.svg'
import cart_icon from './cart_icon.svg'
import dropdown_arrow from './dropdown-arrow.svg'
import home_icon from './home_icon.svg'
import instrument_icon from './instrument_icon.svg'
import deals_icon from './deals_icon.svg'
import about_us from './about_us_icon.svg'
import price_tag from './price-tag.svg'
import rental_icon from './rental_icon.svg'
import truck_icon from './truck_icon.svg'
import headset_icon from './headset_icon.svg'
import secure_icon from './secure_icon.svg'
import starred_icon from './starred_icon.svg'
import Login_Hero from './Login_Hero.png'
import InstrumentHero from './InstrumentHero.png'

export const assets = {
    header_img,
    header_2,InstrumentHero,
    logo,
    menu_icon,
    cross_icon,
    image_1,
    search_icon,
    cart_icon,
    dropdown_arrow,
    home_icon,
    instrument_icon,
    deals_icon,
    about_us,
    price_tag,Login_Hero,
    rental_icon,truck_icon,headset_icon,secure_icon,starred_icon
}

export interface InstrumentItem{
    id:number;
    name:string;
    category:string;
    price:number;
    oldPrice:number|null;
    popular:boolean;
    image:string;
}

export const instrumentsData: InstrumentItem[]=[
    {
    id: 1,
    name: 'Yamaha Acoustic Guitar',
    category: 'Guitars',
    price: 45000,
    oldPrice: 60000,
    popular: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc22TCneavPcp2w2h4Y9MNaeM2RzY8QEfyrEE9cy6Lgt6A1Gug0p6DOMw&s=10',
    },
  {
    id: 2,
    name: 'Casio CT-S300 Keyboard',
    category: 'Keyboards',
    price: 38000,
    oldPrice: null,
    popular: false,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0GCcrY4GzL0nBI0x1Gr91FuX5H6j5Y1SKzPBU4UaCNQ&s=10',
  },
  {
    id: 3,
    name: 'Roland TD-07KV Drums',
    category: 'Drums & Percussion',
    price: 315000,
    oldPrice: null,
    popular: false,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNomrNl6Ln7bU7vY-fJnmN1kgF5p321tvhdm-Nu23wMQ&s=10',
  },
  {
    id: 4,
    name: 'Yamaha Violin V5',
    category: 'Violins',
    price: 75000,
    oldPrice: null,
    popular: false,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8G3uHAYEvi4nwm6KisSjPV0sxfD7iaN8Ui5Oz0eyhjQ&s=10',
  }
];

// booked dates for item id
export const bookedDates: Record<number, { start: string; end: string }[]> = {
  1: [{ start: '2026-12-05', end: '2026-12-07' }],
};