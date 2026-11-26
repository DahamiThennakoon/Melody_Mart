import { assets, instrumentsData } from './assets'

// instrumentsData eke id eken image eka gannawa
const imageOf = (id: number) => instrumentsData.find((item) => item.id === id)?.image ?? '';

const guitar = imageOf(1);
const keyboard = imageOf(2);
const drums = imageOf(3);
const violin = imageOf(4);

// hama page ekakatama wena wenama hero image ekak
export const heroImages = {
  rentals: '/images/rentals-hero.png',
  buySell: '/images/buysell-hero.png',
  deals: '/images/deals-hero.png',
  about: assets.header_2,
};

export const rentalsData = [
  { id: 1, name: 'Acoustic Guitar', pricePerWeek: 1500, image: guitar },
  { id: 2, name: 'Keyboard', pricePerWeek: 1800, image: keyboard },
  { id: 3, name: 'Drum Set', pricePerWeek: 3000, image: drums },
];

// id eka loku wena tharamata aluth listing ekak (Newest sort ekata)
// stratocaster.png saha saxophone.png public/images/ folder ekata danna
export const buySellData = [
  { id: 4, name: 'Fender Stratocaster', category: 'Guitars', price: 120000, image: '/images/stratocaster.png' },
  { id: 3, name: 'Yamaha PSR-E373', category: 'Keyboards', price: 68000, image: keyboard },
  { id: 2, name: 'Stentor Violin', category: 'Violins', price: 95000, image: violin },
  { id: 1, name: 'Yamaha Alto Saxophone', category: 'Wind Instruments', price: 110000, image: '/images/saxophone.png' },
];

export const dealsData = [
  { id: 1, name: 'Yamaha Acoustic Guitar', type: 'Discounts', oldPrice: 50000, price: 40000, image: guitar },
  { id: 2, name: 'Casio CT-S300 Keyboard', type: 'Discounts', oldPrice: 38000, price: 32300, image: keyboard },
  { id: 3, name: 'Roland TD-07KV Drums', type: 'Discounts', oldPrice: 315000, price: 236000, image: drums },
];
