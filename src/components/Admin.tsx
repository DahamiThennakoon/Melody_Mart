import { useEffect, useState } from 'react';
import type { AuthUser } from '../hooks/useAuth';

const API = 'http://localhost:5000/api/admin';

type Tab = 'orders' | 'rentals';
type Status = 'pending' | 'confirmed' | 'cancelled';

interface AdminRecord {
  _id: string;
  status: Status;
  phone: string;
  paymentMethod: 'card' | 'bank';
  paymentStatus?: string;
  createdAt: string;
  // order fields
  fullName?: string;
  items?: { key: string; name: string; qty: number }[];
  total?: number;
  address?: string;
  city?: string;
  // rental fields
  customerName?: string;
  instrumentName?: string;
  nic?: string;
  startDate?: string;
  endDate?: string;
  totalRent?: number;
  advancePaid?: number;
}

interface AdminProps {
  token: string | null;
  user: AuthUser | null;
  setActivePage: (page: string) => void;
}

const badgeClass: Record<Status, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const request = async (path: string, token: string, options: RequestInit = {}) => {
  let res: Response;
  try {
    res = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? 'Request failed');
  return body;
};

const Admin = ({ token, user, setActivePage }: AdminProps) => {
  const [tab, setTab] = useState<Tab>('orders');
  const [version, setVersion] = useState(0);
  // "tab" remembers which list the records belong to
  const [data, setData] = useState<{ tab: Tab | null; records: AdminRecord[]; error: string }>({
    tab: null,
    records: [],
    error: '',
  });
  const isAdmin = user?.role === 'admin';
  const [receipt, setReceipt] = useState<string | null>(null);

  const viewReceipt = async (id: string) => {
    if (!token) return;
    try {
      const result: { receipt: string } = await request(`/${tab}/${id}/receipt`, token);
      setReceipt(result.receipt);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Could not load the receipt');
    }
  };

  useEffect(() => {
    if (!token || !isAdmin) return;
    let ignore = false;
    request(`/${tab}`, token)
      .then((records: AdminRecord[]) => {
        if (!ignore) setData({ tab, records, error: '' });
      })
      .catch((err: Error) => {
        if (!ignore) setData({ tab, records: [], error: err.message });
      });
    return () => {
      ignore = true;
    };
  }, [token, isAdmin, tab, version]);

  const changeStatus = async (id: string, status: Status) => {
    if (!token) return;
    if (status === 'cancelled' && !window.confirm('Cancel this record? This cannot be undone.')) return;
    try {
      await request(`/${tab}/${id}`, token, { method: 'PATCH', body: JSON.stringify({ status }) });
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Update failed');
    }
    setVersion((v) => v + 1); // reload the list
  };

  // The server also checks the role, this only hides the page
  if (!token || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] text-center py-20 space-y-4">
        <p className="text-sm text-gray-500">This page is for admins only.</p>
        <button
          onClick={() => setActivePage('Header')}
          className="bg-purple-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const loading = data.tab !== tab;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Admin <span className="text-purple-600">Dashboard</span>
        </h1>

        <div className="flex gap-3">
          {(['orders', 'rentals'] as const).map((name) => (
            <button
              key={name}
              onClick={() => setTab(name)}
              className={`px-6 py-2 rounded-full text-sm font-semibold capitalize cursor-pointer ${
                tab === name ? 'bg-purple-600 text-white' : 'bg-purple-100 text-gray-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : data.error ? (
          <p className="text-sm font-semibold text-red-600">{data.error}</p>
        ) : data.records.length === 0 ? (
          <p className="text-sm text-gray-500">No {tab} yet.</p>
        ) : (
          data.records.map((r) => (
            <div key={r._id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{r.customerName ?? r.fullName}</p>
                <span className={`text-xs font-semibold capitalize px-3 py-1 rounded-full ${badgeClass[r.status]}`}>
                  {r.status}
                </span>
              </div>
              <p className="text-gray-500">
                {new Date(r.createdAt).toLocaleDateString('en-CA')} • {r.phone} •{' '}
                {r.paymentMethod === 'bank' ? 'Bank transfer' : `Card: ${r.paymentStatus ?? 'unpaid'}`}
              </p>

              {tab === 'orders' ? (
                <>
                  <p>{r.items?.map((i) => `${i.name} × ${i.qty}`).join(', ')}</p>
                  <p>Deliver to: {r.address}, {r.city}</p>
                  <p className="font-bold text-purple-700">Total: Rs. {r.total?.toLocaleString()}</p>
                </>
              ) : (
                <>
                  <p>{r.instrumentName}: {r.startDate} to {r.endDate}</p>
                  <p>NIC: {r.nic}</p>
                  <p className="font-bold text-purple-700">
                    Total: Rs. {r.totalRent?.toLocaleString()} • Advance: Rs. {r.advancePaid?.toLocaleString()}
                  </p>
                </>
              )}

              {r.paymentMethod === 'bank' && (
                <button
                  onClick={() => viewReceipt(r._id)}
                  className="text-xs font-semibold text-purple-700 underline cursor-pointer"
                >
                  View Receipt
                </button>
              )}

              {r.status !== 'cancelled' && (
                <div className="flex gap-3 pt-2">
                  {r.status === 'pending' && (
                    <button
                      onClick={() => changeStatus(r._id, 'confirmed')}
                      className="text-xs font-semibold bg-green-600 text-white px-5 py-2 rounded-full cursor-pointer"
                    >
                      Confirm
                    </button>
                  )}
                  <button
                    onClick={() => changeStatus(r._id, 'cancelled')}
                    className="text-xs font-semibold text-red-600 border border-red-200 px-5 py-2 rounded-full cursor-pointer"
                  >
                    {r.status === 'pending' ? 'Reject' : 'Cancel'}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Receipt popup */}
      {receipt && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-lg w-full space-y-4 text-center">
            {receipt.startsWith('data:image/') ? (
              <img src={receipt} alt="Payment receipt" className="max-h-[65vh] mx-auto object-contain" />
            ) : (
              <a href={receipt} download="receipt.pdf" className="block text-sm font-semibold text-purple-700 underline">
                Download PDF receipt
              </a>
            )}
            <button
              onClick={() => setReceipt(null)}
              className="bg-purple-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
