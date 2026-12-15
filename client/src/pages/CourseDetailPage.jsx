import {
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AiStudyGuidePanel from '../components/AiStudyGuidePanel';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppAuth } from '../context/AuthContext';
import {
  enrollInCourse,
  fetchCourseById,
  fetchMyEnrollments,
  submitCourseReview,
} from '../lib/api';

export default function CourseDetailPage() {
  const { id } = useParams();
  const { isSignedIn, isAdmin, getToken } = useAppAuth();

  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setImgFailed(false);

    async function load() {
      try {
        const courseData = await fetchCourseById(id);
        if (!active) return;
        setCourse(courseData);

        if (isSignedIn && !isAdmin) {
          const token = await getToken();
          const enrollments = await fetchMyEnrollments(token);
          if (!active) return;
          const matched = enrollments.some(
            (e) => String(e.course?._id) === String(courseData._id)
          );
          setIsEnrolled(matched);
        } else {
          setIsEnrolled(false);
        }
      } catch (err) {
        if (active) {
          setFeedback({
            type: 'error',
            text: err.response?.data?.message || 'Course could not be loaded.',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [id, isSignedIn, isAdmin, getToken]);

  async function handleEnroll() {
    setEnrolling(true);
    setFeedback({ type: '', text: '' });
    try {
      const token = await getToken();
      await enrollInCourse(course._id, token);
      setIsEnrolled(true);
      setCourse((prev) =>
        prev ? { ...prev, enrolledCount: (prev.enrolledCount || 0) + 1 } : prev
      );
      setFeedback({
        type: 'success',
        text: 'Saved to My Learning! Progress & certificate tracking active.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not save to My Learning.',
      });
    } finally {
      setEnrolling(false);
    }
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setReviewSaving(true);
    setReviewMsg('');
    try {
      const token = await getToken();
      const res = await submitCourseReview(
        course._id,
        { rating, comment },
        token
      );
      setCourse((prev) =>
        prev
          ? {
              ...prev,
              reviews: res.reviews,
              ratingAverage: res.ratingAverage,
              ratingCount: res.ratingCount,
            }
          : prev
      );
      setComment('');
      setReviewMsg('Thank you! Your review has been saved.');
    } catch (err) {
      setReviewMsg(
        err.response?.data?.message || 'Could not submit your review.'
      );
    } finally {
      setReviewSaving(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading course details..." />;

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          {feedback.text || 'Course not found.'}
        </p>
        <Link
          to="/courses"
          className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to Courses
        </Link>
      </div>
    );
  }

  const totalLectures = (course.chapters || []).reduce(
    (sum, ch) => sum + (ch.lectures?.length || 0),
    0
  );
  const totalMinutes = (course.chapters || []).reduce(
    (sum, ch) =>
      sum +
      (ch.lectures || []).reduce(
        (acc, lec) => acc + (lec.durationMinutes || 0),
        0
      ),
    0
  );

  return (
    <div className="pb-16">
      {/* Top dark banner */}
      <div className="bg-slate-900 py-10 text-white dark:border-b dark:border-slate-800 sm:py-12">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-indigo-300">
                {course.stack || course.category}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                {course.level}
              </span>
              {course.sourcePlatform && (
                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-sky-300">
                  {course.sourcePlatform}
                </span>
              )}
              {course.courseType && (
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">
                  {course.courseType}
                </span>
              )}
              {course.ratingAverage > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  {course.ratingAverage} ({course.ratingCount} reviews)
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {course.title}
            </h1>
            {course.subtitle && (
              <p className="mt-3 text-base text-slate-300">{course.subtitle}</p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-300 sm:gap-6">
              <span>
                Instructor / Channel:{' '}
                <strong className="text-white">{course.instructorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-indigo-400" />
                {course.enrolledCount || 0} learners
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-indigo-400" />
                {totalLectures} lectures
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-indigo-400" />
                {totalMinutes} mins total
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body + Sidebar */}
      <div className="mx-auto mt-8 grid w-full max-w-[1440px] gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-10">
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              About This Course
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {course.description}
            </p>
          </section>

          {/* Edemy AI Roadmap, YouTube Videos & Learning Websites */}
          <AiStudyGuidePanel courseId={course._id} />

          {/* Syllabus / Curriculum */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Course Syllabus & Materials
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {course.chapters?.length || 0} chapters • {totalLectures}{' '}
                  lectures
                </p>
              </div>
              <Link
                to={`/learn/${course._id}`}
                className="rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
              >
                Open Player →
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {(course.chapters || []).length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Curriculum chapters will be added soon.
                </p>
              ) : (
                course.chapters.map((chapter, idx) => (
                  <div
                    key={chapter.chapterId || idx}
                    className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {chapter.chapterTitle}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {chapter.lectures?.length || 0} lectures
                      </span>
                    </div>
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {(chapter.lectures || []).map((lec, lIdx) => (
                        <li
                          key={lec.lectureId || lIdx}
                          className="flex items-center justify-between px-4 py-3 text-sm"
                        >
                          <Link
                            to={`/learn/${course._id}`}
                            className="flex items-center gap-2.5 text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                          >
                            <PlayCircle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                            <span>{lec.lectureTitle}</span>
                          </Link>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {lec.durationMinutes} min
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Student Reviews */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Learner Reviews
            </h2>

            {isSignedIn ? (
              <form
                onSubmit={handleReviewSubmit}
                className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <p className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Leave a Rating & Review
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-0.5"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share what you learned from this course..."
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {reviewMsg}
                  </span>
                  <button
                    type="submit"
                    disabled={reviewSaving}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {reviewSaving ? 'Saving...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                <Link
                  to="/sign-in"
                  className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Login
                </Link>{' '}
                to rate and review this course.
              </p>
            )}

            <div className="mt-5 space-y-3">
              {(course.reviews || []).length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No reviews yet. Be the first to review!
                </p>
              ) : (
                course.reviews.map((rev, idx) => (
                  <div
                    key={rev._id || idx}
                    className="rounded-xl border border-slate-100 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {rev.userName}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                        {rev.rating}/5
                      </span>
                    </div>
                    {rev.comment && (
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                        {rev.comment}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sticky Access Card */}
        <div>
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {course.thumbnail && !imgFailed ? (
              <img
                src={course.thumbnail}
                alt={course.title}
                onError={() => setImgFailed(true)}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <BookOpen className="h-12 w-12" />
              </div>
            )}

            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  Course Materials
                </span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  Open Access
                </span>
              </div>

              {feedback.text && (
                <div
                  className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                <Link
                  to={`/learn/${course._id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
                >
                  <PlayCircle className="h-4 w-4" />
                  Start Course Now
                </Link>

                {isSignedIn && !isAdmin && !isEnrolled && (
                  <button
                    type="button"
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <BookmarkCheck className="h-4 w-4 text-emerald-600" />
                    {enrolling
                      ? 'Saving...'
                      : 'Save to My Learning & Track Progress'}
                  </button>
                )}

                {isEnrolled && !isAdmin && (
                  <p className="flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Saved in My Learning
                  </p>
                )}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Full syllabus & video lessons unlocked for everyone
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Edemy AI roadmap, YouTube videos & websites
                </li>
                {!isAdmin && (
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Printable Certificate of Completion
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
