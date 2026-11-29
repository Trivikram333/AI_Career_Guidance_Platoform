import React from 'react';
import {
  MessageSquareText,
  Route,
  BookOpenText,
  BrainCircuit,
  UserCog,
  LogOut,
  LogIn,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  KeyRound,
  Sun,
  Moon,
  FolderKanban,
  CalendarClock,
} from 'lucide-react';
import type { TabId, UserAccount, UserProfile } from '../types';

interface SidebarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  pathsCount: number;
  projectsCount: number;
  user: UserAccount | null;
  profile: UserProfile;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenProfile: () => void;
  onOpenSchedule: () => void;
  onOpenApiKey: () => void;
  hasGeminiKey: boolean;
  onLogoutOrLogin: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  pathsCount,
  projectsCount,
  user,
  profile,
  theme,
  onToggleTheme,
  onOpenProfile,
  onOpenSchedule,
  onOpenApiKey,
  hasGeminiKey,
  onLogoutOrLogin,
}) => {
  const navItems: {
    id: TabId;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: 'chat',
      label: 'Career Chat',
      subtitle: 'Doubts & roadmaps',
      icon: MessageSquareText,
    },
    {
      id: 'paths',
      label: 'Current learning paths',
      subtitle: 'Tests & resources',
      icon: Route,
      badge: pathsCount,
    },
    {
      id: 'projects',
      label: 'Current Projects',
      subtitle: 'Milestone checklist',
      icon: FolderKanban,
      badge: projectsCount,
    },
    {
      id: 'notes',
      label: 'Summaries & Notes',
      subtitle: 'Per-path study guides',
      icon: BookOpenText,
    },
    {
      id: 'interview',
      label: 'Interview prep',
      subtitle: 'Path-based live quiz',
      icon: BrainCircuit,
    },
  ];

  return (
    <aside className="w-full md:w-72 shrink-0 bg-white dark:bg-slate-900/95 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">PathForge AI</h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Career Companion</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Bright Mode'}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            </button>

            {user ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                <ShieldCheck className="w-3 h-3" />
                Saved
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                <AlertCircle className="w-3 h-3" />
                Guest
              </span>
            )}
          </div>
        </div>

        {/* Left Crossbar Navigation Tabs */}
        <nav className="p-3 space-y-1.5" aria-label="Main navigation">
          <p className="px-3 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Workspace Tabs
          </p>
          {navItems.map((item) => {
            const active = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition cursor-pointer ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/40 text-indigo-950 dark:text-white shadow-sm'
                    : 'border border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{item.label}</div>
                    <div className="text-[11px] text-slate-500 truncate">{item.subtitle}</div>
                  </div>
                </div>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Account Status */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
        {!user && (
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-[11px] text-amber-800 dark:text-amber-200 leading-snug">
            Temporary session active. Data is <strong>not saved</strong> unless you sign in.
          </div>
        )}

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {profile.name || (user ? user.username : 'Temporary Guest')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {profile.currentStatus || 'Status not set'}
              </div>
              {profile.targetRole && (
                <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300 truncate mt-0.5">
                  Target: {profile.targetRole}
                </div>
              )}
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                onClick={onOpenSchedule}
                title="My Schedule & Weekly Hours"
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-indigo-600 dark:text-indigo-300 transition cursor-pointer"
              >
                <CalendarClock className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenProfile}
                title="Edit Profile & Skills"
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer"
              >
                <UserCog className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Schedule pace: <strong className="text-slate-700 dark:text-slate-200">{profile.hoursPerWeek || 10} hrs/wk</strong></span>
            <button
              type="button"
              onClick={onOpenSchedule}
              className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium cursor-pointer"
            >
              Upload/Edit
            </button>
          </div>
          {profile.skills.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {profile.skills.slice(0, 4).map((s) => (
                <span
                  key={s}
                  className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                >
                  {s}
                </span>
              ))}
              {profile.skills.length > 4 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  +{profile.skills.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onOpenApiKey}
            title="Optional Gemini API Key"
            className={`px-2.5 py-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
              hasGeminiKey
                ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            AI Key
          </button>

          <button
            type="button"
            onClick={onLogoutOrLogin}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              user
                ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
            }`}
          >
            {user ? (
              <>
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                Sign In to Save
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
