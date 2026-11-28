import { useEffect, useState } from 'react';

// NIC is sensitive, so it is deliberately not saved in the browser
export interface Rental {
  id: string;
  itemId: number;
  name: string;
  image: string;
  fullName: string;
  phone: string;
  startDate: string;
  endDate: string;
  days: number;
  total: number;
  advance: number;
  method: 'card' | 'bank';
}

const STORAGE_KEY = 'melodymart-rentals';

// Load saved rentals from the browser
const loadRentals = (): Rental[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const useRentals = () => {
  const [rentals, setRentals] = useState<Rental[]>(loadRentals);

  // Save whenever the list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rentals));
  }, [rentals]);

  const addRental = (rental: Omit<Rental, 'id'>) => {
    setRentals((prev) => [{ ...rental, id: `RENT-${Date.now()}` }, ...prev]);
  };

  const cancelRental = (id: string) => {
    setRentals((prev) => prev.filter((r) => r.id !== id));
  };

  return { rentals, addRental, cancelRental };
};

export type RentalsApi = ReturnType<typeof useRentals>;

export default useRentals;
