import React, { useEffect, useState } from 'react';
import {
  BookOpenText,
  Lightbulb,
  AlertOctagon,
  FileCode2,
  Save,
  Check,
  Sparkles,
} from 'lucide-react';
import { api } from '../api';
import { RoleSelector } from './RoleSelector';
import type { LearningPath, RoleCatalogItem, UserProfile } from '../types';

interface SummariesNotesProps {
  paths: LearningPath[];
  roles: RoleCatalogItem[];
  profile: UserProfile;
  personalNotes: Record<string, string>;
  isLoggedIn: boolean;
  onSavePersonalNote: (pathId: string, moduleId: string, content: string) => Promise<void>;
}

const EXPLORABLE_ROLES = [
  'AI/ML Engineer',
  'Full Stack Developer',
  'Mobile App Developer',
  'Cybersecurity Analyst',
];

export const SummariesNotes: React.FC<SummariesNotesProps> = ({
  paths,
  roles,
  profile,
  personalNotes,
  isLoggedIn,
  onSavePersonalNote,
}) => {
  const [selectedPathId, setSelectedPathId] = useState<string>(paths[0]?.id || '');
  const [previewPath, setPreviewPath] = useState<LearningPath | null>(null);
  const [customRoleInput, setCustomRoleInput] = useState('');
  const [loadingPreview, setLoadingPreview] = useState(false);

  const [draftNotes, setDraftNotes] = useState<Record<string, string>>(personalNotes);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  useEffect(() => {
    setDraftNotes(personalNotes);
  }, [personalNotes]);

  useEffect(() => {
    if (paths.length > 0 && !paths.some((p) => p.id === selectedPathId) && !previewPath) {
      setSelectedPathId(paths[0].id);
    }
  }, [paths, selectedPathId, previewPath]);

  const loadRoleSummary = async (roleTitle: string) => {
    if (!roleTitle.trim()) return;
    setLoadingPreview(true);
    try {
      const res = await api.generateRoadmap(roleTitle.trim(), profile);
      setPreviewPath(res.roadmap);
      setSelectedPathId('');
    } finally {
      setLoadingPreview(false);
    }
  };

  useEffect(() => {
    if (paths.length === 0 && !previewPath) {
      loadRoleSummary(profile.targetRole || 'Full Stack Developer');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paths.length]);

  const currentPath =
    (selectedPathId && paths.find((p) => p.id === selectedPathId)) || previewPath || paths[0] || null;

  const handleSaveNote = async (pathId: string, moduleId: string) => {
    const key = `${pathId}:${moduleId}`;
    await onSavePersonalNote(pathId, moduleId, draftNotes[key] || '');
    setSavedKey(key);
    setTimeout(() => setSavedKey((curr) => (curr === key ? null : curr)), 2000);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-5 md:p-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpenText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Roadmap Summaries & Study Notes
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Structured takeaways, cheat sheets, pitfalls, and personal notes for every path of your roadmap.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <RoleSelector
            roles={roles}
            value={customRoleInput}
            compact
            placeholder={loadingPreview ? 'Loading summary...' : 'Search any role summary...'}
            onChange={(role) => {
              setCustomRoleInput(role);
              loadRoleSummary(role);
            }}
          />
        </div>
      </header>

      {/* Path Switcher */}
      <div className="space-y-2">
        {paths.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              Your Paths:
            </span>
            {paths.map((p) => {
              const active = !previewPath && currentPath?.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPreviewPath(null);
                    setSelectedPathId(p.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {p.roleTitle}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
            Quick Roadmap Guides:
          </span>
          {EXPLORABLE_ROLES.map((role) => {
            const active = previewPath?.roleTitle === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => loadRoleSummary(role)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${
                  active
                    ? 'bg-violet-100 dark:bg-violet-600/25 border-violet-300 dark:border-violet-500 text-violet-800 dark:text-violet-200'
                    : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Path Roadmap Summaries */}
      {currentPath && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {currentPath.roleTitle} — Complete Notes
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{currentPath.overview}</p>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              {currentPath.modules.length} Modules · {currentPath.timelineWeeks} Weeks
            </span>
          </div>

          <div className="space-y-4">
            {currentPath.modules.map((mod) => {
              const noteKey = `${currentPath.id}:${mod.id}`;
              const noteVal = draftNotes[noteKey] ?? '';
              const justSaved = savedKey === noteKey;

              return (
                <article
                  key={mod.id}
                  className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">{mod.weeks}</span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{mod.title}</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {mod.topics.map((topic) => (
                        <span
                          key={topic}
                          className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 text-xs">
                    <div className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-slate-950/90 border border-indigo-100 dark:border-slate-800 space-y-2">
                      <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        Key Takeaways
                      </div>
                      <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc list-inside">
                        {mod.summaryNotes.keyTakeaways.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-slate-950/90 border border-emerald-100 dark:border-slate-800 space-y-2">
                      <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                        <FileCode2 className="w-3.5 h-3.5" />
                        Cheat Sheet & Patterns
                      </div>
                      <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc list-inside">
                        {mod.summaryNotes.cheatSheet.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-950/90 border border-amber-100 dark:border-slate-800 space-y-2">
                      <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertOctagon className="w-3.5 h-3.5" />
                        Common Pitfalls
                      </div>
                      <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc list-inside">
                        {mod.summaryNotes.commonPitfalls.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Personal Notes */}
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Your Personal Notes ({isLoggedIn ? 'Saved to Account' : 'Temporary Session Only'})
                      </label>
                      <button
                        type="button"
                        onClick={() => handleSaveNote(currentPath.id, mod.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition cursor-pointer"
                      >
                        {justSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-300">Saved</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            Save Note
                          </>
                        )}
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={noteVal}
                      onChange={(e) => setDraftNotes((prev) => ({ ...prev, [noteKey]: e.target.value }))}
                      placeholder={`Write your own revision notes or tricky edge cases for ${mod.title}...`}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
