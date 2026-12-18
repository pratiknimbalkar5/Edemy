import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Layers,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppAuth } from '../context/AuthContext';
import { fetchRoadmaps } from '../lib/api';

const STORAGE_KEY = 'edemy_roadmap_progress';

function readStoredProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export default function RoadmapsPage() {
  const { isSignedIn, user, saveRoadmapMilestone } = useAppAuth();
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(true);
  const [progressMap, setProgressMap] = useState(() => readStoredProgress());

  useEffect(() => {
    if (isSignedIn && user?.roadmapProgress) {
      setProgressMap((prev) => ({ ...prev, ...user.roadmapProgress }));
    }
  }, [isSignedIn, user?.roadmapProgress]);

  async function toggleStepDone(milestoneKey) {
    const nextVal = !progressMap[milestoneKey];
    setProgressMap((prev) => {
      const updated = { ...prev };
      if (nextVal) updated[milestoneKey] = true;
      else delete updated[milestoneKey];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }
      return updated;
    });
    if (isSignedIn && saveRoadmapMilestone) {
      try {
        await saveRoadmapMilestone(milestoneKey, nextVal);
      } catch {
        // keep optimistic local progress
      }
    }
  }

  useEffect(() => {
    let active = true;
    fetchRoadmaps()
      .then((data) => {
        if (active) {
          setRoadmaps(data);
          if (data.length > 0) setSelectedId(data[0].id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner label="Loading learning roadmaps..." />;

  const activeRoadmap =
    roadmaps.find((r) => r.id === selectedId) || roadmaps[0] || null;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          <Compass className="h-3.5 w-3.5" />
          Step-by-Step Career Paths
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Tech Stack Learning Roadmaps
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Choose a stack below to see a clear, beginner-friendly path from
          fundamentals to deployment—with structured courses and Edemy AI
          resources at every step.
        </p>
      </div>

      {/* Stack Selector Tabs */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        {roadmaps.map((rm) => (
          <button
            key={rm.id}
            type="button"
            onClick={() => setSelectedId(rm.id)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
              activeRoadmap?.id === rm.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {rm.stack}
          </button>
        ))}
      </div>

      {activeRoadmap && (
        <div className="mt-8 space-y-6">
          {/* Summary Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-6 dark:border-indigo-900/50 dark:from-slate-900 dark:to-indigo-950/30 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeRoadmap.stack} Roadmap
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {activeRoadmap.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">
                <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Role: {activeRoadmap.targetRole}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">
                <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ~{activeRoadmap.estimatedWeeks} weeks
              </span>
            </div>
          </div>

          {/* Interactive Progress Summary */}
          {(() => {
            const totalSteps = activeRoadmap.steps.length;
            const doneSteps = activeRoadmap.steps.filter(
              (s) => progressMap[`stack:${activeRoadmap.id}:step:${s.step}`]
            ).length;
            const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
            return (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">
                    Roadmap Progress: {doneSteps} / {totalSteps} steps completed
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400">{pct}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })()}

          {/* Numbered Steps */}
          <div className="space-y-4">
            {activeRoadmap.steps.map((step, index) => {
              const milestoneKey = `stack:${activeRoadmap.id}:step:${step.step}`;
              const isDone = Boolean(progressMap[milestoneKey]);
              return (
              <div
                key={step.step}
                className={`relative flex flex-col justify-between gap-4 rounded-2xl border p-6 shadow-sm transition-all sm:flex-row sm:items-center ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-900/70 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => toggleStepDone(milestoneKey)}
                    aria-label={isDone ? 'Mark milestone incomplete' : 'Mark milestone completed'}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : index + 1}
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                        Step {step.step}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleStepDone(milestoneKey)}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {isDone ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" />
                            Done
                          </>
                        ) : (
                          <>
                            <Circle className="h-3 w-3" />
                            Mark Done
                          </>
                        )}
                      </button>
                    </div>
                    <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>

                {step.course ? (
                  <Link
                    to={`/courses/${step.course._id}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <span>
                      {step.course.title.length > 34
                        ? `${step.course.title.slice(0, 34)}...`
                        : step.course.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/courses"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Browse Courses
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
