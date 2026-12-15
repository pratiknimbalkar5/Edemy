import { Edit2, PlusCircle, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAppAuth } from '../../context/AuthContext';
import {
  deleteAdminCourse,
  fetchAdminCourses,
  toggleAdminCoursePublish,
} from '../../lib/api';

export default function AdminCoursesPage() {
  const { getToken } = useAppAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');
  const [togglingId, setTogglingId] = useState('');
  const [error, setError] = useState('');

  async function loadCourses() {
    setLoading(true);
    setError('');
    try {
      const token = await getToken();
      const data = await fetchAdminCourses(token);
      setCourses(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleTogglePublish(courseId) {
    setTogglingId(courseId);
    try {
      const token = await getToken();
      const res = await toggleAdminCoursePublish(courseId, token);
      setCourses((prev) =>
        prev.map((c) =>
          c._id === courseId ? { ...c, isPublished: res.isPublished } : c
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setTogglingId('');
    }
  }

  async function handleDelete(courseId, title) {
    if (!window.confirm(`Delete "${title}"? This removes its enrollments too.`)) {
      return;
    }
    setDeletingId(courseId);
    try {
      const token = await getToken();
      await deleteAdminCourse(courseId, token);
      setCourses((prev) => prev.filter((c) => c._id !== courseId));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete course.');
    } finally {
      setDeletingId('');
    }
  }

  if (loading) return <LoadingSpinner label="Loading courses..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Manage Courses
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Create, edit, publish/unpublish, or remove courses in the catalog.
          </p>
        </div>
        <Link
          to="/admin/courses/new"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <PlusCircle className="h-4 w-4" />
          Add Course
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {courses.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No courses found. Click &quot;Add Course&quot; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Course</th>
                  <th className="px-5 py-3.5 font-semibold">Learners</th>
                  <th className="px-5 py-3.5 font-semibold">Completed</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {courses.map((course) => (
                  <tr
                    key={course._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {course.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {course.stack || course.category} • {course.level}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-700 dark:text-slate-200">
                      {course.enrolledCount || 0}
                    </td>
                    <td className="px-5 py-4 font-semibold text-indigo-600 dark:text-indigo-400">
                      {course.completedCount || 0}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        disabled={togglingId === course._id}
                        onClick={() => handleTogglePublish(course._id)}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                          course.isPublished
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                        title="Click to toggle Published/Draft"
                      >
                        {course.isPublished ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/admin/courses/${course._id}/edit`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          title="Edit course"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === course._id}
                          onClick={() => handleDelete(course._id, course.title)}
                          className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/50"
                          title="Delete course"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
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
