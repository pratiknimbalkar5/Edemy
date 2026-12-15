import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Search,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchCourses } from '../lib/api';

const STACK_HIGHLIGHTS = [
  { name: 'MERN Stack', desc: 'JavaScript, TypeScript, Node.js & Express' },
  { name: 'Frontend Stack', desc: 'HTML/CSS, Tailwind, React & Next.js' },
  { name: 'Backend & Databases', desc: 'MongoDB, PostgreSQL & SQL' },
  { name: 'Python & Data Stack', desc: 'Python One-Shot, OOP & Playlists' },
  { name: 'Java & Enterprise Stack', desc: 'Spring Boot & Microservices' },
  { name: 'Mobile App Stack', desc: 'React Native & Flutter' },
  { name: 'Cloud & DevOps', desc: 'Git, GitHub, Docker & Kubernetes' },
  { name: 'System Design & AI', desc: 'Distributed Systems & Data Pipelines' },
];

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetchCourses()
      .then((data) => {
        if (active) setCourses(data.slice(0, 8));
      })
      .catch(() => {
        if (active) setCourses([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(
      trimmed ? `/courses?search=${encodeURIComponent(trimmed)}` : '/courses'
    );
  }

  return (
    <div className="w-full">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50 py-14 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 text-center sm:px-6 lg:px-10">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Open Learning Platform • Powered by Edemy AI
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Master Every Tech Stack with{' '}
            <span className="text-indigo-600 dark:text-indigo-400">Edemy</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-lg">
            Explore Beginner, Intermediate, and Advanced courses from top
            educational platforms and creators—with multi-video lessons,
            detailed Edemy AI roadmaps, and official documentation.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl items-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:ring-indigo-900"
          >
            <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, Python, System Design, Docker, Flutter..."
              className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 sm:px-5"
            >
              Search
            </button>
          </form>

          <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-300 sm:gap-6 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Beginner to Advanced Courses
            </span>
            <span className="inline-flex items-center gap-2">
              <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Detailed Edemy AI Roadmaps
            </span>
            <span className="inline-flex items-center gap-2">
              <Youtube className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Multiple Educational Platforms
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              Completion Certificates
            </span>
          </div>
        </div>
      </section>

      {/* Explore by Tech Stack */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Choose Your Tech Stack
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Jump straight into courses for your preferred stack or follow a
              guided roadmap.
            </p>
          </div>
          <Link
            to="/roadmaps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            View All Stack Roadmaps
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_HIGHLIGHTS.map((item) => (
            <Link
              key={item.name}
              to={`/courses?stack=${encodeURIComponent(item.name)}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
            >
              <p className="text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Popular Courses
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              One-shot and multi-video playlists from exact YouTube creators
              with detailed Edemy AI roadmaps.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            Browse All Courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          {loading ? (
            <LoadingSpinner label="Loading courses..." />
          ) : courses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                No courses published yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 px-6 py-10 text-white dark:border dark:border-slate-800 sm:px-8 sm:py-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Want a custom Edemy AI study roadmap?
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Search any technology in Edemy AI to get a detailed multi-step
              roadmap, YouTube tutorials, and trusted websites instantly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/ai-guide"
              className="shrink-0 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              Open Edemy AI
            </Link>
            <Link
              to="/roadmaps"
              className="shrink-0 rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Stack Roadmaps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
