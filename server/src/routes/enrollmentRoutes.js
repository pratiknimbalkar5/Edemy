import { Router } from 'express';
import {
  enrollInCourse,
  getMyEnrollments,
  toggleLectureProgress,
  updateLearnerActivity,
} from '../controllers/enrollmentController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', getMyEnrollments);
router.post('/', enrollInCourse);
router.patch('/:courseId/progress', toggleLectureProgress);
router.patch('/:courseId/activity', updateLearnerActivity);

export default router;
