import { Router, Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import Order from '../models/Order';
import Rental from '../models/Rentals';
import { requireAuth, requireAdmin } from '../middleware/auth';

const router = Router();

// Every route in this file is for admins only
router.use(requireAuth, requireAdmin);

router.get('/orders', async (_req, res) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load orders' });
  }
});

router.get('/rentals', async (_req, res) => {
  try {
    const rentals = await Rental.find().sort({ createdAt: -1 });
    // Only the last 4 characters of the NIC are sent
    res.json(rentals.map((r) => ({ ...r.toObject(), nic: `****${r.nic.slice(-4)}` })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load rentals' });
  }
});

// The receipt of one order or rental
const sendReceipt = async (req: Request, res: Response, find: (id: string) => PromiseLike<{ receipt?: string } | null>) => {
  const id = String(req.params.id);
  try {
    const record = isValidObjectId(id) ? await find(id) : null;
    if (!record?.receipt) {
      res.status(404).json({ message: 'No receipt was uploaded' });
      return;
    }
    res.json({ receipt: record.receipt });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load the receipt' });
  }
};

router.get('/orders/:id/receipt', (req, res) =>
  sendReceipt(req, res, (id) => Order.findById(id).select('+receipt'))
);

router.get('/rentals/:id/receipt', (req, res) =>
  sendReceipt(req, res, (id) => Rental.findById(id).select('+receipt'))
);

// Check the request. A cancelled record cannot be changed again,
// because its item or dates may already be taken by someone else
const readRequest = (req: Request, res: Response) => {
  const id = String(req.params.id);
  const status = req.body?.status;
  if (!isValidObjectId(id) || (status !== 'confirmed' && status !== 'cancelled')) {
    res.status(400).json({ message: 'Invalid request' });
    return null;
  }
  return { filter: { _id: id, status: { $ne: 'cancelled' as const } }, status: status as 'confirmed' | 'cancelled' };
};

router.patch('/orders/:id', async (req, res) => {
  const data = readRequest(req, res);
  if (!data) return;

  try {
    // Cancelling releases the sold items, so they can be bought again
    const update = data.status === 'cancelled' ? { status: data.status, soldKeys: [] } : { status: data.status };
    const order = await Order.findOneAndUpdate(data.filter, update);
    if (!order) {
      res.status(404).json({ message: 'Order not found or already cancelled' });
      return;
    }
    res.json({ message: 'Order updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update the order' });
  }
});

router.patch('/rentals/:id', async (req, res) => {
  const data = readRequest(req, res);
  if (!data) return;

  try {
    const rental = await Rental.findOneAndUpdate(data.filter, { status: data.status });
    if (!rental) {
      res.status(404).json({ message: 'Rental not found or already cancelled' });
      return;
    }
    res.json({ message: 'Rental updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update the rental' });
  }
});

export default router;
