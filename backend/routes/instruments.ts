import { Router } from 'express';
import Instrument from '../models/Instruments';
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

// List an instrument for sale (logged-in users only)
router.post('/', requireAuth, async (req, res) => {
  const { name, category, price, description, image } = req.body ?? {};

  if (
    typeof name !== 'string' || !name.trim() || name.length > 100 ||
    !categories.includes(category) ||
    typeof price !== 'number' || !Number.isFinite(price) || price < 1 || price > 10000000 ||
    typeof description !== 'string' || !description.trim() || description.length > 1000 ||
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
