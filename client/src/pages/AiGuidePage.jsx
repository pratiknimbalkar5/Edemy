import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import AiStudyGuidePanel from '../components/AiStudyGuidePanel';
import { generateTopicAiGuide } from '../lib/api';

const QUICK_TOPICS = [
  'React.js & Hooks',
  'Node.js & MongoDB',
  'Python FastAPI',
  'Data Structures & Algorithms',
  'Tailwind CSS',
  'Docker & Cloud Deployment',
];

export default function AiGuidePage() {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [guide, setGuide] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchForTopic(selectedTopic) {
    const clean = (selectedTopic ?? topic).trim();
    if (!clean) return;
    setTopic(clean);
    setLoading(true);
    setError('');
    try {
      const res = await generateTopicAiGuide(clean, level);
      setGuide(res.guide);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate study guide.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Edemy AI Learning Explorer
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Edemy AI Roadmap & Resource Finder
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Enter any programming topic or tech stack to instantly get its full
          step-by-step roadmap, best YouTube tutorials, and websites to learn
          from.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchForTopic(topic);
        }}
        className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row"
      >
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter any topic (e.g. Next.js, TypeScript, Machine Learning)..."
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? 'Generating...' : 'Generate Guide'}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Try:
        </span>
        {QUICK_TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => fetchForTopic(t)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-600"
          >
            {t}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      {guide && (
        <div className="mt-8">
          <AiStudyGuidePanel initialGuide={guide} />
        </div>
      )}
    </div>
  );
}
