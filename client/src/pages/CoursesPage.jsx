import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchCourses } from '../lib/api';

const STACKS = [
  'All',
  'MERN Stack',
  'Frontend Stack',
  'Backend & Databases',
  'Python & Data Stack',
  'Java & Enterprise Stack',
  'Mobile App Stack',
  'Cloud & DevOps',
  'System Design & AI',
];

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [stack, setStack] = useState(searchParams.get('stack') || 'All');
  const [level, setLevel] = useState(searchParams.get('level') || 'All');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setStack(searchParams.get('stack') || 'All');
    setLevel(searchParams.get('level') || 'All');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetchCourses({ search, stack, level })
      .then((data) => {
        if (active) setCourses(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err.response?.data?.message || 'Could not load courses from server.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search, stack, level]);

  function updateParams(nextSearch, nextStack, nextLevel) {
    const params = {};
    if (nextSearch.trim()) params.search = nextSearch;
    if (nextStack && nextStack !== 'All') params.stack = nextStack;
    if (nextLevel && nextLevel !== 'All') params.level = nextLevel;
    setSearchParams(params);
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Course Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Explore Beginner, Intermediate, and Advanced courses across 8 tech
            stacks from top educational platforms and creators.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                updateParams(e.target.value, stack, level);
              }}
              placeholder="Search course or creator..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:w-72"
            />
          </div>

          <select
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              updateParams(search, stack, e.target.value);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                {lv === 'All' ? 'All Levels' : lv}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Level filter tabs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Level:
        </span>
        {LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            onClick={() => {
              setLevel(lv);
              updateParams(search, stack, lv);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              level === lv
                ? 'bg-slate-900 text-white dark:bg-indigo-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {lv}
          </button>
        ))}
      </div>

      {/* Stack filter pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Stack:
        </span>
        {STACKS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              setStack(st);
              updateParams(search, st, level);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              stack === st
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner label="Fetching courses..." />
        ) : error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
            {error}
          </div>
        ) : courses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-base font-medium text-slate-700 dark:text-slate-300">
              No courses match your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStack('All');
                setLevel('All');
                setSearchParams({});
              }}
              className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
