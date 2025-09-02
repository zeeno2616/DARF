import { Request, Response } from 'express';
import supabase from '../services/supabase';

export const createProject = async (req: Request, res: Response): Promise<void> => {
  const { title, description, creator_id } = req.body;

  const { data, error } = await supabase
    .from('projects')
    .insert([{ title, description, creator_id }])
    .select();

  if (error){
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json(data);
};
