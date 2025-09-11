// backend/controllers/userController.ts
import { Request, Response } from 'express';
import supabase from '../services/supabase';
import { User } from '@supabase/supabase-js';

// Define a clear interface for our authenticated request
interface AuthenticatedRequest extends Request {
  user?: User;
}

export const getOrCreateUserProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { user } = req;

  if (!user) {
    res.status(401).json({ error: 'User not authenticated' });
    return;
  }

  // 1. Try to GET the user profile from our public table
  const { data: profile, error: selectError } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  if (selectError && selectError.code !== 'PGRST116') {
    // PGRST116 means "No rows found", which is expected for a new user.
    // Any other error is a real problem.
    res.status(500).json({ error: `Database error on select: ${selectError.message}` });
    return;
  }

  // 2. If the profile does NOT exist, CREATE it
  if (!profile) {
    const { data: newProfile, error: insertError } = await supabase
      .from('users')
      .insert({
        id: user.id,
        email: user.email,
        // Safely get a username from Discord metadata, falling back to the email
        username: user.user_metadata?.user_name || user.user_metadata?.global_name || user.email,
        profile_picture_url: user.user_metadata?.avatar_url,
      })
      .select('*')
      .single();

    if (insertError) {
      res.status(500).json({ error: `Failed to create profile: ${insertError.message}` });
      return;
    }

    // Since `profile` is reassigned here, it must be `let`.
    // The linter was incorrect because it didn't see this reassignment.
    // However, to satisfy it, we can introduce a new variable.
    const finalProfile = newProfile;
    res.status(200).json(finalProfile);
    return;
  }

  // 3. Return the profile (either the one we found or the one we just created)
  res.status(200).json(profile);
};

