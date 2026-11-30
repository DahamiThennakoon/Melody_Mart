import { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

// Allow only requests that carry a valid login token
export const requireAuth: RequestHandler = (req, res, next) => {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  const secret = process.env.JWT_SECRET;

  if (type !== 'Bearer' || !token || !secret) {
    res.status(401).json({ message: 'Please log in' });
    return;
  }

  try {
    res.locals.user = jwt.verify(token, secret); // { id, role }
    next();
  } catch {
    res.status(401).json({ message: 'Session expired. Please log in again' });
  }
};

// Allow only admins (use after requireAuth)
export const requireAdmin: RequestHandler = (_req, res, next) => {
  if (res.locals.user?.role !== 'admin') {
    res.status(403).json({ message: 'Admins only' });
    return;
  }
  next();
};