// backend/controllers/userController.ts
import { Request, Response } from 'express';
import supabase from '../services/supabase';
import { User } from '@supabase/supabase-js';

interface AuthenticatedRequest extends Request {
  user?: User;
}

// The controller's only job is to GET the profile.
// The database function handles the CREATION.
export const getUserProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { user } = req;

  if (!user) {
    res.status(401).json({ error: 'User not authenticated' });
    return;
  }

  const { data: profile, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      res.status(404).json({ error: 'Profile not found. The creation might be pending.' });
      return;
    }
    res.status(500).json({ error: `Database error: ${error.message}` });
    return;
  }

  res.status(200).json(profile);
};