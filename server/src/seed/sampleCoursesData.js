export const SAMPLE_COURSES = [
  // ======================== BEGINNER (9) ========================
  {
    slug: 'harvard-cs50x-cs',
    title: 'CS50x – Introduction to Computer Science',
    subtitle:
      'Harvard’s foundational multi-lecture computer science course covering algorithms, C & arrays.',
    description:
      'Learn how to think algorithmically and solve problems efficiently with Harvard University’s CS50x taught by Prof. David J. Malan. Includes multi-part lectures across computational thinking, C programming, and memory/arrays.',
    stack: 'System Design & AI',
    category: 'Programming',
    level: 'Beginner',
    sourcePlatform: 'Harvard CS50',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/harvard-cs50x-cs.svg',
    instructorName: 'Harvard CS50',
    isPublished: true,
    ratingAverage: 5.0,
    ratingCount: 2,
    reviews: [
      {
        userId: 'seed_rev_1',
        userName: 'Riya Patel',
        rating: 5,
        comment: 'Best computer science foundation course anywhere!',
      },
      {
        userId: 'seed_rev_2',
        userName: 'Arjun Nair',
        rating: 5,
        comment: 'Multiple clear lectures make complex CS topics simple.',
      },
    ],
    youtubeResources: [
      {
        title: 'CS50x Full Lecture Playlist',
        channelOrSource: 'Harvard CS50',
        url: 'https://www.youtube.com/watch?v=UuIEbpQms8o',
        description: 'Official Harvard CS50x lecture series.',
      },
    ],
    websiteResources: [
      {
        title: 'Harvard CS50x Official Portal',
        url: 'https://cs50.harvard.edu/x/',
        description: 'Official problem sets, notes, and lecture slides.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Computational Thinking & Scratch',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Lecture 0 – Computational Thinking & Scratch',
            durationMinutes: 105,
            videoUrl: 'https://www.youtube.com/embed/UuIEbpQms8o',
            notes: 'Binary, ASCII, algorithms, loops, and conditionals.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'C Programming & Data Representation',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Lecture 1 – C Syntax, Types & Loops',
            durationMinutes: 120,
            videoUrl: 'https://www.youtube.com/embed/89cbCbWrM4U',
            notes: 'Functions, variables, integer overflow, and memory.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Lecture 2 – Compiling, Debugging & Arrays',
            durationMinutes: 115,
            videoUrl: 'https://www.youtube.com/embed/h5Gc1n8ZuU8',
            notes: 'Arrays, strings, and command-line arguments in C.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-3',
        chapterTitle: 'Algorithms & Memory Management',
        lectures: [
          {
            lectureId: 'lec-301',
            lectureTitle: 'Lecture 3 – Searching, Sorting & Recursion',
            durationMinutes: 110,
            videoUrl: 'https://www.youtube.com/embed/6Svu_ae5ebk',
            notes: 'Linear search, binary search, merge sort, and Big-O.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-302',
            lectureTitle: 'Lecture 4 – Pointers, Stack & Heap Memory',
            durationMinutes: 120,
            videoUrl: 'https://www.youtube.com/embed/db0H0U13YsA',
            notes: 'Hexadecimal, pointers, malloc, and memory safety.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'mit-60001-python-cs',
    title: 'MIT 6.0001 – Intro to Computer Science & Python',
    subtitle:
      'MIT OpenCourseWare multi-lecture Python series covering computation, branching & strings.',
    description:
      'Official MIT OpenCourseWare introductory Python and computer science lectures. Learn computation fundamentals, branching, iteration, string manipulation, and approximation algorithms.',
    stack: 'Python & Data Stack',
    category: 'Programming',
    level: 'Beginner',
    sourcePlatform: 'MIT OpenCourseWare',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/mit-60001-python-cs.svg',
    instructorName: 'MIT OpenCourseWare',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [],
    youtubeResources: [
      {
        title: 'MIT 6.0001 Python Lectures Playlist',
        channelOrSource: 'MIT OpenCourseWare',
        url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP63WbdFxL8giv4yhgdMGaZNA',
        description: 'MIT official undergraduate Python lectures.',
      },
    ],
    websiteResources: [
      {
        title: 'MIT OCW 6.0001 Course Materials',
        url: 'https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/',
        description: 'Official lecture slides, code files, and problem sets.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Foundations of Computation & Python',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Lecture 1 – What is Computation?',
            durationMinutes: 43,
            videoUrl: 'https://www.youtube.com/embed/nykOeWgQcHM',
            notes: 'Declarative vs imperative knowledge and Python objects.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Lecture 2 – Branching and Iteration',
            durationMinutes: 44,
            videoUrl: 'https://www.youtube.com/embed/0jljZRnHwOI',
            notes: 'Strings, input/output, while loops, and for loops.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Algorithms, Functions & Collections',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Lecture 3 – String Manipulation & Bisection Search',
            durationMinutes: 45,
            videoUrl: 'https://www.youtube.com/embed/SE4P7IVCunE',
            notes: 'Guess-and-check, approximations, and binary search.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Lecture 4 – Decomposition, Abstraction & Functions',
            durationMinutes: 41,
            videoUrl: 'https://www.youtube.com/embed/MjbuarJ7SE0',
            notes: 'Variable scope, function arguments, and modular design.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Lecture 5 – Tuples, Lists, Aliasing & Mutability',
            durationMinutes: 41,
            videoUrl: 'https://www.youtube.com/embed/RvRKT-jXvko',
            notes: 'Understand mutable lists, cloning, and tuple immutability.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'freecodecamp-html-css',
    title: 'HTML5, CSS3 & Git Web Foundations',
    subtitle:
      'Multi-lesson web fundamentals covering semantic HTML, modern CSS, and Git & GitHub.',
    description:
      'Start web development cleanly with freeCodeCamp.org. Progress step by step from semantic HTML5 and CSS Flexbox/Grid to versioning your websites with Git and GitHub.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Beginner',
    sourcePlatform: 'freeCodeCamp.org',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/freecodecamp-html-css.svg',
    instructorName: 'freeCodeCamp.org',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [],
    youtubeResources: [
      {
        title: 'CSS Full Course – Flexbox & Grid',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=ieTHC78giGQ',
        description: 'Beginner-to-pro HTML & CSS course.',
      },
    ],
    websiteResources: [
      {
        title: 'MDN Web Development Learning Area',
        url: 'https://developer.mozilla.org/en-US/docs/Learn',
        description: 'Authoritative HTML, CSS, and web guides.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'HTML5 & CSS3 Design',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'HTML Website Structure & Semantic Tags',
            durationMinutes: 60,
            videoUrl: 'https://www.youtube.com/embed/pQN-pnXPaVg',
            notes: 'Learn semantic tags, forms, links, and accessibility.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Flexbox, CSS Grid & Responsive Layouts',
            durationMinutes: 86,
            videoUrl: 'https://www.youtube.com/embed/ieTHC78giGQ',
            notes: 'Build responsive multi-section web pages.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Version Control for Web Projects',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Git & GitHub Complete Crash Course',
            durationMinutes: 68,
            videoUrl: 'https://www.youtube.com/embed/RGOj5yH7evk',
            notes: 'Track changes, branch, and push your site to GitHub.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'codewithharry-web-dev',
    title: 'Sigma Web Development Course (Multi-Episode)',
    subtitle:
      'Step-by-step web development lessons from first HTML page to JavaScript DOM.',
    description:
      'Follow CodeWithHarry’s structured multi-episode web development series. Progress lesson by lesson through creating your first website, HTML structure, headings/links, and JavaScript foundations.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/codewithharry-web-dev.svg',
    instructorName: 'CodeWithHarry',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [],
    youtubeResources: [
      {
        title: 'Sigma Web Development Course Playlist',
        channelOrSource: 'CodeWithHarry',
        url: 'https://www.youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w',
        description: 'Step-by-step web development playlist.',
      },
    ],
    websiteResources: [
      {
        title: 'MDN HTML Elements Reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element',
        description: 'Reference for all HTML5 tags.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Setup & HTML Foundations',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Tutorial #1 – Installing VS Code & How Websites Work',
            durationMinutes: 31,
            videoUrl: 'https://www.youtube.com/embed/tVzUXW6siu0',
            notes: 'Understand how browsers work and set up VS Code.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Tutorial #2 – Your First HTML Website',
            durationMinutes: 29,
            videoUrl: 'https://www.youtube.com/embed/kJEsTjH5mVg',
            notes: 'Run your first local HTML page with Live Server.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-103',
            lectureTitle: 'Tutorial #3 – Basic Structure of an HTML Website',
            durationMinutes: 11,
            videoUrl: 'https://www.youtube.com/embed/BGeDBfCIqas',
            notes: 'Understand head, body, meta tags, and scripts.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Elements, Media, Tables & SEO',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Tutorial #4 – Headings, Paragraphs & Links in HTML',
            durationMinutes: 20,
            videoUrl: 'https://www.youtube.com/embed/nXba2-mgn1k',
            notes: 'Create structured text and anchor navigation.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Tutorial #5 – Images, Lists & Tables in HTML',
            durationMinutes: 18,
            videoUrl: 'https://www.youtube.com/embed/1BsVhumGlNc',
            notes: 'Build structured tables, lists, and responsive images.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Tutorial #6 – SEO & Core Web Vitals in HTML',
            durationMinutes: 13,
            videoUrl: 'https://www.youtube.com/embed/CyRlWlaJnTY',
            notes: 'Improve page performance, meta descriptions, and CLS/LCP.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'chai-aur-code-javascript',
    title: 'Complete JavaScript Series – Basics to Async',
    subtitle:
      'Multi-episode JavaScript course covering variables, arrays, objects, DOM & promises.',
    description:
      'Learn JavaScript thoroughly lesson by lesson with Hitesh Choudhary (Chai aur Code). Progress through core data types, arrays & objects, DOM events, and asynchronous promises.',
    stack: 'MERN Stack',
    category: 'Programming',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/chai-aur-code-javascript.svg',
    instructorName: 'Chai aur Code',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [],
    youtubeResources: [
      {
        title: 'Complete JavaScript Playlist',
        channelOrSource: 'Chai aur Code',
        url: 'https://www.youtube.com/playlist?list=PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37',
        description: 'Full multi-part JavaScript playlist.',
      },
    ],
    websiteResources: [
      {
        title: 'JavaScript.info',
        url: 'https://javascript.info/',
        description: 'The Modern JavaScript Tutorial.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Variables & Memory',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Episode 1 – JavaScript Setup & Execution',
            durationMinutes: 5,
            videoUrl: 'https://www.youtube.com/embed/Hr5iLG7sUa0',
            notes: 'Node.js runtime setup and first JS script.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Episode 2 – Let, Const & Var in JavaScript',
            durationMinutes: 17,
            videoUrl: 'https://www.youtube.com/embed/yY0bKZNYmJs',
            notes: 'Understand block scope and variable declarations.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Data Types & Arrays',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Episode 3 – Data Types Summary in JavaScript',
            durationMinutes: 18,
            videoUrl: 'https://www.youtube.com/embed/suMvZWjjKbo',
            notes: 'Primitive vs reference types and memory allocation.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Episode 4 – Arrays Deep Dive in JavaScript',
            durationMinutes: 19,
            videoUrl: 'https://www.youtube.com/embed/cejBux2gtEE',
            notes: 'Manipulate arrays, slices, and methods cleanly.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-3',
        chapterTitle: 'Functions & Execution Stack',
        lectures: [
          {
            lectureId: 'lec-301',
            lectureTitle: 'Episode 5 – Functions & Parameters in JavaScript',
            durationMinutes: 19,
            videoUrl: 'https://www.youtube.com/embed/Bn56WahG_t0',
            notes: 'Master parameters, return values, and scope.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-302',
            lectureTitle: 'Episode 6 – JS Execution Context & Call Stack',
            durationMinutes: 26,
            videoUrl: 'https://www.youtube.com/embed/ByhtOgF6uYM',
            notes: 'How JavaScript executes code in call stacks.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'chai-aur-code-python',
    title: 'Complete Python Series – Foundations to Projects',
    subtitle:
      'Multi-episode Python playlist covering internals, data structures, OOP & databases.',
    description:
      'Master Python step by step with Chai aur Code. Covers Python internals, mutable vs immutable types, functions, decorators, OOP, and real-world projects.',
    stack: 'Python & Data Stack',
    category: 'Programming',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/chai-aur-code-python.svg',
    instructorName: 'Chai aur Code',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Python Series Playlist',
        channelOrSource: 'Chai aur Code',
        url: 'https://www.youtube.com/playlist?list=PLu71SKxNbfoBsMugTFALhdLlZ5VOqCg2s',
        description: 'Complete multi-part Python series.',
      },
    ],
    websiteResources: [
      {
        title: 'Python 3 Official Docs',
        url: 'https://docs.python.org/3/tutorial/',
        description: 'Standard Python documentation.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Python Basics & Internals',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Episode 1 – Python Setup & Series Intro',
            durationMinutes: 8,
            videoUrl: 'https://www.youtube.com/embed/Ca5DLSDfPec',
            notes: 'Get started cleanly with Python 3 development.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Episode 2 – Python Inner Working & Bytecode',
            durationMinutes: 19,
            videoUrl: 'https://www.youtube.com/embed/3HTKc-ZgZbg',
            notes: 'How Python compiles scripts to bytecode under the hood.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Dictionaries, Loops & OOP',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Episode 3 – Dictionaries in Python',
            durationMinutes: 26,
            videoUrl: 'https://www.youtube.com/embed/DHQWUXeEvow',
            notes: 'Work with keys, values, slicing, and nested dictionaries.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Episode 4 – Behind the Scene of Loops in Python',
            durationMinutes: 29,
            videoUrl: 'https://www.youtube.com/embed/_VxQ5jzo37o',
            notes: 'Understand iterators, __next__, and loop internals.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Episode 5 – Object-Oriented Programming in Python',
            durationMinutes: 68,
            videoUrl: 'https://www.youtube.com/embed/6soT3DMBJGQ',
            notes: 'Classes, inheritance, encapsulation, and decorators.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'bro-code-python-oneshot',
    title: 'Python Full Course for Beginners (12h One-Shot)',
    subtitle:
      'Complete 12-hour One-Shot Python course covering syntax, OOP, files & mini-projects.',
    description:
      'All-in-one One-Shot Python course taught by Bro Code. Covers variables, loops, functions, collections, OOP, exception handling, and hands-on projects.',
    stack: 'Python & Data Stack',
    category: 'Programming',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/bro-code-python-oneshot.svg',
    instructorName: 'Bro Code',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Python Full Course (12 Hours)',
        channelOrSource: 'Bro Code',
        url: 'https://www.youtube.com/watch?v=ix9cRaBkVe0',
        description: 'Complete 12-hour Python one-shot video.',
      },
    ],
    websiteResources: [
      {
        title: 'Real Python Tutorials',
        url: 'https://realpython.com/',
        description: 'In-depth Python articles and guides.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Complete Python One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Python Full Course (12-Hour One-Shot)',
            durationMinutes: 720,
            videoUrl: 'https://www.youtube.com/embed/ix9cRaBkVe0',
            notes: 'Single comprehensive One-Shot course by Bro Code.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'traversy-tailwind-oneshot',
    title: 'Tailwind CSS Crash Course (One-Shot)',
    subtitle:
      'One-shot guide to building responsive landing pages with utility-first CSS.',
    description:
      'Learn Tailwind CSS in one focused session with Brad Traversy (Traversy Media). Configure Tailwind, use Flexbox & Grid utilities, and design responsive UIs.',
    stack: 'Frontend Stack',
    category: 'UI/UX Design',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/traversy-tailwind-oneshot.svg',
    instructorName: 'Traversy Media',
    isPublished: true,
    ratingAverage: 4.8,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Tailwind CSS Crash Course',
        channelOrSource: 'Traversy Media',
        url: 'https://www.youtube.com/watch?v=UBOj6rqRUME',
        description: 'One-shot Tailwind CSS tutorial.',
      },
    ],
    websiteResources: [
      {
        title: 'Tailwind CSS Official Docs',
        url: 'https://tailwindcss.com/docs',
        description: 'Official Tailwind utility reference.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Tailwind CSS One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Tailwind CSS Crash Course (One-Shot)',
            durationMinutes: 90,
            videoUrl: 'https://www.youtube.com/embed/UBOj6rqRUME',
            notes: 'Complete Tailwind crash course by Traversy Media.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'freecodecamp-postgresql-oneshot',
    title: 'SQL & PostgreSQL Full Course (One-Shot)',
    subtitle:
      '4-hour One-Shot course on relational databases, SQL queries, joins & constraints.',
    description:
      'Master SQL and PostgreSQL in one complete video course from freeCodeCamp.org. Covers table design, joins, grouping, foreign keys, and query optimization.',
    stack: 'Backend & Databases',
    category: 'Backend & Databases',
    level: 'Beginner',
    sourcePlatform: 'freeCodeCamp.org',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/freecodecamp-postgresql-oneshot.svg',
    instructorName: 'freeCodeCamp.org',
    isPublished: true,
    ratingAverage: 4.8,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'PostgreSQL Full Course',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=qw--VYLpxG4',
        description: 'Complete 4-hour SQL & PostgreSQL course.',
      },
    ],
    websiteResources: [
      {
        title: 'PostgreSQL Official Tutorial',
        url: 'https://www.postgresql.org/docs/current/tutorial.html',
        description: 'Official PostgreSQL documentation.',
      },
      {
        title: 'SQLBolt Interactive SQL',
        url: 'https://sqlbolt.com/',
        description: 'Interactive SQL practice exercises.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'PostgreSQL One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'SQL & PostgreSQL Full Course (One-Shot)',
            durationMinutes: 255,
            videoUrl: 'https://www.youtube.com/embed/qw--VYLpxG4',
            notes: 'Covers SELECT, JOIN, GROUP BY, and constraints.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },

  // ======================== INTERMEDIATE (8) ========================
  {
    slug: 'net-ninja-modern-react',
    title: 'Full Modern React Tutorial Series',
    subtitle:
      '5-episode structured React series covering app creation, templates, components & events.',
    description:
      'Learn modern React step by step with Shaun Pelling (Net Ninja). Progress episode by episode from creating a React app to building multi-component templates and handling user events.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/net-ninja-modern-react.svg',
    instructorName: 'Net Ninja',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [
      {
        userId: 'seed_rev_3',
        userName: 'Devansh Joshi',
        rating: 5,
        comment: 'Small focused episodes make React super easy to learn.',
      },
    ],
    youtubeResources: [
      {
        title: 'Full Modern React Tutorial Playlist',
        channelOrSource: 'Net Ninja',
        url: 'https://www.youtube.com/playlist?list=PL4cUxeGkcC9gZD-Tvwfod2gaISzfRiP9d',
        description: 'Complete structured React playlist.',
      },
    ],
    websiteResources: [
      {
        title: 'React.dev Official Docs',
        url: 'https://react.dev/learn',
        description: 'Official React documentation.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Getting Started with React',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: '#1 – Introduction to Modern React',
            durationMinutes: 6,
            videoUrl: 'https://www.youtube.com/embed/j942wKiXFu8',
            notes: 'Course overview and how React apps work.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: '#2 – Creating a React Application',
            durationMinutes: 13,
            videoUrl: 'https://www.youtube.com/embed/kVeOpcw4GWY',
            notes: 'Explore React folder structure and entry files.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Components, Templates & Styling',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: '#3 – Components & Templates',
            durationMinutes: 7,
            videoUrl: 'https://www.youtube.com/embed/9D1x7-2FmTA',
            notes: 'Write JSX templates and root components.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: '#4 – Dynamic Values in Templates',
            durationMinutes: 6,
            videoUrl: 'https://www.youtube.com/embed/pnhO8UaCgxg',
            notes: 'Inject JavaScript expressions dynamically into JSX.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: '#5 – Multiple Components',
            durationMinutes: 6,
            videoUrl: 'https://www.youtube.com/embed/0sSYmRImgRY',
            notes: 'Nest Navbar and Home components cleanly.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-204',
            lectureTitle: '#6 – Adding Styles to Components',
            durationMinutes: 7,
            videoUrl: 'https://www.youtube.com/embed/NbTrGcz4DW8',
            notes: 'Style React components cleanly.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'chai-aur-code-react',
    title: 'Complete React.js Engineering Series',
    subtitle:
      'Multi-episode React series covering Vite setup, hooks, Tailwind props, Router & Redux.',
    description:
      'Master modern React.js video by video with Chai aur Code. Progress from Vite React setup and custom hooks to React Router, Context API, and Redux Toolkit.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/chai-aur-code-react.svg',
    instructorName: 'Chai aur Code',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Complete React.js Series Playlist',
        channelOrSource: 'Chai aur Code',
        url: 'https://www.youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige',
        description: 'Structured React.js video series.',
      },
    ],
    websiteResources: [
      {
        title: 'React.dev Learn Guide',
        url: 'https://react.dev/learn',
        description: 'Official React hooks & state docs.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'React Fundamentals & Virtual DOM',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Episode 1 – React Roadmap & Why React',
            durationMinutes: 30,
            videoUrl: 'https://www.youtube.com/embed/vz1RlUyrc3w',
            notes: 'Understand React mental models and SPA benefits.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Episode 2 – Create React Projects with Vite',
            durationMinutes: 35,
            videoUrl: 'https://www.youtube.com/embed/k3KqQvywToE',
            notes: 'Initialize fast Vite React workspaces.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Hooks, Props & State Management',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Episode 3 – Hooks & Virtual DOM Fiber',
            durationMinutes: 28,
            videoUrl: 'https://www.youtube.com/embed/lI7IIOWM0Mo',
            notes: 'How React updates state efficiently.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Episode 4 – Tailwind CSS & Props in React',
            durationMinutes: 32,
            videoUrl: 'https://www.youtube.com/embed/bB6707XzCNc',
            notes: 'Pass reusable props and compose cards.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-3',
        chapterTitle: 'Router, Context & Projects',
        lectures: [
          {
            lectureId: 'lec-301',
            lectureTitle: 'Episode 5 – useEffect, useRef & useCallback',
            durationMinutes: 57,
            videoUrl: 'https://www.youtube.com/embed/Lt4vy8hfc-s',
            notes: 'Build real interactive hooks-driven apps.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-302',
            lectureTitle: 'Episode 6 – React Router Crash Course',
            durationMinutes: 65,
            videoUrl: 'https://www.youtube.com/embed/VJov5QWEKE4',
            notes: 'Build multi-page routes cleanly with React Router.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'chai-aur-code-backend',
    title: 'Node.js, Express & MongoDB Backend Series',
    subtitle:
      '4-part production backend course covering Mongoose models, JWT auth & pipelines.',
    description:
      'Build real-world backend APIs step by step with Chai aur Code. Covers professional folder structure, MongoDB connection, Mongoose models, JWT access/refresh tokens, and aggregation pipelines.',
    stack: 'Backend & Databases',
    category: 'Backend & Databases',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/chai-aur-code-backend.svg',
    instructorName: 'Chai aur Code',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Chai aur Backend Playlist',
        channelOrSource: 'Chai aur Code',
        url: 'https://www.youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_NS-ZAh6v7HhYqHW',
        description: 'Complete Node.js & MongoDB backend playlist.',
      },
    ],
    websiteResources: [
      {
        title: 'Express.js Guide',
        url: 'https://expressjs.com/',
        description: 'Official Express routing and middleware docs.',
      },
      {
        title: 'MongoDB Docs',
        url: 'https://www.mongodb.com/docs/',
        description: 'Database modeling and aggregation docs.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Backend Setup & Data Modeling',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Episode 1 – Backend Architecture & Roadmap',
            durationMinutes: 29,
            videoUrl: 'https://www.youtube.com/embed/EH3vGeqeIAo',
            notes: 'Understand servers, HTTP, databases, and project structure.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Episode 2 – Data Modelling with Mongoose',
            durationMinutes: 56,
            videoUrl: 'https://www.youtube.com/embed/VbGl3msgce8',
            notes: 'Design clean MongoDB schemas and relationships.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Database, File Uploads & Controllers',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Episode 3 – Connecting Database in MERN with Debugging',
            durationMinutes: 41,
            videoUrl: 'https://www.youtube.com/embed/w4z8Py-UoNk',
            notes: 'Clean async MongoDB connection with error handling.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Episode 4 – File Uploads in Backend with Multer',
            durationMinutes: 38,
            videoUrl: 'https://www.youtube.com/embed/6KPXn2Ha0cM',
            notes: 'Handle file uploads cleanly in Express.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-3',
        chapterTitle: 'Routers, Controllers & JWT Auth',
        lectures: [
          {
            lectureId: 'lec-301',
            lectureTitle: 'Episode 5 – Routers & Controllers Architecture',
            durationMinutes: 30,
            videoUrl: 'https://www.youtube.com/embed/HqcGLJSORaA',
            notes: 'Structure Express routes and controller validation.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-302',
            lectureTitle: 'Episode 6 – Access/Refresh Tokens & Auth Middleware',
            durationMinutes: 63,
            videoUrl: 'https://www.youtube.com/embed/7DVpag3cO0g',
            notes: 'Protect private endpoints cleanly with JWT cookies.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'edemy-mern-fullstack',
    title: 'Full-Stack MERN Engineering (Multi-Module)',
    subtitle:
      '4-module Edemy Studio curriculum connecting React UIs to Node, Express & MongoDB.',
    description:
      'Structured multi-video MERN curriculum curated by Edemy Studio. Learn full-stack architecture, React hooks, Express REST APIs, and MongoDB database modeling.',
    stack: 'MERN Stack',
    category: 'Web Development',
    level: 'Intermediate',
    sourcePlatform: 'Edemy Studio',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/edemy-mern-fullstack.svg',
    instructorName: 'Edemy Studio',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [],
    youtubeResources: [
      {
        title: 'Node.js & Express Full Course',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=Oe421EPjeBE',
        description: 'Backend API development with Express.',
      },
    ],
    websiteResources: [
      {
        title: 'The Odin Project – Full Stack JS',
        url: 'https://www.theodinproject.com/paths/full-stack-javascript',
        description: 'Open-source full-stack project curriculum.',
      },
      {
        title: 'MongoDB University',
        url: 'https://learn.mongodb.com/',
        description: 'Official MongoDB developer courses.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Frontend React Layer',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Module 1 – Full-Stack Architecture & React Intro',
            durationMinutes: 45,
            videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8',
            notes: 'Understand how React communicates with Express APIs.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Module 2 – React Hooks & State Workflows',
            durationMinutes: 25,
            videoUrl: 'https://www.youtube.com/embed/TNhaISOUy6Q',
            notes: 'Manage form inputs, loading states, and routing.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Backend Node.js & MongoDB Layer',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Module 3 – MongoDB Schemas & Queries',
            durationMinutes: 30,
            videoUrl: 'https://www.youtube.com/embed/ofme2o29ngU',
            notes: 'Design schemas for Users, Courses, and Enrollments.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Module 4 – Node.js & Express REST APIs',
            durationMinutes: 45,
            videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE',
            notes: 'Connect controllers, validation, and error middleware.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'corey-schafer-python',
    title: 'Python Core & Data Structures (6-Part Series)',
    subtitle:
      '6 focused episodes from Corey Schafer on strings, numbers, lists, dicts & conditionals.',
    description:
      'Master Python fundamentals cleanly episode by episode with Corey Schafer. Covers environment setup, string slicing, numeric operations, lists/tuples/sets, dictionaries, and conditionals.',
    stack: 'Python & Data Stack',
    category: 'Programming',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/corey-schafer-python.svg',
    instructorName: 'Corey Schafer',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Python Tutorials Playlist',
        channelOrSource: 'Corey Schafer',
        url: 'https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU',
        description: 'Complete Python programming playlist.',
      },
    ],
    websiteResources: [
      {
        title: 'Python Standard Library Docs',
        url: 'https://docs.python.org/3/library/',
        description: 'Official Python built-in types and modules.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Setup, Strings & Numbers',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Part 1 – Install & Setup Python Environment',
            durationMinutes: 16,
            videoUrl: 'https://www.youtube.com/embed/YYXdXT2l-Gg',
            notes: 'Install Python and configure your editor.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Part 2 – Strings & Textual Data',
            durationMinutes: 21,
            videoUrl: 'https://www.youtube.com/embed/k9TUPpGqYTo',
            notes: 'Slicing, formatting, and string methods.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-103',
            lectureTitle: 'Part 3 – Integers, Floats & Numeric Math',
            durationMinutes: 12,
            videoUrl: 'https://www.youtube.com/embed/khKv-8q7YmY',
            notes: 'Arithmetic operators, comparisons, and casting.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Collections & Control Flow',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Part 4 – Lists, Tuples, and Sets',
            durationMinutes: 29,
            videoUrl: 'https://www.youtube.com/embed/W8KRzm-HUcc',
            notes: 'Sort, slice, and perform set operations.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Part 5 – Dictionaries (Key-Value Pairs)',
            durationMinutes: 10,
            videoUrl: 'https://www.youtube.com/embed/daefaLgNkw0',
            notes: 'Lookups, iteration, and updating dictionaries.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Part 6 – Conditionals and Booleans',
            durationMinutes: 16,
            videoUrl: 'https://www.youtube.com/embed/DZwmZ8Usvnk',
            notes: 'if/elif/else, truthy/falsy values, and boolean logic.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'traversy-react-oneshot',
    title: 'React Crash Course with Vite & Tailwind (One-Shot)',
    subtitle:
      'One-shot 3-hour project tutorial building a full React application from scratch.',
    description:
      'Learn modern React in one complete project-based session with Brad Traversy (Traversy Media). Covers Vite, Tailwind CSS, React Router, and full CRUD operations.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/traversy-react-oneshot.svg',
    instructorName: 'Traversy Media',
    isPublished: true,
    ratingAverage: 4.8,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'React Crash Course',
        channelOrSource: 'Traversy Media',
        url: 'https://www.youtube.com/watch?v=LDB4uaJ87e0',
        description: 'Complete React One-Shot project tutorial.',
      },
    ],
    websiteResources: [
      {
        title: 'React Router Documentation',
        url: 'https://reactrouter.com/',
        description: 'Official routing documentation.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'React One-Shot Project',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'React Crash Course (3-Hour One-Shot)',
            durationMinutes: 185,
            videoUrl: 'https://www.youtube.com/embed/LDB4uaJ87e0',
            notes: 'Complete project walkthrough by Traversy Media.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'techworld-nana-docker-oneshot',
    title: 'Docker Tutorial for Beginners (3h One-Shot)',
    subtitle:
      'One-shot visual Docker course covering images, containers, volumes & Compose.',
    description:
      'Master Docker in one focused 3-hour session with Nana Janashia (TechWorld with Nana). Covers container architecture, Docker CLI, custom Dockerfiles, and Docker Compose.',
    stack: 'Cloud & DevOps',
    category: 'Cloud & DevOps',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/techworld-nana-docker-oneshot.svg',
    instructorName: 'TechWorld with Nana',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Docker Tutorial for Beginners (3 Hours)',
        channelOrSource: 'TechWorld with Nana',
        url: 'https://www.youtube.com/watch?v=3c-iBn73dDE',
        description: '3-hour Docker One-Shot masterclass.',
      },
    ],
    websiteResources: [
      {
        title: 'Docker Official Get Started',
        url: 'https://docs.docker.com/get-started/',
        description: 'Official Dockerfiles & Compose documentation.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Docker One-Shot Masterclass',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Docker Full Course (3-Hour One-Shot)',
            durationMinutes: 166,
            videoUrl: 'https://www.youtube.com/embed/3c-iBn73dDE',
            notes: 'Complete Docker & Compose guide by TechWorld with Nana.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'freecodecamp-flutter-oneshot',
    title: 'Flutter & Dart Mobile App Course (One-Shot)',
    subtitle:
      'Comprehensive One-Shot cross-platform mobile development course for Android & iOS.',
    description:
      'Learn Dart and Flutter mobile development in one deep-dive course from freeCodeCamp.org. Covers widgets, layouts, state management, and cross-platform builds.',
    stack: 'Mobile App Stack',
    category: 'Programming',
    level: 'Intermediate',
    sourcePlatform: 'freeCodeCamp.org',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/freecodecamp-flutter-oneshot.svg',
    instructorName: 'freeCodeCamp.org',
    isPublished: true,
    ratingAverage: 4.8,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Flutter Course for Beginners',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=VPvVD8t02U8',
        description: 'Full Flutter & Dart One-Shot course.',
      },
    ],
    websiteResources: [
      {
        title: 'Flutter Official Docs',
        url: 'https://docs.flutter.dev/',
        description: 'Official widget catalog and cookbook.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Flutter & Dart One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Flutter & Dart Full Course (One-Shot)',
            durationMinutes: 300,
            videoUrl: 'https://www.youtube.com/embed/VPvVD8t02U8',
            notes: 'Cross-platform mobile development by freeCodeCamp.org.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },

  // ======================== ADVANCED (6) ========================
  {
    slug: 'codevolution-nextjs-14',
    title: 'Next.js 14 App Router & Routing Series',
    subtitle:
      'Multi-episode deep dive into Next.js 14 project structure, Server Components & routing.',
    description:
      'Master Next.js 14 App Router step by step with Vishwas Gopinath (Codevolution). Learn Hello World setup, folder structure, Server Components, and nested App Router routing.',
    stack: 'Frontend Stack',
    category: 'Web Development',
    level: 'Advanced',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/codevolution-nextjs-14.svg',
    instructorName: 'Codevolution',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Next.js 14 Tutorial Series Playlist',
        channelOrSource: 'Codevolution',
        url: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4QtV1uYNiQnruI',
        description: 'Full Next.js 14 App Router series.',
      },
    ],
    websiteResources: [
      {
        title: 'Next.js Official Documentation',
        url: 'https://nextjs.org/docs',
        description: 'App Router, Server Actions, and caching docs.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'App Router Setup & Structure',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Part 1 – Next.js 14 Introduction',
            durationMinutes: 5,
            videoUrl: 'https://www.youtube.com/embed/ZjAqacIC_3c',
            notes: 'Why Next.js and how App Router changes React architecture.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Part 2 – Hello World App',
            durationMinutes: 4,
            videoUrl: 'https://www.youtube.com/embed/kVddMV-TrSw',
            notes: 'Create your first Next.js 14 route and page.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Architecture & File-Based Routing',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Part 3 – Project Structure & Config',
            durationMinutes: 6,
            videoUrl: 'https://www.youtube.com/embed/FmerxXWD66g',
            notes: 'Understand app/, layout.tsx, and page.tsx.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Part 5 – File-Based Routing',
            durationMinutes: 8,
            videoUrl: 'https://www.youtube.com/embed/Vm7qM1wmXwE',
            notes: 'Build clean page routes with folders.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-3',
        chapterTitle: 'Nested & Dynamic Routing',
        lectures: [
          {
            lectureId: 'lec-301',
            lectureTitle: 'Part 6 – Nested Routes',
            durationMinutes: 4,
            videoUrl: 'https://www.youtube.com/embed/mEral6yz130',
            notes: 'Compose multi-segment route hierarchies.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-302',
            lectureTitle: 'Part 7 – Dynamic Routes & Params',
            durationMinutes: 8,
            videoUrl: 'https://www.youtube.com/embed/N4-EkNJ6RFM',
            notes: 'Handle [id] segments and dynamic pages.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'apna-college-java-dsa',
    title: 'Java & Data Structures Placement Series',
    subtitle:
      '6-part Java & DSA series by Apna College covering basics, patterns, arrays, sorting & recursion.',
    description:
      'Learn Java programming and Data Structures & Algorithms step by step with Shradha Khapra (Apna College). Ideal for college placements, problem solving, and technical interviews.',
    stack: 'Java & Enterprise Stack',
    category: 'Programming',
    level: 'Intermediate',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/apna-college-java-dsa.svg',
    instructorName: 'Apna College',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 1,
    reviews: [
      {
        userId: 'seed_rev_4',
        userName: 'Sneha Gupta',
        rating: 5,
        comment: 'Best structured Java DSA series for placement prep!',
      },
    ],
    youtubeResources: [
      {
        title: 'Java Placement Course Playlist',
        channelOrSource: 'Apna College',
        url: 'https://www.youtube.com/playlist?list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        description: 'Complete Java & DSA placement series.',
      },
    ],
    websiteResources: [
      {
        title: 'GeeksforGeeks DSA Tutorial',
        url: 'https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/',
        description: 'Practice DSA problems and algorithms.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Java Syntax, Loops & Patterns',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Lecture 1 – Java Introduction & Setup',
            durationMinutes: 19,
            videoUrl: 'https://www.youtube.com/embed/yRpLlJmRo2w',
            notes: 'JDK setup and your first Java program.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Lecture 2 – Variables, Input & Output in Java',
            durationMinutes: 43,
            videoUrl: 'https://www.youtube.com/embed/LusTv0RlnSU',
            notes: 'Scanner input, data types, and Java expressions.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-103',
            lectureTitle: 'Lecture 3 – Loops & Pattern Problems',
            durationMinutes: 30,
            videoUrl: 'https://www.youtube.com/embed/0r1SfRoLuzU',
            notes: 'Build logic with nested loops and patterns.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Functions, Arrays & Sorting',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Lecture 4 – Functions & Methods in Java',
            durationMinutes: 27,
            videoUrl: 'https://www.youtube.com/embed/qcSz4ef9UHA',
            notes: 'Pass parameters and return values cleanly.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Lecture 5 – Arrays Introduction in Java',
            durationMinutes: 26,
            videoUrl: 'https://www.youtube.com/embed/NTHVTY6w2Co',
            notes: 'Array declaration, traversal, and linear search.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Lecture 6 – Sorting in Java (Bubble, Selection & Insertion)',
            durationMinutes: 33,
            videoUrl: 'https://www.youtube.com/embed/PkJIc5tBRUE',
            notes: 'Understand core sorting algorithms and complexity.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'apna-college-sql-oneshot',
    title: 'SQL & MySQL Complete Course (3h One-Shot)',
    subtitle:
      'Complete 3-hour One-Shot SQL course covering databases, joins, keys & subqueries.',
    description:
      'Master SQL and relational databases in one complete session with Apna College. Covers tables, primary/foreign keys, WHERE/GROUP BY, joins, and interview queries.',
    stack: 'Backend & Databases',
    category: 'Backend & Databases',
    level: 'Beginner',
    sourcePlatform: 'YouTube',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/apna-college-sql-oneshot.svg',
    instructorName: 'Apna College',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'SQL Complete Course in 3 Hours',
        channelOrSource: 'Apna College',
        url: 'https://www.youtube.com/watch?v=hlGoQC332VM',
        description: 'Complete 3-hour SQL & MySQL One-Shot video.',
      },
    ],
    websiteResources: [
      {
        title: 'SQLBolt Interactive SQL',
        url: 'https://sqlbolt.com/',
        description: 'Practice SQL queries directly in the browser.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'SQL & MySQL One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'SQL Complete Course in 3 Hours (One-Shot)',
            durationMinutes: 195,
            videoUrl: 'https://www.youtube.com/embed/hlGoQC332VM',
            notes: 'Complete MySQL & SQL masterclass by Apna College.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'mit-6006-algorithms',
    title: 'MIT 6.006 – Introduction to Algorithms',
    subtitle:
      'MIT OpenCourseWare multi-lecture algorithms series covering peak finding, arrays & trees.',
    description:
      'Advance your algorithmic thinking with MIT OpenCourseWare 6.006. Progress through algorithmic complexity, peak finding, dynamic arrays, and data structures.',
    stack: 'System Design & AI',
    category: 'Programming',
    level: 'Advanced',
    sourcePlatform: 'MIT OpenCourseWare',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/mit-6006-algorithms.svg',
    instructorName: 'MIT OpenCourseWare',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'MIT 6.006 Algorithms Lectures Playlist',
        channelOrSource: 'MIT OpenCourseWare',
        url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP61Oq3tWYp6V_F-5jb5L2iHb',
        description: 'Official MIT algorithms lecture series.',
      },
    ],
    websiteResources: [
      {
        title: 'MIT OCW 6.006 Course Page',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        description: 'Official lecture notes, quizzes, and problem sets.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Algorithmic Thinking & Computation Models',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Lecture 1 – Algorithmic Thinking & Peak Finding',
            durationMinutes: 53,
            videoUrl: 'https://www.youtube.com/embed/HtSuA80QTyo',
            notes: 'Asymptotic complexity and 1D/2D peak finding.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-102',
            lectureTitle: 'Lecture 2 – Models of Computation & Document Distance',
            durationMinutes: 49,
            videoUrl: 'https://www.youtube.com/embed/Zc54gFhdpLA',
            notes: 'Analyze computational models and document distance metrics.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Sorting, Heaps & Binary Search Trees',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Lecture 3 – Insertion Sort & Merge Sort',
            durationMinutes: 51,
            videoUrl: 'https://www.youtube.com/embed/Kg4bqzAqRBM',
            notes: 'Divide-and-conquer sorting and recurrence trees.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Lecture 4 – Heaps and Heap Sort',
            durationMinutes: 53,
            videoUrl: 'https://www.youtube.com/embed/B7hVxCmfPtM',
            notes: 'Priority queues, max-heapify, and O(n log n) heap sort.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-203',
            lectureTitle: 'Lecture 5 – Binary Search Trees & BST Sort',
            durationMinutes: 53,
            videoUrl: 'https://www.youtube.com/embed/9Jry5-82I68',
            notes: 'BST invariants, insertions, and in-order traversal.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'amigoscode-spring-boot',
    title: 'Java & Spring Boot Microservices Series',
    subtitle:
      'Multi-part Java enterprise backend course covering Spring Boot, JPA & REST APIs.',
    description:
      'Learn enterprise Java backend engineering with Nelson Djalo (Amigoscode). Covers Spring Boot architecture, dependency injection, REST controllers, JPA repositories, and containerization.',
    stack: 'Java & Enterprise Stack',
    category: 'Backend & Databases',
    level: 'Advanced',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/amigoscode-spring-boot.svg',
    instructorName: 'Amigoscode',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Spring Boot Tutorial - Full Course',
        channelOrSource: 'Amigoscode',
        url: 'https://www.youtube.com/watch?v=9SGDpanrc8U',
        description: 'Enterprise Spring Boot REST API course.',
      },
    ],
    websiteResources: [
      {
        title: 'Spring Official Guides',
        url: 'https://spring.io/guides',
        description: 'Official Spring Boot reference guides.',
      },
      {
        title: 'Baeldung Spring Boot',
        url: 'https://www.baeldung.com/spring-boot',
        description: 'In-depth Java & Spring Boot articles.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Spring Boot Core & REST APIs',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Part 1 – Spring Boot Architecture & JPA',
            durationMinutes: 105,
            videoUrl: 'https://www.youtube.com/embed/9SGDpanrc8U',
            notes: 'Controllers, services, and PostgreSQL integration.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Spring Data JPA & Microservices',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Part 2 – Spring Data JPA & Entities',
            durationMinutes: 62,
            videoUrl: 'https://www.youtube.com/embed/8SGI_XS5OPw',
            notes: 'Build relational repositories and JPA queries in PostgreSQL.',
            isPreviewFree: true,
          },
          {
            lectureId: 'lec-202',
            lectureTitle: 'Part 3 – Java & Spring Boot Microservices',
            durationMinutes: 141,
            videoUrl: 'https://www.youtube.com/embed/1aWhYEynZQw',
            notes: 'Design distributed microservices and service discovery.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'amigoscode-docker-k8s',
    title: 'Docker & Kubernetes Production Orchestration',
    subtitle:
      'Multi-part DevOps course on Docker containers, Kubernetes Pods, Services & scaling.',
    description:
      'Master production container orchestration step by step with Amigoscode. Progress from Docker fundamentals to Kubernetes cluster orchestration and deployments.',
    stack: 'Cloud & DevOps',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    sourcePlatform: 'YouTube',
    courseType: 'Multi-Video',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/amigoscode-docker-k8s.svg',
    instructorName: 'Amigoscode',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'Docker and Kubernetes Full Course',
        channelOrSource: 'Amigoscode',
        url: 'https://www.youtube.com/watch?v=bhBSlnQcq2k',
        description: 'Production Docker & Kubernetes course.',
      },
    ],
    websiteResources: [
      {
        title: 'Kubernetes Official Documentation',
        url: 'https://kubernetes.io/docs/tutorials/',
        description: 'Official Pods, Deployments, and Services docs.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'Docker Images & Containers',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'Part 1 – Docker Fundamentals & Image Layering',
            durationMinutes: 180,
            videoUrl: 'https://www.youtube.com/embed/p28piYY_wv8',
            notes: 'Build, tag, and run lightweight containers.',
            isPreviewFree: true,
          },
        ],
      },
      {
        chapterId: 'ch-2',
        chapterTitle: 'Kubernetes Cluster Orchestration',
        lectures: [
          {
            lectureId: 'lec-201',
            lectureTitle: 'Part 2 – Kubernetes Pods, Services & Scaling',
            durationMinutes: 258,
            videoUrl: 'https://www.youtube.com/embed/bhBSlnQcq2k',
            notes: 'Deploy and scale multi-container clusters.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'freecodecamp-system-design',
    title: 'System Design – APIs, Caching & Scaling (One-Shot)',
    subtitle:
      'One-shot advanced architecture course on load balancing, CDNs, caching & sharding.',
    description:
      'Master distributed system design in one comprehensive course from freeCodeCamp.org. Covers horizontal scaling, load balancers, caching, CDNs, sharding, and message queues.',
    stack: 'System Design & AI',
    category: 'Backend & Databases',
    level: 'Advanced',
    sourcePlatform: 'freeCodeCamp.org',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/freecodecamp-system-design.svg',
    instructorName: 'freeCodeCamp.org',
    isPublished: true,
    ratingAverage: 4.9,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'System Design Course',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=C842vFY5kRo',
        description: 'Complete distributed system design One-Shot course.',
      },
    ],
    websiteResources: [
      {
        title: 'System Design Primer (GitHub)',
        url: 'https://github.com/donnemartin/system-design-primer',
        description: 'Open-source system design reference.',
      },
      {
        title: 'Microsoft Cloud Design Patterns',
        url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/',
        description: 'Cloud-scale distributed design patterns.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'System Design One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'System Design Complete Course (One-Shot)',
            durationMinutes: 125,
            videoUrl: 'https://www.youtube.com/embed/C842vFY5kRo',
            notes: 'Covers caching, CDNs, sharding, and load balancing.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'freecodecamp-react-native',
    title: 'React Native Mobile Apps (One-Shot)',
    subtitle:
      'One-shot mobile development course for building Android & iOS apps with React Native.',
    description:
      'Build cross-platform iOS and Android apps using React Native in one complete course from freeCodeCamp.org. Covers navigation, native APIs, and REST sync.',
    stack: 'Mobile App Stack',
    category: 'Web Development',
    level: 'Advanced',
    sourcePlatform: 'freeCodeCamp.org',
    courseType: 'One-Shot',
    price: 0,
    discount: 0,
    thumbnail: '/thumbnails/freecodecamp-react-native.svg',
    instructorName: 'freeCodeCamp.org',
    isPublished: true,
    ratingAverage: 4.8,
    ratingCount: 0,
    reviews: [],
    youtubeResources: [
      {
        title: 'React Native Full Course',
        channelOrSource: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=sm5Y7Vtuihg',
        description: 'Complete React Native One-Shot course.',
      },
    ],
    websiteResources: [
      {
        title: 'React Native Official Docs',
        url: 'https://reactnative.dev/docs/getting-started',
        description: 'Core components and native architecture.',
      },
    ],
    chapters: [
      {
        chapterId: 'ch-1',
        chapterTitle: 'React Native One-Shot',
        lectures: [
          {
            lectureId: 'lec-101',
            lectureTitle: 'React Native Complete Course (One-Shot)',
            durationMinutes: 264,
            videoUrl: 'https://www.youtube.com/embed/sm5Y7Vtuihg',
            notes: 'Cross-platform mobile development with React Native.',
            isPreviewFree: true,
          },
        ],
      },
    ],
  },
];
