import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/rentals';

export interface Rental {
  id: string;
  itemId: number;
  name: string;
  fullName: string;
  phone: string;
  startDate: string;
  endDate: string;
  days: number;
  total: number;
  advance: number;
  method: 'card' | 'bank';
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentStatus?: 'unpaid' | 'paid' | 'failed' | 'chargedback';
}

// What the form sends (the server calculates the prices)
export interface NewRental {
  itemId: number;
  customerName: string;
  phone: string;
  nic: string;
  startDate: string;
  days: number;
  paymentMethod: 'card' | 'bank';
  receipt?: string;
}

// How a rental looks when it comes from the database
interface ApiRental {
  _id: string;
  itemId: number;
  instrumentName: string;
  customerName: string;
  phone: string;
  startDate: string;
  endDate: string;
  days: number;
  totalRent: number;
  advancePaid: number;
  paymentMethod: 'card' | 'bank';
  status: Rental['status'];
  paymentStatus?: Rental['paymentStatus'];
}

const request = async (path: string, token: string | null, options: RequestInit = {}) => {
  let res: Response;
  try {
    res = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? 'Request failed');
  return body;
};

// Booked date ranges of one instrument (from all users)
export const fetchBooked = (itemId: number): Promise<{ start: string; end: string }[]> =>
  request(`/booked/${itemId}`, null);

const toRental = (r: ApiRental): Rental => ({
  id: r._id,
  itemId: r.itemId,
  name: r.instrumentName,
  fullName: r.customerName,
  phone: r.phone,
  startDate: r.startDate,
  endDate: r.endDate,
  days: r.days,
  total: r.totalRent,
  advance: r.advancePaid,
  method: r.paymentMethod,
  status: r.status,
  paymentStatus: r.paymentStatus,
});

const useRentals = (token: string | null) => {
  // "owner" remembers which login the list belongs to
  const [data, setData] = useState<{ owner: string | null; list: Rental[]; error: string }>({
    owner: null,
    list: [],
    error: '',
  });
  const [version, setVersion] = useState(0);

  // Remove the old browser-only rentals
  useEffect(() => {
    localStorage.removeItem('melodymart-rentals');
  }, []);

  // Load the user's rentals after login and after every change
  useEffect(() => {
    if (!token) return;
    let ignore = false;

    request('/mine', token)
      .then((list: ApiRental[]) => {
        const active = list.filter((r) => r.status !== 'cancelled').map(toRental);
        if (!ignore) setData({ owner: token, list: active, error: '' });
      })
      .catch((err: Error) => {
        if (!ignore) setData({ owner: token, list: [], error: err.message });
      });

    return () => {
      ignore = true;
    };
  }, [token, version]);

  const isCurrent = token !== null && data.owner === token;

  const addRental = async (rental: NewRental) => {
    const saved: { id: string } = await request('', token, { method: 'POST', body: JSON.stringify(rental) });
    setVersion((v) => v + 1);
    return saved.id;
  };

  const cancelRental = async (id: string) => {
    await request(`/${id}/cancel`, token, { method: 'PATCH' });
    setVersion((v) => v + 1);
  };

  return {
    rentals: isCurrent ? data.list : [],
    error: isCurrent ? data.error : '',
    loading: token !== null && !isCurrent,
    isLoggedIn: token !== null,
    token,
    reload: () => setVersion((v) => v + 1),
    addRental,
    cancelRental,
  };
};

export type RentalsApi = ReturnType<typeof useRentals>;

export default useRentals;
