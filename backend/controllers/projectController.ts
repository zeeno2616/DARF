import { Request, Response } from 'express';
import supabase from '../services/supabase';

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
    // We will treat this as a transaction.
    // Supabase JS client doesn't have a traditional transaction block,
    // so we handle it by performing sequential operations and cleaning up if one fails.
    
    // 1. Insert the main project
    const { data: projectData, error: projectError } = await supabase
      .from('projects')
      .insert({
        title,
        description,
        funding_goal: fundingGoal,
        creator_id,
        status: 'active', // Default status for new projects
      })
      .select('id')
      .single();

    if (projectError || !projectData) {
      throw new Error(`Failed to create project: ${projectError?.message}`);
    }

    const newProjectId = projectData.id;

    // 2. Insert the milestones
    if (milestones.length > 0) {
      await insertMilestones(milestones, newProjectId);
    }

    // If everything is successful
    res.status(201).json({ message: 'Project and milestones created successfully', projectId: newProjectId });

  } catch (error: any) {
    // If any step fails, the catch block is executed.
    // It's good practice to also delete the project if milestone insertion fails.
    // Note: The 'projectData' might be null if the first insert fails.
    const createdProjectId = error.message.includes("projectData") ? null : error.message.split('projectId: ')[1];
    if (createdProjectId) {
      await supabase.from('projects').delete().eq('id', createdProjectId);
    }
    
    res.status(500).json({ error: error.message });
  }
};

