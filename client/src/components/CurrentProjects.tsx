import React, { useState } from 'react';
import {
  FolderKanban,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Sparkles,
  Route,
  X,
} from 'lucide-react';
import type { TrackedProject } from '../types';

interface CurrentProjectsProps {
  projects: TrackedProject[];
  onCreateProject: (payload: {
    title: string;
    description: string;
    sourceRole: string;
    level: string;
    skills: string[];
    steps: string[];
  }) => Promise<void>;
  onToggleStep: (projectId: string, stepId: string) => Promise<void>;
  onAddStep: (projectId: string, stepTitle: string) => Promise<void>;
  onDeleteProject: (projectId: string) => Promise<void>;
  onGoToPaths: () => void;
}

export const CurrentProjects: React.FC<CurrentProjectsProps> = ({
  projects,
  onCreateProject,
  onToggleStep,
  onAddStep,
  onDeleteProject,
  onGoToPaths,
}) => {
  const [showNewForm, setShowNewForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [stepsText, setStepsText] = useState(
    'Set up repository & project skeleton\nImplement core functionality\nAdd validation, tests & edge-case checks\nWrite README & deploy/demo'
  );
  const [creating, setCreating] = useState(false);
  const [newStepInputs, setNewStepInputs] = useState<Record<string, string>>({});

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      await onCreateProject({
        title: title.trim(),
        description: description.trim(),
        sourceRole: 'Personal Project',
        level: 'Personal',
        skills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        steps: stepsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setTitle('');
      setDescription('');
      setSkillsText('');
      setShowNewForm(false);
    } finally {
      setCreating(false);
    }
  };

  const handleAddStepSubmit = async (e: React.FormEvent, projectId: string) => {
    e.preventDefault();
    const text = (newStepInputs[projectId] || '').trim();
    if (!text) return;
    setNewStepInputs((prev) => ({ ...prev, [projectId]: '' }));
    await onAddStep(projectId, text);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-5 md:p-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Current Projects — Milestone Tracker
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track your own projects or projects started from your learning paths—check off completed parts step by step.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onGoToPaths}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <Route className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Browse Path Projects
          </button>
          <button
            type="button"
            onClick={() => setShowNewForm(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Personal Project
          </button>
        </div>
      </header>

      {/* New Custom Project Modal */}
      {showNewForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Add Your Own Project to Track
              </h3>
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Campus Expense Tracker App"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Short Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What are you building and why?"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Skills / Tech Used (comma-separated)
                </label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="e.g., React, Node.js, SQLite"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Ordered Parts / Milestones (one per line)
                </label>
                <textarea
                  rows={4}
                  value={stepsText}
                  onChange={(e) => setStepsText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating || !title.trim()}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                >
                  {creating ? 'Creating...' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Empty State */}
      {projects.length === 0 ? (
        <div className="max-w-lg mx-auto mt-10 text-center p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
            <FolderKanban className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No projects tracked yet</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Start a recommended project from <strong>Projects Possible to Do</strong> inside any Learning Path, or add your own personal project to check off milestones as you build.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={onGoToPaths}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Open Learning Paths
            </button>
            <button
              type="button"
              onClick={() => setShowNewForm(true)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              + Add Personal Project
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((proj) => {
            const total = proj.steps.length;
            const doneCount = proj.steps.filter((s) => s.done).length;
            const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            const isComplete = total > 0 && doneCount === total;

            return (
              <article
                key={proj.id}
                className={`rounded-2xl border p-5 space-y-4 shadow-sm transition ${
                  isComplete
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-500/30'
                    : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                        {proj.sourceRole || 'Personal Project'}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {proj.level}
                      </span>
                      {isComplete && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                          <Sparkles className="w-3 h-3" />
                          Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                    {proj.description && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {proj.description}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteProject(proj.id)}
                    title="Remove project"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {proj.skills.length > 0 && (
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
                )}

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      Completed Parts ({doneCount}/{total})
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{pct}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden border border-slate-200 dark:border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Ordered Step Checkboxes */}
                <div className="space-y-2">
                  {proj.steps.map((step, idx) => (
                    <label
                      key={step.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        step.done
                          ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25 text-slate-500 dark:text-slate-400 line-through'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={step.done}
                        onChange={() => onToggleStep(proj.id, step.id)}
                        className="sr-only"
                      />
                      {step.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span>
                        <strong className="no-underline text-indigo-600 dark:text-indigo-400 mr-1.5">
                          Part {idx + 1}:
                        </strong>
                        {step.title}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Add another part inline */}
                <form
                  onSubmit={(e) => handleAddStepSubmit(e, proj.id)}
                  className="flex gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={newStepInputs[proj.id] || ''}
                    onChange={(e) =>
                      setNewStepInputs((prev) => ({ ...prev, [proj.id]: e.target.value }))
                    }
                    placeholder="Add another milestone part..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={!(newStepInputs[proj.id] || '').trim()}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    + Add Part
                  </button>
                </form>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
