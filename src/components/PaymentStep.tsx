import { useState } from 'react';
import { CreditCard, Landmark, ArrowLeft } from 'lucide-react';

export type PaymentMethod = 'card' | 'bank';

interface PaymentStepProps {
  amount: number;
  label?: string;
  onBack: () => void;
  onComplete: (method: PaymentMethod, receipt: File | null) => void;
}

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

const PaymentStep = ({ amount, label = 'Advance to pay', onBack, onComplete }: PaymentStepProps) => {
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [receipt, setReceipt] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setError('');
    setReceipt(null);
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type) || file.size > MAX_SIZE) {
      setError('JPG, PNG or PDF only (max 5MB).');
      e.target.value = '';
      return;
    }
    setReceipt(file);
  };

  const handlePay = () => {
    if (method === 'bank' && !receipt) {
      setError('Please attach your payment receipt.');
      return;
    }
    onComplete(method, method === 'bank' ? receipt : null);
  };

  const optionClass = (name: PaymentMethod) =>
    `flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition ${
      method === name ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600'
    }`;

  return (
    <div className="p-6 space-y-4 text-gray-800 max-h-[82vh] overflow-y-auto">
      <button type="button" onClick={onBack} className="flex items-center gap-1 text-xs font-semibold text-purple-700 cursor-pointer">
        <ArrowLeft className="w-4 h-4" /> Back to details
      </button>

      <div className="flex justify-between bg-purple-50 rounded-2xl p-4 text-sm font-bold text-purple-700">
        <span>{label}</span>
        <span>Rs. {amount.toLocaleString()}</span>
      </div>

      {/*payment method*/}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => { setMethod('card'); setError(''); }} className={optionClass('card')}>
          <CreditCard className="w-4 h-4" /> Card Payment
        </button>
        <button type="button" onClick={() => { setMethod('bank'); setReceipt(null); setError(''); }} className={optionClass('bank')}>
          <Landmark className="w-4 h-4" /> Online Transfer
        </button>
      </div>

      {method === 'card' ? (
        <p className="text-xs text-gray-600 bg-gray-50 rounded-xl p-4">
          PayHere test mode: no real money is charged. First confirm, then click Pay Now to enter test card details in the PayHere window.
        </p>
      ) : (
        <div className="space-y-3">
          <div className="bg-gray-50 rounded-xl p-4 text-xs text-gray-700 space-y-1">
            <p><strong>Bank:</strong> [Bank name]</p>
            <p><strong>Account Name:</strong> [Account name]</p>
            <p><strong>Account No:</strong> [Account number]</p>
          </div>
          <label className="block text-xs font-semibold text-gray-700">
            Attach Receipt (JPG, PNG, PDF)
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFile}
              className="mt-1 w-full border border-gray-200 rounded-xl p-2.5 text-sm font-normal"
            />
          </label>
        </div>
      )}

      {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handlePay}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-lg cursor-pointer"
      >
        {method === 'card' ? 'Confirm and Continue' : 'Submit Receipt'}
      </button>
    </div>
  );
};

export default PaymentStep;
