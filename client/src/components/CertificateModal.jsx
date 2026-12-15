import { Award, Printer, X } from 'lucide-react';

export default function CertificateModal({
  studentName,
  courseTitle,
  certificateId,
  completedAt,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 print:hidden"
          aria-label="Close certificate"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="rounded-2xl border-4 border-double border-indigo-200 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/40 p-8 text-center dark:border-indigo-800 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
            <Award className="h-8 w-8" />
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Edemy Online Education Platform
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            Certificate of Completion
          </h2>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
            This is to certify that
          </p>
          <p className="mt-1 text-2xl font-bold text-indigo-700 dark:text-indigo-400">
            {studentName || 'Edemy Student'}
          </p>

          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            has successfully completed all lectures and requirements for the
            course
          </p>
          <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
            {courseTitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400 sm:flex-row">
            <span>
              Issued on:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {completedAt
                  ? new Date(completedAt).toLocaleDateString()
                  : new Date().toLocaleDateString()}
              </strong>
            </span>
            <span>
              Certificate ID:{' '}
              <strong className="font-mono text-slate-700 dark:text-slate-200">
                {certificateId || 'EDEMY-VERIFIED'}
              </strong>
            </span>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 print:hidden">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
