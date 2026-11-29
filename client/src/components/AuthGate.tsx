import React, { useState } from 'react';
import {
  Compass,
  Lock,
  Mail,
  Sparkles,
  User,
  UserCheck,
  AlertTriangle,
  ArrowRight,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Sun,
  Moon,
} from 'lucide-react';
import { api, type AuthResponse } from '../api';
import { RoleSelector } from './RoleSelector';
import type { RoleCatalogItem, UserProfile } from '../types';

interface AuthGateProps {
  theme: 'light' | 'dark';
  roles: RoleCatalogItem[];
  onToggleTheme: () => void;
  onAuthenticated: (auth: AuthResponse) => void;
  onContinueAsGuest: (profile: UserProfile) => void;
}

const POPULAR_ROLES = [
  'AI/ML Engineer',
  'Full Stack Developer',
  'Mobile App Developer',
  'Cybersecurity Analyst',
];

export const AuthGate: React.FC<AuthGateProps> = ({
  theme,
  roles,
  onToggleTheme,
  onAuthenticated,
  onContinueAsGuest,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'guest'>('login');
  const [identifier, setIdentifier] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Optional user details
  const [name, setName] = useState('');
  const [currentStatus, setCurrentStatus] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [scheduleNotes, setScheduleNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buildProfile = (): UserProfile => ({
    name: name.trim(),
    currentStatus: currentStatus.trim(),
    targetRole: targetRole.trim(),
    skills: skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    hoursPerWeek,
    scheduleNotes: scheduleNotes.trim(),
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login({ identifier, password });
      onAuthenticated(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.register({
        username,
        email,
        password,
        profile: buildProfile(),
      });
      onAuthenticated(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestStart = (e: React.FormEvent) => {
    e.preventDefault();
    onContinueAsGuest(buildProfile());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50/70 to-amber-50/60 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/40 text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 md:p-8 relative">
      {/* Top-right Theme Toggle */}
      <div className="w-full max-w-5xl flex justify-end mb-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition cursor-pointer"
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              Switch to Dark Mode
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              Switch to Bright Mode
            </>
          )}
        </button>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-indigo-100 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-xl shadow-indigo-500/10 dark:shadow-2xl">
        {/* Left Bright Hero Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 dark:from-indigo-950 dark:via-slate-900 dark:to-slate-950 p-8 flex flex-col justify-between text-white border-b lg:border-b-0 lg:border-r border-indigo-200/40 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Career Companion
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-3">
              PathForge AI
            </h1>
            <p className="text-indigo-50/95 dark:text-slate-300 text-sm leading-relaxed mb-8">
              Turn career confusion into a clear, actionable engineering roadmap. Clarify doubts with AI, discover free or paid resources, pass gated skill assessments, and ace path-specific interview quizzes.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Compass,
                  title: 'Chat & Dynamic Roadmaps',
                  desc: 'Describe your goals, resolve doubts, and start any career path in one click.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Gated Tests & Resource Tiers',
                  desc: 'Pass module assessments to unlock stages + get Free, Budget, and Paid learning picks.',
                },
                {
                  icon: GraduationCap,
                  title: 'Path Summaries & Interview Prep',
                  desc: 'Review structured roadmap notes and practice live role-aligned interview quizzes.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-white/15 border border-white/25 text-white shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-indigo-100/90 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-3.5 rounded-xl bg-amber-400/20 border border-amber-200/40 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-50 leading-relaxed">
              <strong>Save Policy:</strong> Temporary guests can explore every feature freely, but progress, paths, notes, and quiz scores are <strong>only saved</strong> when logged into an account.
            </p>
          </div>
        </div>

        {/* Right Auth & Onboarding Panel */}
        <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-center bg-white dark:bg-slate-900">
          {/* Mode Switcher */}
          <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                mode === 'login'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('guest');
                setError('');
              }}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                mode === 'guest'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Temporary User
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-200 text-xs font-medium">
              {error}
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome back</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Sign in to restore your saved roadmaps, test scores, and notes.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Username or Email
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="alex or alex@example.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition shadow-md shadow-indigo-600/20 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                {loading ? 'Signing in...' : 'Sign In & Load Workspace'}
              </button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white dark:bg-slate-900 px-3 text-slate-400">
                    or try without an account
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onContinueAsGuest(buildProfile())}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-amber-200 dark:border-slate-700 text-amber-800 dark:text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                Continue as Temporary User (Unsaved)
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {(mode === 'register' || mode === 'guest') && (
            <form onSubmit={mode === 'register' ? handleRegister : handleGuestStart} className="space-y-3.5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {mode === 'register' ? 'Create saved account' : 'Try as Temporary User'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {mode === 'register'
                    ? 'Your roadmaps, assessment scores, and notes will be saved permanently.'
                    : 'Explore everything right away. Note: your progress will NOT be saved after closing or refreshing.'}
                </p>
              </div>

              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Username *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="alex_dev"
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Password (6+ chars) *
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a secure password"
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider mb-2.5">
                  Your Details (Optional — Personalizes AI Chat & Skill Gaps)
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Priya Sharma"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Currently Studying / Working
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={currentStatus}
                        onChange={(e) => setCurrentStatus(e.target.value)}
                        placeholder="e.g., B.Tech CS 2nd Year / Junior Dev"
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Role You Want to Apply For (Search 14+ Roles or Type Custom)
                  </label>
                  <RoleSelector
                    roles={roles}
                    value={targetRole}
                    onChange={setTargetRole}
                    placeholder="Search & select role (e.g., Mobile App Developer, Data Engineer)..."
                  />
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {POPULAR_ROLES.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setTargetRole(role)}
                        className={`text-[11px] px-2.5 py-0.5 rounded-full border transition cursor-pointer ${
                          targetRole === role
                            ? 'bg-indigo-100 dark:bg-indigo-500/25 border-indigo-400 text-indigo-800 dark:text-indigo-200 font-semibold'
                            : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Skills Already Learned (comma-separated, optional)
                    </label>
                    <input
                      type="text"
                      value={skillsInput}
                      onChange={(e) => setSkillsInput(e.target.value)}
                      placeholder="e.g., Python, HTML, CSS, JavaScript, SQL"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Study Hrs / Week
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={40}
                      value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(Number(e.target.value) || 10)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Weekly Schedule / Availability (Optional — you can also upload a schedule image inside)
                  </label>
                  <input
                    type="text"
                    value={scheduleNotes}
                    onChange={(e) => setScheduleNotes(e.target.value)}
                    placeholder="e.g., Classes Mon–Fri 9am–4pm, free evenings & weekends"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 px-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition shadow-md cursor-pointer mt-2 ${
                  mode === 'register'
                    ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20'
                    : 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20'
                }`}
              >
                {mode === 'register' ? (
                  <>
                    <UserCheck className="w-4 h-4" />
                    {loading ? 'Creating account...' : 'Create Account & Start Chat'}
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-4 h-4" />
                    Enter as Temporary Guest
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
