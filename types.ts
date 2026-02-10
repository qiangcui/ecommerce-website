
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  email: string;
  name: string;
  role: 'customer' | 'merchant';
}

export type BookingType = 'lessons' | 'tickets' | 'rentals';
