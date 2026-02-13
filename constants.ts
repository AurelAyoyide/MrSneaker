
import { Sneaker } from './types';

export const COLORS = {
  bgMain: '#0B0B0E',
  bgSecondary: '#141418',
  neonGreen: '#39FF14',
  iceWhite: '#F5F5F5',
  bloodRed: '#B11226',
  textPrimary: '#EDEDED',
  textSecondary: '#A1A1AA',
  stockOk: '#2ECC71',
  stockLow: '#F39C12',
};

export const SNEAKERS: Sneaker[] = [
  {
    id: '1',
    brand: 'New Balance',
    name: '2002R "Protection Pack" Rain Cloud',
    price: 190,
    image: 'https://images.unsplash.com/photo-1626245917061-0e10464b5687?q=80&w=1000&auto=format&fit=crop',
    category: 'Lifestyle',
    sizes: ['40', '41', '42', '43', '44', '45'],
    stockStatus: 'Limited',
    sku: 'NB-2002R-RC',
    description: 'Iconic grey silhouette with refined deconstructed overlays.'
  },
  {
    id: '2',
    brand: 'Jordan Brand',
    name: 'Air Jordan 4 "Military Black"',
    price: 450,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop',
    category: 'Limited',
    sizes: ['38', '40', '42.5', '44', '46'],
    stockStatus: 'Available',
    sku: 'AJ4-MIL-BLK',
    description: 'A timeless colorway featuring premium white leather and light grey suede.'
  },
  {
    id: '3',
    brand: 'Asics',
    name: 'GEL-KAYANO 14 "Silver/Black"',
    price: 160,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop',
    category: 'Lifestyle',
    sizes: ['41', '42', '43', '44'],
    stockStatus: 'Available',
    sku: 'ASICS-GK14-SB',
    description: 'The late 2000s aesthetic reimagined for the modern street.'
  },
  {
    id: '4',
    brand: 'Adidas',
    name: 'YEEZY Boost 350 V2 "Carbon"',
    price: 280,
    image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop',
    category: 'Limited',
    sizes: ['39', '40', '42', '43.5', '45'],
    stockStatus: 'Limited',
    sku: 'YZY-350-CB',
    description: 'Knit upper with iconic Boost cushioning for ultimate comfort.'
  },
  {
    id: '5',
    brand: 'Nike',
    name: 'Dunk Low "Panda"',
    price: 120,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop',
    category: 'Lifestyle',
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
    stockStatus: 'Available',
    sku: 'NK-DUNK-PANDA',
    description: 'The most versatile sneaker in the street culture.'
  },
  {
    id: '6',
    brand: 'Puma',
    name: 'MB.01 "Galaxy"',
    price: 180,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
    category: 'Basketball',
    sizes: ['42', '43', '44', '45', '46'],
    stockStatus: 'Available',
    sku: 'PM-MB01-GLX',
    description: "LaMelo Ball's first signature shoe with space-inspired aesthetics."
  }
];
