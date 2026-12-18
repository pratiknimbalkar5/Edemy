import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAppAuth } from '../../context/AuthContext';
import { fetchAdminUsers, updateAdminUserRole } from '../../lib/api';

export default function AdminUsersPage() {
  const { getToken, user: currentUser } = useAppAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const token = await getToken();
        const data = await fetchAdminUsers(token);
        if (active) setUsers(data);
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || 'Failed to load users.');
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

  async function handleRoleChange(userId, nextRole) {
    setUpdatingId(userId);
    setError('');
    try {
      const token = await getToken();
      const updated = await updateAdminUserRole(userId, nextRole, token);
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: updated.role } : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update user role.');
    } finally {
      setUpdatingId('');
    }
  }

  if (loading) return <LoadingSpinner label="Loading registered users..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Users & Roles
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          View registered learners and educators stored in Edemy.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5 font-semibold">User</th>
                <th className="px-5 py-3.5 font-semibold">Provider</th>
                <th className="px-5 py-3.5 font-semibold">Courses</th>
                <th className="px-5 py-3.5 font-semibold">Role</th>
                <th className="px-5 py-3.5 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => {
                const isSelf =
                  String(u._id) === String(currentUser?.id) ||
                  u.email === currentUser?.email;
                return (
                  <tr
                    key={u._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {u.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {u.email}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs uppercase text-slate-600 dark:text-slate-400">
                      {u.authProvider}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-700 dark:text-slate-300">
                      {u.enrolledCount || 0}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          u.role === 'admin'
                            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {u.role === 'admin' ? 'Educator' : 'Student'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <select
                        disabled={isSelf || updatingId === u._id}
                        value={u.role}
                        onChange={(e) =>
                          handleRoleChange(u._id, e.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <option value="student">Student</option>
                        <option value="admin">Educator</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
