export type TabId = 'chat' | 'paths' | 'projects' | 'notes' | 'interview';

export interface UserAccount {
  id: string;
  username: string;
  email: string;
}

export interface UserProfile {
  name: string;
  currentStatus: string;
  targetRole: string;
  skills: string[];
  hoursPerWeek?: number;
  scheduleNotes?: string;
  scheduleImageName?: string;
  scheduleSummary?: string;
}

export interface ScheduleAnalysis {
  usedGemini: boolean;
  estimatedHoursPerWeek: number;
  recommendedSlots: string[];
  summary: string;
}

export interface ProjectStep {
  id: string;
  title: string;
  done: boolean;
}

export interface TrackedProject {
  id: string;
  title: string;
  description: string;
  sourceRole: string;
  level: string;
  skills: string[];
  steps: ProjectStep[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Question {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  moduleTitle?: string;
}

export interface ModuleSummaryNotes {
  keyTakeaways: string[];
  cheatSheet: string[];
  commonPitfalls: string[];
}

export type ResourceTier = 'free' | 'budget' | 'paid';

export interface LearningResource {
  tier: ResourceTier;
  title: string;
  provider: string;
  format: string;
  costLabel: string;
  url: string;
  reason: string;
}

export interface RoadmapModule {
  id: string;
  title: string;
  weeks: string;
  passPercentage: number;
  description: string;
  topics: string[];
  summaryNotes: ModuleSummaryNotes;
  resources?: LearningResource[];
  questions: Question[];
  passed: boolean;
  bestScore: number | null;
}

export interface RecommendedProject {
  title: string;
  level: string;
  skills: string[];
  description: string;
  milestones?: string[];
}

export interface StackOption {
  name: string;
  recommended: boolean;
  marketVerdict: string;
  summary: string;
  bestFor: string;
}

export interface StackAdvisory {
  guidanceNote: string;
  options: StackOption[];
}

export interface RoleCatalogItem {
  roleTitle: string;
  category: string;
  timelineWeeks: number;
  overview: string;
  recommendedStack: string | null;
}

export interface LearningPath {
  id: string;
  roleTitle: string;
  category?: string;
  overview: string;
  timelineWeeks: number;
  matchedSkills: string[];
  skillGaps: string[];
  stackAdvisory?: StackAdvisory | null;
  selectedStack?: string | null;
  modules: RoadmapModule[];
  projects: RecommendedProject[];
  unlockedModuleIndex: number;
  personalizedNote?: string;
  createdAt?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  clarifications: string[];
  roadmap: LearningPath | null;
  suggestedRoles: string[];
  createdAt: string;
}

export interface InterviewAttempt {
  id: string;
  pathId: string;
  roleTitle: string;
  focus: string;
  score: number;
  total: number;
  weakTopics: string[];
  createdAt: string;
}

export interface OpenEndedQuestion {
  id: string;
  topic: string;
  prompt: string;
  expectedConcepts: string[];
  sampleStrongAnswer: string;
}

export interface OpenEndedEvaluation {
  usedGemini: boolean;
  scorePct: number;
  strengths: string[];
  missedConcepts: string[];
  feedback: string;
  improvedSample: string;
}

export interface TestSubmissionResult {
  saved: boolean;
  mode: 'graded' | 'practice';
  scorePct: number;
  correctCount: number;
  total: number;
  passPercentage: number;
  passed: boolean;
  results: {
    questionId: string;
    topic: string;
    selectedIndex: number;
    correctIndex: number;
    isCorrect: boolean;
    explanation: string;
  }[];
  updatedPath: LearningPath | null;
}
