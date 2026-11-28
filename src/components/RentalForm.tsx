import { useState } from 'react';
import { X, Calendar, User, Phone, CreditCard, ShieldCheck } from 'lucide-react';
import PaymentStep, { type PaymentMethod } from './PaymentStep';
import {bookedDates} from '../assets/assets'
import type { RentalsApi } from '../hooks/useRentals';

interface Instrument {
  id: number;
  name: string;
  pricePerWeek: number;
  image: string;
}

interface RentFormProps {
  instrument: Instrument | null;
  onClose: () => void;
  rentalsApi: RentalsApi;
}

const RentalForm = ({ instrument, onClose, rentalsApi }: RentFormProps) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nic, setNic] = useState('');
  const [startDate, setStartDate] = useState('');
  const [days, setDays] = useState(3);
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [method, setMethod] = useState<PaymentMethod>('card');

  if (!instrument) return null;

  //daily rental amout//
  const dailyRate = Math.ceil(instrument.pricePerWeek/7);
  const totalRent = dailyRate * days;
  const advanceAmount = Math.round(totalRent * 0.3); // 30% Advance
  const bookings = [
    ...(bookedDates[instrument.id] ?? []),
    ...rentalsApi.rentals
      .filter((r) => r.itemId === instrument.id)
      .map((r) => ({ start: r.startDate, end: r.endDate })),
  ];

  // return date: start date + days - 1 (Dec 5, 6, 7 = 3 days)
  let endDate = '';
  if (startDate) {
    const d = new Date(`${startDate}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days - 1);
    endDate = d.toISOString().slice(0, 10);
  }

  const isOverlap =
    startDate !== '' && bookings.some((b) => startDate <= b.end && endDate >= b.start);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isOverlap) return;
    setStep('payment');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        
        {/*Header*/}
        <div className="bg-[#13111c] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Rent Instrument</h3>
            <p className="text-xs text-purple-300">{instrument.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/*Success Message (after submission)*/}
        {step === 'success' ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <ShieldCheck className="w-9 h-9" />
            </div>
            <h4 className="text-xl font-bold text-gray-900">Rental Request Received!</h4>
            <p className="text-sm text-gray-600">
              Thank you, <span className="font-semibold text-gray-800">{fullName}</span>. Your rental request for{' '}
              <span className="font-semibold text-purple-600">{instrument.name}</span> ({days} days) has been received.
            </p>
            <div className="bg-purple-50 rounded-xl p-4 text-xs text-left space-y-1.5 text-gray-700">
              <p><strong>Start Date:</strong> {startDate}</p>
              <p><strong>NIC Number:</strong> ****{nic.slice(-4)}</p>
              <p><strong>Advance:</strong> Rs. {advanceAmount.toLocaleString()}</p>
              <p><strong>Payment:</strong> {method === 'bank' ? 'Receipt attached, pending verification' : 'Card (demo, not charged)'}</p>
            </div>
            <button
              onClick={onClose}
              className="mt-4 w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : step === 'payment' ? (
          <PaymentStep
            amount={advanceAmount}
            onBack={() => setStep('details')}
            onComplete={(selectedMethod) => {
              rentalsApi.addRental({
                itemId: instrument.id, name: instrument.name, image: instrument.image,
                fullName, phone, startDate, endDate, days,
                total: totalRent, advance: advanceAmount, method: selectedMethod,
              });
              setMethod(selectedMethod);
              setStep('success');
            }}
          />
        ) : (
          /* Rental Details Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-gray-800 max-h-[82vh] overflow-y-auto">
            
            {/*Selected Instrument Mini Summary*/}
            <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl border border-gray-100">
              <img src={instrument.image} alt={instrument.name} className="w-14 h-14 object-contain" />
              <div>
                <h4 className="text-sm font-bold text-gray-900">{instrument.name}</h4>
                <p className="text-xs text-purple-600 font-semibold">
                  Daily Rate: Rs. {dailyRate.toLocaleString()} / day
                </p>
              </div>
            </div>

            {/*Full Name*/}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/*Phone Number & NIC*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required pattern="(0|\+94) ?[0-9]{2} ?[0-9]{3} ?[0-9]{4}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07XXXXXXXX or +947XXXXXXXX"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">NIC Number</label>
                <div className="relative">
                  <CreditCard className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={nic}
                    onChange={(e) => setNic(e.target.value)}
                    placeholder="200012345678 / 981234567V"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/*Start Date & Duration (Days)*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Pickup / Start Date</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    required
                    value={startDate} min={new Date().toLocaleDateString('en-CA')}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Duration (Days): <span className="text-purple-600 font-bold">{days} Days</span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  required
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {endDate && <p className="text-xs text-gray-600">Return date: {endDate}</p>}

            {bookings.length > 0 && (
              <div className="bg-red-50 rounded-xl p-3 text-xs text-red-700">
                <p className="font-semibold">Already booked:</p>
                {bookings.map((b) => (
                  <p key={b.start}>{b.start} to {b.end}</p>
                ))}
              </div>
            )}

            {isOverlap && (
              <p className="text-xs font-semibold text-red-600">
                Selected dates are not available.
              </p>
            )}

            {/*Payment & Advance Summary Box*/}
            <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total Rental ({days} days)</span>
                <span className="font-semibold text-gray-900">Rs. {totalRent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-purple-700 font-bold border-t border-purple-200/70 pt-2">
                <span>Required Advance (30%)</span>
                <span>Rs. {advanceAmount.toLocaleString()}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                * Please bring your original NIC when collecting the instrument.
              </p>
            </div>

            {/*Submit Button*/}
            <button
              type="submit" disabled={isOverlap}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg transition cursor-pointer"
            >
              Conntinue to Payment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RentalForm
