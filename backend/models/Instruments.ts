import mongoose, { Schema, Document } from 'mongoose';

export interface IInstrument extends Document {
  name: string;
  category: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  description?: string;
  condition: string;
  location: string;
  popular: boolean;
  isUserListing: boolean;
}

const instrumentSchema = new Schema<IInstrument>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: null },
    image: { type: String, required: true },
    description: { type: String, default: '' },
    condition: { type: String, default: 'Brand New' },
    location: { type: String, default: 'Sri Lanka' },
    popular: { type: Boolean, default: false },
    isUserListing: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IInstrument>('Instrument', instrumentSchema);
