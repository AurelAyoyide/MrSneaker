
export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: 'Lifestyle' | 'Basketball' | 'Limited' | 'Deadstock';
  sizes: string[];
  stockStatus: 'Available' | 'Limited' | 'Sold Out';
  description: string;
  sku: string;
}

export interface CartItem extends Sneaker {
  selectedSize: string;
  quantity: number;
}
