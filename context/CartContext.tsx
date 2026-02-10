import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  addBookingToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeFromCart: (productIdOrCartItemId: number | string) => void;
  updateQuantity: (productIdOrCartItemId: number | string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children?: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const productKey = (p: Product) => p.slug ?? String(p.id);
  const matchesProduct = (item: CartItem, p: Product) =>
    !item.cartItemId && (item.slug || p.slug ? productKey(item) === productKey(p) : item.id === p.id);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => matchesProduct(item, product));
      if (existing) {
        return prev.map(item =>
          matchesProduct(item, product) ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const addBookingToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    const cartItem: CartItem = {
      ...item,
      quantity: item.quantity ?? 1,
      cartItemId: item.cartItemId ?? `booking-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };
    setCart(prev => [...prev, cartItem]);
  };

  const removeFromCart = (productIdOrCartItemId: number | string) => {
    setCart(prev => prev.filter(item => {
      if (typeof productIdOrCartItemId === 'string') return item.cartItemId !== productIdOrCartItemId;
      return item.cartItemId ? true : item.id !== productIdOrCartItemId;
    }));
  };

  const updateQuantity = (productIdOrCartItemId: number | string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev =>
      prev.map(item => {
        const matches = typeof productIdOrCartItemId === 'string'
          ? item.cartItemId === productIdOrCartItemId
          : !item.cartItemId && item.id === productIdOrCartItemId;
        return matches ? { ...item, quantity } : item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, addBookingToCart, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};