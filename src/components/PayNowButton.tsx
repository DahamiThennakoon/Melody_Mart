import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import payWithPayHere, { type PaymentType } from '../hooks/payhere';

interface PayNowButtonProps {
  type: PaymentType;
  id: string;
  token: string | null;
}

const PayNowButton = ({ type, id, token }: PayNowButtonProps) => {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState('');

  const handlePay = async () => {
    if (!token) return;
    setBusy(true);
    setMessage('');
    try {
      const result = await payWithPayHere(type, id, token);
      if (result === 'completed') {
        // The server is told by PayHere. The browser cannot mark it as paid
        setDone(true);
        setMessage('Payment submitted. The status changes after PayHere confirms it.');
      } else {
        setMessage('Payment window closed. You can try again.');
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Payment failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      {!done && (
        <button
          type="button"
          onClick={handlePay}
          disabled={busy}
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer disabled:opacity-50"
        >
          <CreditCard className="w-4 h-4" /> {busy ? 'Opening PayHere...' : 'Pay Now (PayHere Test)'}
        </button>
      )}
      {message && <p className="text-xs font-semibold text-purple-700">{message}</p>}
    </div>
  );
};

export default PayNowButton;
