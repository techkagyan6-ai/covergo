"use client";

import type { CartItem } from "@/lib/types";
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'id' | 'quantity'>, quantity: number) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const MAX_QUANTITY = 200;

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setCartTotal(total);
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    setItemCount(count);
  }, [cartItems]);

  const addToCart = (product: Omit<CartItem, 'id' | 'quantity'>, quantity: number) => {
    const id = `${product.productId}-${product.variant}-${product.model}`;
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === id);
      if (existingItem) {
        const newQuantity = Math.min(existingItem.quantity + quantity, MAX_QUANTITY);
        return prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item);
      }
      return [...prev, { ...product, id, quantity }];
    });
  };
  
  const updateQuantity = (itemId: string, newQuantity: number) => {
      setCartItems(prev => 
          prev
              .map(item => item.id === itemId ? {...item, quantity: Math.max(1, Math.min(newQuantity, MAX_QUANTITY))} : item)
              .filter(item => item.quantity > 0)
      );
  }

  const removeFromCart = (itemId: string) => {
      setCartItems(prev => prev.filter(item => item.id !== itemId));
  }
  
  const clearCart = () => {
      setCartItems([]);
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
