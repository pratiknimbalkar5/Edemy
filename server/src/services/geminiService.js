import { GoogleGenAI, Type } from '@google/genai';

export function isGeminiConfigured() {
  const key = process.env.GEMINI_API_KEY || '';
  return Boolean(key) && !key.startsWith('your_');
}

function buildYoutubeSearchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

const GUIDE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    roadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          estimatedHours: { type: Type.STRING },
          summary: { type: Type.STRING },
          keyTopics: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          practiceTask: { type: Type.STRING },
          resources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ['label', 'url'],
            },
          },
        },
        required: [
          'stepNumber',
          'title',
          'estimatedHours',
          'summary',
          'keyTopics',
          'practiceTask',
          'resources',
        ],
      },
    },
    youtubeVideos: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          channel: { type: Type.STRING },
          searchQuery: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['title', 'channel', 'searchQuery', 'reason'],
      },
    },
    websites: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          url: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ['title', 'url', 'description'],
      },
    },
  },
  required: ['overview', 'roadmap', 'youtubeVideos', 'websites'],
};

/**
 * Generates a detailed 7-9 step learning roadmap, YouTube video recommendations,
 * and learning websites using Google Gemini API when `GEMINI_API_KEY` is configured,
 * or returns a structured 7-step curated guide from the course's resources.
 */
export async function generateCourseStudyGuide({
  topic,
  stack = '',
  level = 'Beginner',
  instructorName = '',
  chapters = [],
  existingRoadmap = [],
  youtubeResources = [],
  websiteResources = [],
}) {
  if (isGeminiConfigured()) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const syllabusOutline = chapters
        .map(
          (ch, i) =>
            `${i + 1}. ${ch.chapterTitle}: ${(ch.lectures || [])
              .map((l) => l.lectureTitle)
              .join(', ')}`
        )
        .join('\n');

      const prompt = `You are an expert computer science educator on Edemy.
Create an easy-to-understand, comprehensive, step-by-step study guide for:
Topic / Course: "${topic}"
Tech Stack: "${stack || 'General Software Development'}"
Difficulty Level: "${level}"
${instructorName ? `YouTube Creator / Channel: "${instructorName}"` : ''}
${syllabusOutline ? `Course Syllabus:\n${syllabusOutline}` : ''}

Return:
1. "overview": A clear 2-3 sentence summary explaining what the student will learn and build.
2. "roadmap": 7 to 9 detailed progressive steps (NOT just 4 steps) taking the learner from fundamentals to real-world mastery. Each step MUST include:
   - stepNumber (1..N)
   - title (clear milestone name)
   - estimatedHours (e.g. "2-3 hours")
   - summary (2 sentences in simple, encouraging language)
   - keyTopics (4 to 5 specific topics to cover)
   - practiceTask (one concrete hands-on exercise or mini-project to practice this step)
   - resources (2 clickable learning links with label and full https:// url — official docs, interactive tutorials, or YouTube search/playlists)
3. "youtubeVideos": 4 valuable YouTube courses/tutorials for this exact topic (preferring ${instructorName || 'top educators'} and well-known channels like freeCodeCamp.org, Traversy Media, Codevolution, Net Ninja, Corey Schafer, Amigoscode, TechWorld with Nana, Bro Code, Chai aur Code), with title, exact channel name, searchQuery, and reason.
4. "websites": 4 trusted documentation & interactive learning websites (official docs, MDN, roadmap.sh, freeCodeCamp, etc.) with title, full https:// url, and description.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: GUIDE_RESPONSE_SCHEMA,
          temperature: 0.4,
        },
      });

      const parsed = JSON.parse(response.text);
      return {
        source: 'gemini',
        geminiConfigured: true,
        generatedAt: new Date().toISOString(),
        overview: parsed.overview,
        roadmap: (parsed.roadmap || []).map((step, idx) => ({
          ...step,
          stepNumber: step.stepNumber || idx + 1,
          resources: (step.resources || []).map((r) => ({
            label: r.label,
            url: r.url?.startsWith('http') ? r.url : `https://${r.url}`,
          })),
        })),
        youtubeVideos: (parsed.youtubeVideos || []).map((v) => ({
          title: v.title,
          channelOrSource: v.channel,
          url: buildYoutubeSearchUrl(v.searchQuery || `${v.title} ${v.channel}`),
          description: v.reason,
        })),
        websites: (parsed.websites || []).map((w) => ({
          title: w.title,
          url: w.url?.startsWith('http') ? w.url : `https://${w.url}`,
          description: w.description,
        })),
      };
    } catch (err) {
      console.warn(
        'Gemini API request failed, falling back to curated guide:',
        err.message
      );
    }
  }

  return buildCuratedGuide({
    topic,
    stack,
    level,
    instructorName,
    chapters,
    existingRoadmap,
    youtubeResources,
    websiteResources,
  });
}

function buildCuratedGuide({
  topic,
  stack,
  level,
  instructorName,
  chapters,
  existingRoadmap,
  youtubeResources,
  websiteResources,
}) {
  const defaultSites =
    websiteResources.length > 0
      ? websiteResources
      : [
          {
            title: 'MDN Web Docs',
            url: 'https://developer.mozilla.org/',
            description: 'Authoritative web and programming documentation.',
          },
          {
            title: 'roadmap.sh – Developer Roadmaps',
            url: 'https://roadmap.sh/',
            description: 'Interactive step-by-step developer roadmaps.',
          },
          {
            title: 'freeCodeCamp',
            url: 'https://www.freecodecamp.org/',
            description: 'Coding tutorials, projects, and exercises.',
          },
        ];

  const defaultVideos =
    youtubeResources.length > 0
      ? youtubeResources
      : [
          {
            title: `${topic} Full Course`,
            channelOrSource: instructorName || 'freeCodeCamp.org',
            url: buildYoutubeSearchUrl(
              `${topic} ${instructorName || 'full course'}`
            ),
            description:
              'Complete step-by-step video walkthrough with real examples.',
          },
          {
            title: `${topic} Crash Course & Hands-on Project`,
            channelOrSource: 'Traversy Media',
            url: buildYoutubeSearchUrl(`${topic} crash course Traversy Media`),
            description:
              'Project-focused explanation of practical workflows.',
          },
          {
            title: `${topic} Playlist Series`,
            channelOrSource: 'Net Ninja',
            url: buildYoutubeSearchUrl(`${topic} playlist Net Ninja`),
            description:
              'Bite-sized episodes breaking down each concept clearly.',
          },
        ];

  const primaryDoc = defaultSites[0];
  const primaryVideo = defaultVideos[0];

  const roadmapTemplates = [
    {
      title: `Environment Setup & ${topic} Overview`,
      estimatedHours: '1–2 hours',
      summary: `Understand why ${topic} is used in ${stack || 'modern development'} and set up your tools locally.`,
      keyTopics: ['Toolchain Setup', 'Folder Structure', 'Core Mental Model', 'Hello World'],
      practiceTask: `Initialize a fresh ${topic} starter project and run it locally.`,
    },
    {
      title: 'Core Syntax & Fundamental Building Blocks',
      estimatedHours: '3–4 hours',
      summary: `Master the foundational concepts and conventions needed for ${level}-level ${topic} development.`,
      keyTopics: ['Core Syntax', 'Data Flow', 'Configuration', 'Common Patterns'],
      practiceTask: `Build a small single-feature demo practicing core ${topic} primitives.`,
    },
    {
      title: 'Component / Module Design & Reusability',
      estimatedHours: '3–4 hours',
      summary: 'Break larger problems into clean, maintainable modules with clear responsibilities.',
      keyTopics: ['Modular Code', 'Reusable Helpers', 'Clean Naming', 'Error Handling'],
      practiceTask: 'Refactor your starter demo into 3 clean, reusable modules.',
    },
    {
      title: 'Data Persistence, State & API Integration',
      estimatedHours: '4–5 hours',
      summary: 'Connect your logic to APIs, databases, or structured state containers safely.',
      keyTopics: ['Async Operations', 'Validation', 'CRUD Workflows', 'Edge Cases'],
      practiceTask: 'Implement full Create, Read, Update, and Delete flow with validation.',
    },
    {
      title: 'Authentication, Security & Best Practices',
      estimatedHours: '2–3 hours',
      summary: 'Protect routes, sanitize user inputs, and keep secrets safely in environment variables.',
      keyTopics: ['Input Sanitization', 'Environment Secrets', 'Access Control', 'Clean Logs'],
      practiceTask: 'Audit your project for hardcoded secrets and missing input checks.',
    },
    {
      title: 'Testing, Debugging & Performance Tuning',
      estimatedHours: '2–3 hours',
      summary: 'Write automated checks and diagnose bottlenecks before shipping to users.',
      keyTopics: ['Automated Tests', 'Browser/Server DevTools', 'Optimization', 'Profiling'],
      practiceTask: 'Write at least 3 automated tests covering happy paths and failure cases.',
    },
    {
      title: 'Capstone Project & Cloud Deployment',
      estimatedHours: '4–6 hours',
      summary: 'Bring every skill together into a portfolio-ready project and publish it online.',
      keyTopics: ['Git & GitHub', 'Production Build', 'Hosting & CI/CD', 'Documentation'],
      practiceTask: `Deploy your finished ${topic} project online and document it in README.md.`,
    },
  ];

  const roadmap = roadmapTemplates.map((tpl, idx) => {
    const customStep = existingRoadmap[idx];
    const chapterTopics = chapters[idx]?.lectures?.map((l) => l.lectureTitle);
    return {
      stepNumber: idx + 1,
      title: customStep?.title || tpl.title,
      estimatedHours: tpl.estimatedHours,
      summary: customStep?.summary || tpl.summary,
      keyTopics: chapterTopics?.length ? chapterTopics : tpl.keyTopics,
      practiceTask: tpl.practiceTask,
      resources: [
        { label: primaryDoc.title, url: primaryDoc.url },
        { label: primaryVideo.title, url: primaryVideo.url },
      ],
    };
  });

  return {
    source: 'curated',
    geminiConfigured: isGeminiConfigured(),
    generatedAt: new Date().toISOString(),
    overview: `Detailed 7-step roadmap, YouTube courses, and official learning websites to master ${topic}.`,
    roadmap,
    youtubeVideos: defaultVideos,
    websites: defaultSites,
  };
}
