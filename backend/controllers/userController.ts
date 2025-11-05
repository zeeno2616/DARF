// backend/controllers/userController.ts
import { Request, Response } from 'express';
import supabase from '../services/supabase';
import { User } from '@supabase/supabase-js';

interface AuthenticatedRequest extends Request {
  user?: User;
}

export const getOrCreateUserProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { user } = req;

  if (!user) {
    res.status(401).json({ error: 'User not authenticated' });
    return;
  }

  const { data: profile, error: selectError } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  if (selectError && selectError.code !== 'PGRST116') {
    res.status(500).json({ error: `Database error on select: ${selectError.message}` });
    return;
  }

  if (!profile) {
    const { data: newProfile, error: insertError } = await supabase
      .from('users')
      .insert({
        id: user.id,
        email: user.email,
        username: user.user_metadata?.user_name || user.user_metadata?.global_name || user.email,
        profile_picture_url: user.user_metadata?.avatar_url,
      })
      .select('*')
      .single();

    if (insertError) {
      res.status(500).json({ error: `Failed to create profile: ${insertError.message}` });
      return;
    }

    const finalProfile = newProfile;
    res.status(200).json(finalProfile);
    return;
  }

  res.status(200).json(profile);
};

