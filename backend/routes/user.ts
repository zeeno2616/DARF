// backend/routes/user.ts
import express from 'express';
import { getUserProfile } from '../controllers/userController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/profile', protect, getUserProfile);

export default router;
