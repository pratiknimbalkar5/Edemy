import mongoose from 'mongoose';
import { createDualModel } from '../storage/modelProxy.js';

const enrollmentSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true,
    },
    amountPaid: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['active', 'completed'],
      default: 'active',
    },
    completedLectures: {
      type: [String],
      default: [],
    },
    certificateId: {
      type: String,
      default: '',
    },
    completedAt: {
      type: Date,
      default: null,
    },
    lastWatchedLectureId: {
      type: String,
      default: '',
    },
    lectureNotes: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

enrollmentSchema.index({ userId: 1, course: 1 }, { unique: true });

const MongooseEnrollment =
  mongoose.models.Enrollment || mongoose.model('Enrollment', enrollmentSchema);
const Enrollment = createDualModel(MongooseEnrollment, 'enrollments', {
  normalizeDoc(doc) {
    doc.amountPaid = 0;
    doc.status = doc.status || 'active';
    doc.completedLectures = Array.isArray(doc.completedLectures)
      ? doc.completedLectures
      : [];
    if (typeof doc.lastWatchedLectureId !== 'string') {
      doc.lastWatchedLectureId = '';
    }
    if (!doc.lectureNotes || typeof doc.lectureNotes !== 'object') {
      doc.lectureNotes = {};
    }
    if (!doc.enrolledAt) doc.enrolledAt = new Date().toISOString();
  },
});
export default Enrollment;
