import { SAMPLE_COURSES } from './sampleCoursesData.js';
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';
import {
  generateCourseStudyGuide,
  isGeminiConfigured,
} from '../services/geminiService.js';
import { hashPassword } from '../utils/authCrypto.js';

dotenv.config();


async function seed() {
  try {
    await connectDB();
    await Promise.all([User.syncIndexes(), Course.syncIndexes()]);

    const validSlugs = SAMPLE_COURSES.map((c) => c.slug);
    await Course.deleteMany({ slug: { $nin: validSlugs } });

    const seededCourses = [];
    for (const item of SAMPLE_COURSES) {
      const existing = await Course.findOne({ slug: item.slug });
      let aiGuideCache =
        existing?.aiGuideCache?.source === 'gemini' &&
        (existing.aiGuideCache?.roadmap?.length || 0) >= 6
          ? existing.aiGuideCache
          : null;

      if (isGeminiConfigured() && !aiGuideCache) {
        try {
          const guide = await generateCourseStudyGuide({
            topic: item.title,
            stack: item.stack,
            level: item.level,
            instructorName: item.instructorName,
            chapters: item.chapters || [],
            youtubeResources: item.youtubeResources || [],
            websiteResources: item.websiteResources || [],
          });
          if (guide.source === 'gemini') {
            aiGuideCache = guide;
          }
        } catch {
          // Will generate dynamically on first view if rate-limited
        }
      }

      const doc = await Course.findOneAndUpdate(
        { slug: item.slug },
        { $set: { ...item, aiGuideCache } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      seededCourses.push(doc);
    }

    let adminUser = await User.findOne({ email: 'admin@edemy.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Edemy Admin',
        email: 'admin@edemy.com',
        passwordHash: hashPassword('Admin@123'),
        authProvider: 'local',
        role: 'admin',
      });
    }

    let studentUser = await User.findOne({ email: 'student@edemy.com' });
    if (!studentUser) {
      studentUser = await User.create({
        name: 'Demo Student',
        email: 'student@edemy.com',
        passwordHash: hashPassword('Student@123'),
        authProvider: 'local',
        role: 'student',
      });
    }

    await Enrollment.updateMany({}, { $set: { amountPaid: 0 } });
    const existingEnrollments = await Enrollment.countDocuments();
    if (existingEnrollments === 0 && seededCourses.length >= 4) {
      await Enrollment.create([
        {
          userId: String(studentUser._id),
          user: studentUser._id,
          course: seededCourses[0]._id,
          amountPaid: 0,
          completedLectures: ['lec-101'],
          status: 'active',
        },
        {
          userId: String(studentUser._id),
          user: studentUser._id,
          course: seededCourses[7]._id,
          amountPaid: 0,
          completedLectures: ['lec-101'],
          status: 'completed',
          certificateId: 'EDEMY-DEMO01',
          completedAt: new Date(),
        },
      ]);
    }

    const geminiCount = seededCourses.filter(
      (c) => c.aiGuideCache?.source === 'gemini'
    ).length;

    console.log(
      `Seeded ${seededCourses.length} multi-platform courses (${geminiCount} with detailed Edemy AI roadmaps).`
    );
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seed();
