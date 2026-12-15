import { Router } from 'express';
import {
  enrollInCourse,
  getMyEnrollments,
  toggleLectureProgress,
} from '../controllers/enrollmentController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', getMyEnrollments);
router.post('/', enrollInCourse);
router.patch('/:courseId/progress', toggleLectureProgress);

export default router;
