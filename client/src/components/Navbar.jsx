import { UserButton } from '@clerk/clerk-react';
import {
  BookOpen,
  ChevronDown,
  Compass,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const STACK_LINKS = [
  'MERN Stack',
  'Frontend Stack',
  'Backend & Databases',
  'Python & Data Stack',
  'Java & Enterprise Stack',
  'Mobile App Stack',
  'Cloud & DevOps',
  'System Design & AI',
];

export default function Navbar() {
  const { authMode, isSignedIn, isAdmin, user, signOut } = useAppAuth();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stacksOpen, setStacksOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleOutsideClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  function handleNavSearch(e) {
    e.preventDefault();
    const q = navSearch.trim();
    navigate(q ? `/courses?search=${encodeURIComponent(q)}` : '/courses');
    setMobileOpen(false);
  }

  async function handleSignOut() {
    setProfileOpen(false);
    setMobileOpen(false);
    await signOut();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 print:hidden">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
        {/* Brand */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Edemy
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
          <NavLink to="/" className={navLinkClass} end>
            <Home className="h-4 w-4" />
            Home
          </NavLink>

          <NavLink to="/courses" className={navLinkClass}>
            <BookOpen className="h-4 w-4" />
            Courses
          </NavLink>

          {/* Stacks Quick Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setStacksOpen(true)}
            onMouseLeave={() => setStacksOpen(false)}
          >
            <button
              type="button"
              onClick={() => setStacksOpen((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Stacks
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {stacksOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  {STACK_LINKS.map((stack) => (
                    <Link
                      key={stack}
                      to={`/courses?stack=${encodeURIComponent(stack)}`}
                      onClick={() => setStacksOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                    >
                      {stack}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/roadmaps" className={navLinkClass}>
            <Compass className="h-4 w-4" />
            Roadmaps
          </NavLink>

          <NavLink to="/ai-guide" className={navLinkClass}>
            <Sparkles className="h-4 w-4 text-indigo-500" />
            Edemy AI
          </NavLink>

          {isSignedIn && !isAdmin && (
            <NavLink to="/my-enrollments" className={navLinkClass}>
              My Learning
            </NavLink>
          )}

          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              <LayoutDashboard className="h-4 w-4" />
              Educator
            </NavLink>
          )}
        </nav>

        {/* Search + Theme Toggle + Clickable Profile Dropdown */}
        <div className="hidden items-center gap-3 md:flex">
          <form onSubmit={handleNavSearch} className="relative hidden xl:block">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search topics..."
              className="w-44 rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </form>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark theme"
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {isSignedIn ? (
            authMode === 'clerk' ? (
              <UserButton afterSignOutUrl="/" />
            ) : (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-600 dark:hover:bg-slate-800/80"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {(user?.name || 'U')[0].toUpperCase()}
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {user?.name}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                      {isAdmin ? 'Educator' : 'Student'}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-500 transition-transform dark:text-slate-400 ${
                      profileOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
                  >
                    {/* User Identity Header */}
                    <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                          {(user?.name || 'U')[0].toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                            {user?.name}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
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
                          Role: {isAdmin ? 'Educator' : 'Student'}
                        </span>
                      </div>
                    </div>

                    {/* Menu Actions */}
                    <div className="p-2 text-sm">
                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-slate-800"
                      >
                        <UserIcon className="h-4 w-4 text-indigo-500" />
                        View Profile
                      </Link>

                      {isAdmin ? (
                        <>
                          <Link
                            to="/admin"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            <LayoutDashboard className="h-4 w-4 text-indigo-500" />
                            Educator Dashboard
                          </Link>
                          <Link
                            to="/admin/courses"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            <BookOpen className="h-4 w-4 text-indigo-500" />
                            Manage Courses
                          </Link>
                        </>
                      ) : (
                        <Link
                          to="/my-enrollments"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <BookOpen className="h-4 w-4 text-indigo-500" />
                          My Learning
                        </Link>
                      )}

                      <Link
                        to="/courses"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Compass className="h-4 w-4 text-slate-500" />
                        Explore Courses
                      </Link>

                      <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />

                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      >
                        <LogOut className="h-4 w-4" />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                to="/sign-in"
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Login
              </Link>
              <Link
                to="/sign-up"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-sm hover:bg-indigo-700"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark theme"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300 md:hidden"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
          <form onSubmit={handleNavSearch} className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </form>

          <div className="flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Home
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Courses
            </Link>
            <Link
              to="/roadmaps"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Stack Roadmaps
            </Link>
            <Link
              to="/ai-guide"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400"
            >
              <Sparkles className="h-4 w-4" />
              Edemy AI Study Guide
            </Link>
            {isSignedIn && !isAdmin && (
              <Link
                to="/my-enrollments"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                My Learning
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-indigo-600 dark:text-indigo-400"
              >
                Educator Dashboard
              </Link>
            )}

            <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              {isSignedIn ? (
                authMode === 'clerk' ? (
                  <UserButton afterSignOutUrl="/" />
                ) : (
                  <div className="flex w-full items-center justify-between">
                    <div>
                      <Link
                        to="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        {user?.name} ({isAdmin ? 'Educator' : 'Student'}) • View Profile
                      </Link>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {user?.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:border-rose-900 dark:text-rose-400"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Log Out
                    </button>
                  </div>
                )
              ) : (
                <>
                  <Link
                    to="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/sign-up"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
