// backend/routes/user.ts
import express from 'express';
import { getOrCreateUserProfile } from '../controllers/userController';
import { protect } from '../middleware/auth';

const router = express.Router();

// This route is protected. The 'protect' middleware will run first.
// It will validate the user's token and attach the user object to the request.
// Then, the getOrCreateUserProfile controller will handle the logic.
router.get('/profile', protect, getOrCreateUserProfile);

export default router;
