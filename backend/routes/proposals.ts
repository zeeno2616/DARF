import express from 'express';
import { submitProposal, getProposals, addVote } from '../controllers/proposalController';

const router = express.Router();

router.post('/', submitProposal);
router.get('/', getProposals);
router.post('/:proposal_id/vote', addVote);

export default router;

