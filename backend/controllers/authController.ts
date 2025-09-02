import { Request, Response } from 'express';
import supabase from '../services/supabase';

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error){
    res.status(400).json({ error: error.message });
    return;
  }

  res.json(data);
};
