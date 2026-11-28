import { instrumentsData } from './assets';

// 1. src/assets/ folder එකේ තියෙන images import කරගන්න
import rentalsHero from './rentals_hero.png';
import buySellHero from './buysell_hero.png';
import dealsHero from './deals_hero.png';
import aboutHero from './aboutus_hero.png';
import stratocasterImg from './stratocaster.png';
import saxophoneImg from './saxophone.png';


const imageOf = (id: number) => instrumentsData.find((item) => item.id === id)?.image ?? '';

const guitar = imageOf(1);
const keyboard = imageOf(2);
const drums = imageOf(3);
const violin = imageOf(4);

export const heroImages = {
  rentals: rentalsHero,
  buySell: buySellHero,
  deals: dealsHero,
  about: aboutHero, 
};

export const rentalsData = [
  { id: 1, name: 'Acoustic Guitar', pricePerWeek: 1500, image: guitar },
  { id: 2, name: 'Keyboard', pricePerWeek: 1800, image: keyboard },
  { id: 3, name: 'Drum Set', pricePerWeek: 3000, image: drums },
];

export const buySellData = [
  { id: 4, name: 'Fender Stratocaster', category: 'Guitars', price: 120000, condition: 'Used - Like New', location: 'Colombo', image: stratocasterImg },
  { id: 3, name: 'Yamaha PSR-E373', category: 'Keyboards', price: 68000, condition: 'Pre-Owned', location: 'Kandy', image: keyboard },
  { id: 2, name: 'Stentor Violin', category: 'Violins', price: 95000, condition: 'Used - Good', location: 'Kurunegala',  image: violin },
  { id: 1, name: 'Yamaha Alto Saxophone', category: 'Wind Instruments', price: 110000, condition: 'Pre-Owned', location: 'Galle', image: saxophoneImg },
];

export const dealsData = [
  { id: 1, name: 'Yamaha Acoustic Guitar', type: 'Discounts', oldPrice: 50000, price: 40000, image: guitar },
  { id: 2, name: 'Casio CT-S300 Keyboard', type: 'Discounts', oldPrice: 38000, price: 32300, image: keyboard },
  { id: 3, name: 'Roland TD-07KV Drums', type: 'Discounts', oldPrice: 315000, price: 236000, image: drums },
];
