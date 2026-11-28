import { useEffect, useState } from 'react';

export interface Listing {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string; // small base64 image, so it survives a page refresh
}

const STORAGE_KEY = 'melodymart-listings';

// Load saved listings from the browser
const loadListings = (): Listing[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

// Shrink the photo before saving, because browser storage is small
export const resizeImage = async (file: File, maxSize = 500): Promise<string> => {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported');
  ctx.fillStyle = '#ffffff'; // white background for transparent images
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
};

const useListings = () => {
  const [listings, setListings] = useState<Listing[]>(loadListings);

  // Save whenever the listings change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
    } catch {
      console.warn('Browser storage is full, listings were not saved.');
    }
  }, [listings]);

  const addListing = (listing: Omit<Listing, 'id'>) => {
    // Date.now() is always larger than older ids, so "Newest" shows it first
    setListings((prev) => [{ ...listing, id: Date.now() }, ...prev]);
  };

  return { listings, addListing };
};

export default useListings;
