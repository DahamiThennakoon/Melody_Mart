import { useEffect, useState } from 'react';

export interface CartProduct {
  key: string; // unique key, e.g. "inst-1", "buy-1", "deal-1"
  name: string;
  price: number;
  image: string;
  maxQty: number; // used instruments have only 1 unit
}

export interface CartItem extends CartProduct {
  qty: number;
}

const STORAGE_KEY = 'melodymart-cart';

// Load the saved cart from the browser
const loadCart = (): CartItem[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  // Save whenever the cart changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Add a new item, or increase its quantity up to the limit
  const addToCart = (product: CartProduct) => {
    setCart((prev) =>
      prev.some((c) => c.key === product.key)
        ? prev.map((c) =>
            c.key === product.key ? { ...c, qty: Math.min(c.qty + 1, c.maxQty) } : c
          )
        : [...prev, { ...product, qty: 1 }]
    );
  };

  // Change the quantity by +1 or -1 (stays between 1 and maxQty)
  const changeQty = (key: string, step: number) => {
    setCart((prev) =>
      prev.map((c) =>
        c.key === key ? { ...c, qty: Math.max(1, Math.min(c.qty + step, c.maxQty)) } : c
      )
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  };

  const clearCart = () => setCart([]);

  const getQty = (key: string) => cart.find((c) => c.key === key)?.qty ?? 0;

  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  return { cart, addToCart, changeQty, removeFromCart, clearCart, getQty, count, total };
};

export type CartApi = ReturnType<typeof useCart>;

export default useCart;
