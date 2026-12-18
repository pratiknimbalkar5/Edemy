import { Router } from 'express';
import {
  addCourseReview,
  askLectureDoubt,
  generateTopicAiGuide,
  getCourseAiGuide,
  getCourseById,
  getLectureQuiz,
  getStackRoadmaps,
  listCourses,
} from '../controllers/courseController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/roadmaps', getStackRoadmaps);
router.post('/ai-topic-guide', generateTopicAiGuide);
router.get('/', listCourses);
router.get('/:id', getCourseById);
router.get('/:id/ai-guide', getCourseAiGuide);
router.post('/:id/lecture-doubt', askLectureDoubt);
router.post('/:id/lecture-quiz', getLectureQuiz);
router.post('/:id/reviews', requireAuth, addCourseReview);

export default router;
