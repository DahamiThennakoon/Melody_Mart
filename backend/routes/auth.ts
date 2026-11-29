import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

const router = Router();

// Create a login token that expires in 1 day
const createToken = (user: IUser) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is missing in .env');
  return jwt.sign({ id: String(user._id), role: user.role }, secret, { expiresIn: '1d' });
};

// Never send the password hash to the frontend
const publicUser = (user: IUser) => ({
  id: String(user._id),
  fullName: user.fullName,
  email: user.email,
  role: user.role,
});

router.post('/register', async (req, res) => {
  const { fullName, email, password } = req.body ?? {};

  if (typeof fullName !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ message: 'All fields are required' });
    return;
  }
  const name = fullName.trim();
  const mail = email.trim().toLowerCase();
  if (!name || !/^\S+@\S+\.\S+$/.test(mail) || password.length < 8) {
    res.status(400).json({ message: 'Enter a name, a valid email and a password of 8+ characters' });
    return;
  }

  try {
    if (await User.exists({ email: mail })) {
      res.status(409).json({ message: 'Email already registered' });
      return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName: name, email: mail, password: hashedPassword });
    res.status(201).json({ message: 'Account created successfully', user: publicUser(user) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    // Same message for both cases, so nobody can guess which emails exist
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }
    res.json({ message: 'Login successful', token: createToken(user), user: publicUser(user) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed' });
  }
});

export default router;