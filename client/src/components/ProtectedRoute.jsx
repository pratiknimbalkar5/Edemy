import { ShieldAlert } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAppAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { isLoaded, isSignedIn, isAdmin } = useAppAuth();

  if (!isLoaded) {
    return <LoadingSpinner label="Checking permissions..." />;
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 dark:border-rose-900 dark:bg-rose-950/40">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-600 dark:text-rose-400" />
          <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            Educator Access Required
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            This area is restricted to educators. Sign in with an educator
            account to manage courses, enrollments, and users.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
