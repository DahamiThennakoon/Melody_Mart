import mongoose, { Schema, Document } from 'mongoose';

export interface IRental extends Document {
  instrumentName: string;
  customerName: string;
  phone: string;
  nic: string;
  startDate: string;
  days: number;
  totalRent: number;
  advancePaid: number;
}

const rentalSchema = new Schema<IRental>(
  {
    instrumentName: { type: String, required: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    nic: { type: String, required: true },
    startDate: { type: String, required: true },
    days: { type: Number, required: true },
    totalRent: { type: Number, required: true },
    advancePaid: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IRental>('Rental', rentalSchema);
