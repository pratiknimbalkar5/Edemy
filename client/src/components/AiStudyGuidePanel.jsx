import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Globe,
  RefreshCw,
  Sparkles,
  Wrench,
  Youtube,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppAuth } from '../context/AuthContext';
import { fetchCourseAiGuide } from '../lib/api';

const STORAGE_KEY = 'edemy_roadmap_progress';

function readStoredProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export default function AiStudyGuidePanel({ courseId, initialGuide = null }) {
  const { isSignedIn, user, saveRoadmapMilestone } = useAppAuth();
  const [guide, setGuide] = useState(initialGuide);
  const [loading, setLoading] = useState(!initialGuide && Boolean(courseId));
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [progressMap, setProgressMap] = useState(() => readStoredProgress());

  useEffect(() => {
    if (isSignedIn && user?.roadmapProgress) {
      setProgressMap((prev) => ({ ...prev, ...user.roadmapProgress }));
    }
  }, [isSignedIn, user?.roadmapProgress]);

  async function toggleStep(stepNumber) {
    const scope = courseId
      ? `course:${courseId}`
      : `topic:${(guide?.overview || 'custom').slice(0, 40)}`;
    const milestoneKey = `${scope}:step:${stepNumber}`;
    const nextVal = !progressMap[milestoneKey];

    setProgressMap((prev) => {
      const updated = { ...prev };
      if (nextVal) updated[milestoneKey] = true;
      else delete updated[milestoneKey];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });

    if (isSignedIn && saveRoadmapMilestone) {
      try {
        await saveRoadmapMilestone(milestoneKey, nextVal);
      } catch {
        // keep optimistic state
      }
    }
  }

  useEffect(() => {
    if (initialGuide) {
      setGuide(initialGuide);
      setLoading(false);
      return;
    }
    if (!courseId) return;

    let active = true;
    setLoading(true);
    setError('');
    fetchCourseAiGuide(courseId)
      .then((data) => {
        if (active) setGuide(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err.response?.data?.message || 'Could not load study guide.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, initialGuide]);

  async function handleRefresh() {
    if (!courseId) return;
    setRefreshing(true);
    try {
      const data = await fetchCourseAiGuide(courseId, true);
      setGuide(data);
    } catch {
      // keep existing guide
    } finally {
      setRefreshing(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          <Sparkles className="h-4 w-4 animate-pulse" />
          Generating detailed course roadmap, YouTube videos & learning websites...
        </div>
      </div>
    );
  }

  if (error || !guide) return null;

  return (
    <section className="space-y-6 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/40 p-5 shadow-sm dark:border-indigo-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            <Sparkles className="h-3.5 w-3.5" />
            {guide.source === 'gemini'
              ? 'Powered by Edemy AI'
              : 'Edemy AI Study Guide'}
          </div>
          <h2 className="mt-2.5 text-xl font-bold text-slate-900 dark:text-white">
            Detailed Course Roadmap, YouTube Videos & Websites
          </h2>
          {guide.overview && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {guide.overview}
            </p>
          )}
        </div>

        {courseId && (
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
            />
            {refreshing ? 'Refreshing...' : 'Regenerate Roadmap'}
          </button>
        )}
      </div>

      {/* Detailed Step-by-Step Roadmap with Interactive Progress */}
      {(guide.roadmap || []).length > 0 && (() => {
        const scope = courseId
          ? `course:${courseId}`
          : `topic:${(guide?.overview || 'custom').slice(0, 40)}`;
        const completedCount = guide.roadmap.filter(
          (s) => progressMap[`${scope}:step:${s.stepNumber}`]
        ).length;
        const pct = Math.round((completedCount / guide.roadmap.length) * 100);

        return (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Step-by-Step Learning Roadmap ({guide.roadmap.length} Steps)
            </h3>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {completedCount} / {guide.roadmap.length} completed ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-3 space-y-3">
            {guide.roadmap.map((step) => {
              const milestoneKey = `${scope}:step:${step.stepNumber}`;
              const isStepDone = Boolean(progressMap[milestoneKey]);
              return (
              <div
                key={step.stepNumber}
                className={`rounded-xl border p-4 transition-colors ${
                  isStepDone
                    ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-900/70 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.stepNumber)}
                      aria-label={isStepDone ? 'Mark step incomplete' : 'Mark step completed'}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white transition-colors ${
                        isStepDone
                          ? 'bg-emerald-600'
                          : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      {isStepDone ? <CheckCircle2 className="h-4 w-4" /> : step.stepNumber}
                    </button>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.stepNumber)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isStepDone
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {isStepDone ? (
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
                    {step.estimatedHours && (
                      <span className="inline-flex w-fit items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Clock className="h-3 w-3 text-indigo-500" />
                        {step.estimatedHours}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.summary}
                </p>

                {(step.keyTopics || []).length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {step.keyTopics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {step.practiceTask && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-indigo-50/70 px-3 py-2 text-xs text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                    <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    <span>
                      <strong>Practice Task:</strong> {step.practiceTask}
                    </span>
                  </div>
                )}

                {(step.resources || []).length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Step Resources:
                    </span>
                    {step.resources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-400 dark:hover:border-indigo-700"
                      >
                        {res.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>
        );
      })()}

      {/* Valuable YouTube Videos + Trusted Websites */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* YouTube Videos */}
        <div>
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            <Youtube className="h-4 w-4" />
            Valuable YouTube Videos
          </h3>
          <div className="mt-3 space-y-2.5">
            {(guide.youtubeVideos || []).map((vid, idx) => (
              <a
                key={idx}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-rose-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-rose-700"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                    {vid.title}
                  </p>
                  {vid.channelOrSource && (
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Channel: {vid.channelOrSource}
                    </p>
                  )}
                  {vid.description && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {vid.description}
                    </p>
                  )}
                </div>
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-rose-500" />
              </a>
            ))}
          </div>
        </div>

        {/* Learning Websites */}
        <div>
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Globe className="h-4 w-4" />
            Websites to Learn From
          </h3>
          <div className="mt-3 space-y-2.5">
            {(guide.websites || []).map((site, idx) => (
              <a
                key={idx}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-700"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                    {site.title}
                  </p>
                  <p className="break-all text-[11px] text-indigo-600 dark:text-indigo-400">
                    {site.url}
                  </p>
                  {site.description && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {site.description}
                    </p>
                  )}
                </div>
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-500" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
