import {
  ArrowLeft,
  Award,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  HelpCircle,
  MessageSquareText,
  NotebookPen,
  PlayCircle,
  Save,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import AiStudyGuidePanel from '../components/AiStudyGuidePanel';
import CertificateModal from '../components/CertificateModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppAuth } from '../context/AuthContext';
import {
  askLectureDoubtApi,
  enrollInCourse,
  fetchCourseById,
  fetchLectureQuizApi,
  fetchMyEnrollments,
  toggleLectureProgress,
  updateLearnerActivityApi,
} from '../lib/api';

function readLocalNotes(courseId) {
  try {
    return JSON.parse(localStorage.getItem(`edemy_notes_${courseId}`) || '{}') || {};
  } catch {
    return {};
  }
}

export default function CoursePlayerPage() {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const { isSignedIn, isAdmin, getToken, user } = useAppAuth();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [savingEnroll, setSavingEnroll] = useState(false);
  const [showCert, setShowCert] = useState(false);

  // Interactive Learner Toolkit state (Notes, AI Doubt Solver, 3-Question Checkpoint)
  const [activeTab, setActiveTab] = useState('notes');
  const [notesMap, setNotesMap] = useState(() => readLocalNotes(courseId));
  const [savingNote, setSavingNote] = useState(false);
  const [noteStatus, setNoteStatus] = useState('');

  const [doubtQuestion, setDoubtQuestion] = useState('');
  const [askingDoubt, setAskingDoubt] = useState(false);
  const [doubtError, setDoubtError] = useState('');
  const [doubtHistory, setDoubtHistory] = useState({});

  const [quizMap, setQuizMap] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [quizError, setQuizError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);

    async function load() {
      try {
        const courseData = await fetchCourseById(courseId);
        if (!active) return;
        setCourse(courseData);
        const allLectures = (courseData?.chapters || []).flatMap(
          (ch) => ch.lectures || []
        );
        const requestedLectureId =
          searchParams.get('lecture') ||
          localStorage.getItem(`edemy_last_lecture_${courseId}`) ||
          '';

        let resolvedEnrollment = null;
        if (isSignedIn) {
          const token = await getToken();
          const enrollments = await fetchMyEnrollments(token);
          if (!active) return;
          resolvedEnrollment =
            enrollments.find((e) => String(e.course?._id) === String(courseId)) ||
            null;
          setEnrollment(resolvedEnrollment);
          if (
            resolvedEnrollment?.lectureNotes &&
            typeof resolvedEnrollment.lectureNotes === 'object'
          ) {
            setNotesMap((prev) => ({
              ...prev,
              ...resolvedEnrollment.lectureNotes,
            }));
          }
        } else {
          setEnrollment(null);
        }

        const resumeId =
          searchParams.get('lecture') ||
          resolvedEnrollment?.lastWatchedLectureId ||
          requestedLectureId;
        const matchedResume = allLectures.find((l) => l.lectureId === resumeId);
        setActiveLecture(matchedResume || allLectures[0] || null);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [courseId, isSignedIn, getToken, searchParams]);

  const flatLectures = useMemo(() => {
    if (!course?.chapters) return [];
    return course.chapters.flatMap((ch) => ch.lectures || []);
  }, [course]);

  const currentIdx = flatLectures.findIndex(
    (l) => l.lectureId === activeLecture?.lectureId
  );

  async function handleEnrollAndTrack() {
    if (!isSignedIn) return;
    setSavingEnroll(true);
    try {
      const token = await getToken();
      const res = await enrollInCourse(courseId, token);
      setEnrollment(res.enrollment);
    } finally {
      setSavingEnroll(false);
    }
  }

  async function selectLecture(lec) {
    if (!lec) return;
    setActiveLecture(lec);
    setNoteStatus('');
    setDoubtError('');
    setQuizError('');
    try {
      localStorage.setItem(`edemy_last_lecture_${courseId}`, lec.lectureId);
    } catch {
      // ignore storage quota errors
    }

    if (isSignedIn && !isAdmin) {
      try {
        const token = await getToken();
        const res = await updateLearnerActivityApi(
          courseId,
          { lastWatchedLectureId: lec.lectureId },
          token
        );
        setEnrollment((prev) => ({
          ...(prev || {}),
          lastWatchedLectureId: res.lastWatchedLectureId,
        }));
      } catch {
        // non-blocking progress tracking
      }
    }
  }

  async function handleSaveLectureNote() {
    if (!activeLecture?.lectureId) return;
    const lecId = activeLecture.lectureId;
    const noteText = notesMap[lecId] || '';
    setSavingNote(true);
    setNoteStatus('');

    try {
      localStorage.setItem(`edemy_notes_${courseId}`, JSON.stringify(notesMap));
    } catch {
      // ignore storage quota errors
    }

    try {
      if (isSignedIn && !isAdmin) {
        const token = await getToken();
        const res = await updateLearnerActivityApi(
          courseId,
          { noteLectureId: lecId, noteText },
          token
        );
        setNotesMap((prev) => ({ ...prev, ...(res.lectureNotes || {}) }));
      }
      setNoteStatus('Saved!');
    } catch {
      setNoteStatus('Saved locally');
    } finally {
      setSavingNote(false);
    }
  }

  function handleDownloadNotes() {
    if (!course) return;
    const lines = [
      `# ${course.title} – Study Notes`,
      `Instructor: ${course.instructorName}`,
      '',
    ];
    for (const ch of course.chapters || []) {
      for (const lec of ch.lectures || []) {
        const note = notesMap[lec.lectureId];
        if (note && note.trim()) {
          lines.push(`## ${lec.lectureTitle} (${ch.chapterTitle})`);
          lines.push(note.trim());
          lines.push('');
        }
      }
    }
    if (lines.length <= 3) {
      lines.push('No personal notes saved yet for this course.');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.slug || 'edemy-course'}-notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleAskDoubt(e, presetPrompt = '') {
    if (e) e.preventDefault();
    const q = (presetPrompt || doubtQuestion).trim();
    if (!q || !activeLecture) return;

    setAskingDoubt(true);
    setDoubtError('');
    try {
      const reply = await askLectureDoubtApi(courseId, {
        lectureId: activeLecture.lectureId,
        question: q,
      });
      const lecId = activeLecture.lectureId;
      setDoubtHistory((prev) => ({
        ...prev,
        [lecId]: [...(prev[lecId] || []), { question: q, reply }],
      }));
      if (!presetPrompt) setDoubtQuestion('');
    } catch (err) {
      setDoubtError(
        err.response?.data?.message || 'Could not answer doubt right now.'
      );
    } finally {
      setAskingDoubt(false);
    }
  }

  async function handleGenerateQuiz() {
    if (!activeLecture) return;
    const lecId = activeLecture.lectureId;
    setLoadingQuiz(true);
    setQuizError('');
    try {
      const quiz = await fetchLectureQuizApi(courseId, { lectureId: lecId });
      setQuizMap((prev) => ({ ...prev, [lecId]: quiz }));
      setQuizAnswers((prev) => ({ ...prev, [lecId]: {} }));
      setQuizSubmitted((prev) => ({ ...prev, [lecId]: false }));
    } catch (err) {
      setQuizError(
        err.response?.data?.message || 'Could not generate checkpoint questions.'
      );
    } finally {
      setLoadingQuiz(false);
    }
  }

  async function handleToggleComplete(lectureId) {
    if (!isSignedIn) return;
    setToggling(true);
    try {
      const token = await getToken();
      if (!enrollment) {
        await enrollInCourse(courseId, token);
      }
      const res = await toggleLectureProgress(courseId, lectureId, token);
      setEnrollment((prev) => ({
        ...(prev || {}),
        completedLectures: res.completedLectures,
        status: res.status,
        certificateId: res.certificateId,
        completedAt: res.completedAt,
      }));
    } finally {
      setToggling(false);
    }
  }

  if (loading) return <LoadingSpinner label="Opening course player..." />;

  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Course not found
        </h2>
        <Link
          to="/courses"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const completedSet = new Set(enrollment?.completedLectures || []);
  const isCurrentCompleted =
    activeLecture && completedSet.has(activeLecture.lectureId);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to={`/courses/${course._id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Course Overview
          </Link>
          <h1 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            {course.title}
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Taught by{' '}
            <strong className="text-slate-800 dark:text-slate-200">
              {course.instructorName}
            </strong>{' '}
            • {course.sourcePlatform || 'Edemy'} • {course.level} •{' '}
            {course.courseType || 'Multi-Video'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isSignedIn && !isAdmin ? (
            <>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {completedSet.size} / {flatLectures.length} completed
              </span>
              {!enrollment && (
                <button
                  type="button"
                  disabled={savingEnroll}
                  onClick={handleEnrollAndTrack}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <BookmarkCheck className="h-4 w-4 text-emerald-600" />
                  {savingEnroll ? 'Saving...' : 'Save Progress'}
                </button>
              )}
              {enrollment?.status === 'completed' && (
                <button
                  type="button"
                  onClick={() => setShowCert(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Award className="h-4 w-4" />
                  View Certificate
                </button>
              )}
            </>
          ) : !isSignedIn ? (
            <Link
              to="/sign-in"
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300"
            >
              Login to save progress & earn certificate
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Player Area */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm dark:border-slate-800">
            {activeLecture?.videoUrl ? (
              <div className="aspect-video w-full">
                <iframe
                  key={activeLecture.lectureId || activeLecture.videoUrl}
                  src={activeLecture.videoUrl}
                  title={activeLecture.lectureTitle}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center text-slate-300">
                <PlayCircle className="h-14 w-14 text-indigo-400" />
                <p className="mt-3 text-sm">
                  {activeLecture
                    ? activeLecture.lectureTitle
                    : 'Select a lecture to begin'}
                </p>
              </div>
            )}
          </div>

          {activeLecture && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {activeLecture.lectureTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Duration: {activeLecture.durationMinutes} minutes
                  </p>
                </div>

                {isSignedIn && !isAdmin && (
                  <button
                    type="button"
                    disabled={toggling}
                    onClick={() =>
                      handleToggleComplete(activeLecture.lectureId)
                    }
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isCurrentCompleted
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isCurrentCompleted ? 'Completed' : 'Mark as Complete'}
                  </button>
                )}
              </div>

              {activeLecture.notes && (
                <div className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {activeLecture.notes}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() => selectLecture(flatLectures[currentIdx - 1])}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Lecture
                </button>
                <button
                  type="button"
                  disabled={
                    currentIdx < 0 || currentIdx >= flatLectures.length - 1
                  }
                  onClick={() => selectLecture(flatLectures[currentIdx + 1])}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-600 disabled:opacity-40 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  Next Lecture
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Interactive Lesson Toolkit: Personal Notes, AI Doubt Solver, 3-Question Checkpoint */}
          {activeLecture && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('notes')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeTab === 'notes'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <NotebookPen className="h-3.5 w-3.5" />
                    My Lesson Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tutor')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeTab === 'tutor'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <MessageSquareText className="h-3.5 w-3.5" />
                    Ask AI Tutor
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quiz')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeTab === 'quiz'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    3-Question Checkpoint
                  </button>
                </div>

                {activeTab === 'notes' && (
                  <button
                    type="button"
                    onClick={handleDownloadNotes}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5 text-indigo-500" />
                    Download Study Sheet
                  </button>
                )}
              </div>

              {activeTab === 'notes' && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Notes for{' '}
                      <strong className="text-slate-800 dark:text-slate-200">
                        {activeLecture.lectureTitle}
                      </strong>
                    </p>
                    {noteStatus && (
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {noteStatus}
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={4}
                    value={notesMap[activeLecture.lectureId] || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNoteStatus('');
                      setNotesMap((prev) => ({
                        ...prev,
                        [activeLecture.lectureId]: val,
                      }));
                    }}
                    placeholder="Write key formulas, timestamps, commands, or personal takeaways from this lecture..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      {isSignedIn && !isAdmin
                        ? 'Synced to your learner account.'
                        : 'Saved in your browser for quick revision.'}
                    </span>
                    <button
                      type="button"
                      disabled={savingNote}
                      onClick={handleSaveLectureNote}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {savingNote ? 'Saving...' : 'Save Notes'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'tutor' && (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      `Explain the core concept of "${activeLecture.lectureTitle}" simply`,
                      `Give a short code example for "${activeLecture.lectureTitle}"`,
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        disabled={askingDoubt}
                        onClick={() => handleAskDoubt(null, preset)}
                        className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300"
                      >
                        <Sparkles className="mr-1 inline h-3 w-3" />
                        {preset.length > 52 ? `${preset.slice(0, 52)}...` : preset}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleAskDoubt} className="flex gap-2">
                    <input
                      type="text"
                      value={doubtQuestion}
                      onChange={(e) => setDoubtQuestion(e.target.value)}
                      placeholder={`Ask Edemy AI a doubt about "${activeLecture.lectureTitle}"...`}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                    <button
                      type="submit"
                      disabled={askingDoubt || !doubtQuestion.trim()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {askingDoubt ? 'Thinking...' : 'Ask AI'}
                    </button>
                  </form>

                  {doubtError && (
                    <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                      {doubtError}
                    </p>
                  )}

                  {(doubtHistory[activeLecture.lectureId] || []).length > 0 && (
                    <div className="space-y-3">
                      {(doubtHistory[activeLecture.lectureId] || [])
                        .slice()
                        .reverse()
                        .map((entry, idx) => (
                          <div
                            key={idx}
                            className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-900/50 dark:bg-slate-800/60"
                          >
                            <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                              Q: {entry.question}
                            </p>
                            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                              {entry.reply.answer}
                            </p>
                            {entry.reply.keyTakeaways?.length > 0 && (
                              <ul className="list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-300">
                                {entry.reply.keyTakeaways.map((t, tIdx) => (
                                  <li key={tIdx}>{t}</li>
                                ))}
                              </ul>
                            )}
                            {entry.reply.exampleSnippet && (
                              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
                                <code>{entry.reply.exampleSnippet}</code>
                              </pre>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'quiz' && (() => {
                const lecId = activeLecture.lectureId;
                const quiz = quizMap[lecId];
                const answers = quizAnswers[lecId] || {};
                const submitted = Boolean(quizSubmitted[lecId]);
                const score = quiz
                  ? quiz.questions.reduce(
                      (sum, q, idx) =>
                        sum + (answers[idx] === q.correctIndex ? 1 : 0),
                      0
                    )
                  : 0;

                return (
                  <div className="mt-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Test your understanding of{' '}
                        <strong className="text-slate-900 dark:text-white">
                          {activeLecture.lectureTitle}
                        </strong>{' '}
                        with 3 quick concept questions.
                      </p>
                      <button
                        type="button"
                        disabled={loadingQuiz}
                        onClick={handleGenerateQuiz}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {loadingQuiz
                          ? 'Generating...'
                          : quiz
                            ? 'New Questions'
                            : 'Generate 3-Question Checkpoint'}
                      </button>
                    </div>

                    {quizError && (
                      <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                        {quizError}
                      </p>
                    )}

                    {quiz && (
                      <div className="space-y-4">
                        {quiz.questions.map((q, qIdx) => {
                          const selectedOpt = answers[qIdx];
                          return (
                            <div
                              key={q.id || qIdx}
                              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-700 dark:bg-slate-800/40"
                            >
                              <p className="text-sm font-bold text-slate-900 dark:text-white">
                                {qIdx + 1}. {q.question}
                              </p>
                              <div className="mt-2.5 space-y-2">
                                {q.options.map((opt, oIdx) => {
                                  const isPicked = selectedOpt === oIdx;
                                  const isCorrect = q.correctIndex === oIdx;
                                  let optStyle =
                                    'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                                  if (submitted) {
                                    if (isCorrect) {
                                      optStyle =
                                        'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200';
                                    } else if (isPicked) {
                                      optStyle =
                                        'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200';
                                    }
                                  } else if (isPicked) {
                                    optStyle =
                                      'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-500 dark:bg-indigo-950/70 dark:text-indigo-200';
                                  }

                                  return (
                                    <button
                                      key={oIdx}
                                      type="button"
                                      disabled={submitted}
                                      onClick={() =>
                                        setQuizAnswers((prev) => ({
                                          ...prev,
                                          [lecId]: {
                                            ...(prev[lecId] || {}),
                                            [qIdx]: oIdx,
                                          },
                                        }))
                                      }
                                      className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${optStyle}`}
                                    >
                                      <span className="font-bold">
                                        {String.fromCharCode(65 + oIdx)}.
                                      </span>
                                      <span>{opt}</span>
                                    </button>
                                  );
                                })}
                              </div>
                              {submitted && q.explanation && (
                                <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                                  <strong>Explanation:</strong> {q.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          {submitted ? (
                            <span className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                              Checkpoint Score: {score} / {quiz.questions.length}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              Select an answer for each question to check your score.
                            </span>
                          )}
                          {!submitted && (
                            <button
                              type="button"
                              onClick={() =>
                                setQuizSubmitted((prev) => ({
                                  ...prev,
                                  [lecId]: true,
                                }))
                              }
                              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              Check Answers
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Roadmap, YouTube Videos & Websites directly inside the learning view */}
          <AiStudyGuidePanel courseId={course._id} />
        </div>

        {/* Curriculum Sidebar */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Course Content
          </h2>
          <div className="mt-4 space-y-4">
            {(course.chapters || []).map((chapter, idx) => (
              <div key={chapter.chapterId || idx}>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {idx + 1}. {chapter.chapterTitle}
                </p>
                <div className="mt-2 space-y-1.5">
                  {(chapter.lectures || []).map((lec) => {
                    const active =
                      activeLecture?.lectureId === lec.lectureId;
                    const done = completedSet.has(lec.lectureId);
                    return (
                      <button
                        key={lec.lectureId}
                        type="button"
                        onClick={() => selectLecture(lec)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                          )}
                          <span className="line-clamp-1">{lec.lectureTitle}</span>
                        </span>
                        <span className="ml-2 shrink-0 text-xs text-slate-400">
                          {lec.durationMinutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!isAdmin && showCert && (
        <CertificateModal
          studentName={user?.certificateName || user?.name}
          courseTitle={course.title}
          certificateId={enrollment?.certificateId}
          completedAt={enrollment?.completedAt}
          onClose={() => setShowCert(false)}
        />
      )}
    </div>
  );
}
