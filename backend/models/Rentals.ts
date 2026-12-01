import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IRental extends Document {
  userId: Types.ObjectId;
  itemId: number;
  instrumentName: string;
  customerName: string;
  phone: string;
  nic: string;
  startDate: string;
  endDate: string;
  days: number;
  totalRent: number;
  advancePaid: number; // advance amount that is due
  paymentMethod: 'card' | 'bank';
  receipt?: string; // bank transfer receipt
  paymentStatus: 'unpaid' | 'paid' | 'failed' | 'chargedback'; // card payments only
  status: 'pending' | 'confirmed' | 'cancelled';
}

const rentalSchema = new Schema<IRental>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    itemId: { type: Number, required: true },
    instrumentName: { type: String, required: true },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    nic: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    days: { type: Number, required: true },
    totalRent: { type: Number, required: true },
    advancePaid: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['card', 'bank'], required: true },
    receipt: { type: String, select: false }, // large and private, so not loaded by default
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    paymentStatus: { type: String, enum: ['unpaid', 'paid', 'failed', 'chargedback'], default: 'unpaid' },
  },
  { timestamps: true }
);

export default mongoose.model<IRental>('Rental', rentalSchema);
