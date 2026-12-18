import axios from 'axios';

const isEmbarkoHost =
  typeof window !== 'undefined' &&
  window.location.hostname.endsWith('.embarko.app');
const rawBase = (
  import.meta.env.VITE_API_URL ||
  (isEmbarkoHost ? 'https://edemy-api.embarko.app' : '')
).replace(/\/+$/, '');
const baseURL = rawBase ? `${rawBase}/api` : '/api';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

function authHeader(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Auth
export async function fetchAuthStatus() {
  const { data } = await apiClient.get('/auth/status');
  return data;
}

export async function loginLocalUser(credentials) {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data;
}

export async function registerLocalUser(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  return data;
}

export async function fetchCurrentUser(token) {
  const { data } = await apiClient.get('/auth/me', {
    headers: authHeader(token),
  });
  return data.user;
}

export async function updateUserProfile(payload, token) {
  const { data } = await apiClient.patch('/auth/profile', payload, {
    headers: authHeader(token),
  });
  return data.user;
}

export async function updateRoadmapProgressApi(payload, token) {
  const { data } = await apiClient.patch('/auth/roadmap-progress', payload, {
    headers: authHeader(token),
  });
  return data.roadmapProgress;
}

export async function fetchMyNotifications(token) {
  const { data } = await apiClient.get('/auth/notifications', {
    headers: authHeader(token),
  });
  return data.notifications;
}

// Courses, Roadmaps & Gemini AI Study Guides
export async function fetchCourses(params = {}) {
  const { data } = await apiClient.get('/courses', { params });
  return data.courses;
}

export async function fetchCourseById(id) {
  const { data } = await apiClient.get(`/courses/${id}`);
  return data.course;
}

export async function fetchCourseAiGuide(id, refresh = false) {
  const { data } = await apiClient.get(`/courses/${id}/ai-guide`, {
    params: refresh ? { refresh: 'true' } : {},
  });
  return data.guide;
}

export async function generateTopicAiGuide(topic, level = 'Beginner') {
  const { data } = await apiClient.post('/courses/ai-topic-guide', {
    topic,
    level,
  });
  return data;
}

export async function askLectureDoubtApi(courseId, payload) {
  const { data } = await apiClient.post(`/courses/${courseId}/lecture-doubt`, payload);
  return data.reply;
}

export async function fetchLectureQuizApi(courseId, payload) {
  const { data } = await apiClient.post(`/courses/${courseId}/lecture-quiz`, payload);
  return data.quiz;
}

export async function fetchRoadmaps() {
  const { data } = await apiClient.get('/courses/roadmaps');
  return data.roadmaps;
}

export async function submitCourseReview(courseId, payload, token) {
  const { data } = await apiClient.post(`/courses/${courseId}/reviews`, payload, {
    headers: authHeader(token),
  });
  return data;
}

// Enrollments
export async function enrollInCourse(courseId, token) {
  const { data } = await apiClient.post(
    '/enrollments',
    { courseId },
    { headers: authHeader(token) }
  );
  return data;
}

export async function fetchMyEnrollments(token) {
  const { data } = await apiClient.get('/enrollments', {
    headers: authHeader(token),
  });
  return data.enrollments;
}

export async function toggleLectureProgress(courseId, lectureId, token) {
  const { data } = await apiClient.patch(
    `/enrollments/${courseId}/progress`,
    { lectureId },
    { headers: authHeader(token) }
  );
  return data;
}

export async function updateLearnerActivityApi(courseId, payload, token) {
  const { data } = await apiClient.patch(
    `/enrollments/${courseId}/activity`,
    payload,
    { headers: authHeader(token) }
  );
  return data;
}

// Admin
export async function fetchAdminDashboard(token) {
  const { data } = await apiClient.get('/admin/dashboard', {
    headers: authHeader(token),
  });
  return data;
}

export async function fetchAdminCourses(token) {
  const { data } = await apiClient.get('/admin/courses', {
    headers: authHeader(token),
  });
  return data.courses;
}

export async function fetchAdminCourseById(id, token) {
  const { data } = await apiClient.get(`/admin/courses/${id}`, {
    headers: authHeader(token),
  });
  return data.course;
}

export async function createAdminCourse(payload, token) {
  const { data } = await apiClient.post('/admin/courses', payload, {
    headers: authHeader(token),
  });
  return data.course;
}

export async function updateAdminCourse(id, payload, token) {
  const { data } = await apiClient.put(`/admin/courses/${id}`, payload, {
    headers: authHeader(token),
  });
  return data.course;
}

export async function toggleAdminCoursePublish(id, token) {
  const { data } = await apiClient.patch(
    `/admin/courses/${id}/publish`,
    {},
    { headers: authHeader(token) }
  );
  return data;
}

export async function deleteAdminCourse(id, token) {
  const { data } = await apiClient.delete(`/admin/courses/${id}`, {
    headers: authHeader(token),
  });
  return data;
}

export async function fetchAdminEnrollments(token) {
  const { data } = await apiClient.get('/admin/enrollments', {
    headers: authHeader(token),
  });
  return data.enrollments;
}

export async function fetchAdminUsers(token) {
  const { data } = await apiClient.get('/admin/users', {
    headers: authHeader(token),
  });
  return data.users;
}

export async function updateAdminUserRole(id, role, token) {
  const { data } = await apiClient.patch(
    `/admin/users/${id}/role`,
    { role },
    { headers: authHeader(token) }
  );
  return data.user;
}
