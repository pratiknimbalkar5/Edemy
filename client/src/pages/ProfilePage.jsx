import {
  Award,
  CheckCircle2,
  Mail,
  Save,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, isAdmin, authMode, updateProfile } = useAppAuth();

  const [name, setName] = useState(user?.name || '');
  const [certificateName, setCertificateName] = useState(
    user?.certificateName || user?.name || ''
  );
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setCertificateName(user.certificateName || user.name || '');
    }
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    setError('');
    try {
      const updated = await updateProfile(
        isAdmin
          ? { name }
          : {
              name,
              certificateName: certificateName.trim() || name.trim(),
            }
      );
      setName(updated.name);
      if (!isAdmin) {
        setCertificateName(updated.certificateName || updated.name);
      }
      setSavedMsg(
        isAdmin
          ? 'Profile updated successfully.'
          : 'Profile updated! Your updated name will appear on your certificates.'
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  }

  const previewName = certificateName.trim() || name.trim() || 'Your Name';

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              My Profile
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAdmin
                ? 'Manage your instructor and administrator account details.'
                : 'Manage your account details and customize the name printed on your Edemy certificates.'}
            </p>
          </div>
          <Link
            to={isAdmin ? '/admin' : '/my-enrollments'}
            className="w-fit rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isAdmin ? 'Go to Admin Dashboard' : 'Go to My Learning'}
          </Link>
        </div>

        <div className={isAdmin ? 'mx-auto max-w-2xl' : 'grid gap-8 lg:grid-cols-12'}>
          {/* Edit Profile Form */}
          <form
            onSubmit={handleSubmit}
            className={`space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
              isAdmin ? '' : 'lg:col-span-7'
            }`}
          >
            <div className="flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-extrabold text-white">
                {(name || user?.name || 'U')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-lg font-bold text-slate-900 dark:text-white">
                  {user?.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                      isAdmin
                        ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {isAdmin ? (
                      <ShieldCheck className="h-3 w-3" />
                    ) : (
                      <UserIcon className="h-3 w-3" />
                    )}
                    {isAdmin ? 'Admin' : 'Student'}
                  </span>
                  <span className="text-xs text-slate-400">
                    Auth: {authMode === 'clerk' ? 'Clerk' : 'Edemy Account'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
                Account Full Name *
              </label>
              <div className="relative mt-1.5">
                <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {!isAdmin && (
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
                  Name Printed on Certificate
                </label>
                <div className="relative mt-1.5">
                  <Award className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-500" />
                  <input
                    type="text"
                    value={certificateName}
                    onChange={(e) => setCertificateName(e.target.value)}
                    placeholder="Exact name you want shown on certificates"
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Leave blank to use your Account Full Name automatically.
                </p>
              </div>
            )}

            {savedMsg && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {savedMsg}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>

          {/* Live Certificate Name Preview (Students / Learners only) */}
          {!isAdmin && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Certificate Preview
              </h2>
              <div className="mt-4 rounded-2xl border-4 border-double border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/40 p-6 text-center dark:border-indigo-800 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Award className="h-6 w-6" />
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                  Edemy Certificate of Completion
                </p>
                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  This certifies that
                </p>
                <p className="mt-1 break-words text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
                  {previewName}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  has completed all course modules and assessments.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
