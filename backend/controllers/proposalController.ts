import { Request, Response } from 'express';
import supabase from '../services/supabase';

export const submitProposal = async (req: Request, res: Response): Promise<void> => {
  const { title, description, minimum_votes_required, creator_id } = req.body;

  if (minimum_votes_required === undefined || !creator_id) {
    res.status(400).json({ error: 'Minimum votes and creator ID are required.' });
    return;
  }

  const { data, error } = await supabase
    .from('proposals')
    .insert([{ title, description, minimum_votes_required, creator_id, status: 'submitted' }])
    .select();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json(data);
};

export const getProposals = async (req: Request, res: Response): Promise<void> => {
  const { data, error } = await supabase
    .from('proposals')
    .select('id, title, description, created_at, minimum_votes_required, vote_count')
    .eq('status', 'submitted')
    .order('created_at', { ascending: false });

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(200).json(data);
};

export const addVote = async (req: Request, res: Response): Promise<void> => {
  const { proposal_id } = req.params;
  const { user_id, vote } = req.body;

  // Step 1: Insert the vote to ensure the user can't vote twice.
  const { error: voteError } = await supabase
    .from('votes')
    .insert([{ proposal_id, user_id, vote }]);

  if (voteError) {
    if (voteError.code === '23505') { // Unique constraint violation
      res.status(409).json({ error: 'User has already voted on this proposal.' });
      return;
    }
    res.status(400).json({ error: voteError.message });
    return;
  }

  // Step 2: If it was a positive vote, increment the counter and check for promotion.
  if (vote) {
    // Call the database function to increment the vote_count.
    const { error: rpcError } = await supabase.rpc('increment_vote_count', {
      proposal_row_id: proposal_id,
    });

    if (rpcError) {
      res.status(500).json({ error: `Failed to increment vote count: ${rpcError.message}` });
      return;
    }

    // Get the updated proposal to check the new vote count.
    const { data: proposal, error: proposalError } = await supabase
      .from('proposals')
      .select('title, description, creator_id, vote_count, minimum_votes_required')
      .eq('id', proposal_id)
      .single();

    if (proposalError || !proposal) {
      res.status(404).json({ error: 'Proposal not found after voting.' });
      return;
    }

    // Step 3: If vote count meets the threshold, create a new project.
    if (proposal.vote_count >= proposal.minimum_votes_required) {
      const { data: newProject, error: createProjectError } = await supabase
        .from('projects')
        .insert([{ title: proposal.title, description: proposal.description, creator_id: proposal.creator_id }])
        .select('id')
        .single();

      if (createProjectError || !newProject) {
        res.status(500).json({ error: `Failed to create project: ${createProjectError?.message}` });
        return;
      }

      // Step 4: Update the proposal status to 'approved' and link the new project_id.
      const { error: updateProposalError } = await supabase
        .from('proposals')
        .update({ status: 'approved', project_id: newProject.id })
        .eq('id', proposal_id);

      if (updateProposalError) {
        res.status(500).json({ error: `Failed to update proposal: ${updateProposalError.message}` });
        return;
      }

      res.status(200).json({ message: 'Vote successful. Proposal approved and project created!' });
      return;
    }
  }

  // If the vote was 'no' or the threshold was not met.
  res.status(200).json({ message: 'Vote recorded successfully.' });
};

