import mongoose from 'mongoose';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';

/**
 * Computes admin dashboard analytics for the free open-learning platform:
 * total courses, published courses, enrollments, completed learners,
 * registered students, course popularity, and recent enrollments.
 */
export async function getAdminDashboard(req, res, next) {
  try {
    const [
      totalCourses,
      publishedCourses,
      totalStudents,
      completedEnrollments,
      enrollments,
      byCourse,
    ] = await Promise.all([
      Course.countDocuments(),
      Course.countDocuments({ isPublished: true }),
      User.countDocuments({ role: 'student' }),
      Enrollment.countDocuments({ status: 'completed' }),
      Enrollment.find()
        .populate('course', 'title thumbnail category stack')
        .populate('user', 'name email imageUrl')
        .sort({ enrolledAt: -1 })
        .lean(),
      Enrollment.aggregate([
        {
          $group: {
            _id: '$course',
            enrollments: { $sum: 1 },
          },
        },
        { $sort: { enrollments: -1 } },
        { $limit: 6 },
      ]),
    ]);

    const courseIds = byCourse.map((b) => b._id).filter(Boolean);
    const courseDocs = await Course.find({ _id: { $in: courseIds } })
      .select('title stack')
      .lean();
    const courseTitleMap = new Map(
      courseDocs.map((c) => [String(c._id), { title: c.title, stack: c.stack }])
    );

    const coursePerformance = byCourse.map((item) => {
      const info = courseTitleMap.get(String(item._id)) || {};
      return {
        courseId: item._id,
        title: info.title || 'Course',
        stack: info.stack || '',
        enrollments: item.enrollments,
      };
    });

    return res.json({
      success: true,
      stats: {
        totalEnrollments: enrollments.length,
        completedEnrollments,
        totalCourses,
        publishedCourses,
        totalStudents,
      },
      coursePerformance,
      recentEnrollments: enrollments.slice(0, 10),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Lists all courses (including drafts) with enrollment breakdown for admins.
 */
export async function getAdminCourses(req, res, next) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }).lean();
    const stats = await Enrollment.aggregate([
      {
        $group: {
          _id: '$course',
          enrollments: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
          },
        },
      },
    ]);
    const statsMap = new Map(stats.map((s) => [String(s._id), s]));

    const data = courses.map((c) => {
      const s = statsMap.get(String(c._id));
      return {
        ...c,
        enrolledCount: s?.enrollments || 0,
        completedCount: s?.completed || 0,
      };
    });

    return res.json({ success: true, courses: data });
  } catch (err) {
    return next(err);
  }
}

/**
 * Retrieves a single course for admin editing (including unpublished courses).
 */
export async function getAdminCourseById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }
    const course = await Course.findById(id).lean();
    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }
    return res.json({ success: true, course });
  } catch (err) {
    return next(err);
  }
}

/**
 * Creates a new free course in MongoDB.
 */
export async function createCourse(req, res, next) {
  try {
    const payload = buildCoursePayload(req.body, req.currentUser);
    const course = await Course.create(payload);
    return res.status(201).json({
      success: true,
      message: 'Course created successfully.',
      course,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Updates an existing course by ID.
 */
export async function updateCourse(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const payload = buildCoursePayload(req.body, req.currentUser);
    payload.aiGuideCache = null; // Invalidate AI cache when syllabus/details change
    const course = await Course.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    return res.json({
      success: true,
      message: 'Course updated successfully.',
      course,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Quickly toggles a course's published status.
 */
export async function toggleCoursePublish(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }
    const course = await Course.findById(id);
    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }
    course.isPublished = !course.isPublished;
    await course.save();

    return res.json({
      success: true,
      isPublished: course.isPublished,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Deletes a course and cleans up its enrollment records.
 */
export async function deleteCourse(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const course = await Course.findByIdAndDelete(id);
    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    await Enrollment.deleteMany({ course: id });

    return res.json({
      success: true,
      message: 'Course deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Lists all student enrollments across all courses for the admin table.
 */
export async function getAllEnrollments(req, res, next) {
  try {
    const enrollments = await Enrollment.find()
      .populate('course', 'title category stack')
      .populate('user', 'name email imageUrl')
      .sort({ enrolledAt: -1 })
      .lean();

    return res.json({ success: true, enrollments });
  } catch (err) {
    return next(err);
  }
}

/**
 * Lists registered users for admin visibility and role management.
 */
export async function getAdminUsers(req, res, next) {
  try {
    const users = await User.find()
      .select('name email role authProvider createdAt')
      .sort({ createdAt: -1 })
      .lean();

    const enrollmentCounts = await Enrollment.aggregate([
      { $group: { _id: '$user', count: { $sum: 1 } } },
    ]);
    const countMap = new Map(
      enrollmentCounts.map((e) => [String(e._id), e.count])
    );

    const data = users.map((u) => ({
      ...u,
      enrolledCount: countMap.get(String(u._id)) || 0,
    }));

    return res.json({ success: true, users: data });
  } catch (err) {
    return next(err);
  }
}

/**
 * Updates a user's role (`student` or `admin`).
 */
export async function updateUserRole(req, res, next) {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid user ID.' });
    }
    if (!['student', 'admin'].includes(role)) {
      return res
        .status(400)
        .json({ success: false, message: 'Role must be student or admin.' });
    }
    if (String(req.currentUser._id) === id && role !== 'admin') {
      return res.status(400).json({
        success: false,
        message: 'You cannot demote your own admin account.',
      });
    }
    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    ).select('name email role authProvider createdAt');

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User not found.' });
    }

    return res.json({ success: true, user });
  } catch (err) {
    return next(err);
  }
}

function normalizeThumbnailInput(raw = '') {
  const val = String(raw || '').trim();
  if (!val) return '';

  // Support YouTube watch/short/embed URLs pasted as thumbnail by resolving official HQ thumbnail
  const ytMatch = val.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
  }

  // Support Google Drive share links -> direct image thumbnail endpoint
  const driveMatch = val.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveMatch) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }

  return val;
}

function buildCoursePayload(body, currentUser) {
  return {
    title: body.title,
    subtitle: body.subtitle ?? '',
    description: body.description,
    stack: body.stack || 'MERN Stack',
    category: body.category || 'Web Development',
    level: body.level || 'Beginner',
    language: body.language || 'English',
    sourcePlatform: body.sourcePlatform || 'Edemy',
    courseType: body.courseType || 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: normalizeThumbnailInput(body.thumbnail),
    instructorName:
      body.instructorName || currentUser?.name || 'Edemy Instructor',
    instructorId: currentUser?.clerkId || String(currentUser?._id || ''),
    isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
    roadmapSteps: Array.isArray(body.roadmapSteps) ? body.roadmapSteps : [],
    youtubeResources: Array.isArray(body.youtubeResources)
      ? body.youtubeResources
      : [],
    websiteResources: Array.isArray(body.websiteResources)
      ? body.websiteResources
      : [],
    chapters: Array.isArray(body.chapters) ? body.chapters : [],
  };
}
