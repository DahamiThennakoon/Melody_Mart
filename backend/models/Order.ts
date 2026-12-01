import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IOrder extends Document {
  userId: Types.ObjectId;
  items: { key: string; name: string; price: number; qty: number }[];
  soldKeys: string[]; // single-unit items (buy-...) taken by this order
  total: number;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'card' | 'bank';
  receipt?: string; // bank transfer receipt
  paymentStatus: 'unpaid' | 'paid' | 'failed' | 'chargedback'; // card payments only
  status: 'pending' | 'confirmed' | 'cancelled';
}

const orderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        _id: false,
        key: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true },
      },
    ],
    soldKeys: [String],
    total: { type: Number, required: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    paymentMethod: { type: String, enum: ['card', 'bank'], required: true },
    receipt: { type: String, select: false }, // large and private, so not loaded by default
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    paymentStatus: { type: String, enum: ['unpaid', 'paid', 'failed', 'chargedback'], default: 'unpaid' },
  },
  { timestamps: true }
);

// The database itself stops the same used item being sold twice
orderSchema.index(
  { soldKeys: 1 },
  { unique: true, partialFilterExpression: { 'soldKeys.0': { $exists: true } } }
);

export default mongoose.model<IOrder>('Order', orderSchema);
