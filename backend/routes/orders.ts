import { Router } from 'express';
import Order from '../models/Order';
import Instrument from '../models/Instruments';
import { requireAuth } from '../middleware/auth';
import { isValidReceipt } from '../utils/receipt';

const router = Router();

// Prices of the demo items. Keep these the same as the frontend data files
const catalog: Record<string, { name: string; price: number }> = {
  'inst-1': { name: 'Yamaha Acoustic Guitar', price: 45000 },
  'inst-2': { name: 'Casio CT-S300 Keyboard', price: 38000 },
  'inst-3': { name: 'Roland TD-07KV Drums', price: 315000 },
  'inst-4': { name: 'Yamaha Violin V5', price: 75000 },
  'buy-1': { name: 'Yamaha Alto Saxophone', price: 110000 },
  'buy-2': { name: 'Stentor Violin', price: 95000 },
  'buy-3': { name: 'Yamaha PSR-E373', price: 68000 },
  'buy-4': { name: 'Fender Stratocaster', price: 120000 },
  'deal-1': { name: 'Yamaha Acoustic Guitar', price: 40000 },
  'deal-2': { name: 'Casio CT-S300 Keyboard', price: 32300 },
  'deal-3': { name: 'Roland TD-07KV Drums', price: 236000 },
};

// Find the real name and price of a cart item
const findItem = async (key: string) => {
  if (Object.hasOwn(catalog, key)) return { ...catalog[key], owner: '' };

  // Items listed by users use "buy-<listed time>"
  const match = /^buy-(\d{10,15})$/.exec(key);
  if (!match) return null;
  const listing = await Instrument.findOne({ isUserListing: true, createdAt: new Date(Number(match[1])) });
  if (!listing) return null;
  return { name: listing.name, price: listing.price, owner: String(listing.owner) };
};

const isText = (value: unknown, max: number): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= max;

// Place an order (logged-in users only)
router.post('/', requireAuth, async (req, res) => {
  const { items, fullName, phone, address, city, paymentMethod, receipt, expectedTotal } = req.body ?? {};

  const validItems =
    Array.isArray(items) && items.length > 0 && items.length <= 50 &&
    items.every(
      (i) =>
        typeof i?.key === 'string' && Number.isInteger(i.qty) && i.qty >= 1 &&
        i.qty <= (i.key.startsWith('buy-') ? 1 : 10)
    ) &&
    new Set(items.map((i) => i.key)).size === items.length;

  if (
    !validItems ||
    !isText(fullName, 100) || !isText(address, 200) || !isText(city, 100) ||
    typeof phone !== 'string' || !/^(0|\+94) ?\d{2} ?\d{3} ?\d{4}$/.test(phone) ||
    !['card', 'bank'].includes(paymentMethod)
  ) {
    res.status(400).json({ message: 'Please check the order details' });
    return;
  }

  if (paymentMethod === 'bank' && !isValidReceipt(receipt)) {
    res.status(400).json({ message: 'Please attach a JPG, PNG or PDF receipt (max 5MB)' });
    return;
  }

  try {
    const orderItems: { key: string; name: string; price: number; qty: number }[] = [];
    for (const { key, qty } of items as { key: string; qty: number }[]) {
      const item = await findItem(key);
      if (!item) {
        res.status(400).json({ message: 'An item in your cart is no longer available' });
        return;
      }
      if (item.owner === res.locals.user.id) {
        res.status(400).json({ message: `You cannot buy your own listing: ${item.name}` });
        return;
      }
      if (key.startsWith('buy-') && (await Order.exists({ soldKeys: key }))) {
        res.status(409).json({ message: `Already sold: ${item.name}. Please remove it from your cart` });
        return;
      }
      orderItems.push({ key, name: item.name, price: item.price, qty });
    }

    // The total is calculated here, never taken from the browser
    const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (total !== expectedTotal) {
      res.status(409).json({ message: 'Prices have changed. Please remove the items and add them again' });
      return;
    }

    const order = await Order.create({
      userId: res.locals.user.id,
      items: orderItems,
      soldKeys: orderItems.filter((i) => i.key.startsWith('buy-')).map((i) => i.key),
      total,
      fullName: fullName.trim(),
      phone,
      address: address.trim(),
      city: city.trim(),
      paymentMethod,
      receipt: paymentMethod === 'bank' ? receipt : undefined,
    });

    res.status(201).json({ id: order.id, total, status: order.status });
  } catch (error) {
    // 11000 = duplicate key: someone bought the item a moment earlier
    if ((error as { code?: number }).code === 11000) {
      res.status(409).json({ message: 'An item in your cart was just sold' });
      return;
    }
    console.error(error);
    res.status(500).json({ message: 'Order failed' });
  }
});

// Keys of sold items (public: no personal details)
router.get('/sold', async (_req, res) => {
  try {
    res.json(await Order.distinct('soldKeys'));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load sold items' });
  }
});

// The logged-in user's own orders
router.get('/mine', requireAuth, async (_req, res) => {
  try {
    res.json(await Order.find({ userId: res.locals.user.id }).sort({ createdAt: -1 }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load orders' });
  }
});

export default router;
