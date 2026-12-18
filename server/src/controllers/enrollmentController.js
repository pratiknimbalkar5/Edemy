import crypto from 'node:crypto';
import mongoose from 'mongoose';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

/**
 * Enrolls the authenticated user in a free published course.
 */
export async function enrollInCourse(req, res, next) {
  try {
    if (req.currentUser?.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Course enrollment and certificates are only for learner accounts.',
      });
    }

    const { courseId } = req.body;
    if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
      return res
        .status(400)
        .json({ success: false, message: 'Valid courseId is required.' });
    }

    const course = await Course.findById(courseId);
    if (!course || !course.isPublished) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found or unavailable.' });
    }

    const actorId =
      req.authUserId || req.currentUser.clerkId || String(req.currentUser._id);

    const existing = await Enrollment.findOne({
      userId: actorId,
      course: course._id,
    });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'You are already enrolled in this course.',
      });
    }

    const enrollment = await Enrollment.create({
      userId: actorId,
      user: req.currentUser._id,
      course: course._id,
      amountPaid: 0,
    });

    return res.status(201).json({
      success: true,
      message: 'Enrolled for free! Happy learning.',
      enrollment,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Lists courses the authenticated user is enrolled in.
 */
export async function getMyEnrollments(req, res, next) {
  try {
    const actorId =
      req.authUserId || req.currentUser.clerkId || String(req.currentUser._id);

    const enrollments = await Enrollment.find({
      userId: actorId,
    })
      .populate('course')
      .sort({ enrolledAt: -1 })
      .lean();

    const validEnrollments = enrollments.filter((e) => Boolean(e.course));

    return res.json({
      success: true,
      enrollments: validEnrollments,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Toggles a lecture's completion state for an enrolled student and issues a certificate ID on 100% completion.
 */
export async function toggleLectureProgress(req, res, next) {
  try {
    if (req.currentUser?.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Certificates and learner progress tracking are only for student accounts.',
      });
    }

    const { courseId } = req.params;
    const { lectureId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(courseId) || !lectureId) {
      return res.status(400).json({
        success: false,
        message: 'Valid courseId and lectureId are required.',
      });
    }

    const actorId =
      req.authUserId || req.currentUser.clerkId || String(req.currentUser._id);

    const enrollment = await Enrollment.findOne({
      userId: actorId,
      course: courseId,
    }).populate('course');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found for this course.',
      });
    }

    const exists = enrollment.completedLectures.includes(lectureId);
    if (exists) {
      enrollment.completedLectures = enrollment.completedLectures.filter(
        (id) => id !== lectureId
      );
    } else {
      enrollment.completedLectures.push(lectureId);
    }

    const totalLectures = (enrollment.course?.chapters || []).reduce(
      (sum, ch) => sum + (ch.lectures?.length || 0),
      0
    );

    const isCompleted =
      totalLectures > 0 && enrollment.completedLectures.length >= totalLectures;
    enrollment.status = isCompleted ? 'completed' : 'active';

    if (isCompleted) {
      if (!enrollment.certificateId) {
        enrollment.certificateId = `EDEMY-${crypto
          .randomBytes(3)
          .toString('hex')
          .toUpperCase()}`;
      }
      if (!enrollment.completedAt) {
        enrollment.completedAt = new Date();
      }
    } else {
      enrollment.completedAt = null;
    }

    await enrollment.save();

    return res.json({
      success: true,
      completedLectures: enrollment.completedLectures,
      status: enrollment.status,
      certificateId: enrollment.certificateId,
      completedAt: enrollment.completedAt,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Updates lastWatchedLectureId and/or per-lecture personal notes for an enrolled learner.
 */
export async function updateLearnerActivity(req, res, next) {
  try {
    if (req.currentUser?.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Learner study activity is only available for student accounts.',
      });
    }

    const { courseId } = req.params;
    const { lastWatchedLectureId, noteLectureId, noteText } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Valid courseId is required.',
      });
    }

    const course = await Course.findById(courseId);
    if (!course || !course.isPublished) {
      return res.status(404).json({
        success: false,
        message: 'Course not found.',
      });
    }

    const actorId =
      req.authUserId || req.currentUser.clerkId || String(req.currentUser._id);

    let enrollment = await Enrollment.findOne({
      userId: actorId,
      course: course._id,
    });

    if (!enrollment) {
      enrollment = await Enrollment.create({
        userId: actorId,
        user: req.currentUser._id,
        course: course._id,
        amountPaid: 0,
      });
    }

    if (typeof lastWatchedLectureId === 'string' && lastWatchedLectureId.trim()) {
      enrollment.lastWatchedLectureId = lastWatchedLectureId.trim();
    }

    if (typeof noteLectureId === 'string' && noteLectureId.trim() && typeof noteText === 'string') {
      const notesObj =
        enrollment.lectureNotes && typeof enrollment.lectureNotes === 'object'
          ? { ...enrollment.lectureNotes }
          : {};
      const cleanId = noteLectureId.trim();
      const trimmedNote = noteText.trimEnd();
      if (trimmedNote) {
        notesObj[cleanId] = trimmedNote;
      } else {
        delete notesObj[cleanId];
      }
      enrollment.lectureNotes = notesObj;
      if (typeof enrollment.markModified === 'function') {
        enrollment.markModified('lectureNotes');
      }
    }

    await enrollment.save();

    return res.json({
      success: true,
      lastWatchedLectureId: enrollment.lastWatchedLectureId || '',
      lectureNotes: enrollment.lectureNotes || {},
    });
  } catch (err) {
    return next(err);
  }
}
