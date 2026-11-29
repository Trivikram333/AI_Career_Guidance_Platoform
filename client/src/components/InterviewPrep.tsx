import React, { useEffect, useState } from 'react';
import {
  BrainCircuit,
  Play,
  Timer,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Target,
  History,
  Sparkles,
  MessageSquareCode,
} from 'lucide-react';
import { api } from '../api';
import { RoleSelector } from './RoleSelector';
import type {
  InterviewAttempt,
  LearningPath,
  OpenEndedEvaluation,
  OpenEndedQuestion,
  Question,
  RoleCatalogItem,
  UserProfile,
} from '../types';

interface InterviewPrepProps {
  paths: LearningPath[];
  roles: RoleCatalogItem[];
  selectedPathId: string | null;
  profile: UserProfile;
  token: string | null;
  geminiKey?: string;
  history: InterviewAttempt[];
  onRecordAttempt: (attempt: InterviewAttempt) => void;
  onGoToChat: () => void;
}

export const InterviewPrep: React.FC<InterviewPrepProps> = ({
  paths,
  roles,
  selectedPathId,
  profile,
  token,
  geminiKey,
  history,
  onRecordAttempt,
  onGoToChat,
}) => {
  const [prepMode, setPrepMode] = useState<'mcq' | 'open'>('mcq');
  const [chosenPathId, setChosenPathId] = useState<string>(selectedPathId || paths[0]?.id || 'custom');
  const [customRole, setCustomRole] = useState<string>(profile.targetRole || 'Full Stack Developer');
  const [focus, setFocus] = useState<'mixed' | 'technical' | 'scenario'>('mixed');
  const [count, setCount] = useState<number>(6);

  // Open-ended AI mock state
  const [openQuestions, setOpenQuestions] = useState<OpenEndedQuestion[]>([]);
  const [openAnswers, setOpenAnswers] = useState<Record<string, string>>({});
  const [openEvals, setOpenEvals] = useState<Record<string, OpenEndedEvaluation>>({});
  const [evaluatingId, setEvaluatingId] = useState<string | null>(null);
  const [loadingOpen, setLoadingOpen] = useState(false);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeRoleTitle, setActiveRoleTitle] = useState<string>('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [submission, setSubmission] = useState<{
    attempt: InterviewAttempt;
    results: {
      questionId: string;
      topic: string;
      selectedIndex: number;
      correctIndex: number;
      isCorrect: boolean;
      explanation: string;
    }[];
  } | null>(null);

  useEffect(() => {
    if (selectedPathId && paths.some((p) => p.id === selectedPathId)) {
      setChosenPathId(selectedPathId);
    } else if (paths.length > 0 && chosenPathId === 'custom') {
      setChosenPathId(paths[0].id);
    }
  }, [selectedPathId, paths, chosenPathId]);

  useEffect(() => {
    if (!running || submission) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [running, submission]);

  const selectedPath = paths.find((p) => p.id === chosenPathId) || null;
  const effectiveRole = selectedPath ? selectedPath.roleTitle : customRole;

  const startQuiz = async () => {
    if (!effectiveRole.trim()) return;
    setLoading(true);
    setSubmission(null);
    setAnswers({});
    setCurrentIdx(0);
    setElapsedSec(0);
    try {
      const res = await api.generateInterviewQuiz({
        roleTitle: effectiveRole.trim(),
        focus,
        count,
      });
      setQuestions(res.questions);
      setActiveRoleTitle(res.roleTitle);
      setRunning(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = async () => {
    setRunning(false);
    setLoading(true);
    try {
      const res = await api.submitInterviewQuiz(
        {
          pathId: selectedPath ? selectedPath.id : 'custom',
          roleTitle: activeRoleTitle || effectiveRole,
          focus,
          questions,
          answers,
        },
        token
      );
      setSubmission({ attempt: res.attempt, results: res.results });
      onRecordAttempt(res.attempt);
    } finally {
      setLoading(false);
    }
  };

  const startOpenMock = async () => {
    if (!effectiveRole.trim()) return;
    setLoadingOpen(true);
    setOpenEvals({});
    setOpenAnswers({});
    try {
      const res = await api.getOpenEndedQuestions(effectiveRole.trim());
      setOpenQuestions(res.questions || []);
    } finally {
      setLoadingOpen(false);
    }
  };

  const handleEvaluateOpen = async (q: OpenEndedQuestion) => {
    const ans = (openAnswers[q.id] || '').trim();
    if (!ans) return;
    setEvaluatingId(q.id);
    try {
      const ev = await api.evaluateOpenEndedAnswer(
        {
          roleTitle: effectiveRole.trim(),
          question: q.prompt,
          answer: ans,
          expectedConcepts: q.expectedConcepts,
          sampleStrongAnswer: q.sampleStrongAnswer,
        },
        geminiKey
      );
      setOpenEvals((prev) => ({ ...prev, [q.id]: ev }));
    } finally {
      setEvaluatingId(null);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentIdx];

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-5 md:p-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            Interview Prep — Path-Aligned Live Quiz
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Practice realistic technical and scenario-based interview questions tailored to the learning path you selected.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {questions.length === 0 && openQuestions.length === 0 && (
            <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setPrepMode('mcq')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  prepMode === 'mcq'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                MCQ Quiz
              </button>
              <button
                type="button"
                onClick={() => setPrepMode('open')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer ${
                  prepMode === 'open'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                Open-Ended AI Mock
              </button>
            </div>
          )}

          {running && !submission && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300 shadow-sm">
              <Timer className="w-4 h-4" />
              {formatTime(elapsedSec)}
            </div>
          )}
        </div>
      </header>

      {/* Open-Ended AI Mock Round */}
      {prepMode === 'open' && openQuestions.length > 0 && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquareCode className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                {effectiveRole} — Open-Ended AI Mock Evaluator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Write 3–5 sentences explaining your approach and trade-offs, then evaluate your answer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenQuestions([])}
              className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              Change Role
            </button>
          </div>

          {openQuestions.map((q, idx) => {
            const ev = openEvals[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {idx + 1}. {q.prompt}
                  </h4>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 shrink-0 font-medium">
                    {q.topic}
                  </span>
                </div>

                <textarea
                  rows={4}
                  value={openAnswers[q.id] || ''}
                  onChange={(e) => setOpenAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Explain your technical reasoning, edge cases, and trade-offs..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-violet-500"
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={evaluatingId === q.id || !(openAnswers[q.id] || '').trim()}
                    onClick={() => handleEvaluateOpen(q)}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {evaluatingId === q.id ? 'Evaluating...' : 'Evaluate My Answer'}
                  </button>
                </div>

                {ev && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-violet-200 dark:border-violet-500/30 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Rubric Score: {ev.scorePct}%
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-800 dark:text-violet-300 font-semibold">
                        {ev.usedGemini ? 'Gemini AI Graded' : 'Concept Rubric Graded'}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{ev.feedback}</p>
                    {ev.strengths.length > 0 && (
                      <div className="text-emerald-700 dark:text-emerald-300">
                        <strong>Strengths:</strong> {ev.strengths.join(' · ')}
                      </div>
                    )}
                    {ev.missedConcepts.length > 0 && (
                      <div className="text-amber-700 dark:text-amber-300">
                        <strong>Concepts to weave in:</strong> {ev.missedConcepts.join(', ')}
                      </div>
                    )}
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                      <strong className="text-indigo-700 dark:text-indigo-300">Model Strong Answer:</strong>{' '}
                      {ev.improvedSample}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Quiz Configuration Panel */}
      {questions.length === 0 && openQuestions.length === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-sm">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Configure Your Interview Quiz</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Pick one of your active learning paths or test yourself on any target role.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Select Learning Path to Quiz On
              </label>
              {paths.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {paths.map((p) => {
                    const active = chosenPathId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setChosenPathId(p.id)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          active
                            ? 'bg-violet-50 dark:bg-violet-600/20 border-violet-400 dark:border-violet-500 text-violet-950 dark:text-white'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-bold flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                          {p.roleTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {p.modules.filter((m) => m.passed).length}/{p.modules.length} modules passed
                        </div>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setChosenPathId('custom')}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      chosenPathId === 'custom'
                        ? 'bg-violet-50 dark:bg-violet-600/20 border-violet-400 dark:border-violet-500 text-violet-950 dark:text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">Custom Role Quiz</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Enter any job role manually
                    </div>
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <span>No active learning paths yet — quiz a role below or start a path in Chat.</span>
                  <button
                    type="button"
                    onClick={onGoToChat}
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-semibold cursor-pointer"
                  >
                    Open Career Chat →
                  </button>
                </div>
              )}

              {(chosenPathId === 'custom' || paths.length === 0) && (
                <div className="mt-2">
                  <RoleSelector
                    roles={roles}
                    value={customRole}
                    placeholder="Search & select role for interview quiz..."
                    onChange={setCustomRole}
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Interview Focus
                </label>
                <select
                  value={focus}
                  onChange={(e) => setFocus(e.target.value as 'mixed' | 'technical' | 'scenario')}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-violet-500"
                >
                  <option value="mixed">Mixed (Technical + System Scenarios)</option>
                  <option value="technical">Core Technical Foundations</option>
                  <option value="scenario">System Design, Triage & Architecture</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Questions
                </label>
                <select
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-violet-500"
                >
                  <option value={4}>4 Questions (Quick Drill)</option>
                  <option value={6}>6 Questions (Standard Round)</option>
                  <option value={8}>8 Questions (Deep Mock)</option>
                </select>
              </div>
            </div>

            {prepMode === 'mcq' ? (
              <button
                type="button"
                disabled={loading || !effectiveRole.trim()}
                onClick={startQuiz}
                className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
              >
                <Play className="w-4 h-4" />
                {loading ? 'Generating Interview Questions...' : `Start ${effectiveRole} Interview Quiz`}
              </button>
            ) : (
              <button
                type="button"
                disabled={loadingOpen || !effectiveRole.trim()}
                onClick={startOpenMock}
                className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {loadingOpen ? 'Loading Mock Prompts...' : `Start ${effectiveRole} Open-Ended AI Mock`}
              </button>
            )}
          </div>

          {/* Recent Quiz History */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Recent Interview Quiz Attempts
            </h3>
            {history.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Complete a path-based quiz to see your score trends and weak topics needing revision.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {history.map((att) => {
                  const pct = Math.round((att.score / Math.max(1, att.total)) * 100);
                  return (
                    <div
                      key={att.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900 dark:text-white">{att.roleTitle}</span>
                        <span
                          className={`font-bold ${
                            pct >= 70
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {att.score}/{att.total} ({pct}%)
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
                        Focus: {att.focus}
                      </div>
                      {att.weakTopics.length > 0 && (
                        <div className="text-[11px] text-amber-700 dark:text-amber-300/90">
                          Review: {att.weakTopics.join(', ')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Quiz Runner */}
      {questions.length > 0 && !submission && currentQuestion && (
        <div className="max-w-3xl mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">
                {activeRoleTitle} Interview · Question {currentIdx + 1} of {questions.length}
              </span>
              <div className="h-1.5 w-48 bg-slate-100 dark:bg-slate-950 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-violet-600 dark:bg-violet-500 transition-all"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium">
              {currentQuestion.topic}
            </span>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
              {currentQuestion.question}
            </h3>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = answers[currentQuestion.id] === idx;
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm cursor-pointer transition ${
                      selected
                        ? 'bg-violet-50 dark:bg-violet-600/20 border-violet-500 text-violet-950 dark:text-white font-medium'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      checked={selected}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                      }
                      className="mt-1 accent-violet-600"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Previous
              </button>
              {currentIdx < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-900 dark:text-white cursor-pointer"
                >
                  Next Question →
                </button>
              )}
            </div>

            <button
              type="button"
              disabled={loading || Object.keys(answers).length < questions.length}
              onClick={handleSubmitQuiz}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
            >
              {Object.keys(answers).length < questions.length
                ? `Submit (${Object.keys(answers).length}/${questions.length} answered)`
                : loading
                ? 'Grading...'
                : 'Finish & Grade Quiz'}
            </button>
          </div>
        </div>
      )}

      {/* Results Breakdown */}
      {submission && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-500/20 border border-violet-200 dark:border-violet-500/30 flex items-center justify-center text-violet-700 dark:text-violet-300">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {submission.attempt.roleTitle} Quiz Complete — {submission.attempt.score}/
                  {submission.attempt.total} (
                  {Math.round((submission.attempt.score / Math.max(1, submission.attempt.total)) * 100)}%)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Time taken: {formatTime(elapsedSec)} ·{' '}
                  {submission.attempt.weakTopics.length > 0
                    ? `Topics to review: ${submission.attempt.weakTopics.join(', ')}`
                    : 'Strong performance across all topics!'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setQuestions([]);
                setSubmission(null);
              }}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Quiz
            </button>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const r = submission.results.find((item) => item.questionId === q.id);
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {idx + 1}. {q.question}
                    </p>
                    {r?.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400">Your answer:</span>{' '}
                    <span
                      className={
                        r?.isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                          : 'text-rose-700 dark:text-rose-300 font-medium'
                      }
                    >
                      {r && r.selectedIndex >= 0 ? q.options[r.selectedIndex] : 'Unanswered'}
                    </span>
                  </div>
                  {!r?.isCorrect && r && (
                    <div className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                      <span className="text-slate-500 dark:text-slate-400 font-normal">Correct answer:</span>{' '}
                      {q.options[r.correctIndex]}
                    </div>
                  )}
                  <div className="text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                    <strong className="text-indigo-700 dark:text-indigo-300">Why:</strong> {r?.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
