import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/orders';

export interface Order {
  _id: string;
  items: { key: string; name: string; price: number; qty: number }[];
  total: number;
  address: string;
  city: string;
  paymentMethod: 'card' | 'bank';
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentStatus?: 'unpaid' | 'paid' | 'failed' | 'chargedback';
  createdAt: string;
}

export interface NewOrder {
  items: { key: string; qty: number }[];
  expectedTotal: number;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'card' | 'bank';
  receipt?: string;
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

export const placeOrder = (order: NewOrder, token: string): Promise<{ id: string; total: number }> =>
  request('', token, { method: 'POST', body: JSON.stringify(order) });

// Keys of items that are already sold
export const useSoldKeys = () => {
  const [soldKeys, setSoldKeys] = useState<string[]>([]);

  useEffect(() => {
    let ignore = false;
    request('/sold', null)
      .then((keys: string[]) => {
        if (!ignore) setSoldKeys(keys);
      })
      .catch(() => {}); // the server checks again when ordering
    return () => {
      ignore = true;
    };
  }, []);

  return soldKeys;
};

export const useMyOrders = (token: string | null) => {
  // "owner" remembers which login the list belongs to
  const [data, setData] = useState<{ owner: string | null; orders: Order[]; error: string }>({
    owner: null,
    orders: [],
    error: '',
  });

  useEffect(() => {
    if (!token) return;
    let ignore = false;
    request('/mine', token)
      .then((orders: Order[]) => {
        if (!ignore) setData({ owner: token, orders, error: '' });
      })
      .catch((err: Error) => {
        if (!ignore) setData({ owner: token, orders: [], error: err.message });
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  const isCurrent = token !== null && data.owner === token;

  return {
    orders: isCurrent ? data.orders : [],
    error: isCurrent ? data.error : '',
    loading: token !== null && !isCurrent,
  };
};
