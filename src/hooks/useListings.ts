import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/instruments';

export interface Listing {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string; // small base64 image
  condition: string;
  location: string;
}

// How a listing looks when it comes from the database
interface ApiListing extends Omit<Listing, 'id'> {
  _id: string;
  createdAt: string;
}

// The listed time is used as a number id, so "Newest" sorting keeps working
const toListing = ({ _id, createdAt, ...item }: ApiListing): Listing => ({
  ...item,
  id: new Date(createdAt).getTime(),
});

const request = async (url: string, options?: RequestInit) => {
  let res: Response;
  try {
    res = await fetch(url, options);
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? 'Request failed');
  return body;
};

// Shrink the photo before uploading, so it stays small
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

const useListings = (token: string | null) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load everyone's listings from the database
  useEffect(() => {
    let ignore = false;
    request(`${API}?listings=true`)
      .then((list: ApiListing[]) => {
        if (!ignore) setListings(list.map(toListing));
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const addListing = async (listing: Pick<Listing, 'name' | 'category' | 'price' | 'description' | 'image'>) => {
    const created: ApiListing = await request(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(listing),
    });
    setListings((prev) => [toListing(created), ...prev]);
  };

  return { listings, loading, error, addListing };
};

export default useListings;
