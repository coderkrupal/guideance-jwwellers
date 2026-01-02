import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';
import product5 from '@/assets/product-5.jpg';
import product6 from '@/assets/product-6.jpg';
import product7 from '@/assets/product-7.jpg';
import product8 from '@/assets/product-8.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  forGender: 'him' | 'her' | 'unisex';
  isNew?: boolean;
  isSale?: boolean;
  description?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Pearl Drop Earrings',
    price: 2499,
    originalPrice: 2999,
    image: product1,
    category: 'earrings',
    forGender: 'her',
    isNew: true,
    isSale: true,
    description: 'Elegant pearl drop earrings with 1-gram gold coating. Perfect for special occasions.',
  },
  {
    id: '2',
    name: 'Layered Chain Necklace',
    price: 3499,
    image: product2,
    category: 'necklaces',
    forGender: 'unisex',
    isNew: true,
    description: 'Stunning layered chain necklace with premium 1-gram gold finish.',
  },
  {
    id: '3',
    name: 'Traditional Carved Bangle',
    price: 1899,
    originalPrice: 2299,
    image: product3,
    category: 'bangles',
    forGender: 'her',
    isSale: true,
    description: 'Beautifully carved traditional bangle with intricate design.',
  },
  {
    id: '4',
    name: 'Royal Cocktail Ring',
    price: 1499,
    image: product4,
    category: 'rings',
    forGender: 'her',
    isNew: true,
    description: 'Statement cocktail ring with gemstone centerpiece.',
  },
  {
    id: '5',
    name: 'Diamond Solitaire Pendant',
    price: 2799,
    image: product5,
    category: 'pendants',
    forGender: 'her',
    isNew: true,
    description: 'Delicate solitaire pendant on fine gold chain.',
  },
  {
    id: '6',
    name: 'Traditional Jhumka Earrings',
    price: 2199,
    originalPrice: 2599,
    image: product6,
    category: 'earrings',
    forGender: 'her',
    isSale: true,
    description: 'Classic jhumka earrings with traditional design.',
  },
  {
    id: '7',
    name: 'Bridal Choker Necklace',
    price: 5999,
    image: product7,
    category: 'necklaces',
    forGender: 'her',
    isNew: true,
    description: 'Exquisite bridal choker with stone embellishments.',
  },
  {
    id: '8',
    name: 'Cuban Link Bracelet',
    price: 2999,
    image: product8,
    category: 'bangles',
    forGender: 'him',
    isNew: true,
    description: 'Bold Cuban link bracelet for the modern man.',
  },
];

export const categories = [
  { id: 'necklaces', name: 'Necklaces' },
  { id: 'earrings', name: 'Earrings' },
  { id: 'bangles', name: 'Bangles' },
  { id: 'rings', name: 'Rings' },
  { id: 'pendants', name: 'Pendants' },
  { id: 'sets', name: 'Jewelry Sets' },
];
