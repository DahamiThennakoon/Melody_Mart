import { Router } from 'express';
import { isValidObjectId } from 'mongoose';
import Instrument from '../models/Instruments';
import Order from '../models/Order';
import { requireAuth } from '../middleware/auth';

const router = Router();

const categories = ['Guitars', 'Keyboards', 'Drums & Percussion', 'Violins', 'Wind Instruments', 'Others'];

// Public list. Use ?listings=true to get only the items listed by users
router.get('/', async (req, res) => {
  try {
    const filter = req.query.listings === 'true' ? { isUserListing: true } : {};
    // owner is not sent to the public
    const instruments = await Instrument.find(filter).select('-owner').sort({ createdAt: -1 });
    res.json(instruments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load instruments' });
  }
});

// Orders refer to a user listing as "buy-<listed time>"
const soldKeyOf = (listing: unknown) => `buy-${(listing as { createdAt: Date }).createdAt.getTime()}`;

// Check the fields that a user is allowed to type
const isValidDetails = ({ name, category, price, description }: Record<string, unknown>) =>
  typeof name === 'string' && name.trim().length > 0 && name.length <= 100 &&
  typeof category === 'string' && categories.includes(category) &&
  typeof price === 'number' && Number.isFinite(price) && price >= 1 && price <= 10000000 &&
  typeof description === 'string' && description.trim().length > 0 && description.length <= 1000;

// The logged-in user's own listings
router.get('/mine', requireAuth, async (_req, res) => {
  try {
    const listings = await Instrument.find({ owner: res.locals.user.id, isUserListing: true })
      .select('-owner')
      .sort({ createdAt: -1 });
    const soldKeys: string[] = await Order.distinct('soldKeys');
    res.json(listings.map((l) => ({ ...l.toObject(), sold: soldKeys.includes(soldKeyOf(l)) })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load your listings' });
  }
});

// Find a listing that belongs to this user and is not sold yet
const findEditable = async (id: string, userId: string) => {
  if (!isValidObjectId(id)) return { status: 404, message: 'Listing not found' };
  const listing = await Instrument.findOne({ _id: id, owner: userId, isUserListing: true });
  if (!listing) return { status: 404, message: 'Listing not found' };
  if (await Order.exists({ soldKeys: soldKeyOf(listing) })) {
    return { status: 409, message: 'This item is already sold, so it cannot be changed' };
  }
  return { listing };
};

// Edit my listing
router.patch('/:id', requireAuth, async (req, res) => {
  const body = req.body ?? {};
  if (!isValidDetails(body)) {
    res.status(400).json({ message: 'Please check the listing details' });
    return;
  }

  try {
    const result = await findEditable(String(req.params.id), res.locals.user.id);
    if (!result.listing) {
      res.status(result.status).json({ message: result.message });
      return;
    }
    // Only these four fields can be changed
    result.listing.set({
      name: body.name.trim(),
      category: body.category,
      price: body.price,
      description: body.description.trim(),
    });
    await result.listing.save();
    res.json({ message: 'Listing updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update the listing' });
  }
});

// Delete my listing
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const result = await findEditable(String(req.params.id), res.locals.user.id);
    if (!result.listing) {
      res.status(result.status).json({ message: result.message });
      return;
    }
    await result.listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not delete the listing' });
  }
});

// List an instrument for sale (logged-in users only)
router.post('/', requireAuth, async (req, res) => {
  const { name, category, price, description, image } = req.body ?? {};

  if (
    !isValidDetails({ name, category, price, description }) ||
    typeof image !== 'string' || image.length > 1000000 ||
    !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(image)
  ) {
    res.status(400).json({ message: 'Please check the listing details' });
    return;
  }

  try {
    // Only these fields come from the user. The server decides the rest
    const created = await Instrument.create({
      owner: res.locals.user.id,
      name: name.trim(),
      category,
      price,
      description: description.trim(),
      image,
      condition: 'Pre-Owned',
      isUserListing: true,
    });
    const { owner, ...listing } = created.toObject();
    res.status(201).json(listing);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not save the listing' });
  }
});

export default router;
