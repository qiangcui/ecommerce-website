
export interface Product {
  id: number;
  /** URL slug for routing (Clover id when from API) */
  slug?: string;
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
  /** Unique id for cart operations (used for booking items that may share product id) */
  cartItemId?: string;
  /** Booking metadata (for lessons, tickets, rentals) */
  bookingDate?: string;
  bookingTimeSlot?: string;
  bookingType?: 'lessons' | 'tickets' | 'rentals';
}

export interface User {
  email: string;
  name: string;
  /** Last name (from profile) */
  last_name?: string | null;
  phone?: string | null;
  address?: string | null;
  role: 'admin' | 'customer' | 'merchant';
}

export type BookingType = 'lessons' | 'tickets' | 'rentals';
