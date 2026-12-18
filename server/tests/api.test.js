import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import mongoose from 'mongoose';
import request from 'supertest';

process.env.MONGODB_URI =
  process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/edemy_test';
delete process.env.CLERK_PUBLISHABLE_KEY;
delete process.env.CLERK_SECRET_KEY;
delete process.env.GEMINI_API_KEY;
process.env.ADMIN_EMAILS = 'admin@test.local';

import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import Course from '../src/models/Course.js';
import Enrollment from '../src/models/Enrollment.js';
import User from '../src/models/User.js';

describe('Edemy Full-Stack API & MongoDB Integration', () => {
  before(async () => {
    await connectDB(process.env.MONGODB_URI);
    await Promise.all([User.syncIndexes(), Course.syncIndexes()]);
    await Promise.all([
      Course.deleteMany({}),
      Enrollment.deleteMany({}),
      User.deleteMany({}),
    ]);
  });

  after(async () => {
    await Promise.all([
      Course.deleteMany({}),
      Enrollment.deleteMany({}),
      User.deleteMany({}),
    ]);
    await mongoose.disconnect();
  });

  it('GET /api/health and /api/auth/status return ok', async () => {
    const health = await request(app).get('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.status, 'ok');

    const authStatus = await request(app).get('/api/auth/status');
    assert.equal(authStatus.status, 200);
    assert.equal(authStatus.body.authMode, 'local');
  });

  it('rejects unauthenticated requests to protected endpoints', async () => {
    const enrRes = await request(app).get('/api/enrollments');
    assert.equal(enrRes.status, 401);

    const adminRes = await request(app).get('/api/admin/dashboard');
    assert.equal(adminRes.status, 401);
  });

  it('runs complete free-course, Gemini/curated AI guide, roadmap, enrollment, certificate, review, and admin flow', async () => {
    const adminReg = await request(app).post('/api/auth/register').send({
      name: 'Admin Tester',
      email: 'admin@test.local',
      password: 'Password123',
    });
    assert.equal(adminReg.status, 201);
    assert.equal(adminReg.body.user.role, 'admin');
    const adminToken = adminReg.body.token;

    const studentReg = await request(app).post('/api/auth/register').send({
      name: 'Student Tester',
      email: 'student@test.local',
      password: 'Password123',
    });
    assert.equal(studentReg.status, 201);
    assert.equal(studentReg.body.user.role, 'student');
    const studentToken = studentReg.body.token;

    // Student updates their name & certificate name via Profile endpoint
    const profileRes = await request(app)
      .patch('/api/auth/profile')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        name: 'Pratik Kumar',
        certificateName: 'Pratik Kumar Singh',
      });
    assert.equal(profileRes.status, 200);
    assert.equal(profileRes.body.user.name, 'Pratik Kumar');
    assert.equal(profileRes.body.user.certificateName, 'Pratik Kumar Singh');

    // Admin / teacher accounts do not receive certificate names or enroll for certificates
    const adminProfileRes = await request(app)
      .patch('/api/auth/profile')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Teacher Admin',
        certificateName: 'Should Be Ignored',
      });
    assert.equal(adminProfileRes.status, 200);
    assert.equal(adminProfileRes.body.user.name, 'Teacher Admin');
    assert.equal(adminProfileRes.body.user.certificateName, '');

    const badLogin = await request(app).post('/api/auth/login').send({
      email: 'student@test.local',
      password: 'WrongPassword',
    });
    assert.equal(badLogin.status, 401);

    const forbiddenAdmin = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${studentToken}`);
    assert.equal(forbiddenAdmin.status, 403);

    // Admin creates a free course with roadmap & resources
    const createCourseRes = await request(app)
      .post('/api/admin/courses')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'MERN Stack Bootcamp',
        subtitle: 'Zero to Hero',
        description: 'Complete free MERN course',
        stack: 'MERN Stack',
        category: 'Web Development',
        level: 'Beginner',
        language: 'Hindi',
        isPublished: true,
        roadmapSteps: [
          { stepNumber: 1, title: 'React UI', summary: 'Build components' },
        ],
        youtubeResources: [
          {
            title: 'MERN Tutorial',
            channelOrSource: 'freeCodeCamp.org',
            url: 'https://www.youtube.com/results?search_query=MERN+Stack',
            description: 'Full guide',
          },
        ],
        websiteResources: [
          {
            title: 'React Docs',
            url: 'https://react.dev',
            description: 'Official React docs',
          },
        ],
        chapters: [
          {
            chapterId: 'ch-1',
            chapterTitle: 'Getting Started',
            lectures: [
              {
                lectureId: 'lec-1',
                lectureTitle: 'Introduction',
                durationMinutes: 15,
              },
            ],
          },
        ],
      });
    assert.equal(createCourseRes.status, 201);
    const courseId = String(createCourseRes.body.course._id);

    // Catalog returns course with language filter
    const catalogRes = await request(app).get(
      '/api/courses?stack=MERN Stack&language=Hindi'
    );
    assert.equal(catalogRes.status, 200);
    assert.equal(catalogRes.body.courses.length, 1);
    assert.equal(catalogRes.body.courses[0].language, 'Hindi');
    assert.equal(catalogRes.body.courses[0].isFree, true);
    assert.equal(catalogRes.body.courses[0].effectivePrice, 0);

    // AI study guide endpoint returns detailed 7+ step roadmap, YouTube videos, and websites
    const guideRes = await request(app).get(`/api/courses/${courseId}/ai-guide`);
    assert.equal(guideRes.status, 200);
    assert.ok(guideRes.body.guide.roadmap.length >= 7);
    assert.ok(guideRes.body.guide.roadmap[0].practiceTask);
    assert.ok(guideRes.body.guide.roadmap[0].resources.length >= 1);
    assert.ok(guideRes.body.guide.youtubeVideos.length >= 1);
    assert.ok(guideRes.body.guide.websites.length >= 1);

    // Custom topic AI guide endpoint works
    const topicGuideRes = await request(app)
      .post('/api/courses/ai-topic-guide')
      .send({ topic: 'Docker', level: 'Beginner' });
    assert.equal(topicGuideRes.status, 200);
    assert.ok(topicGuideRes.body.guide.roadmap.length >= 1);
    assert.ok(topicGuideRes.body.guide.youtubeVideos.length >= 1);
    assert.ok(topicGuideRes.body.guide.websites.length >= 1);

    // Roadmaps endpoint
    const roadmapsRes = await request(app).get('/api/courses/roadmaps');
    assert.equal(roadmapsRes.status, 200);
    assert.ok(roadmapsRes.body.roadmaps.length >= 4);

    // Student enrolls for free (amountPaid === 0)
    const enrollRes = await request(app)
      .post('/api/enrollments')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ courseId });
    assert.equal(enrollRes.status, 201);
    assert.equal(enrollRes.body.enrollment.amountPaid, 0);

    // Duplicate enrollment blocked
    const dupRes = await request(app)
      .post('/api/enrollments')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ courseId });
    assert.equal(dupRes.status, 409);

    // Complete lecture -> certificate issued
    const progressRes = await request(app)
      .patch(`/api/enrollments/${courseId}/progress`)
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ lectureId: 'lec-1' });
    assert.equal(progressRes.status, 200);
    assert.equal(progressRes.body.status, 'completed');
    assert.ok(progressRes.body.certificateId.startsWith('EDEMY-'));

    // Admin / teacher cannot enroll for certificates or mark completion
    const adminEnrollBlocked = await request(app)
      .post('/api/enrollments')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ courseId });
    assert.equal(adminEnrollBlocked.status, 403);

    const adminProgressBlocked = await request(app)
      .patch(`/api/enrollments/${courseId}/progress`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ lectureId: 'lec-1' });
    assert.equal(adminProgressBlocked.status, 403);

    // Leave review
    const reviewRes = await request(app)
      .post(`/api/courses/${courseId}/reviews`)
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ rating: 5, comment: 'Awesome free course!' });
    assert.equal(reviewRes.status, 201);
    assert.equal(reviewRes.body.ratingAverage, 5);

    // Interactive roadmap progress tracking
    const roadmapProgressRes = await request(app)
      .patch('/api/auth/roadmap-progress')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ key: 'stack:mern:step:1', completed: true });
    assert.equal(roadmapProgressRes.status, 200);
    assert.equal(roadmapProgressRes.body.roadmapProgress['stack:mern:step:1'], true);

    // Personal lecture notes & resume-where-you-left-off activity
    const activityRes = await request(app)
      .patch(`/api/enrollments/${courseId}/activity`)
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        lastWatchedLectureId: 'lec-1',
        noteLectureId: 'lec-1',
        noteText: 'Remember key concepts',
      });
    assert.equal(activityRes.status, 200);
    assert.equal(activityRes.body.lastWatchedLectureId, 'lec-1');
    assert.equal(
      activityRes.body.lectureNotes['lec-1'],
      'Remember key concepts'
    );

    // AI Doubt Solver & 3-Question Lecture Checkpoint
    const doubtRes = await request(app)
      .post(`/api/courses/${courseId}/lecture-doubt`)
      .send({ lectureId: 'lec-1', question: 'Explain this lesson' });
    assert.equal(doubtRes.status, 200);
    assert.ok(doubtRes.body.reply.answer);

    const quizRes = await request(app)
      .post(`/api/courses/${courseId}/lecture-quiz`)
      .send({ lectureId: 'lec-1' });
    assert.equal(quizRes.status, 200);
    assert.equal(quizRes.body.quiz.questions.length, 3);

    // Admin dashboard returns free-platform metrics
    const dashRes = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(dashRes.status, 200);
    assert.equal(dashRes.body.stats.totalEnrollments, 1);
    assert.equal(dashRes.body.stats.completedEnrollments, 1);
    assert.equal(dashRes.body.stats.totalCourses, 1);

    // Manual thumbnail YouTube watch URL normalization
    const thumbCourseRes = await request(app)
      .post('/api/admin/courses')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'YouTube Thumb Test',
        description: 'Testing manual YouTube thumbnail normalization',
        thumbnail: 'https://www.youtube.com/watch?v=UuIEbpQms8o',
        stack: 'MERN Stack',
        level: 'Beginner',
        isPublished: true,
      });
    assert.equal(thumbCourseRes.status, 201);
    assert.equal(
      thumbCourseRes.body.course.thumbnail,
      'https://img.youtube.com/vi/UuIEbpQms8o/hqdefault.jpg'
    );
  });
});
