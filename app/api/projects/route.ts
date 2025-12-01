// app/api/projects/route.ts
import { type NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { ethers } from 'ethers';
import { SupabaseClient } from '@supabase/supabase-js';

// Define a type for the milestone for better type safety
interface Milestone {
  title: string;
  description: string;
  date: string; // Assuming date is a string in ISO format
}

// Helper function to insert milestones with proper types
const insertMilestones = async (supabase: SupabaseClient, milestones: Milestone[], project_id: string) => {
  const milestoneData = milestones.map((milestone, index) => ({
    project_id,
    title: milestone.title,
    description: milestone.description,
    due_date: milestone.date,
    sequence: index + 1,
  }));

  const { error } = await supabase.from('milestones').insert(milestoneData);
  if (error) {
    throw new Error(`Failed to insert milestones: ${error.message}`);
  }
};

export async function POST(request: NextRequest) {
  // The server-side createClient doesn't need the cookie store passed in.
  const supabase = createClient();

  try {
    // First, authenticate the user making the request
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
    }

    // Now, get the request body
    const { title, description, fundingGoal, milestones } = await request.json();

    // Validate incoming data
    if (!title || !fundingGoal || !milestones) {
      return NextResponse.json({ error: 'Missing required fields: title, fundingGoal, milestones' }, { status: 400 });
    }

    // 1. Generate a new Ethereum wallet for the project
    const wallet = ethers.Wallet.createRandom();
    const wallet_address = wallet.address;
    const wallet_private_key = wallet.privateKey; // IMPORTANT: You MUST secure this, e.g., using Supabase Vault

    // 2. Insert the main project with wallet details
    const { data: projectData, error: projectError } = await supabase
      .from('projects')
      .insert({
        title,
        description,
        funding_goal: fundingGoal,
        creator_id: user.id, // Use the authenticated user's ID
        status: 'active',
        wallet_address,
        wallet_private_key, // Again, be very careful with this
      })
      .select('id')
      .single();

    if (projectError || !projectData) {
      throw new Error(`Failed to create project: ${projectError?.message}`);
    }

    const newProjectId = projectData.id;

    // 3. Insert the milestones
    if (milestones.length > 0) {
      await insertMilestones(supabase, milestones, newProjectId);
    }

    // If everything is successful, return the created project data
    return NextResponse.json({ 
      message: 'Project created successfully', 
      projectId: newProjectId,
      walletAddress: wallet_address 
    }, { status: 201 });

  } catch (error: unknown) {
    // Type-safe error handling
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
