import { Request, Response } from 'express';
import supabase from '../services/supabase';

export const submitProposal = async (req: Request, res: Response): Promise<void> => {
  const { project_id, title, description } = req.body;

  const { data, error } = await supabase
    .from('proposals')
    .insert([{ project_id, title, description }])
    .select();

  if (error){
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json(data);
};
