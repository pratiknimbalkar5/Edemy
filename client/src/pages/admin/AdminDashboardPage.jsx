import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAppAuth } from '../../context/AuthContext';
import { fetchAdminDashboard } from '../../lib/api';

export default function AdminDashboardPage() {
  const { getToken } = useAppAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const token = await getToken();
        const res = await fetchAdminDashboard(token);
        if (active) setData(res);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || 'Failed to load educator analytics.'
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

  if (loading) return <LoadingSpinner label="Loading educator dashboard..." />;

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
        {error}
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentEnrollments = data?.recentEnrollments || [];
  const coursePerformance = data?.coursePerformance || [];
  const maxEnrolled = Math.max(
    ...coursePerformance.map((c) => c.enrollments || 0),
    1
  );

  const cards = [
    {
      label: 'Published Courses',
      value: `${stats.publishedCourses || 0} / ${stats.totalCourses || 0}`,
      icon: BookOpen,
      color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300',
    },
    {
      label: 'Course Enrollments',
      value: stats.totalEnrollments || 0,
      icon: GraduationCap,
      color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300',
    },
    {
      label: 'Certificates Earned',
      value: stats.completedEnrollments || 0,
      icon: Award,
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
    {
      label: 'Registered Learners',
      value: stats.totalStudents || 0,
      icon: Users,
      color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-300',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage courses, track learner progress, and monitor platform
            engagement.
          </p>
        </div>
        <Link
          to="/admin/courses/new"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          + Create Course
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <div className={`rounded-xl p-2 ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Course Popularity Breakdown */}
      {coursePerformance.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Most Popular Courses
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Courses ranked by active & completed learners
          </p>

          <div className="mt-5 space-y-4">
            {coursePerformance.map((item) => {
              const pct = Math.max(
                10,
                Math.round(((item.enrollments || 0) / maxEnrolled) * 100)
              );
              return (
                <div key={item.courseId}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {item.title}
                    </span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.enrollments} learner(s)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Enrollments */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recent Learner Activity
          </h2>
          <Link
            to="/admin/enrollments"
            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View All →
          </Link>
        </div>

        {recentEnrollments.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No learner enrollments recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-3 font-semibold">Learner</th>
                  <th className="px-6 py-3 font-semibold">Course</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentEnrollments.map((enr) => (
                  <tr
                    key={enr._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-slate-900 dark:text-white">
                        {enr.user?.name || enr.userId}
                      </p>
                      {enr.user?.email && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {enr.user.email}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-slate-700 dark:text-slate-300">
                      {enr.course?.title || 'Removed Course'}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          enr.status === 'completed'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        }`}
                      >
                        {enr.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(enr.enrolledAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
