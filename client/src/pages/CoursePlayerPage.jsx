import {
  ArrowLeft,
  Award,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  PlayCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AiStudyGuidePanel from '../components/AiStudyGuidePanel';
import CertificateModal from '../components/CertificateModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppAuth } from '../context/AuthContext';
import {
  enrollInCourse,
  fetchCourseById,
  fetchMyEnrollments,
  toggleLectureProgress,
} from '../lib/api';

export default function CoursePlayerPage() {
  const { courseId } = useParams();
  const { isSignedIn, isAdmin, getToken, user } = useAppAuth();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [savingEnroll, setSavingEnroll] = useState(false);
  const [showCert, setShowCert] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    async function load() {
      try {
        const courseData = await fetchCourseById(courseId);
        if (!active) return;
        setCourse(courseData);
        const firstLecture = courseData?.chapters?.[0]?.lectures?.[0] || null;
        setActiveLecture(firstLecture);

        if (isSignedIn) {
          const token = await getToken();
          const enrollments = await fetchMyEnrollments(token);
          if (!active) return;
          const found = enrollments.find(
            (e) => String(e.course?._id) === String(courseId)
          );
          setEnrollment(found || null);
        } else {
          setEnrollment(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [courseId, isSignedIn, getToken]);

  const flatLectures = useMemo(() => {
    if (!course?.chapters) return [];
    return course.chapters.flatMap((ch) => ch.lectures || []);
  }, [course]);

  const currentIdx = flatLectures.findIndex(
    (l) => l.lectureId === activeLecture?.lectureId
  );

  async function handleEnrollAndTrack() {
    if (!isSignedIn) return;
    setSavingEnroll(true);
    try {
      const token = await getToken();
      const res = await enrollInCourse(courseId, token);
      setEnrollment(res.enrollment);
    } finally {
      setSavingEnroll(false);
    }
  }

  async function handleToggleComplete(lectureId) {
    if (!isSignedIn) return;
    setToggling(true);
    try {
      const token = await getToken();
      if (!enrollment) {
        await enrollInCourse(courseId, token);
      }
      const res = await toggleLectureProgress(courseId, lectureId, token);
      setEnrollment((prev) => ({
        ...(prev || {}),
        completedLectures: res.completedLectures,
        status: res.status,
        certificateId: res.certificateId,
        completedAt: res.completedAt,
      }));
    } finally {
      setToggling(false);
    }
  }

  if (loading) return <LoadingSpinner label="Opening course player..." />;

  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Course not found
        </h2>
        <Link
          to="/courses"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const completedSet = new Set(enrollment?.completedLectures || []);
  const isCurrentCompleted =
    activeLecture && completedSet.has(activeLecture.lectureId);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to={`/courses/${course._id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Course Overview
          </Link>
          <h1 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            {course.title}
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Taught by{' '}
            <strong className="text-slate-800 dark:text-slate-200">
              {course.instructorName}
            </strong>{' '}
            • {course.sourcePlatform || 'Edemy'} • {course.level} •{' '}
            {course.courseType || 'Multi-Video'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isSignedIn && !isAdmin ? (
            <>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {completedSet.size} / {flatLectures.length} completed
              </span>
              {!enrollment && (
                <button
                  type="button"
                  disabled={savingEnroll}
                  onClick={handleEnrollAndTrack}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <BookmarkCheck className="h-4 w-4 text-emerald-600" />
                  {savingEnroll ? 'Saving...' : 'Save Progress'}
                </button>
              )}
              {enrollment?.status === 'completed' && (
                <button
                  type="button"
                  onClick={() => setShowCert(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Award className="h-4 w-4" />
                  View Certificate
                </button>
              )}
            </>
          ) : !isSignedIn ? (
            <Link
              to="/sign-in"
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300"
            >
              Login to save progress & earn certificate
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Player Area */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm dark:border-slate-800">
            {activeLecture?.videoUrl ? (
              <div className="aspect-video w-full">
                <iframe
                  key={activeLecture.lectureId || activeLecture.videoUrl}
                  src={activeLecture.videoUrl}
                  title={activeLecture.lectureTitle}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center text-slate-300">
                <PlayCircle className="h-14 w-14 text-indigo-400" />
                <p className="mt-3 text-sm">
                  {activeLecture
                    ? activeLecture.lectureTitle
                    : 'Select a lecture to begin'}
                </p>
              </div>
            )}
          </div>

          {activeLecture && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {activeLecture.lectureTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Duration: {activeLecture.durationMinutes} minutes
                  </p>
                </div>

                {isSignedIn && !isAdmin && (
                  <button
                    type="button"
                    disabled={toggling}
                    onClick={() =>
                      handleToggleComplete(activeLecture.lectureId)
                    }
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isCurrentCompleted
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isCurrentCompleted ? 'Completed' : 'Mark as Complete'}
                  </button>
                )}
              </div>

              {activeLecture.notes && (
                <div className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {activeLecture.notes}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() => setActiveLecture(flatLectures[currentIdx - 1])}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Lecture
                </button>
                <button
                  type="button"
                  disabled={
                    currentIdx < 0 || currentIdx >= flatLectures.length - 1
                  }
                  onClick={() => setActiveLecture(flatLectures[currentIdx + 1])}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-600 disabled:opacity-40 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  Next Lecture
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Roadmap, YouTube Videos & Websites directly inside the learning view */}
          <AiStudyGuidePanel courseId={course._id} />
        </div>

        {/* Curriculum Sidebar */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Course Content
          </h2>
          <div className="mt-4 space-y-4">
            {(course.chapters || []).map((chapter, idx) => (
              <div key={chapter.chapterId || idx}>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {idx + 1}. {chapter.chapterTitle}
                </p>
                <div className="mt-2 space-y-1.5">
                  {(chapter.lectures || []).map((lec) => {
                    const active =
                      activeLecture?.lectureId === lec.lectureId;
                    const done = completedSet.has(lec.lectureId);
                    return (
                      <button
                        key={lec.lectureId}
                        type="button"
                        onClick={() => setActiveLecture(lec)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                          )}
                          <span className="line-clamp-1">{lec.lectureTitle}</span>
                        </span>
                        <span className="ml-2 shrink-0 text-xs text-slate-400">
                          {lec.durationMinutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!isAdmin && showCert && (
        <CertificateModal
          studentName={user?.certificateName || user?.name}
          courseTitle={course.title}
          certificateId={enrollment?.certificateId}
          completedAt={enrollment?.completedAt}
          onClose={() => setShowCert(false)}
        />
      )}
    </div>
  );
}
