import React, { useState } from 'react';
import {
  Route,
  Lock,
  Unlock,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Trash2,
  FolderGit2,
  ArrowRight,
  X,
  Trophy,
  AlertTriangle,
  MessageSquareText,
  BookMarked,
  ExternalLink,
  Wallet,
  Gift,
  Crown,
  Layers,
  Star,
  CalendarClock,
  PlusCircle,
  FileText,
  Copy,
  Check,
  Zap,
} from 'lucide-react';
import { api } from '../api';
import type {
  InterviewAttempt,
  LearningPath,
  RecommendedProject,
  ResourceTier,
  RoadmapModule,
  TestSubmissionResult,
  TrackedProject,
  UserProfile,
} from '../types';

interface LearningPathsProps {
  paths: LearningPath[];
  profile: UserProfile;
  trackedProjects: TrackedProject[];
  interviewHistory: InterviewAttempt[];
  selectedPathId: string | null;
  onSelectPathId: (id: string) => void;
  token: string | null;
  onUpdatePath: (updated: LearningPath) => void;
  onDeletePath: (pathId: string) => Promise<void>;
  onOpenSchedule: () => void;
  onStartRecommendedProject: (proj: RecommendedProject, roleTitle: string) => Promise<void>;
  onGoToProjects: () => void;
  onGoToChat: () => void;
  onGoToInterview: (pathId: string) => void;
}

type ResourceFilter = 'all' | ResourceTier;

export const LearningPaths: React.FC<LearningPathsProps> = ({
  paths,
  profile,
  trackedProjects,
  interviewHistory,
  selectedPathId,
  onSelectPathId,
  token,
  onUpdatePath,
  onDeletePath,
  onOpenSchedule,
  onStartRecommendedProject,
  onGoToProjects,
  onGoToChat,
  onGoToInterview,
}) => {
  const activePath = paths.find((p) => p.id === selectedPathId) || paths[0] || null;

  // Resource tier preference filter: All / Free / Budget-Friendly / Best Paid
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>('all');
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [copiedResume, setCopiedResume] = useState(false);

  // Modal state for module graded test OR anytime practice questions
  const [quizModal, setQuizModal] = useState<{
    pathId: string;
    module: RoadmapModule;
    mode: 'graded' | 'practice';
  } | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<TestSubmissionResult | null>(null);

  const openModuleQuestions = (pathId: string, module: RoadmapModule, mode: 'graded' | 'practice') => {
    setQuizModal({ pathId, module, mode });
    setAnswers({});
    setResult(null);
  };

  const handleSubmitTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizModal || !activePath) return;
    setSubmitting(true);
    try {
      const res = await api.submitModuleTest(
        quizModal.pathId,
        quizModal.module.id,
        {
          answers,
          mode: quizModal.mode,
          moduleSnapshot: quizModal.module,
        },
        token
      );
      setResult(res);

      if (quizModal.mode === 'graded') {
        if (res.updatedPath) {
          onUpdatePath(res.updatedPath);
        } else {
          const modIdx = activePath.modules.findIndex((m) => m.id === quizModal.module.id);
          const updatedModules = activePath.modules.map((m, idx) =>
            idx === modIdx
              ? {
                  ...m,
                  passed: m.passed || res.passed,
                  bestScore:
                    m.bestScore === null ? res.scorePct : Math.max(m.bestScore, res.scorePct),
                }
              : m
          );
          const newUnlocked =
            res.passed && modIdx >= activePath.unlockedModuleIndex
              ? Math.min(updatedModules.length - 1, modIdx + 1)
              : activePath.unlockedModuleIndex;

          onUpdatePath({
            ...activePath,
            modules: updatedModules,
            unlockedModuleIndex: newUnlocked,
          });
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (paths.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-md text-center space-y-4 p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
            <Route className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">No learning paths started yet</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Ask the Career Chat for any role roadmap and click{' '}
            <strong className="text-slate-900 dark:text-white">&quot;Start this path&quot;</strong> to unlock structured modules, Free/Budget/Paid learning recommendations, and checkpoint tests.
          </p>
          <button
            type="button"
            onClick={onGoToChat}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4" />
            Go to Career Chat
          </button>
        </div>
      </div>
    );
  }

  const passedCount = activePath.modules.filter((m) => m.passed).length;
  const progressPct = Math.round((passedCount / activePath.modules.length) * 100);

  // Career / Job-Readiness Score calculation
  const totalSkillsCount = activePath.matchedSkills.length + activePath.skillGaps.length;
  const skillMatchRatio = totalSkillsCount > 0 ? activePath.matchedSkills.length / totalSkillsCount : 0;
  const moduleRatio = passedCount / Math.max(1, activePath.modules.length);
  const roleProjects = trackedProjects.filter(
    (tp) => tp.sourceRole.toLowerCase() === activePath.roleTitle.toLowerCase()
  );
  const projectStepsTotal = roleProjects.reduce((acc, p) => acc + p.steps.length, 0);
  const projectStepsDone = roleProjects.reduce(
    (acc, p) => acc + p.steps.filter((s) => s.done).length,
    0
  );
  const projectRatio = projectStepsTotal > 0 ? projectStepsDone / projectStepsTotal : 0;
  const roleAttempts = interviewHistory.filter(
    (a) => a.roleTitle.toLowerCase() === activePath.roleTitle.toLowerCase()
  );
  const bestInterviewRatio =
    roleAttempts.length > 0
      ? Math.max(...roleAttempts.map((a) => a.score / Math.max(1, a.total)))
      : 0;
  const readinessScore = Math.round(
    skillMatchRatio * 20 + moduleRatio * 40 + projectRatio * 25 + bestInterviewRatio * 15
  );

  const buildResumeBullets = () => {
    const stackLabel = activePath.selectedStack || activePath.roleTitle;
    const passedMods = activePath.modules.filter((m) => m.passed);
    const bullets: string[] = [
      `• Target Role Readiness (${activePath.roleTitle} — ${stackLabel}): Completed ${passedMods.length}/${activePath.modules.length} competency assessments covering ${
        passedMods.flatMap((m) => m.topics).slice(0, 4).join(', ') ||
        activePath.modules[0].topics.slice(0, 3).join(', ')
      }.`,
    ];
    for (const proj of roleProjects) {
      const doneSteps = proj.steps.filter((s) => s.done).length;
      bullets.push(
        `• Built "${proj.title}" (${proj.skills.join(', ')}) — ${proj.description} (${doneSteps}/${proj.steps.length} milestones verified).`
      );
    }
    if (roleProjects.length === 0 && activePath.projects[0]) {
      const sample = activePath.projects[0];
      bullets.push(
        `• Planned Portfolio Build: "${sample.title}" leveraging ${sample.skills.join(', ')} to demonstrate ${activePath.roleTitle} production skills.`
      );
    }
    if (bestInterviewRatio > 0) {
      bullets.push(
        `• Achieved ${Math.round(bestInterviewRatio * 100)}% in timed ${activePath.roleTitle} technical & system-design mock interview evaluations.`
      );
    }
    return bullets.join('\n');
  };

  const tierStyle: Record<
    ResourceTier,
    { label: string; badge: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    free: {
      label: 'Free Resource',
      badge:
        'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
      icon: Gift,
    },
    budget: {
      label: 'Budget-Friendly',
      badge:
        'bg-sky-100 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-500/30',
      icon: Wallet,
    },
    paid: {
      label: 'Best Paid',
      badge:
        'bg-violet-100 dark:bg-violet-500/15 text-violet-800 dark:text-violet-300 border-violet-200 dark:border-violet-500/30',
      icon: Crown,
    },
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-5 md:p-8 space-y-6">
      {/* Active Path Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {paths.map((p) => {
            const selected = p.id === activePath.id;
            const done = p.modules.filter((m) => m.passed).length;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPathId(p.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2 cursor-pointer ${
                  selected
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span>{p.roleTitle}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    selected
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {done}/{p.modules.length}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onGoToChat}
          className="text-xs px-3 py-2 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-300 font-semibold cursor-pointer"
        >
          + Add Another Role in Chat
        </button>
      </div>

      {/* Path Overview Card */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{activePath.roleTitle}</h2>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300">
                {activePath.timelineWeeks} Weeks
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{activePath.overview}</p>
            {activePath.personalizedNote && (
              <p className="text-xs text-indigo-800 dark:text-indigo-200/90 mt-2 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl px-3 py-2">
                {activePath.personalizedNote}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSchedule}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarClock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Schedule ({profile.hoursPerWeek || 10} hrs/wk)
            </button>
            <button
              type="button"
              onClick={() => onGoToInterview(activePath.id)}
              className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              Interview Prep Quiz
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDeletePath(activePath.id)}
              title="Remove path"
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 hover:bg-rose-50 dark:hover:bg-rose-500/15 border border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-500/30 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-300 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar & Job-Readiness Score */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Path Progression ({passedCount} of {activePath.modules.length} module assessments passed)
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{progressPct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden border border-slate-200 dark:border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-4 flex items-center justify-between gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-50 to-emerald-50 dark:from-indigo-500/10 dark:to-emerald-500/10 border border-indigo-200 dark:border-indigo-500/30">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Job-Readiness Score
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                {readinessScore}%
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCopiedResume(false);
                setShowResumeModal(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume Bullets
            </button>
          </div>
        </div>

        {/* Skill Gap Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-200 dark:border-emerald-500/20">
            <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">Existing Skills Matched</div>
            <div className="flex flex-wrap gap-1.5">
              {activePath.matchedSkills.length > 0 ? (
                activePath.matchedSkills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-medium"
                  >
                    {s}
                  </span>
                ))
              ) : (
                <span className="text-slate-600 dark:text-slate-400">
                  Add known skills in your profile to highlight strengths.
                </span>
              )}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20">
            <div className="font-bold text-amber-800 dark:text-amber-300 mb-1">Skill Gaps to Master</div>
            <div className="flex flex-wrap gap-1.5">
              {activePath.skillGaps.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Implementation Stack Choice & Job-Market Comparison */}
        {activePath.stackAdvisory && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Implementation Stack Choice — Pick ONE (No Need to Learn All!)</span>
              </div>
              {activePath.selectedStack && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-500/30">
                  Selected: {activePath.selectedStack}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {activePath.stackAdvisory.guidanceNote}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {activePath.stackAdvisory.options.map((opt) => {
                const isSelected = activePath.selectedStack === opt.name;
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={async () => {
                      onUpdatePath({ ...activePath, selectedStack: opt.name });
                      const res = await api
                        .updatePathStack(activePath.id, opt.name, token, activePath, profile)
                        .catch(() => null);
                      if (res?.path) {
                        onUpdatePath(res.path);
                      }
                    }}
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{opt.name}</span>
                        {opt.recommended && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                            <Star className="w-2.5 h-2.5 fill-current" />
                            Best Market Fit
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                        {opt.marketVerdict}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {opt.summary}
                      </p>
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                      Best for: <strong className="text-slate-700 dark:text-slate-300">{opt.bestFor}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Learning Resource Budget Preference Bar */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <BookMarked className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Where to Learn — Resource Preference:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Tiers' },
                { id: 'free', label: 'Free Only ($0)' },
                { id: 'budget', label: 'Budget-Friendly' },
                { id: 'paid', label: 'Best Paid' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setResourceFilter(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  resourceFilter === opt.id
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sequential Gated Modules + Resource Recommendations */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Roadmap Modules, Skill Gate Tests & Learning Resources
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Pass each module&apos;s test to unlock the next stage &amp; anytime self-check access
          </span>
        </div>

        <div className="space-y-4">
          {activePath.modules.map((mod, idx) => {
            const isUnlocked = idx <= activePath.unlockedModuleIndex || mod.passed;
            const prevPassPct = idx > 0 ? activePath.modules[idx - 1].passPercentage : 70;
            const filteredResources = (mod.resources || []).filter((r) =>
              resourceFilter === 'all' ? true : r.tier === resourceFilter
            );

            return (
              <div
                key={mod.id}
                className={`rounded-2xl border p-5 space-y-4 transition shadow-sm ${
                  mod.passed
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-500/30'
                    : isUnlocked
                    ? 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-500/40'
                    : 'bg-slate-100/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{mod.weeks}</span>
                      {mod.passed ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          Passed ({mod.bestScore ?? mod.passPercentage}%)
                        </span>
                      ) : isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                          <Unlock className="w-3 h-3" />
                          Unlocked · Pass ≥ {mod.passPercentage}% required
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                          <Lock className="w-3 h-3" />
                          Locked · Pass Module {idx} (≥ {prevPassPct}%) to proceed
                        </span>
                      )}

                      {mod.bestScore !== null && !mod.passed && (
                        <span className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                          Best attempt: {mod.bestScore}% (Need {mod.passPercentage}%)
                        </span>
                      )}

                      {idx === 0 && !mod.passed && activePath.matchedSkills.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                          <Zap className="w-3 h-3" />
                          Fast-Track: Know {activePath.matchedSkills[0]}? Pass to skip ahead
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-slate-900 dark:text-white">{mod.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{mod.description}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {mod.topics.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Module Action Buttons */}
                  <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
                    {isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => openModuleQuestions(activePath.id, mod, 'graded')}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                          mod.passed
                            ? 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-600/20 dark:hover:bg-emerald-600/30 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                        }`}
                      >
                        <ClipboardCheck className="w-4 h-4" />
                        {mod.passed ? 'Retake Graded Test' : `Take Graded Test (≥ ${mod.passPercentage}%)`}
                      </button>
                    ) : (
                      <span className="px-4 py-2 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-semibold flex items-center justify-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        Test Locked
                      </span>
                    )}

                    {mod.passed ? (
                      <button
                        type="button"
                        onClick={() => openModuleQuestions(activePath.id, mod, 'practice')}
                        className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        Self-Check Questions ({mod.questions.length})
                      </button>
                    ) : (
                      <span className="text-[11px] text-center text-slate-500 dark:text-slate-400 px-2">
                        Pass test to unlock anytime question review
                      </span>
                    )}
                  </div>
                </div>

                {/* Where to Learn Recommendations (Free / Budget / Paid) */}
                {filteredResources.length > 0 && (
                  <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <BookMarked className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      Recommended Resources — Where to Learn
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {filteredResources.map((res, rIdx) => {
                        const style = tierStyle[res.tier];
                        const TierIcon = style.icon;
                        return (
                          <div
                            key={`${mod.id}-res-${rIdx}`}
                            className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2"
                          >
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span
                                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${style.badge}`}
                                >
                                  <TierIcon className="w-3 h-3" />
                                  {style.label}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                                  {res.costLabel}
                                </span>
                              </div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                                {res.title}
                              </div>
                              <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                                {res.provider} · {res.format}
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                {res.reason}
                              </p>
                            </div>

                            <a
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 pt-1"
                            >
                              Open Resource
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Possible to Do */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Projects Possible to Do
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Start any project to check off completed parts inside Current Projects
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activePath.projects.map((proj) => {
            const isTracked = trackedProjects.some(
              (tp) =>
                tp.title.toLowerCase() === proj.title.toLowerCase() &&
                tp.sourceRole.toLowerCase() === activePath.roleTitle.toLowerCase()
            );
            return (
              <div
                key={proj.title}
                className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between space-y-3 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                      {proj.level}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                      {proj.milestones?.length || 4} milestone parts
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-2">{proj.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{proj.description}</p>
                </div>
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {isTracked ? (
                    <button
                      type="button"
                      onClick={onGoToProjects}
                      className="w-full py-2 px-3 rounded-xl bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Tracking in Current Projects →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartRecommendedProject(proj, activePath.roleTitle)}
                      className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      Start Project
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Resume Bullets Export Modal */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Resume Bullets &amp; Readiness Snapshot ({readinessScore}%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Generated from your verified modules, chosen stack, projects, and interview scores.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                {buildResumeBullets()}
              </pre>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(buildResumeBullets());
                    setCopiedResume(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedResume ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Resume Bullets
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Module Assessment / Practice Questions Modal */}
      {quizModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      quizModal.mode === 'graded'
                        ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30'
                        : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                    }`}
                  >
                    {quizModal.mode === 'graded'
                      ? `Graded Progression Test · Pass ≥ ${quizModal.module.passPercentage}%`
                      : 'Anytime Self-Check Practice Mode'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{quizModal.module.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setQuizModal(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitTest} className="flex-1 overflow-y-auto p-6 space-y-5">
              {result && (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 ${
                    result.passed
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-100'
                      : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-100'
                  }`}
                >
                  {result.passed ? (
                    <Trophy className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs space-y-1">
                    <div className="text-sm font-bold">
                      Score: {result.scorePct}% ({result.correctCount}/{result.total} correct) —{' '}
                      {result.passed ? 'PASSED!' : `Below ${result.passPercentage}% threshold`}
                    </div>
                    <p className="opacity-90">
                      {quizModal.mode === 'graded'
                        ? result.passed
                          ? 'Module completed! Next stage unlocked.'
                          : 'Review the explanations below, check Summaries & Notes, and retake anytime.'
                        : 'Practice mode completed — progression gates unchanged.'}
                    </p>
                  </div>
                </div>
              )}

              {quizModal.module.questions.map((q, qIdx) => {
                const feedback = result?.results.find((r) => r.questionId === q.id);
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {qIdx + 1}. {q.question}
                      </p>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400 shrink-0 font-medium">
                        {q.topic}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => {
                        const checked = answers[q.id] === oIdx;
                        let borderClass = checked
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-950 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700';

                        if (feedback) {
                          if (oIdx === feedback.correctIndex) {
                            borderClass =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                          } else if (checked && !feedback.isCorrect) {
                            borderClass =
                              'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200';
                          }
                        }

                        return (
                          <label
                            key={oIdx}
                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${borderClass}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              disabled={Boolean(result)}
                              checked={checked}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                              className="mt-0.5 accent-indigo-600"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>

                    {feedback && (
                      <div className="text-xs p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                        <strong
                          className={
                            feedback.isCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-300'
                          }
                        >
                          Explanation:{' '}
                        </strong>
                        {feedback.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex justify-end gap-2 pt-2">
                {result ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        setResult(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Try Again
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuizModal(null)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                    >
                      Done
                    </button>
                  </>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting || Object.keys(answers).length < quizModal.module.questions.length}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                  >
                    {submitting
                      ? 'Evaluating...'
                      : Object.keys(answers).length < quizModal.module.questions.length
                      ? `Answer all ${quizModal.module.questions.length} questions (${Object.keys(answers).length}/${quizModal.module.questions.length})`
                      : quizModal.mode === 'graded'
                      ? 'Submit Graded Assessment'
                      : 'Check Practice Answers'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
