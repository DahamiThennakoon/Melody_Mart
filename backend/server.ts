import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import Instrument from './models/Instruments';
import Rental from './models/Rentals';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/api/auth', authRoutes);

// MongoDB Connection
const mongoUri = process.env.MONGO_URI || '';
mongoose
  .connect(mongoUri)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

app.get('/', (req: Request, res: Response) => {
  res.send('Melody Mart TypeScript Backend is Working!');
});

// 3. GET ALL INSTRUMENTS / USER LISTINGS
app.get('/api/instruments', async (req: Request, res: Response) => {
  try {
    const items = await Instrument.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// 4. ADD NEW INSTRUMENT / BUY & SELL AD
app.post('/api/instruments', async (req: Request, res: Response) => {
  try {
    const newItem = await Instrument.create(req.body);
    res.status(201).json(newItem);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// 5. CREATE RENTAL BOOKING
app.post('/api/rentals', async (req: Request, res: Response) => {
  try {
    const rental = await Rental.create(req.body);
    res.status(201).json(rental);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// 6. GET ALL RENTALS
app.get('/api/rentals', async (req: Request, res: Response) => {
  try {
    const rentals = await Rental.find().sort({ createdAt: -1 });
    res.json(rentals);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
