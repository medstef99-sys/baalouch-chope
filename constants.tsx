
import { Product, Category } from './types';

export const COLORS = {
  primary: '#0f172a', // Slate 900
  accent: '#a5915f',  // Sophisticated Gold
  bg: '#f8fafc',      // Slate 50
  text: '#1e293b',    // Slate 800
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Vintage Silk Blazer',
    description: 'A timeless silhouette in emerald green silk. Perfect for evening events or elevated casual wear.',
    price: 450,
    category: Category.WOMEN,
    imageUrl: 'https://picsum.photos/id/21/800/1000',
    condition: 'Like New',
    size: 'M',
    seller: {
      name: 'Sofia Valcourt',
      phone: '+33 6 12 34 56 78',
      email: 'sofia.v@example.com',
      location: 'Paris, France'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Hand-Stitched Leather Boots',
    description: 'Authentic Italian leather boots with minimal wear. Hand-crafted in Florence.',
    price: 320,
    category: Category.FOOTWEAR,
    imageUrl: 'https://picsum.photos/id/10/800/1000',
    condition: 'Good',
    size: '42 EU',
    seller: {
      name: 'Julian Moretti',
      phone: '+39 02 123 4567',
      email: 'julian.m@example.com',
      location: 'Milan, Italy'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Oversized Cashmere Scarf',
    description: '100% Mongolian cashmere in a soft camel hue. incredibly soft and warm.',
    price: 180,
    category: Category.ACCESSORIES,
    imageUrl: 'https://picsum.photos/id/30/800/1000',
    condition: 'New',
    size: 'OS',
    seller: {
      name: 'Elena Petrov',
      phone: '+44 20 7946 0000',
      email: 'elena.p@example.com',
      location: 'London, UK'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Limited Edition Chronograph',
    description: 'A classic timepiece with a navy face and silver strap. A collector\'s piece for any enthusiast.',
    price: 1200,
    category: Category.ACCESSORIES,
    imageUrl: 'https://picsum.photos/id/44/800/1000',
    condition: 'Like New',
    size: '40mm',
    seller: {
      name: 'Arthur Sterling',
      phone: '+1 212 555 0198',
      email: 'arthur.s@example.com',
      location: 'New York, USA'
    },
    createdAt: new Date().toISOString()
  }
];
