import express from 'express';
import { submitProposal } from '../controllers/proposalController';

const router = express.Router();

router.post('/', submitProposal);

export default router;
