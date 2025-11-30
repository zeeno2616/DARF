import { Request, Response } from 'express';
import supabase from '../services/supabase';
import { ethers } from 'ethers';

// Helper function to insert milestones for a given project ID
const insertMilestones = async (milestones: any[], project_id: string) => {
  const milestoneData = milestones.map((milestone, index) => ({
    project_id,
    title: milestone.title,
    description: milestone.description,
    due_date: milestone.date,
    sequence: index + 1, // Add sequence number
  }));

  const { error } = await supabase.from('milestones').insert(milestoneData);

  if (error) {
    // If there's an error, we throw it to be caught by the transaction handler
    throw new Error(`Failed to insert milestones: ${error.message}`);
  }
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  const { title, description, fundingGoal, milestones, creator_id } = req.body;

  // Validate incoming data
  if (!title || !fundingGoal || !milestones || !creator_id) {
    res.status(400).json({ error: 'Missing required fields: title, fundingGoal, milestones, creator_id' });
    return;
  }

  try {
    // 1. Generate a new Ethereum wallet for the project
    const wallet = ethers.Wallet.createRandom();
    const wallet_address = wallet.address;
    const wallet_private_key = wallet.privateKey; // IMPORTANT: Secure this in a real app

    // 2. Insert the main project with wallet details
    const { data: projectData, error: projectError } = await supabase
      .from('projects')
      .insert({
        title,
        description,
        funding_goal: fundingGoal,
        creator_id,
        status: 'active', // Default status for new projects
        wallet_address,
        wallet_private_key,
      })
      .select('id')
      .single();

    if (projectError || !projectData) {
      throw new Error(`Failed to create project: ${projectError?.message}`);
    }

    const newProjectId = projectData.id;

    // 3. Insert the milestones
    if (milestones.length > 0) {
      await insertMilestones(milestones, newProjectId);
    }

    // If everything is successful, return the created project data (including the public wallet address)
    res.status(201).json({ 
      message: 'Project created successfully', 
      projectId: newProjectId,
      walletAddress: wallet_address 
    });

  } catch (error: any) {
    // Basic error handling. A more robust implementation would clean up orphaned projects.
    res.status(500).json({ error: error.message });
  }
};

