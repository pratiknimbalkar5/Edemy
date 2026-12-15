import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AppAuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import AiGuidePage from './pages/AiGuidePage';
import CourseDetailPage from './pages/CourseDetailPage';
import CoursePlayerPage from './pages/CoursePlayerPage';
import CoursesPage from './pages/CoursesPage';
import HomePage from './pages/HomePage';
import MyEnrollmentsPage from './pages/MyEnrollmentsPage';
import ProfilePage from './pages/ProfilePage';
import RoadmapsPage from './pages/RoadmapsPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import AdminCourseFormPage from './pages/admin/AdminCourseFormPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminEnrollmentsPage from './pages/admin/AdminEnrollmentsPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminUsersPage from './pages/admin/AdminUsersPage';

export default function App() {
  return (
    <ThemeProvider>
      <AppAuthProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/courses/:id" element={<CourseDetailPage />} />
                <Route path="/roadmaps" element={<RoadmapsPage />} />
                <Route path="/ai-guide" element={<AiGuidePage />} />
                <Route path="/learn/:courseId" element={<CoursePlayerPage />} />
                <Route path="/sign-in/*" element={<SignInPage />} />
                <Route path="/sign-up/*" element={<SignUpPage />} />

                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/my-enrollments"
                  element={
                    <ProtectedRoute>
                      <MyEnrollmentsPage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="courses" element={<AdminCoursesPage />} />
                  <Route path="courses/new" element={<AdminCourseFormPage />} />
                  <Route
                    path="courses/:id/edit"
                    element={<AdminCourseFormPage />}
                  />
                  <Route
                    path="enrollments"
                    element={<AdminEnrollmentsPage />}
                  />
                  <Route path="users" element={<AdminUsersPage />} />
                </Route>
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </AppAuthProvider>
    </ThemeProvider>
  );
}
