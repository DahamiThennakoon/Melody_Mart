import { Router } from 'express';
import { isValidObjectId } from 'mongoose';
import Rental from '../models/Rentals';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { isValidReceipt } from '../utils/receipt';

const router = Router();

// Prices are kept on the server, so users cannot change them
const items: Record<number, { name: string; pricePerWeek: number }> = {
  1: { name: 'Acoustic Guitar', pricePerWeek: 1500 },
  2: { name: 'Keyboard', pricePerWeek: 1800 },
  3: { name: 'Drum Set', pricePerWeek: 3000 },
};

// Create a rental booking
router.post('/', requireAuth, async (req, res) => {
  const { itemId, customerName, phone, nic, startDate, days, paymentMethod, receipt } = req.body ?? {};
  const item = items[itemId];
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' });
  const start = new Date(`${startDate}T00:00:00Z`);

  if (
    !item ||
    typeof customerName !== 'string' || !customerName.trim() ||
    typeof phone !== 'string' || !/^(0|\+94) ?\d{2} ?\d{3} ?\d{4}$/.test(phone) ||
    typeof nic !== 'string' || !/^(\d{9}[vVxX]|\d{12})$/.test(nic) ||
    typeof startDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(startDate) ||
    Number.isNaN(start.getTime()) || startDate < today ||
    !Number.isInteger(days) || days < 1 || days > 60 ||
    !['card', 'bank'].includes(paymentMethod)
  ) {
    res.status(400).json({ message: 'Please check the rental details' });
    return;
  }

  if (paymentMethod === 'bank' && !isValidReceipt(receipt)) {
    res.status(400).json({ message: 'Please attach a JPG, PNG or PDF receipt (max 5MB)' });
    return;
  }

  try {
    start.setUTCDate(start.getUTCDate() + days - 1);
    const endDate = start.toISOString().slice(0, 10);

    // Block dates that are already booked
    const clash = await Rental.exists({
      itemId,
      status: { $ne: 'cancelled' },
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    });
    if (clash) {
      res.status(409).json({ message: 'These dates are already booked' });
      return;
    }

    const totalRent = Math.ceil(item.pricePerWeek / 7) * days;
    const rental = await Rental.create({
      userId: res.locals.user.id,
      itemId,
      instrumentName: item.name,
      customerName,
      phone,
      nic,
      startDate,
      endDate,
      days,
      totalRent,
      advancePaid: Math.round(totalRent * 0.3),
      paymentMethod,
      receipt: paymentMethod === 'bank' ? receipt : undefined,
    });

    res.status(201).json({ id: rental.id, endDate, totalRent, status: rental.status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Booking failed' });
  }
});

// The logged-in user's own rentals (NIC is not sent back)
router.get('/mine', requireAuth, async (_req, res) => {
  try {
    const rentals = await Rental.find({ userId: res.locals.user.id }).select('-nic').sort({ createdAt: -1 });
    res.json(rentals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load rentals' });
  }
});

// Booked date ranges of one instrument (public: dates only, no personal details)
router.get('/booked/:itemId', async (req, res) => {
  const itemId = Number(req.params.itemId);
  if (!items[itemId]) {
    res.status(404).json({ message: 'Instrument not found' });
    return;
  }

  try {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' });
    const rentals = await Rental.find({ itemId, status: { $ne: 'cancelled' }, endDate: { $gte: today } })
      .sort({ startDate: 1 });
    res.json(rentals.map((r) => ({ start: r.startDate, end: r.endDate })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load booked dates' });
  }
});

// Cancel one of the logged-in user's own rentals
router.patch('/:id/cancel', requireAuth, async (req, res) => {
  const id = String(req.params.id);
  if (!isValidObjectId(id)) {
    res.status(404).json({ message: 'Rental not found' });
    return;
  }

  try {
    const rental = await Rental.findOneAndUpdate(
      { _id: id, userId: res.locals.user.id },
      { status: 'cancelled' }
    );
    if (!rental) {
      res.status(404).json({ message: 'Rental not found' });
      return;
    }
    res.json({ message: 'Rental cancelled' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not cancel the rental' });
  }
});

// All rentals, for admins only
router.get('/', requireAuth, requireAdmin, async (_req, res) => {
  try {
    res.json(await Rental.find().sort({ createdAt: -1 }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load rentals' });
  }
});

export default router;
