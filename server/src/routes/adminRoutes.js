import { Router } from 'express';
import {
  createCourse,
  deleteCourse,
  getAdminCourseById,
  getAdminCourses,
  getAdminDashboard,
  getAdminUsers,
  getAllEnrollments,
  toggleCoursePublish,
  updateCourse,
  updateUserRole,
} from '../controllers/adminController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.use(requireAdmin);
router.get('/dashboard', getAdminDashboard);
router.get('/courses', getAdminCourses);
router.get('/courses/:id', getAdminCourseById);
router.post('/courses', createCourse);
router.put('/courses/:id', updateCourse);
router.patch('/courses/:id/publish', toggleCoursePublish);
router.delete('/courses/:id', deleteCourse);
router.get('/enrollments', getAllEnrollments);
router.get('/users', getAdminUsers);
router.patch('/users/:id/role', updateUserRole);

export default router;
