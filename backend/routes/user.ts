// backend/routes/user.ts
import express from 'express';
import { getOrCreateUserProfile } from '../controllers/userController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/profile', protect, getOrCreateUserProfile);

export default router;
