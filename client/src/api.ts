import type {
  ChatMessage,
  InterviewAttempt,
  LearningPath,
  OpenEndedEvaluation,
  OpenEndedQuestion,
  ProjectStep,
  Question,
  RoleCatalogItem,
  ScheduleAnalysis,
  TestSubmissionResult,
  TrackedProject,
  UserAccount,
  UserProfile,
} from './types';

const API_BASE = '/api';

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
  geminiKey?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (geminiKey) headers['X-Gemini-Api-Key'] = geminiKey;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export interface AuthResponse {
  token: string;
  user: UserAccount;
  profile: UserProfile;
  paths: LearningPath[];
  messages: ChatMessage[];
  personalNotes: Record<string, string>;
  interviewHistory: InterviewAttempt[];
  projects: TrackedProject[];
}

export const api = {
  getRoles() {
    return request<{ roles: RoleCatalogItem[] }>('/roles');
  },

  register(payload: { username: string; email: string; password: string; profile: UserProfile }) {
    return request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload: { identifier: string; password: string }) {
    return request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  logout(token: string) {
    return request<{ ok: boolean }>('/auth/logout', { method: 'POST' }, token);
  },

  getWorkspace(token: string) {
    return request<Omit<AuthResponse, 'token'>>('/workspace', {}, token);
  },

  updateProfile(profile: UserProfile, token: string | null) {
    return request<{ saved: boolean; profile: UserProfile; paths?: LearningPath[] }>(
      '/profile',
      { method: 'PUT', body: JSON.stringify(profile) },
      token
    );
  },

  analyzeSchedule(
    payload: { scheduleNotes: string; imageDataUrl?: string; hoursPerWeek?: number },
    geminiKey?: string
  ) {
    return request<ScheduleAnalysis>(
      '/schedule/analyze',
      { method: 'POST', body: JSON.stringify(payload) },
      null,
      geminiKey
    );
  },

  startOrCreateProject(
    payload: {
      title: string;
      description?: string;
      sourceRole?: string;
      level?: string;
      skills?: string[];
      steps?: (string | ProjectStep)[];
    },
    token: string | null
  ) {
    return request<{ saved: boolean; alreadyExists?: boolean; project: TrackedProject }>(
      '/projects',
      { method: 'POST', body: JSON.stringify(payload) },
      token
    );
  },

  updateProject(
    projectId: string,
    payload: { steps?: ProjectStep[]; title?: string; description?: string },
    token: string | null
  ) {
    return request<{ saved: boolean; project?: TrackedProject }>(
      `/projects/${projectId}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      token
    );
  },

  deleteProject(projectId: string, token: string | null) {
    return request<{ saved: boolean; ok: boolean }>(`/projects/${projectId}`, { method: 'DELETE' }, token);
  },

  getWelcomeMessage(profile: UserProfile) {
    return request<{ message: ChatMessage }>('/chat/welcome', {
      method: 'POST',
      body: JSON.stringify({ profile }),
    });
  },

  sendChat(
    payload: { message: string; profile: UserProfile; history: ChatMessage[] },
    token: string | null,
    geminiKey?: string
  ) {
    return request<{ saved: boolean; userMessage: ChatMessage; assistantMessage: ChatMessage }>(
      '/chat',
      { method: 'POST', body: JSON.stringify(payload) },
      token,
      geminiKey
    );
  },

  generateRoadmap(roleTitle: string, profile: UserProfile) {
    return request<{ roadmap: LearningPath }>('/roadmap', {
      method: 'POST',
      body: JSON.stringify({ roleTitle, profile }),
    });
  },

  startPath(payload: { roadmap?: LearningPath; roleTitle?: string; profile: UserProfile }, token: string | null) {
    return request<{ saved: boolean; alreadyExists?: boolean; path: LearningPath }>(
      '/paths/start',
      { method: 'POST', body: JSON.stringify(payload) },
      token
    );
  },

  deletePath(pathId: string, token: string | null) {
    return request<{ saved: boolean; ok: boolean }>(`/paths/${pathId}`, { method: 'DELETE' }, token);
  },

  updatePathStack(
    pathId: string,
    selectedStack: string,
    token: string | null,
    pathSnapshot?: LearningPath,
    profile?: UserProfile
  ) {
    return request<{ saved: boolean; selectedStack: string; path: LearningPath | null }>(
      `/paths/${pathId}/stack`,
      { method: 'PUT', body: JSON.stringify({ selectedStack, pathSnapshot, profile }) },
      token
    );
  },

  submitModuleTest(
    pathId: string,
    moduleId: string,
    payload: {
      answers: Record<string, number>;
      mode: 'graded' | 'practice';
      moduleSnapshot?: LearningPath['modules'][number];
    },
    token: string | null
  ) {
    return request<TestSubmissionResult>(
      `/paths/${pathId}/modules/${moduleId}/submit-test`,
      { method: 'POST', body: JSON.stringify(payload) },
      token
    );
  },

  saveNote(payload: { pathId: string; moduleId: string; content: string }, token: string | null) {
    return request<{ saved: boolean; key: string; content: string }>(
      '/notes',
      { method: 'PUT', body: JSON.stringify(payload) },
      token
    );
  },

  generateInterviewQuiz(payload: { roleTitle: string; focus: string; count: number }) {
    return request<{ roleTitle: string; focus: string; questions: Question[] }>('/interview/generate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getOpenEndedQuestions(roleTitle: string) {
    return request<{ questions: OpenEndedQuestion[] }>('/interview/open-questions', {
      method: 'POST',
      body: JSON.stringify({ roleTitle }),
    });
  },

  evaluateOpenEndedAnswer(
    payload: {
      roleTitle: string;
      question: string;
      answer: string;
      expectedConcepts: string[];
      sampleStrongAnswer: string;
    },
    geminiKey?: string
  ) {
    return request<OpenEndedEvaluation>(
      '/interview/evaluate-open',
      { method: 'POST', body: JSON.stringify(payload) },
      null,
      geminiKey
    );
  },

  submitInterviewQuiz(
    payload: {
      pathId: string;
      roleTitle: string;
      focus: string;
      questions: Question[];
      answers: Record<string, number>;
    },
    token: string | null
  ) {
    return request<{
      saved: boolean;
      attempt: InterviewAttempt;
      results: {
        questionId: string;
        topic: string;
        selectedIndex: number;
        correctIndex: number;
        isCorrect: boolean;
        explanation: string;
      }[];
    }>('/interview/submit', { method: 'POST', body: JSON.stringify(payload) }, token);
  },
};
