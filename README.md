# Edemy – Free Open Education Platform

**Edemy** is a full-stack online learning platform built with **React 18**, **Node.js**, **Express**, **MongoDB**, **Google Gemini AI**, and **Tailwind CSS v4**. It brings curated multi-video playlists and focused one-shot courses from top educators into one structured workspace—complete with AI study roadmaps, progress tracking, learner completion certificates, and an Admin CMS.

---

## System Architecture

```mermaid
flowchart LR
    U["Learner / Admin Browser"] --> FE["React 18 + Vite 6 + Tailwind v4 UI"]
    FE -->|REST JSON + JWT| API["Node.js + Express 4 API"]
    API -->|MONGODB_URI set| MDB["MongoDB (Mongoose 8)"]
    API -->|MONGODB_URI unset| DDIR["DATA_DIR JSON Persistence"]
    API -->|Study Roadmaps| AI["Google Gemini API + Curated Fallback"]
```

---

## Key Features

- **100% Free Multi-Platform Course Catalog (25 Curated Courses):**
  - Covers **Beginner**, **Intermediate**, and **Advanced** levels across **8 technology stacks**:
    - `MERN Stack`, `Frontend Stack`, `Backend & Databases`, `Python & Data Stack`, `Java & Enterprise Stack`, `Mobile App Stack`, `Cloud & DevOps`, and `System Design & AI`.
  - Combines **Multi-Video playlists (up to 5–6 sequential episodes)** and **One-Shot** deep dives from educators including **Harvard CS50**, **MIT OpenCourseWare**, **freeCodeCamp.org**, **CodeWithHarry**, **Chai aur Code**, **Apna College**, **Net Ninja**, **Corey Schafer**, **Codevolution**, **Traversy Media**, **Bro Code**, **Amigoscode**, and **TechWorld with Nana**.
  - Verified embeddable YouTube video links across all **89 lectures** and custom SVG course thumbnails served locally from `client/public/thumbnails/`.
- **Google Gemini AI Study Guides & Career Roadmaps (`/ai-guide`, `/roadmaps`):**
  - Generates detailed **7+ step study roadmaps** containing estimated study hours, key concepts, hands-on practice tasks, YouTube playlists/tutorials, and official documentation links.
  - Caches Gemini responses on courses in the database and falls back cleanly to curated structured guides whenever `GEMINI_API_KEY` is unavailable or rate-limited.
- **Interactive Video Player & Progress Tracking (`/learn/:courseId`):**
  - Multi-chapter sidebar navigation, lecture completion toggles, Next/Previous lecture controls, and integrated AI study guide panel.
- **Learner Profile & Custom Completion Certificates (`/profile`, `/my-enrollments`):**
  - Responsive header with a single Light/Dark theme toggle (`ThemeContext`) and clickable user profile dropdown (`Navbar`).
  - Students can edit their account full name and customize the exact **Name Printed on Certificate** (`certificateName`) with a live certificate preview, and print verified `EDEMY-*` completion certificates.
  - Certificate generation, customization, and learner enrollment endpoints are strictly scoped to **student** accounts and disabled for **admin / instructor** accounts across both UI and API.
- **Role-Based Authentication & Admin CMS (`/admin`):**
  - Built-in local **PBKDF2 + HMAC-SHA256 JWT** authentication works out of the box, with optional **Clerk** authentication bridge (`@clerk/express` and `@clerk/clerk-react`).
  - Admin Portal (`/admin`) includes platform analytics, course create/edit/publish/delete tools, learner enrollment tracking, and user role management.
- **Dual Persistence Mode:**
  - Uses **MongoDB + Mongoose 8** whenever `MONGODB_URI` is set, and automatically falls back to persistent **`DATA_DIR/edemy-data.json`** storage (`server/src/storage/localDb.js`) when running without MongoDB.

---

## Technology Stack

| Layer | Technologies & Packages | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, React Router DOM v7, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React, Axios, Vite 6 | Responsive SPA, Light/Dark mode, course catalog, video player, AI guide viewer, profile & admin panels |
| **Backend** | Node.js (ESM), Express 4, `cors`, `dotenv`, `node:crypto` | REST API, validation, JWT signing/verification, role authorization |
| **Database** | MongoDB + Mongoose 8 (`mongoose`), local `DATA_DIR` JSON store | Persistence for users, courses, chapters/lectures, reviews, enrollments, certificates & cached guides |
| **Authentication** | PBKDF2 + HMAC-SHA256 JWT (`authCrypto.js`), optional `@clerk/express` & `@clerk/clerk-react` | Student & Admin auth, protected UI routes, API middleware |
| **AI Services** | `@google/genai` (Gemini API) + built-in structured fallback | Detailed 7+ step study roadmaps and custom topic guides |
| **Testing & Tooling** | Node Test Runner (`node --test`), `supertest`, `concurrently` | End-to-end API integration tests, concurrent dev startup |

---

## Project Structure

```text
Edemy/
├── client/                         # React + Vite + Tailwind CSS v4 Frontend
│   ├── public/thumbnails/          # Local SVG thumbnails for all 25 courses
│   ├── src/
│   │   ├── components/             # Navbar, Footer, CourseCard, CertificateModal, AiStudyGuidePanel, ProtectedRoute
│   │   ├── context/                # AuthContext (JWT + Clerk bridge), ThemeContext
│   │   ├── lib/                    # Axios API client & Clerk config
│   │   ├── pages/                  # Home, Courses, CourseDetail, CoursePlayer, MyEnrollments, Profile, Roadmaps, AiGuide, Auth
│   │   │   └── admin/              # AdminLayout, Dashboard, Courses, CourseForm, Enrollments, Users
│   │   └── App.jsx                 # Route definitions & protected guards
│   ├── .env.example
│   └── package.json
├── server/                         # Node.js + Express REST API
│   ├── src/
│   │   ├── config/db.js            # MongoDB connection pooling / DATA_DIR init
│   │   ├── controllers/            # authController, courseController, enrollmentController, adminController
│   │   ├── middleware/auth.js      # JWT / Clerk auth & requireAdmin middleware
│   │   ├── models/                 # User, Course, Enrollment (dual Mongoose/localDb proxy)
│   │   ├── routes/                 # /api/auth, /api/courses, /api/enrollments, /api/admin
│   │   ├── seed/                   # sampleCoursesData.js (25 courses) & seedCourses.js
│   │   ├── services/               # geminiService.js (AI + curated fallback)
│   │   ├── storage/                # localDb.js & modelProxy.js (DATA_DIR fallback engine)
│   │   ├── utils/authCrypto.js     # Password hashing & HMAC JWT utilities
│   │   ├── app.js                  # Express app, CORS, routes, error handler
│   │   └── index.js                # Server entry point (0.0.0.0:PORT)
│   ├── tests/api.test.js           # Full API & MongoDB integration test suite
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json                    # Root convenience scripts
└── README.md
```

---

## Development Phases Summary

1. **Core Foundation & Authentication:** Built the decoupled `client/` and `server/` structure, defined Mongoose schemas (`User`, `Course`, `Enrollment`), and implemented local JWT + PBKDF2 authentication with optional Clerk support.
2. **Free Multi-Platform Catalog & Video Verification:** Curated 25 free courses across Beginner/Intermediate/Advanced levels from English and Hindi educators, expanded playlists to 5–6 sequential videos alongside One-Shot courses, verified all 89 video embeds, and created custom SVG thumbnails.
3. **Gemini AI Roadmaps & Course Player:** Built detailed 7+ step course/topic study guides with practice tasks, curated resources, and interactive multi-chapter video playback.
4. **Responsive UX, Profile & Certificate Customization:** Implemented full mobile-to-desktop responsiveness, header theme switching, clickable Profile dropdown, and `/profile` with live **Certificate Name** customization.
5. **Admin CMS, Role Separation & Testing:** Built Admin analytics, course CRUD, and role management while restricting certificate features exclusively to student accounts, plus full integration tests (`tests/api.test.js`) and `DATA_DIR` persistence fallback.

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js 18+** (Node 20 LTS recommended)
- **MongoDB** running locally on `mongodb://127.0.0.1:27017/edemy` *(optional: omit `MONGODB_URI` to run cleanly with automatic JSON file persistence)*

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment Variables
Create `server/.env` from `server/.env.example` (never commit `.env` files):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/edemy
CLIENT_URL=http://localhost:5173
ADMIN_EMAILS=admin@edemy.com
GEMINI_API_KEY=your_gemini_api_key   # Optional; curated guides work without a key
```
*(Optional)* Create `client/.env` from `client/.env.example` if overriding `VITE_API_URL` or adding Clerk keys.

### 3. Seed the Database (MongoDB Mode)
```bash
npm run seed
```
This seeds all **25 courses**, pre-caches AI study guides (when `GEMINI_API_KEY` is configured), and creates demo accounts:
- **Student Demo:** `student@edemy.com` / `Student@123`
- **Admin Demo:** `admin@edemy.com` / `Admin@123`

### 4. Start Frontend & Backend Together
```bash
npm run dev
```
- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000`

### 5. Run Tests & Production Build
```bash
npm test
npm run build
```

---

## API Reference Overview

| Group | Endpoint | Description |
| :--- | :--- | :--- |
| **Health** | `GET /api/health` | API health check |
| **Auth** | `GET /api/auth/status` | Auth mode (`local` or `clerk`) |
| | `POST /api/auth/register` | Register a student or configured admin account |
| | `POST /api/auth/login` | Authenticate user and receive JWT |
| | `GET /api/auth/me` | Fetch authenticated user profile |
| | `PATCH /api/auth/profile` | Update `name` and student `certificateName` |
| **Courses & AI** | `GET /api/courses` | List & filter published courses (`search`, `stack`, `category`, `level`) |
| | `GET /api/courses/:id` | Get full course syllabus, chapters, lectures & reviews |
| | `GET /api/courses/roadmaps` | Fetch stack-based learning roadmaps linked to courses |
| | `GET /api/courses/:id/ai-guide` | Get Gemini or curated 7+ step course study guide |
| | `POST /api/courses/ai-topic-guide` | Generate an AI roadmap for any custom topic |
| | `POST /api/courses/:id/reviews` | Submit or update a course review *(authenticated)* |
| **Enrollments** | `GET /api/enrollments` | List learner's saved courses & progress |
| | `POST /api/enrollments` | Enroll student in a course (`403` for admin accounts) |
| | `PATCH /api/enrollments/:courseId/progress` | Toggle lecture completion & generate `EDEMY-*` certificate ID |
| **Admin** | `GET /api/admin/dashboard` | Platform counts, course popularity & recent enrollments |
| | `GET / POST / PATCH / DELETE /api/admin/courses` | Manage catalog courses and publish status |
| | `GET /api/admin/enrollments` | View all learner enrollments across courses |
| | `GET / PATCH /api/admin/users` | View registered users & update roles (`student` / `admin`) |
