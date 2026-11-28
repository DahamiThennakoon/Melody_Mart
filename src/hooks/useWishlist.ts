import { useEffect, useState } from 'react';

export interface WishlistItem {
  key: string; // unique key, e.g. "inst-1", "buy-1", "deal-1"
  name: string;
  price: number;
  image: string;
}

const STORAGE_KEY = 'melodymart-wishlist';

// Load the saved wishlist from the browser
const loadWishlist = (): WishlistItem[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const useWishlist = () => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(loadWishlist);

  // Save whenever the wishlist changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  // Add the item if it is missing, otherwise remove it
  const toggleWishlist = (item: WishlistItem) => {
    setWishlist((prev) =>
      prev.some((w) => w.key === item.key)
        ? prev.filter((w) => w.key !== item.key)
        : [...prev, item]
    );
  };

  const isLiked = (key: string) => wishlist.some((w) => w.key === key);

  return { wishlist, toggleWishlist, isLiked };
};

export type WishlistApi = ReturnType<typeof useWishlist>;

export default useWishlist;
