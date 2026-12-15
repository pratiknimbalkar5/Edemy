import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900 dark:text-white">
                Edemy
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                100% Free Open Education Platform
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-300">
            <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              Home
            </Link>
            <Link
              to="/courses"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Courses
            </Link>
            <Link
              to="/roadmaps"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Roadmaps
            </Link>
            <Link
              to="/ai-guide"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              AI Study Guide
            </Link>
            <Link
              to="/my-enrollments"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              My Learning
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Edemy. Free education for everyone.</p>
          <p>
            Built with React.js, Node.js, MongoDB, Gemini AI, Clerk, Tailwind
            CSS & Vercel.
          </p>
        </div>
      </div>
    </footer>
  );
}
