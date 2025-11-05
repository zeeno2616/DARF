// backend/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import supabase from '../services/supabase';
import { User } from '@supabase/supabase-js';

interface AuthenticatedRequest extends Request {
  user?: User | null;
}

export const protect = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'No token provided' });
    return;
  }

  const token = authHeader.split(' ')[1];

  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error) {
    res.status(401).json({ error: `Invalid token: ${error.message}` });
    return;
  }

  req.user = user;
  next();
};
