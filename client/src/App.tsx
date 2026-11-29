import React, { useEffect, useState } from 'react';
import { X, KeyRound } from 'lucide-react';
import { api, type AuthResponse } from './api';
import { AuthGate } from './components/AuthGate';
import { Sidebar } from './components/Sidebar';
import { ProfileModal } from './components/ProfileModal';
import { ScheduleModal } from './components/ScheduleModal';
import { CareerChat } from './components/CareerChat';
import { LearningPaths } from './components/LearningPaths';
import { CurrentProjects } from './components/CurrentProjects';
import { SummariesNotes } from './components/SummariesNotes';
import { InterviewPrep } from './components/InterviewPrep';
import type {
  ChatMessage,
  InterviewAttempt,
  LearningPath,
  RecommendedProject,
  RoleCatalogItem,
  TabId,
  TrackedProject,
  UserAccount,
  UserProfile,
} from './types';

const TOKEN_STORAGE_KEY = 'pathforge_auth_token';
const THEME_STORAGE_KEY = 'pathforge_theme';

export function App() {
  const [initializing, setInitializing] = useState(true);
  const [enteredWorkspace, setEnteredWorkspace] = useState(false);

  // Bright light mode by default; user can switch to dark mode anytime
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  // Authenticated state (null = guest/temporary mode -> nothing saved to DB or localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserAccount | null>(null);

  const [activeTab, setActiveTab] = useState<TabId>('chat');
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    currentStatus: '',
    targetRole: '',
    skills: [],
    hoursPerWeek: 10,
    scheduleNotes: '',
    scheduleImageName: '',
    scheduleSummary: '',
  });
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [projects, setProjects] = useState<TrackedProject[]>([]);
  const [selectedPathId, setSelectedPathId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [personalNotes, setPersonalNotes] = useState<Record<string, string>>({});
  const [interviewHistory, setInterviewHistory] = useState<InterviewAttempt[]>([]);

  const [chatSending, setChatSending] = useState(false);
  const [rolesCatalog, setRolesCatalog] = useState<RoleCatalogItem[]>([]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [tempKeyInput, setTempKeyInput] = useState('');

  useEffect(() => {
    api
      .getRoles()
      .then((res) => setRolesCatalog(res.roles || []))
      .catch(() => {});
  }, []);

  // Restore saved session ONLY if logged in with a valid token
  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!savedToken) {
      setInitializing(false);
      return;
    }

    api
      .getWorkspace(savedToken)
      .then((ws) => {
        setToken(savedToken);
        setUser(ws.user);
        setProfile(ws.profile);
        setPaths(ws.paths);
        setProjects(ws.projects || []);
        setSelectedPathId(ws.paths[0]?.id || null);
        setMessages(ws.messages);
        setPersonalNotes(ws.personalNotes);
        setInterviewHistory(ws.interviewHistory);
        setActiveTab('chat');
        setEnteredWorkspace(true);
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      })
      .finally(() => {
        setInitializing(false);
      });
  }, []);

  const handleAuthenticated = (auth: AuthResponse) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, auth.token);
    setToken(auth.token);
    setUser(auth.user);
    setProfile(auth.profile);
    setPaths(auth.paths);
    setProjects(auth.projects || []);
    setSelectedPathId(auth.paths[0]?.id || null);
    setMessages(auth.messages);
    setPersonalNotes(auth.personalNotes);
    setInterviewHistory(auth.interviewHistory);
    setActiveTab('chat');
    setEnteredWorkspace(true);
  };

  const handleContinueAsGuest = async (guestProfile: UserProfile) => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
    setProfile(guestProfile);
    setPaths([]);
    setProjects([]);
    setSelectedPathId(null);
    setPersonalNotes({});
    setInterviewHistory([]);
    setActiveTab('chat');
    setEnteredWorkspace(true);

    try {
      const res = await api.getWelcomeMessage(guestProfile);
      setMessages([res.message]);
    } catch {
      setMessages([
        {
          id: 'welcome-fallback',
          sender: 'assistant',
          content:
            'Welcome! Tell me what career role you want to target or any doubts you have—I can build a roadmap for any role and you can click "Start this path" to begin.',
          clarifications: [
            'Generate a roadmap for AI/ML Engineer',
            'I’m not sure which tech career fits me best',
            'Compare AI/ML Engineer vs Data Scientist',
          ],
          roadmap: null,
          suggestedRoles: ['AI/ML Engineer', 'Full Stack Developer', 'Data Scientist'],
          createdAt: new Date().toISOString(),
        },
      ]);
    }
  };

  const handleLogoutOrSignIn = async () => {
    if (token) {
      await api.logout(token).catch(() => {});
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    setToken(null);
    setUser(null);
    setEnteredWorkspace(false);
    setPaths([]);
    setProjects([]);
    setMessages([]);
    setPersonalNotes({});
    setInterviewHistory([]);
  };

  const handleSaveProfile = async (nextProfile: UserProfile) => {
    const res = await api.updateProfile(nextProfile, token);
    setProfile(res.profile);
    if (res.paths) {
      setPaths(res.paths);
    } else if (paths.length > 0 && nextProfile.hoursPerWeek) {
      const safeHours = Math.max(2, Math.min(45, nextProfile.hoursPerWeek));
      setPaths((prev) =>
        prev.map((p) => {
          const base = 12;
          const total = Math.max(4, Math.round((base * 10) / safeHours));
          let cursor = 1;
          const count = p.modules.length || 4;
          const modules = p.modules.map((m, idx) => {
            const rem = count - idx;
            const left = Math.max(rem, total - cursor + 1);
            const span = idx === count - 1 ? left : Math.max(1, Math.round(left / rem));
            const end = Math.min(total, cursor + span - 1);
            const weeks = cursor === end ? `Week ${cursor}` : `Weeks ${cursor}–${end}`;
            cursor = end + 1;
            return { ...m, weeks };
          });
          return { ...p, timelineWeeks: total, modules };
        })
      );
    }
  };

  const handleSendMessage = async (text: string) => {
    const optimisticUserMsg: ChatMessage = {
      id: `temp-${Date.now()}`,
      sender: 'user',
      content: text,
      clarifications: [],
      roadmap: null,
      suggestedRoles: [],
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticUserMsg]);
    setChatSending(true);
    try {
      const res = await api.sendChat(
        { message: text, profile, history: messages },
        token,
        geminiKey
      );
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== optimisticUserMsg.id),
        res.userMessage,
        res.assistantMessage,
      ]);
    } finally {
      setChatSending(false);
    }
  };

  const handleStartPath = async (roadmap: LearningPath) => {
    const res = await api.startPath({ roadmap, profile }, token);
    setPaths((prev) => {
      const exists = prev.some(
        (p) => p.roleTitle.toLowerCase() === res.path.roleTitle.toLowerCase()
      );
      if (exists) return prev;
      return [res.path, ...prev];
    });
    setSelectedPathId(res.path.id);
  };

  const handleUpdatePath = (updated: LearningPath) => {
    setPaths((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeletePath = async (pathId: string) => {
    await api.deletePath(pathId, token);
    setPaths((prev) => {
      const next = prev.filter((p) => p.id !== pathId);
      if (selectedPathId === pathId) {
        setSelectedPathId(next[0]?.id || null);
      }
      return next;
    });
  };

  const handleSavePersonalNote = async (pathId: string, moduleId: string, content: string) => {
    const res = await api.saveNote({ pathId, moduleId, content }, token);
    setPersonalNotes((prev) => ({ ...prev, [res.key]: res.content }));
  };

  const handleRecordInterviewAttempt = (attempt: InterviewAttempt) => {
    setInterviewHistory((prev) => [attempt, ...prev]);
  };

  const handleCreateOrStartProject = async (payload: {
    title: string;
    description: string;
    sourceRole: string;
    level: string;
    skills: string[];
    steps: string[];
  }) => {
    const res = await api.startOrCreateProject(payload, token);
    setProjects((prev) => {
      const exists = prev.some(
        (p) =>
          p.title.toLowerCase() === res.project.title.toLowerCase() &&
          p.sourceRole.toLowerCase() === res.project.sourceRole.toLowerCase()
      );
      if (exists) return prev;
      return [res.project, ...prev];
    });
  };

  const handleStartRecommendedProject = async (proj: RecommendedProject, roleTitle: string) => {
    await handleCreateOrStartProject({
      title: proj.title,
      description: proj.description,
      sourceRole: roleTitle,
      level: proj.level,
      skills: proj.skills,
      steps: proj.milestones || [],
    });
  };

  const handleToggleProjectStep = async (projectId: string, stepId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const nextSteps = target.steps.map((s) => (s.id === stepId ? { ...s, done: !s.done } : s));
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, steps: nextSteps } : p))
    );
    await api.updateProject(projectId, { steps: nextSteps }, token).catch(() => {});
  };

  const handleAddProjectStep = async (projectId: string, stepTitle: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const nextSteps = [
      ...target.steps,
      { id: `step-${Date.now()}`, title: stepTitle, done: false },
    ];
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, steps: nextSteps } : p))
    );
    await api.updateProject(projectId, { steps: nextSteps }, token).catch(() => {});
  };

  const handleDeleteProject = async (projectId: string) => {
    await api.deleteProject(projectId, token);
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  };

  if (initializing) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 flex items-center justify-center text-sm">
        Loading PathForge AI...
      </div>
    );
  }

  if (!enteredWorkspace) {
    return (
      <AuthGate
        theme={theme}
        roles={rolesCatalog}
        onToggleTheme={toggleTheme}
        onAuthenticated={handleAuthenticated}
        onContinueAsGuest={handleContinueAsGuest}
      />
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row">
      {/* Left Crossbar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        pathsCount={paths.length}
        projectsCount={projects.length}
        user={user}
        profile={profile}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenSchedule={() => setShowScheduleModal(true)}
        onOpenApiKey={() => {
          setTempKeyInput(geminiKey);
          setShowApiKeyModal(true);
        }}
        hasGeminiKey={Boolean(geminiKey)}
        onLogoutOrLogin={handleLogoutOrSignIn}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 min-h-0 overflow-hidden">
        {activeTab === 'chat' && (
          <CareerChat
            messages={messages}
            profile={profile}
            roles={rolesCatalog}
            activePaths={paths}
            sending={chatSending}
            onSendMessage={handleSendMessage}
            onStartPath={handleStartPath}
            onGoToPaths={() => setActiveTab('paths')}
            onOpenProfile={() => setShowProfileModal(true)}
          />
        )}

        {activeTab === 'paths' && (
          <LearningPaths
            paths={paths}
            profile={profile}
            trackedProjects={projects}
            interviewHistory={interviewHistory}
            selectedPathId={selectedPathId}
            onSelectPathId={setSelectedPathId}
            token={token}
            onUpdatePath={handleUpdatePath}
            onDeletePath={handleDeletePath}
            onOpenSchedule={() => setShowScheduleModal(true)}
            onStartRecommendedProject={handleStartRecommendedProject}
            onGoToProjects={() => setActiveTab('projects')}
            onGoToChat={() => setActiveTab('chat')}
            onGoToInterview={(pathId) => {
              setSelectedPathId(pathId);
              setActiveTab('interview');
            }}
          />
        )}

        {activeTab === 'projects' && (
          <CurrentProjects
            projects={projects}
            onCreateProject={handleCreateOrStartProject}
            onToggleStep={handleToggleProjectStep}
            onAddStep={handleAddProjectStep}
            onDeleteProject={handleDeleteProject}
            onGoToPaths={() => setActiveTab('paths')}
          />
        )}

        {activeTab === 'notes' && (
          <SummariesNotes
            paths={paths}
            roles={rolesCatalog}
            profile={profile}
            personalNotes={personalNotes}
            isLoggedIn={Boolean(user)}
            onSavePersonalNote={handleSavePersonalNote}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewPrep
            paths={paths}
            roles={rolesCatalog}
            selectedPathId={selectedPathId}
            profile={profile}
            token={token}
            geminiKey={geminiKey}
            history={interviewHistory}
            onRecordAttempt={handleRecordInterviewAttempt}
            onGoToChat={() => setActiveTab('chat')}
          />
        )}
      </main>

      {/* Profile Modal */}
      {showProfileModal && (
        <ProfileModal
          profile={profile}
          roles={rolesCatalog}
          isLoggedIn={Boolean(user)}
          onClose={() => setShowProfileModal(false)}
          onSave={handleSaveProfile}
        />
      )}

      {/* Schedule & Timeline Modal */}
      {showScheduleModal && (
        <ScheduleModal
          profile={profile}
          geminiKey={geminiKey}
          onClose={() => setShowScheduleModal(false)}
          onSaveProfile={handleSaveProfile}
        />
      )}

      {/* Optional Gemini API Key Modal */}
      {showApiKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Optional Gemini API Key
              </h3>
              <button
                type="button"
                onClick={() => setShowApiKeyModal(false)}
                className="p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              The platform works completely out of the box with its built-in Career AI Engine. Optionally add a Google Gemini API key to enrich conversational answers live.
            </p>
            <input
              type="password"
              value={tempKeyInput}
              onChange={(e) => setTempKeyInput(e.target.value)}
              placeholder="AIza..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setGeminiKey('');
                  setTempKeyInput('');
                  setShowApiKeyModal(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  setGeminiKey(tempKeyInput.trim());
                  setShowApiKeyModal(false);
                }}
                className="px-4 py-1.5 rounded-xl bg-indigo-600 text-xs font-semibold text-white cursor-pointer"
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
