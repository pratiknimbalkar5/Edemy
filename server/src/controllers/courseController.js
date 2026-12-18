import mongoose from 'mongoose';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import {
  answerLectureDoubt,
  generateCourseStudyGuide,
  generateLectureQuiz,
  isGeminiConfigured,
} from '../services/geminiService.js';

const STACK_ROADMAPS = [
  {
    id: 'mern',
    stack: 'MERN Stack',
    tagline: 'Build complete full-stack web apps using JavaScript everywhere.',
    targetRole: 'Full-Stack Web Developer',
    estimatedWeeks: 12,
    steps: [
      {
        step: 1,
        title: 'HTML5, CSS3 & Responsive Tailwind UI',
        description:
          'Master layouts, Flexbox, Grid, and utility-first styling for mobile and desktop.',
        courseSlug: 'freecodecamp-html-css',
      },
      {
        step: 2,
        title: 'Modern JavaScript (ES6+) & Problem Solving',
        description:
          'Understand async/await, closures, array methods, and core algorithms.',
        courseSlug: 'chai-aur-code-javascript',
      },
      {
        step: 3,
        title: 'React.js, Node.js, Express & MongoDB',
        description:
          'Connect React frontends to Node.js REST APIs and MongoDB databases.',
        courseSlug: 'edemy-mern-fullstack',
      },
      {
        step: 4,
        title: 'Docker & Production Deployment',
        description:
          'Containerize full-stack applications and ship reliably.',
        courseSlug: 'techworld-nana-docker-oneshot',
      },
    ],
  },
  {
    id: 'frontend',
    stack: 'Frontend Stack',
    tagline: 'Craft fast, accessible, modern user interfaces with React.',
    targetRole: 'Frontend / UI Developer',
    estimatedWeeks: 8,
    steps: [
      {
        step: 1,
        title: 'Responsive Web Design with Tailwind CSS',
        description:
          'Design clean cards, navigation bars, and dashboards effortlessly.',
        courseSlug: 'traversy-tailwind-oneshot',
      },
      {
        step: 2,
        title: 'JavaScript (ES6+) Fundamentals & Logic',
        description:
          'Build confidence with DOM concepts, promises, and ES6+ syntax.',
        courseSlug: 'chai-aur-code-javascript',
      },
      {
        step: 3,
        title: 'React.js Component Architecture & Routing',
        description:
          'Create multi-page SPAs with hooks, state management, and API integration.',
        courseSlug: 'net-ninja-modern-react',
      },
      {
        step: 4,
        title: 'Next.js 14 App Router & Server Components',
        description: 'Build production SEO-ready React apps with Next.js.',
        courseSlug: 'codevolution-nextjs-14',
      },
    ],
  },
  {
    id: 'backend',
    stack: 'Backend & Databases',
    tagline: 'Design scalable APIs, authentication, and fast database schemas.',
    targetRole: 'Backend Engineer',
    estimatedWeeks: 10,
    steps: [
      {
        step: 1,
        title: 'SQL & Relational Database Foundations',
        description:
          'Master SQL queries, joins, constraints, and normalized schemas.',
        courseSlug: 'freecodecamp-postgresql-oneshot',
      },
      {
        step: 2,
        title: 'Node.js, Express & MongoDB Engineering',
        description:
          'Build REST APIs, Mongoose schemas, JWT auth, and aggregation pipelines.',
        courseSlug: 'chai-aur-code-backend',
      },
      {
        step: 3,
        title: 'Java & Spring Boot Microservices',
        description:
          'Expand your backend toolkit with enterprise Java REST services.',
        courseSlug: 'amigoscode-spring-boot',
      },
      {
        step: 4,
        title: 'Docker & Kubernetes Production Infra',
        description:
          'Containerize and orchestrate scalable backend clusters.',
        courseSlug: 'amigoscode-docker-k8s',
      },
    ],
  },
  {
    id: 'python',
    stack: 'Python & Data Stack',
    tagline: 'Use Python for computer science, OOP, automation, and backend APIs.',
    targetRole: 'Python Developer',
    estimatedWeeks: 9,
    steps: [
      {
        step: 1,
        title: 'MIT 6.0001 Computation & Python Basics',
        description:
          'Understand computation, branching, iteration, and search algorithms.',
        courseSlug: 'mit-60001-python-cs',
      },
      {
        step: 2,
        title: 'Python Core Data Structures & OOP',
        description: 'Master strings, lists, dictionaries, modules, and OOP.',
        courseSlug: 'corey-schafer-python',
      },
      {
        step: 3,
        title: 'Python Projects & Internals',
        description: 'Build structured real-world Python applications.',
        courseSlug: 'chai-aur-code-python',
      },
    ],
  },
  {
    id: 'java',
    stack: 'Java & Enterprise Stack',
    tagline: 'Build strongly typed enterprise services and master algorithms.',
    targetRole: 'Software Development Engineer (SDE)',
    estimatedWeeks: 11,
    steps: [
      {
        step: 1,
        title: 'Harvard CS50x Computer Science Foundations',
        description:
          'Build deep intuition for algorithms, C, memory, and arrays.',
        courseSlug: 'harvard-cs50x-cs',
      },
      {
        step: 2,
        title: 'MIT 6.006 Algorithms & Data Structures',
        description:
          'Master asymptotic complexity, dynamic arrays, and interview algorithms.',
        courseSlug: 'mit-6006-algorithms',
      },
      {
        step: 3,
        title: 'Java & Spring Boot REST Services',
        description:
          'Build structured controllers, services, and production APIs in Java.',
        courseSlug: 'amigoscode-spring-boot',
      },
    ],
  },
  {
    id: 'mobile',
    stack: 'Mobile App Stack',
    tagline: 'Build cross-platform Android and iOS apps from a single codebase.',
    targetRole: 'Mobile App Developer',
    estimatedWeeks: 10,
    steps: [
      {
        step: 1,
        title: 'JavaScript (ES6+) Fundamentals',
        description:
          'Master async/await, components, and modern JavaScript syntax.',
        courseSlug: 'chai-aur-code-javascript',
      },
      {
        step: 2,
        title: 'React Native Cross-Platform Apps',
        description:
          'Build native iOS and Android screens with navigation and device APIs.',
        courseSlug: 'freecodecamp-react-native',
      },
      {
        step: 3,
        title: 'Flutter & Dart Material UI',
        description:
          'Create high-FPS mobile interfaces using Flutter widgets and state.',
        courseSlug: 'freecodecamp-flutter-oneshot',
      },
    ],
  },
  {
    id: 'system-design-ai',
    stack: 'System Design & AI',
    tagline:
      'Scale distributed architectures and master computer science algorithms.',
    targetRole: 'Senior Software Engineer',
    estimatedWeeks: 12,
    steps: [
      {
        step: 1,
        title: 'Harvard CS50x Computer Science',
        description:
          'Master computational thinking, C, memory, and problem solving.',
        courseSlug: 'harvard-cs50x-cs',
      },
      {
        step: 2,
        title: 'MIT 6.006 Algorithms',
        description:
          'Deepen algorithmic complexity and data structures expertise.',
        courseSlug: 'mit-6006-algorithms',
      },
      {
        step: 3,
        title: 'System Design: Caching, CDNs & Load Balancing',
        description:
          'Architect high-availability systems for millions of concurrent users.',
        courseSlug: 'freecodecamp-system-design',
      },
    ],
  },
];

/**
 * Lists published courses with optional search, stack, category, and level filters.
 */
export async function listCourses(req, res, next) {
  try {
    const {
      search = '',
      stack = '',
      category = '',
      level = '',
      language = '',
    } = req.query;
    const filter = { isPublished: true };

    if (stack && stack !== 'All') {
      filter.stack = stack;
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (level && level !== 'All') {
      filter.level = level;
    }
    if (language && language !== 'All') {
      filter.language = language;
    }
    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: regex },
        { subtitle: regex },
        { description: regex },
        { stack: regex },
        { category: regex },
        { instructorName: regex },
      ];
    }

    const courses = await Course.find(filter).sort({ createdAt: -1 }).lean();

    const courseIds = courses.map((c) => c._id);
    const counts = await Enrollment.aggregate([
      { $match: { course: { $in: courseIds } } },
      { $group: { _id: '$course', total: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.total]));

    const data = courses.map((course) => {
      const totalLectures = (course.chapters || []).reduce(
        (sum, ch) => sum + (ch.lectures?.length || 0),
        0
      );
      const totalMinutes = (course.chapters || []).reduce(
        (sum, ch) =>
          sum +
          (ch.lectures || []).reduce(
            (lSum, lec) => lSum + (lec.durationMinutes || 0),
            0
          ),
        0
      );

      return {
        ...course,
        price: 0,
        discount: 0,
        effectivePrice: 0,
        isFree: true,
        enrolledCount: countMap.get(String(course._id)) || 0,
        totalLectures,
        totalMinutes,
      };
    });

    return res.json({ success: true, courses: data });
  } catch (err) {
    return next(err);
  }
}

/**
 * Retrieves a single published course by ID with chapter/lecture outline & resources.
 */
export async function getCourseById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const course = await Course.findById(id).lean();
    if (!course || !course.isPublished) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    const enrolledCount = await Enrollment.countDocuments({ course: course._id });

    return res.json({
      success: true,
      course: {
        ...course,
        price: 0,
        discount: 0,
        effectivePrice: 0,
        isFree: true,
        enrolledCount,
      },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Returns the Gemini AI (or curated fallback) study guide: full roadmap, YouTube videos,
 * and learning websites for a specific course.
 */
export async function getCourseAiGuide(req, res, next) {
  try {
    const { id } = req.params;
    const forceRefresh = req.query.refresh === 'true';

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const course = await Course.findById(id);
    if (!course || !course.isPublished) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    // Serve cached live Gemini guide if already generated and not refreshing
    if (
      !forceRefresh &&
      course.aiGuideCache &&
      course.aiGuideCache.source === 'gemini'
    ) {
      return res.json({
        success: true,
        guide: {
          ...course.aiGuideCache,
          geminiConfigured: isGeminiConfigured(),
        },
      });
    }

    const guide = await generateCourseStudyGuide({
      topic: course.title,
      stack: course.stack,
      level: course.level,
      instructorName: course.instructorName,
      chapters: course.chapters || [],
      existingRoadmap: course.roadmapSteps || [],
      youtubeResources: course.youtubeResources || [],
      websiteResources: course.websiteResources || [],
    });

    if (guide.source === 'gemini') {
      course.aiGuideCache = guide;
      await course.save();
    }

    return res.json({ success: true, guide });
  } catch (err) {
    return next(err);
  }
}

/**
 * Generates an AI study guide (roadmap, YouTube videos, websites) for any custom topic.
 */
export async function generateTopicAiGuide(req, res, next) {
  try {
    const { topic = '', level = 'Beginner' } = req.body;
    const trimmedTopic = topic.trim();

    if (!trimmedTopic) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a topic or technology name.',
      });
    }

    const guide = await generateCourseStudyGuide({
      topic: trimmedTopic,
      stack: trimmedTopic,
      level,
    });

    return res.json({ success: true, topic: trimmedTopic, guide });
  } catch (err) {
    return next(err);
  }
}

function findLectureContext(course, lectureId) {
  for (const ch of course.chapters || []) {
    for (const lec of ch.lectures || []) {
      if (lec.lectureId === lectureId) {
        return { chapter: ch, lecture: lec };
      }
    }
  }
  return { chapter: course.chapters?.[0] || null, lecture: null };
}

/**
 * Answers a learner doubt grounded in a course & active lecture using Gemini AI.
 */
export async function askLectureDoubt(req, res, next) {
  try {
    const { id } = req.params;
    const { lectureId = '', question = '' } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a question about this lecture.',
      });
    }

    const course = await Course.findById(id).lean();
    if (!course || !course.isPublished) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    const { chapter, lecture } = findLectureContext(course, lectureId);
    const reply = await answerLectureDoubt({
      courseTitle: course.title,
      chapterTitle: chapter?.chapterTitle || '',
      lectureTitle: lecture?.lectureTitle || '',
      lectureNotes: lecture?.notes || '',
      question: trimmedQuestion,
      level: course.level,
    });

    return res.json({ success: true, reply });
  } catch (err) {
    return next(err);
  }
}

/**
 * Generates a 3-question comprehension checkpoint quiz for the active lecture.
 */
export async function getLectureQuiz(req, res, next) {
  try {
    const { id } = req.params;
    const { lectureId = '' } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const course = await Course.findById(id).lean();
    if (!course || !course.isPublished) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    const { chapter, lecture } = findLectureContext(course, lectureId);
    const quiz = await generateLectureQuiz({
      courseTitle: course.title,
      chapterTitle: chapter?.chapterTitle || '',
      lectureTitle: lecture?.lectureTitle || '',
      lectureNotes: lecture?.notes || '',
      level: course.level,
    });

    return res.json({ success: true, quiz });
  } catch (err) {
    return next(err);
  }
}

/**
 * Adds or updates a student review on a course.
 */
export async function addCourseReview(req, res, next) {
  try {
    const { id } = req.params;
    const { rating, comment = '' } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid course ID.' });
    }

    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5.',
      });
    }

    const course = await Course.findById(id);
    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: 'Course not found.' });
    }

    const existingIdx = course.reviews.findIndex(
      (r) => r.userId === req.authUserId
    );
    if (existingIdx >= 0) {
      course.reviews[existingIdx].rating = numericRating;
      course.reviews[existingIdx].comment = comment.trim();
      course.reviews[existingIdx].userName = req.currentUser.name;
    } else {
      course.reviews.unshift({
        userId: req.authUserId,
        userName: req.currentUser.name,
        rating: numericRating,
        comment: comment.trim(),
      });
    }

    const count = course.reviews.length;
    const sum = course.reviews.reduce((acc, r) => acc + r.rating, 0);
    course.ratingCount = count;
    course.ratingAverage = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;

    await course.save();

    return res.status(201).json({
      success: true,
      reviews: course.reviews,
      ratingAverage: course.ratingAverage,
      ratingCount: course.ratingCount,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Returns beginner-friendly stack roadmaps enriched with matching course IDs from MongoDB.
 */
export async function getStackRoadmaps(req, res, next) {
  try {
    const publishedCourses = await Course.find({ isPublished: true })
      .select('_id slug title level thumbnail stack')
      .lean();

    const bySlug = new Map(
      publishedCourses.filter((c) => c.slug).map((c) => [c.slug, c])
    );

    const roadmaps = STACK_ROADMAPS.map((rm) => ({
      ...rm,
      steps: rm.steps.map((st) => {
        const matchedCourse = bySlug.get(st.courseSlug) || null;
        return {
          ...st,
          course: matchedCourse
            ? {
                _id: matchedCourse._id,
                title: matchedCourse.title,
                level: matchedCourse.level,
                isFree: true,
              }
            : null,
        };
      }),
    }));

    return res.json({ success: true, roadmaps });
  } catch (err) {
    return next(err);
  }
}
