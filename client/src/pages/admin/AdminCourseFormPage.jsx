import { ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAppAuth } from '../../context/AuthContext';
import {
  createAdminCourse,
  fetchAdminCourseById,
  updateAdminCourse,
} from '../../lib/api';

const EMPTY_FORM = {
  title: '',
  subtitle: '',
  description: '',
  stack: 'MERN Stack',
  category: 'Web Development',
  level: 'Beginner',
  courseType: 'Multi-Video',
  thumbnail: '',
  instructorName: 'Edemy Instructor',
  isPublished: true,
  roadmapSteps: [
    {
      stepNumber: 1,
      title: 'Core Fundamentals',
      summary: 'Learn the key building blocks step by step.',
    },
  ],
  chapters: [
    {
      chapterId: 'ch-1',
      chapterTitle: 'Introduction',
      lectures: [
        {
          lectureId: 'lec-1',
          lectureTitle: 'Welcome & Setup',
          durationMinutes: 10,
          videoUrl: '',
          notes: '',
          isPreviewFree: true,
        },
      ],
    },
  ],
};

export default function AdminCourseFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { getToken } = useAppAuth();

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [thumbPreviewError, setThumbPreviewError] = useState(false);
  const [thumbStatusMsg, setThumbStatusMsg] = useState('');

  function normalizeThumbnailPreviewUrl(raw = '') {
    const val = String(raw || '').trim();
    if (!val) return '';
    const ytMatch = val.match(
      /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch) {
      return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    }
    const driveMatch = val.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (driveMatch) {
      return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }
    return val;
  }

  function handleThumbnailFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbStatusMsg('');
    setThumbPreviewError(false);

    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({ ...prev, thumbnail: String(reader.result || '') }));
        setThumbStatusMsg(`Loaded SVG: ${file.name}`);
      };
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 800;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        setForm((prev) => ({ ...prev, thumbnail: compressed }));
        setThumbStatusMsg(`Uploaded & optimized: ${file.name}`);
      };
      img.onerror = () => {
        setThumbStatusMsg('Could not read that image file. Try PNG, JPG, WebP, or SVG.');
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  useEffect(() => {
    if (!isEditing) return;
    let active = true;
    async function load() {
      try {
        const token = await getToken();
        const course = await fetchAdminCourseById(id, token);
        if (active) {
          setForm({
            title: course.title || '',
            subtitle: course.subtitle || '',
            description: course.description || '',
            stack: course.stack || 'MERN Stack',
            category: course.category || 'Web Development',
            level: course.level || 'Beginner',
            courseType: course.courseType || 'Multi-Video',
            thumbnail: course.thumbnail || '',
            instructorName: course.instructorName || '',
            isPublished: course.isPublished ?? true,
            roadmapSteps: course.roadmapSteps?.length
              ? course.roadmapSteps
              : [],
            chapters: course.chapters?.length ? course.chapters : [],
          });
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || 'Failed to load course.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, isEditing, getToken]);

  function addRoadmapStep() {
    setForm((prev) => ({
      ...prev,
      roadmapSteps: [
        ...prev.roadmapSteps,
        {
          stepNumber: prev.roadmapSteps.length + 1,
          title: 'New Milestone',
          summary: '',
        },
      ],
    }));
  }

  function updateRoadmapStep(idx, field, val) {
    setForm((prev) => ({
      ...prev,
      roadmapSteps: prev.roadmapSteps.map((s, i) =>
        i === idx ? { ...s, [field]: val } : s
      ),
    }));
  }

  function removeRoadmapStep(idx) {
    setForm((prev) => ({
      ...prev,
      roadmapSteps: prev.roadmapSteps
        .filter((_, i) => i !== idx)
        .map((s, i) => ({ ...s, stepNumber: i + 1 })),
    }));
  }

  function addChapter() {
    const chIdx = form.chapters.length + 1;
    setForm((prev) => ({
      ...prev,
      chapters: [
        ...prev.chapters,
        {
          chapterId: `ch-${Date.now()}`,
          chapterTitle: `Chapter ${chIdx}`,
          lectures: [],
        },
      ],
    }));
  }

  function removeChapter(chIndex) {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.filter((_, idx) => idx !== chIndex),
    }));
  }

  function updateChapterTitle(chIndex, title) {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, idx) =>
        idx === chIndex ? { ...ch, chapterTitle: title } : ch
      ),
    }));
  }

  function addLecture(chIndex) {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, idx) =>
        idx === chIndex
          ? {
              ...ch,
              lectures: [
                ...ch.lectures,
                {
                  lectureId: `lec-${Date.now()}-${ch.lectures.length + 1}`,
                  lectureTitle: 'New Lecture',
                  durationMinutes: 10,
                  videoUrl: '',
                  notes: '',
                  isPreviewFree: true,
                },
              ],
            }
          : ch
      ),
    }));
  }

  function updateLecture(chIndex, lecIndex, field, value) {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, idx) =>
        idx === chIndex
          ? {
              ...ch,
              lectures: ch.lectures.map((lec, lIdx) =>
                lIdx === lecIndex ? { ...lec, [field]: value } : lec
              ),
            }
          : ch
      ),
    }));
  }

  function removeLecture(chIndex, lecIndex) {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, idx) =>
        idx === chIndex
          ? {
              ...ch,
              lectures: ch.lectures.filter((_, lIdx) => lIdx !== lecIndex),
            }
          : ch
      ),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const token = await getToken();
      if (isEditing) {
        await updateAdminCourse(id, form, token);
      } else {
        await createAdminCourse(form, token);
      }
      navigate('/admin/courses');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save course.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading course editor..." />;

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {isEditing ? 'Edit Course' : 'Create Course'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Configure course details, tech stack, roadmap, and syllabus
            chapters.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : isEditing ? 'Update Course' : 'Publish Course'}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Course Title *
          </label>
          <input
            required
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Full-Stack Web Development with React & Node.js"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Subtitle
          </label>
          <input
            type="text"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            placeholder="Short one-line summary for course cards"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Description *
          </label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe what learners will master..."
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Tech Stack
          </label>
          <select
            value={form.stack}
            onChange={(e) => setForm({ ...form, stack: e.target.value })}
            className={inputClass}
          >
            <option>MERN Stack</option>
            <option>Frontend Stack</option>
            <option>Backend & Databases</option>
            <option>Python & Data Stack</option>
            <option>Java & Enterprise Stack</option>
            <option>Mobile App Stack</option>
            <option>Cloud & DevOps</option>
            <option>System Design & AI</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            <option>Web Development</option>
            <option>UI/UX Design</option>
            <option>Backend & Databases</option>
            <option>Programming</option>
            <option>Cloud & DevOps</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Level
          </label>
          <select
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value })}
            className={inputClass}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Course Format
          </label>
          <select
            value={form.courseType}
            onChange={(e) => setForm({ ...form, courseType: e.target.value })}
            className={inputClass}
          >
            <option value="Multi-Video">Multi-Video</option>
            <option value="One-Shot">One-Shot</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Instructor Name
          </label>
          <input
            type="text"
            value={form.instructorName}
            onChange={(e) =>
              setForm({ ...form, instructorName: e.target.value })
            }
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
            Manual Course Thumbnail (Image URL, Path, YouTube URL, or File Upload)
          </label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={form.thumbnail}
              onChange={(e) => {
                setThumbPreviewError(false);
                setThumbStatusMsg('');
                setForm({ ...form, thumbnail: e.target.value });
              }}
              onBlur={() => {
                const normalized = normalizeThumbnailPreviewUrl(form.thumbnail);
                if (normalized !== form.thumbnail) {
                  setForm((prev) => ({ ...prev, thumbnail: normalized }));
                  setThumbStatusMsg('Converted link to direct thumbnail image URL.');
                }
              }}
              placeholder="Paste image URL, YouTube video URL, /thumbnails/... path, or upload a file"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
              <ImagePlus className="h-4 w-4" />
              Upload Image
              <input
                type="file"
                accept="image/*"
                onChange={handleThumbnailFileUpload}
                className="hidden"
              />
            </label>
            {form.thumbnail && (
              <button
                type="button"
                onClick={() => {
                  setForm((prev) => ({ ...prev, thumbnail: '' }));
                  setThumbPreviewError(false);
                  setThumbStatusMsg('');
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          {thumbStatusMsg && (
            <p className="mt-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {thumbStatusMsg}
            </p>
          )}

          {form.thumbnail && (
            <div className="mt-3 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
              {!thumbPreviewError ? (
                <img
                  src={normalizeThumbnailPreviewUrl(form.thumbnail)}
                  alt="Thumbnail preview"
                  onLoad={() => setThumbPreviewError(false)}
                  onError={() => setThumbPreviewError(true)}
                  className="h-20 w-36 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                />
              ) : (
                <div className="flex h-20 w-36 shrink-0 items-center justify-center rounded-lg border border-rose-300 bg-rose-50 px-2 text-center text-[11px] font-semibold text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                  Image failed to load
                </div>
              )}
              <div className="min-w-0 text-xs text-slate-600 dark:text-slate-300">
                <p className="font-semibold text-slate-800 dark:text-slate-100">
                  Live Thumbnail Preview
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {form.thumbnail.startsWith('data:')
                    ? 'Uploaded local image (embedded cleanly)'
                    : normalizeThumbnailPreviewUrl(form.thumbnail)}
                </p>
                {thumbPreviewError && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    That URL did not return a direct image. Try uploading a file or pasting a direct `.jpg/.png/.svg` URL.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="sm:col-span-2 flex items-center gap-2.5 pt-2">
          <input
            id="isPublished"
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) =>
              setForm({ ...form, isPublished: e.target.checked })
            }
            className="h-4 w-4 rounded border-slate-300 text-indigo-600"
          />
          <label
            htmlFor="isPublished"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Publish course immediately in catalog
          </label>
        </div>
      </div>

      {/* Course Roadmap Steps */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Course Learning Roadmap Steps
          </h2>
          <button
            type="button"
            onClick={addRoadmapStep}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Step
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {form.roadmapSteps.map((step, idx) => (
            <div
              key={idx}
              className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60 sm:grid-cols-12"
            >
              <span className="flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 sm:col-span-1">
                #{step.stepNumber}
              </span>
              <input
                type="text"
                value={step.title}
                onChange={(e) => updateRoadmapStep(idx, 'title', e.target.value)}
                placeholder="Step title"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-4"
              />
              <input
                type="text"
                value={step.summary}
                onChange={(e) =>
                  updateRoadmapStep(idx, 'summary', e.target.value)
                }
                placeholder="Short easy-to-understand summary"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-6"
              />
              <button
                type="button"
                onClick={() => removeRoadmapStep(idx)}
                className="flex items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 sm:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Curriculum Chapters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Curriculum Chapters
          </h2>
          <button
            type="button"
            onClick={addChapter}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Chapter
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {form.chapters.map((chapter, chIndex) => (
            <div
              key={chapter.chapterId || chIndex}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={chapter.chapterTitle}
                  onChange={(e) => updateChapterTitle(chIndex, e.target.value)}
                  placeholder="Chapter Title"
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => addLecture(chIndex)}
                  className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
                >
                  + Lecture
                </button>
                <button
                  type="button"
                  onClick={() => removeChapter(chIndex)}
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {chapter.lectures.map((lec, lecIndex) => (
                  <div
                    key={lec.lectureId || lecIndex}
                    className="grid gap-2 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={lec.lectureTitle}
                      onChange={(e) =>
                        updateLecture(
                          chIndex,
                          lecIndex,
                          'lectureTitle',
                          e.target.value
                        )
                      }
                      placeholder="Lecture title"
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-4"
                    />
                    <input
                      type="url"
                      value={lec.videoUrl}
                      onChange={(e) =>
                        updateLecture(
                          chIndex,
                          lecIndex,
                          'videoUrl',
                          e.target.value
                        )
                      }
                      placeholder="Embed Video URL"
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-5"
                    />
                    <input
                      type="number"
                      min="1"
                      value={lec.durationMinutes}
                      onChange={(e) =>
                        updateLecture(
                          chIndex,
                          lecIndex,
                          'durationMinutes',
                          Number(e.target.value)
                        )
                      }
                      placeholder="Mins"
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:col-span-2"
                    />
                    <button
                      type="button"
                      onClick={() => removeLecture(chIndex, lecIndex)}
                      className="flex items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 sm:col-span-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
