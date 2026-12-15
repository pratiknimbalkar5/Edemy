import { Bell, CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppAuth } from '../context/AuthContext';
import { fetchMyNotifications } from '../lib/api';

export default function NotificationSettingsModal({ onClose }) {
  const { user, getToken, updateProfile } = useAppAuth();

  const [notificationEmail, setNotificationEmail] = useState(
    user?.notificationEmail || user?.email || ''
  );
  const [phone, setPhone] = useState(user?.phone || '');
  const [enabled, setEnabled] = useState(user?.notificationsEnabled !== false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let active = true;
    async function loadLogs() {
      try {
        const token = await getToken();
        const data = await fetchMyNotifications(token);
        if (active) setLogs(data);
      } catch {
        // ignore
      }
    }
    loadLogs();
    return () => {
      active = false;
    };
  }, [getToken]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    setError('');
    try {
      await updateProfile({
        notificationEmail,
        phone,
        notificationsEnabled: enabled,
      });
      setSavedMsg('Notification email & WhatsApp mobile number saved.');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not save notification settings.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          aria-label="Close notifications"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Email & WhatsApp Notifications
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Receive account creation and login confirmations from Edemy.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
              Notification Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={notificationEmail}
                onChange={(e) => setNotificationEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
              Mobile Number (WhatsApp)
            </label>
            <div className="relative mt-1.5">
              <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Send me Email & WhatsApp alerts on signup and login
          </label>

          {savedMsg && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              {savedMsg}
            </p>
          )}
          {error && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Contact Details'}
          </button>
        </form>

        {/* Recent Alert History */}
        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Recent Edemy Alerts
          </h3>

          <div className="mt-3 space-y-2.5">
            {logs.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No notifications recorded yet.
              </p>
            ) : (
              logs.map((log) => (
                <div
                  key={log._id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {log.title}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {new Date(log.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {log.message}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                    {log.emailTarget && (
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        Email: {log.emailTarget} ({log.emailStatus})
                      </span>
                    )}
                    {log.phoneTarget && (
                      <span className="rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        WhatsApp: {log.phoneTarget} ({log.whatsappStatus})
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
