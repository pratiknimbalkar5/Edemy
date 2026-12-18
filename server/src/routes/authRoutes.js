import { Router } from 'express';
import {
  getAuthStatus,
  getMe,
  login,
  register,
  updateProfile,
  updateRoadmapProgress,
} from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/status', getAuthStatus);
router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getMe);
router.patch('/profile', requireAuth, updateProfile);
router.patch('/roadmap-progress', requireAuth, updateRoadmapProgress);

export default router;
