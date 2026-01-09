import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Elysium Pour Homme',
    brand: 'Roja Parfums',
    price: 295.00,
    image: 'https://images.unsplash.com/photo-1523293188086-b469b923f55b?auto=format&fit=crop&w=800&q=80', // Sharp/Masculine Bottle
    rating: 4.8,
    isNew: true,
    category: 'Men'
  },
  {
    id: '2',
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    price: 325.00,
    originalPrice: 350.00,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80', // Gold/Red warm tones
    rating: 4.9,
    isSale: true,
    category: 'Unisex'
  },
  {
    id: '3',
    name: 'Aventus',
    brand: 'Creed',
    price: 445.00,
    image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=800&q=80', // Iconic masculine shape
    rating: 4.7,
    category: 'Men'
  },
  {
    id: '4',
    name: 'Layton',
    brand: 'Parfums de Marly',
    price: 210.00,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80', // Elegant dark glass
    rating: 4.8,
    category: 'Men'
  },
  {
    id: '5',
    name: 'Naxos',
    brand: 'Xerjoff',
    price: 250.00,
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80', // Artistic/Luxury
    rating: 4.9,
    category: 'Unisex'
  },
  {
    id: '6',
    name: 'Oud Wood',
    brand: 'Tom Ford',
    price: 285.00,
    originalPrice: 310.00,
    image: 'https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?auto=format&fit=crop&w=800&q=80', // Dark minimalist
    rating: 4.6,
    isSale: true,
    category: 'Men'
  },
  {
    id: '7',
    name: 'Santal 33',
    brand: 'Le Labo',
    price: 230.00,
    image: 'https://images.unsplash.com/photo-1594035910387-fea4779426e9?auto=format&fit=crop&w=800&q=80', // Lab style/Clean
    rating: 4.5,
    category: 'Unisex'
  },
  {
    id: '8',
    name: 'Angels Share',
    brand: 'Kilian',
    price: 245.00,
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80', // Glass/Amber liquid
    rating: 4.8,
    isNew: true,
    category: 'Women'
  }
];

export const CLIENT_SITE_URL = "https://fragranceonlineshops.com/";
export const COMPETITOR_SITE_URL = "https://www.maxaroma.com/";