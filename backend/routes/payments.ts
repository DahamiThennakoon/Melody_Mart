import { Router, urlencoded } from 'express';
import crypto from 'crypto';
import { isValidObjectId } from 'mongoose';
import Order from '../models/Order';
import Rental from '../models/Rentals';
import User from '../models/User';
import { requireAuth } from '../middleware/auth';

const router = Router();

const md5 = (text: string) => crypto.createHash('md5').update(text).digest('hex').toUpperCase();

// Read inside a function, because .env is loaded after the imports
const getConfig = () => ({
  merchantId: process.env.PAYHERE_MERCHANT_ID,
  secret: process.env.PAYHERE_MERCHANT_SECRET,
  publicUrl: process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5000}`,
});

// Prepare a PayHere payment for one of the user's own orders or rentals
router.post('/start', requireAuth, async (req, res) => {
  const { merchantId, secret, publicUrl } = getConfig();
  if (!merchantId || !secret) {
    res.status(503).json({ message: 'Card payments are not set up yet' });
    return;
  }

  const { type, id } = req.body ?? {};
  if ((type !== 'order' && type !== 'rental') || typeof id !== 'string' || !isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid payment request' });
    return;
  }

  try {
    const mine = { _id: id, userId: res.locals.user.id };
    const order = type === 'order' ? await Order.findOne(mine) : null;
    const rental = type === 'rental' ? await Rental.findOne(mine) : null;
    const record = order ?? rental;

    if (!record) {
      res.status(404).json({ message: 'Nothing to pay for' });
      return;
    }
    if (record.paymentMethod !== 'card' || record.status === 'cancelled' || record.paymentStatus === 'paid') {
      res.status(409).json({ message: 'This cannot be paid by card' });
      return;
    }

    const user = await User.findById(res.locals.user.id);
    if (!user) {
      res.status(401).json({ message: 'Please log in' });
      return;
    }

    // The amount always comes from the database, never from the browser
    const amount = (order ? order.total : rental!.advancePaid).toFixed(2);
    const orderId = `${type}-${id}`;
    const currency = 'LKR';
    const [firstName, ...rest] = (order ? order.fullName : rental!.customerName).trim().split(/\s+/);

    res.json({
      sandbox: true, // test mode: no real money
      merchant_id: merchantId,
      notify_url: `${publicUrl}/api/payments/notify`,
      order_id: orderId,
      items: order ? 'Melody Mart order' : `Rental advance: ${rental!.instrumentName}`,
      amount,
      currency,
      hash: md5(merchantId + orderId + amount + currency + md5(secret)),
      first_name: firstName,
      last_name: rest.join(' ') || '-',
      email: user.email,
      phone: record.phone,
      address: order ? order.address : 'Store pickup',
      city: order ? order.city : 'Colombo',
      country: 'Sri Lanka',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not start the payment' });
  }
});

// PayHere calls this from its own server. Only this route can mark something as paid
router.post('/notify', urlencoded({ extended: false }), async (req, res) => {
  const { merchantId, secret } = getConfig();
  const { merchant_id, order_id, payhere_amount, payhere_currency, status_code, md5sig } = req.body ?? {};

  const fields = [merchant_id, order_id, payhere_amount, payhere_currency, status_code, md5sig];
  if (!merchantId || !secret || fields.some((f) => typeof f !== 'string')) {
    res.sendStatus(400);
    return;
  }

  // Check the signature, so nobody else can send a fake "success"
  const expected = md5(merchant_id + order_id + payhere_amount + payhere_currency + status_code + md5(secret));
  if (merchant_id !== merchantId || md5sig !== expected) {
    res.sendStatus(400);
    return;
  }

  const [type, id] = String(order_id).split('-');
  if ((type !== 'order' && type !== 'rental') || !isValidObjectId(id)) {
    res.sendStatus(400);
    return;
  }

  try {
    const order = type === 'order' ? await Order.findById(id) : null;
    const rental = type === 'rental' ? await Rental.findById(id) : null;
    const record = order ?? rental;
    const amount = order ? order.total : rental?.advancePaid;

    if (!record || payhere_currency !== 'LKR' || Number(payhere_amount) !== amount) {
      res.sendStatus(400);
      return;
    }

    if (status_code === '2') record.paymentStatus = 'paid';
    else if (status_code === '-3') record.paymentStatus = 'chargedback';
    else if ((status_code === '-1' || status_code === '-2') && record.paymentStatus !== 'paid') {
      record.paymentStatus = 'failed';
    }
    await record.save();
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

export default router;
