import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { enrichPathResources } from './resourcesCatalog.js';
import { buildProjectMilestones, getStackAdvisoryForRole } from './careerEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'platform.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    current_status TEXT NOT NULL DEFAULT '',
    target_role TEXT NOT NULL DEFAULT '',
    skills_json TEXT NOT NULL DEFAULT '[]',
    hours_per_week INTEGER NOT NULL DEFAULT 10,
    schedule_notes TEXT NOT NULL DEFAULT '',
    schedule_image_name TEXT NOT NULL DEFAULT '',
    schedule_summary TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS learning_paths (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    role_title TEXT NOT NULL,
    overview TEXT NOT NULL,
    timeline_weeks INTEGER NOT NULL,
    matched_skills_json TEXT NOT NULL DEFAULT '[]',
    skill_gaps_json TEXT NOT NULL DEFAULT '[]',
    modules_json TEXT NOT NULL DEFAULT '[]',
    projects_json TEXT NOT NULL DEFAULT '[]',
    selected_stack TEXT,
    unlocked_module_index INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS chat_messages (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    sender TEXT NOT NULL,
    content TEXT NOT NULL,
    clarifications_json TEXT NOT NULL DEFAULT '[]',
    roadmap_json TEXT,
    suggested_roles_json TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_notes (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    path_id TEXT NOT NULL,
    module_id TEXT NOT NULL,
    content TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL,
    UNIQUE(user_id, path_id, module_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS interview_attempts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    path_id TEXT NOT NULL,
    role_title TEXT NOT NULL,
    focus TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    weak_topics_json TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_projects (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    source_role TEXT NOT NULL DEFAULT 'Personal Project',
    level TEXT NOT NULL DEFAULT 'Personal',
    skills_json TEXT NOT NULL DEFAULT '[]',
    steps_json TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

for (const ddl of [
  'ALTER TABLE learning_paths ADD COLUMN selected_stack TEXT',
  'ALTER TABLE profiles ADD COLUMN hours_per_week INTEGER NOT NULL DEFAULT 10',
  "ALTER TABLE profiles ADD COLUMN schedule_notes TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE profiles ADD COLUMN schedule_image_name TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE profiles ADD COLUMN schedule_summary TEXT NOT NULL DEFAULT ''",
]) {
  try {
    db.exec(ddl);
  } catch {
    // Column already exists
  }
}

export function getUserWorkspace(userId) {
  const profileRow = db
    .prepare(
      `SELECT name, current_status, target_role, skills_json,
              hours_per_week, schedule_notes, schedule_image_name, schedule_summary, updated_at
       FROM profiles WHERE user_id = ?`
    )
    .get(userId);

  const profile = profileRow
    ? {
        name: profileRow.name,
        currentStatus: profileRow.current_status,
        targetRole: profileRow.target_role,
        skills: JSON.parse(profileRow.skills_json || '[]'),
        hoursPerWeek: Number(profileRow.hours_per_week) || 10,
        scheduleNotes: profileRow.schedule_notes || '',
        scheduleImageName: profileRow.schedule_image_name || '',
        scheduleSummary: profileRow.schedule_summary || '',
      }
    : {
        name: '',
        currentStatus: '',
        targetRole: '',
        skills: [],
        hoursPerWeek: 10,
        scheduleNotes: '',
        scheduleImageName: '',
        scheduleSummary: '',
      };

  const pathRows = db
    .prepare('SELECT * FROM learning_paths WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId);

  const paths = pathRows.map((r) => {
    const stackAdvisory = getStackAdvisoryForRole(r.role_title);
    const defaultStack =
      stackAdvisory?.options?.find((o) => o.recommended)?.name ||
      stackAdvisory?.options?.[0]?.name ||
      null;
    return enrichPathResources({
      id: r.id,
      roleTitle: r.role_title,
      overview: r.overview,
      timelineWeeks: r.timeline_weeks,
      matchedSkills: JSON.parse(r.matched_skills_json || '[]'),
      skillGaps: JSON.parse(r.skill_gaps_json || '[]'),
      modules: JSON.parse(r.modules_json || '[]'),
      projects: JSON.parse(r.projects_json || '[]').map((p) => ({
        ...p,
        milestones: buildProjectMilestones(p),
      })),
      stackAdvisory,
      selectedStack: r.selected_stack || defaultStack,
      unlockedModuleIndex: r.unlocked_module_index,
      createdAt: r.created_at,
    });
  });

  const chatRows = db
    .prepare('SELECT * FROM chat_messages WHERE user_id = ? ORDER BY created_at ASC')
    .all(userId);

  const messages = chatRows.map((m) => ({
    id: m.id,
    sender: m.sender,
    content: m.content,
    clarifications: JSON.parse(m.clarifications_json || '[]'),
    roadmap: m.roadmap_json ? JSON.parse(m.roadmap_json) : null,
    suggestedRoles: JSON.parse(m.suggested_roles_json || '[]'),
    createdAt: m.created_at,
  }));

  const noteRows = db
    .prepare('SELECT path_id, module_id, content, updated_at FROM user_notes WHERE user_id = ?')
    .all(userId);

  const personalNotes = {};
  for (const n of noteRows) {
    personalNotes[`${n.path_id}:${n.module_id}`] = n.content;
  }

  const interviewRows = db
    .prepare('SELECT * FROM interview_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(userId);

  const interviewHistory = interviewRows.map((a) => ({
    id: a.id,
    pathId: a.path_id,
    roleTitle: a.role_title,
    focus: a.focus,
    score: a.score,
    total: a.total,
    weakTopics: JSON.parse(a.weak_topics_json || '[]'),
    createdAt: a.created_at,
  }));

  const projectRows = db
    .prepare('SELECT * FROM user_projects WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId);

  const projects = projectRows.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    sourceRole: p.source_role,
    level: p.level,
    skills: JSON.parse(p.skills_json || '[]'),
    steps: JSON.parse(p.steps_json || '[]'),
    createdAt: p.created_at,
    updatedAt: p.updated_at,
  }));

  return { profile, paths, messages, personalNotes, interviewHistory, projects };
}
