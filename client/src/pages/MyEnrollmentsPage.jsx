import { Award, BookOpen, CheckCircle2, PlayCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CertificateModal from '../components/CertificateModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppAuth } from '../context/AuthContext';
import { fetchMyEnrollments } from '../lib/api';

export default function MyEnrollmentsPage() {
  const { getToken, user, isAdmin } = useAppAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [certModal, setCertModal] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const token = await getToken();
        const data = await fetchMyEnrollments(token);
        if (active) setEnrollments(data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || 'Failed to load your learning list.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [getToken]);

  if (loading) return <LoadingSpinner label="Loading your learning..." />;

  const completedCount = enrollments.filter(
    (e) => e.status === 'completed'
  ).length;

  const avgProgress =
    enrollments.length === 0
      ? 0
      : Math.round(
          enrollments.reduce((acc, item) => {
            const total = (item.course?.chapters || []).reduce(
              (sum, ch) => sum + (ch.lectures?.length || 0),
              0
            );
            const done = item.completedLectures?.length || 0;
            return acc + (total > 0 ? (done / total) * 100 : 0);
          }, 0) / enrollments.length
        );

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            My Learning
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track your progress across courses and download completion
            certificates.
          </p>
        </div>
        <Link
          to="/courses"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Browse More Courses
        </Link>
      </div>

      {/* Student summary stats */}
      {enrollments.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Saved Courses
            </p>
            <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              {enrollments.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Completed Courses
            </p>
            <p className="mt-2 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {completedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Average Progress
            </p>
            <p className="mt-2 text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {avgProgress}%
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      {enrollments.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center dark:border-slate-700 dark:bg-slate-900">
          <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
            No saved courses yet
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Explore our catalog or pick a stack roadmap to begin.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              to="/courses"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Explore Courses
            </Link>
            <Link
              to="/roadmaps"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              View Roadmaps
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {enrollments.map((item) => {
            const course = item.course;
            const totalLectures = (course.chapters || []).reduce(
              (sum, ch) => sum + (ch.lectures?.length || 0),
              0
            );
            const doneCount = item.completedLectures?.length || 0;
            const progress =
              totalLectures > 0
                ? Math.round((doneCount / totalLectures) * 100)
                : 0;
            const flatLectures = (course.chapters || []).flatMap(
              (ch) => ch.lectures || []
            );
            const lastWatchedLecture = flatLectures.find(
              (l) => l.lectureId === item.lastWatchedLectureId
            );

            return (
              <div
                key={item._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="aspect-video w-full bg-slate-100 dark:bg-slate-800">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <BookOpen className="h-10 w-10" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {course.stack || course.category}
                    </span>
                    {item.status === 'completed' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-slate-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    by {course.instructorName}
                  </p>
                  {lastWatchedLecture && (
                    <p className="mt-1.5 line-clamp-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      Resume: {lastWatchedLecture.lectureTitle}
                    </p>
                  )}

                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {doneCount} / {totalLectures} lectures
                      </span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {progress}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      to={`/learn/${course._id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      <PlayCircle className="h-4 w-4" />
                      {item.status === 'completed'
                        ? 'Revisit Course'
                        : lastWatchedLecture
                          ? 'Resume Learning'
                          : 'Continue Learning'}
                    </Link>

                    {!isAdmin && item.status === 'completed' && (
                      <button
                        type="button"
                        onClick={() =>
                          setCertModal({
                            studentName: user?.certificateName || user?.name,
                            courseTitle: course.title,
                            certificateId: item.certificateId,
                            completedAt: item.completedAt,
                          })
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        <Award className="h-4 w-4" />
                        View Certificate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isAdmin && certModal && (
        <CertificateModal
          studentName={certModal.studentName}
          courseTitle={certModal.courseTitle}
          certificateId={certModal.certificateId}
          completedAt={certModal.completedAt}
          onClose={() => setCertModal(null)}
        />
      )}
    </div>
  );
}
