import mongoose from 'mongoose';
import { createDualModel } from '../storage/modelProxy.js';

const lectureSchema = new mongoose.Schema(
  {
    lectureId: {
      type: String,
      required: true,
    },
    lectureTitle: {
      type: String,
      required: true,
      trim: true,
    },
    durationMinutes: {
      type: Number,
      default: 10,
      min: 1,
    },
    videoUrl: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
    isPreviewFree: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

const chapterSchema = new mongoose.Schema(
  {
    chapterId: {
      type: String,
      required: true,
    },
    chapterTitle: {
      type: String,
      required: true,
      trim: true,
    },
    lectures: {
      type: [lectureSchema],
      default: [],
    },
  },
  { _id: false }
);

const roadmapStepSchema = new mongoose.Schema(
  {
    stepNumber: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
      type: String,
      default: '',
    },
  },
  { _id: false }
);

const resourceLinkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    channelOrSource: { type: String, default: '', trim: true },
    url: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

const courseSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
    },
    stack: {
      type: String,
      required: true,
      trim: true,
      default: 'MERN Stack',
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'Web Development',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    language: {
      type: String,
      enum: ['English', 'Hindi'],
      default: 'English',
      index: true,
    },
    sourcePlatform: {
      type: String,
      default: 'Edemy',
      trim: true,
    },
    courseType: {
      type: String,
      enum: ['One-Shot', 'Multi-Video'],
      default: 'Multi-Video',
    },
    price: {
      type: Number,
      min: 0,
      default: 0,
    },
    discount: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    thumbnail: {
      type: String,
      default: '',
    },
    instructorName: {
      type: String,
      default: 'Edemy Instructor',
      trim: true,
    },
    instructorId: {
      type: String,
      default: '',
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    roadmapSteps: {
      type: [roadmapStepSchema],
      default: [],
    },
    youtubeResources: {
      type: [resourceLinkSchema],
      default: [],
    },
    websiteResources: {
      type: [resourceLinkSchema],
      default: [],
    },
    chapters: {
      type: [chapterSchema],
      default: [],
    },
    reviews: {
      type: [reviewSchema],
      default: [],
    },
    ratingAverage: {
      type: Number,
      default: 0,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    aiGuideCache: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

courseSchema.virtual('effectivePrice').get(function () {
  return 0;
});

courseSchema.virtual('isFree').get(function () {
  return true;
});

const MongooseCourse = mongoose.models.Course || mongoose.model('Course', courseSchema);
const Course = createDualModel(MongooseCourse, 'courses', {
  normalizeDoc(doc) {
    doc.price = 0;
    doc.discount = 0;
    doc.effectivePrice = 0;
    doc.isFree = true;
    if (doc.isPublished === undefined) doc.isPublished = true;
    doc.reviews = Array.isArray(doc.reviews) ? doc.reviews : [];
    doc.chapters = Array.isArray(doc.chapters) ? doc.chapters : [];
    doc.youtubeResources = Array.isArray(doc.youtubeResources)
      ? doc.youtubeResources
      : [];
    doc.websiteResources = Array.isArray(doc.websiteResources)
      ? doc.websiteResources
      : [];
  },
});
export default Course;
