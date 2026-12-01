import { useEffect, useState } from 'react';
import { Tag } from 'lucide-react';

const API = 'http://localhost:5000/api/instruments';

const categories = ['Guitars', 'Keyboards', 'Drums & Percussion', 'Violins', 'Wind Instruments', 'Others'];

const inputClass =
  'w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500';
const buttonClass =
  'bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer disabled:opacity-50';

interface MyListing {
  _id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  sold: boolean;
}

interface MyListingsProps {
  token: string | null;
  setActivePage: (page: string) => void;
}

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

const MyListings = ({ token, setActivePage }: MyListingsProps) => {
  // "owner" remembers which login the list belongs to
  const [data, setData] = useState<{ owner: string | null; listings: MyListing[]; error: string }>({
    owner: null,
    listings: [],
    error: '',
  });
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState<{ id: string; name: string; category: string; price: string; description: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    let ignore = false;
    request('/mine', token)
      .then((listings: MyListing[]) => {
        if (!ignore) setData({ owner: token, listings, error: '' });
      })
      .catch((err: Error) => {
        if (!ignore) setData({ owner: token, listings: [], error: err.message });
      });
    return () => {
      ignore = true;
    };
  }, [token, version]);

  // Send a change to the server, then reload the list
  const send = async (id: string, options: RequestInit) => {
    if (!token) return;
    setSaving(true);
    try {
      await request(`/${id}`, token, options);
      setEditing(null);
      setVersion((v) => v + 1);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setSaving(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const { id, price, ...details } = editing;
    send(id, { method: 'PATCH', body: JSON.stringify({ ...details, price: Number(price) }) });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this listing? This cannot be undone.')) send(id, { method: 'DELETE' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (editing) setEditing({ ...editing, [e.target.name]: e.target.value });
  };

  const loading = data.owner !== token;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          My <span className="text-purple-600">Listings</span>
        </h1>

        {!token ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-sm text-gray-500">Please log in to see your listings.</p>
            <button onClick={() => setActivePage('Login')} className={buttonClass}>Log In</button>
          </div>
        ) : loading ? (
          <p className="text-center py-20 text-sm text-gray-500">Loading your listings...</p>
        ) : data.error ? (
          <p className="text-center py-20 text-sm font-semibold text-red-600">{data.error}</p>
        ) : data.listings.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <Tag className="w-12 h-12 mx-auto text-purple-300" />
            <p className="text-sm text-gray-500">You have not listed any instruments yet.</p>
            <button onClick={() => setActivePage('BuySell')} className={buttonClass}>Start Selling</button>
          </div>
        ) : (
          <div className="space-y-4">
            {data.listings.map((item) => (
              <div key={item._id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col sm:flex-row gap-5">
                <img src={item.image} alt={item.name} className="w-28 h-28 object-contain self-center" />

                {editing?.id === item._id ? (
                  // Edit form
                  <form onSubmit={handleSave} className="flex-1 space-y-3">
                    <input name="name" required maxLength={100} value={editing.name} onChange={handleChange} aria-label="Name" className={inputClass} />
                    <select name="category" required value={editing.category} onChange={handleChange} aria-label="Category" className={inputClass}>
                      {categories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <input name="price" type="number" required min={1} max={10000000} value={editing.price} onChange={handleChange} aria-label="Price" className={inputClass} />
                    <textarea name="description" required maxLength={1000} rows={3} value={editing.description} onChange={handleChange} aria-label="Description" className={inputClass} />
                    <div className="flex gap-3">
                      <button type="submit" disabled={saving} className={buttonClass}>
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                      <button type="button" onClick={() => setEditing(null)} className="text-sm font-semibold text-gray-600 px-4 cursor-pointer">
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-lg font-bold">{item.name}</h2>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${item.sold ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {item.sold ? 'Sold' : 'Available'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                    <p className="text-sm font-bold text-purple-700 mt-1">Rs. {item.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1 break-words">{item.description}</p>
                    {!item.sold && (
                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => setEditing({ id: item._id, name: item.name, category: item.category, price: String(item.price), description: item.description })}
                          className="text-xs font-semibold text-purple-700 border border-purple-600 hover:bg-purple-50 px-5 py-2 rounded-full cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          disabled={saving}
                          className="text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 px-5 py-2 rounded-full cursor-pointer disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListings;
