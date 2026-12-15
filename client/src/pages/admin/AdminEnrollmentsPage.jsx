import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAppAuth } from '../../context/AuthContext';
import { fetchAdminEnrollments } from '../../lib/api';

export default function AdminEnrollmentsPage() {
  const { getToken } = useAppAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const token = await getToken();
        const data = await fetchAdminEnrollments(token);
        if (active) setEnrollments(data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || 'Failed to load learner progress.'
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

  if (loading) return <LoadingSpinner label="Loading learner progress..." />;

  const filtered = enrollments.filter((enr) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (enr.user?.name || '').toLowerCase().includes(q) ||
      (enr.user?.email || '').toLowerCase().includes(q) ||
      (enr.course?.title || '').toLowerCase().includes(q)
    );
  });

  const completedCount = filtered.filter(
    (e) => e.status === 'completed'
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Learners & Progress
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track learner enrollments and course completions across all courses.
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
          {filtered.length} Enrollments • {completedCount} Completed
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search learner or course..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No matching enrollments found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Learner</th>
                  <th className="px-5 py-3.5 font-semibold">Course</th>
                  <th className="px-5 py-3.5 font-semibold">Progress</th>
                  <th className="px-5 py-3.5 font-semibold">Joined On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((enr) => (
                  <tr
                    key={enr._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-900 dark:text-white">
                        {enr.user?.name || enr.userId}
                      </p>
                      {enr.user?.email && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {enr.user.email}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                      {enr.course?.title || 'Removed Course'}
                    </td>
                    <td className="px-5 py-4">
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
                    <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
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
