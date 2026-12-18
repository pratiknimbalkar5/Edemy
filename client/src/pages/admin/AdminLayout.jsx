import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  PlusCircle,
  UserCog,
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
  { to: '/admin/courses/new', label: 'Add Course', icon: PlusCircle },
  { to: '/admin/enrollments', label: 'Learners', icon: GraduationCap },
  { to: '/admin/users', label: 'Users & Roles', icon: UserCog },
];

export default function AdminLayout() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Educator Panel
            </p>
            <nav className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
              {ADMIN_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
