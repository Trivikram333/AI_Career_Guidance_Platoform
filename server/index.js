import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, getUserWorkspace } from './db.js';
import { createSession, deleteSession, getUserFromRequest, hashPassword, verifyPassword } from './auth.js';
import {
  analyzeSkillGaps,
  analyzeUserSchedule,
  buildProjectMilestones,
  generateChatResponse,
  generateInterviewQuiz,
  generateRoadmapForRole,
  generateSmartRoadmapForRole,
  getAvailableRolesCatalog,
  getInitialWelcomeMessage,
  getStackAdvisoryForRole,
  scaleTimelineModules,
} from './careerEngine.js';
import { enrichPathResources } from './resourcesCatalog.js';
import { adaptPathToSelectedStack } from './stackAdapter.js';
import { evaluateOpenEndedAnswer, getOpenEndedQuestions } from './openInterviewEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envPath);
}
const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '8mb' }));

// CORS for Vite dev server
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Gemini-Api-Key');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.get('/api/roles', (_req, res) => {
  res.json({ roles: getAvailableRolesCatalog() });
});

// Auth: Register
app.post('/api/auth/register', (req, res) => {
  try {
    const { username, email, password, profile } = req.body || {};
    const cleanUsername = String(username || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    if (cleanUsername.length < 2 || !cleanEmail.includes('@') || rawPassword.length < 6) {
      return res.status(400).json({
        error: 'Provide a username (2+ chars), valid email, and password (6+ chars).',
      });
    }

    const existing = db
      .prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)')
      .get(cleanUsername, cleanEmail);
    if (existing) {
      return res.status(409).json({ error: 'Username or email already exists.' });
    }

    const userId = `usr-${crypto.randomUUID().slice(0, 12)}`;
    const now = new Date().toISOString();
    const passwordHash = hashPassword(rawPassword);

    db.prepare('INSERT INTO users (id, username, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)').run(
      userId,
      cleanUsername,
      cleanEmail,
      passwordHash,
      now
    );

    const safeProfile = {
      name: String(profile?.name || cleanUsername).trim(),
      currentStatus: String(profile?.currentStatus || '').trim(),
      targetRole: String(profile?.targetRole || '').trim(),
      skills: Array.isArray(profile?.skills)
        ? profile.skills.map((s) => String(s).trim()).filter(Boolean)
        : [],
      hoursPerWeek: Math.max(2, Math.min(45, Number(profile?.hoursPerWeek) || 10)),
      scheduleNotes: String(profile?.scheduleNotes || '').trim(),
      scheduleImageName: String(profile?.scheduleImageName || '').trim(),
      scheduleSummary: String(profile?.scheduleSummary || '').trim(),
    };

    db.prepare(
      `INSERT INTO profiles (
        user_id, name, current_status, target_role, skills_json,
        hours_per_week, schedule_notes, schedule_image_name, schedule_summary, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      userId,
      safeProfile.name,
      safeProfile.currentStatus,
      safeProfile.targetRole,
      JSON.stringify(safeProfile.skills),
      safeProfile.hoursPerWeek,
      safeProfile.scheduleNotes,
      safeProfile.scheduleImageName,
      safeProfile.scheduleSummary,
      now
    );

    const welcome = getInitialWelcomeMessage(safeProfile);
    db.prepare(
      `INSERT INTO chat_messages (id, user_id, sender, content, clarifications_json, roadmap_json, suggested_roles_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      welcome.id,
      userId,
      welcome.sender,
      welcome.content,
      JSON.stringify(welcome.clarifications || []),
      welcome.roadmap ? JSON.stringify(welcome.roadmap) : null,
      JSON.stringify(welcome.suggestedRoles || []),
      welcome.createdAt
    );

    const token = createSession(userId);
    const workspace = getUserWorkspace(userId);

    res.status(201).json({
      token,
      user: { id: userId, username: cleanUsername, email: cleanEmail },
      ...workspace,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed.' });
  }
});

// Auth: Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { identifier, password } = req.body || {};
    const cleanId = String(identifier || '').trim();
    const rawPassword = String(password || '');

    if (!cleanId || !rawPassword) {
      return res.status(400).json({ error: 'Username/email and password are required.' });
    }

    const userRow = db
      .prepare('SELECT * FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)')
      .get(cleanId, cleanId);

    if (!userRow || !verifyPassword(rawPassword, userRow.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = createSession(userRow.id);
    const workspace = getUserWorkspace(userRow.id);

    res.json({
      token,
      user: { id: userRow.id, username: userRow.username, email: userRow.email },
      ...workspace,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// Auth: Logout
app.post('/api/auth/logout', (req, res) => {
  deleteSession(req);
  res.json({ ok: true });
});

// Workspace fetch for logged-in user
app.get('/api/workspace', (req, res) => {
  const user = getUserFromRequest(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated.' });
  const workspace = getUserWorkspace(user.id);
  res.json({ user, ...workspace });
});

// Update user profile (logged-in persists; guest gets recalculated gaps)
app.put('/api/profile', (req, res) => {
  const user = getUserFromRequest(req);
  const {
    name = '',
    currentStatus = '',
    targetRole = '',
    skills = [],
    hoursPerWeek = 10,
    scheduleNotes = '',
    scheduleImageName = '',
    scheduleSummary = '',
  } = req.body || {};
  const cleanSkills = Array.isArray(skills) ? skills.map((s) => String(s).trim()).filter(Boolean) : [];
  const updatedProfile = {
    name: String(name).trim(),
    currentStatus: String(currentStatus).trim(),
    targetRole: String(targetRole).trim(),
    skills: cleanSkills,
    hoursPerWeek: Math.max(2, Math.min(45, Number(hoursPerWeek) || 10)),
    scheduleNotes: String(scheduleNotes).trim(),
    scheduleImageName: String(scheduleImageName).trim(),
    scheduleSummary: String(scheduleSummary).trim(),
  };

  if (!user) {
    return res.json({ saved: false, profile: updatedProfile });
  }

  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO profiles (
      user_id, name, current_status, target_role, skills_json,
      hours_per_week, schedule_notes, schedule_image_name, schedule_summary, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       name = excluded.name,
       current_status = excluded.current_status,
       target_role = excluded.target_role,
       skills_json = excluded.skills_json,
       hours_per_week = excluded.hours_per_week,
       schedule_notes = excluded.schedule_notes,
       schedule_image_name = excluded.schedule_image_name,
       schedule_summary = excluded.schedule_summary,
       updated_at = excluded.updated_at`
  ).run(
    user.id,
    updatedProfile.name,
    updatedProfile.currentStatus,
    updatedProfile.targetRole,
    JSON.stringify(updatedProfile.skills),
    updatedProfile.hoursPerWeek,
    updatedProfile.scheduleNotes,
    updatedProfile.scheduleImageName,
    updatedProfile.scheduleSummary,
    now
  );

  // Re-evaluate skill gaps & weekly timeline pacing for existing paths
  const pathRows = db
    .prepare('SELECT id, role_title, modules_json, selected_stack FROM learning_paths WHERE user_id = ?')
    .all(user.id);
  for (const row of pathRows) {
    const fresh = generateRoadmapForRole(row.role_title, updatedProfile);
    const adaptedFresh = row.selected_stack
      ? adaptPathToSelectedStack(fresh, row.selected_stack, updatedProfile.skills, analyzeSkillGaps)
      : fresh;
    const existingModules = JSON.parse(row.modules_json || '[]');
    const scaled = scaleTimelineModules(
      existingModules,
      fresh.baseTimelineWeeks || fresh.timelineWeeks,
      updatedProfile.hoursPerWeek
    );
    db.prepare(
      'UPDATE learning_paths SET matched_skills_json = ?, skill_gaps_json = ?, timeline_weeks = ?, modules_json = ? WHERE id = ?'
    ).run(
      JSON.stringify(adaptedFresh.matchedSkills),
      JSON.stringify(adaptedFresh.skillGaps),
      scaled.timelineWeeks,
      JSON.stringify(scaled.modules),
      row.id
    );
  }

  const workspace = getUserWorkspace(user.id);
  res.json({ saved: true, profile: workspace.profile, paths: workspace.paths });
});

// Analyze schedule image and/or availability textbox
app.post('/api/schedule/analyze', async (req, res) => {
  try {
    const { scheduleNotes = '', imageDataUrl = '', hoursPerWeek = 10 } = req.body || {};
    const geminiKey = req.headers['x-gemini-api-key'] || '';
    const analysis = await analyzeUserSchedule({
      scheduleNotes,
      imageDataUrl,
      hoursPerWeek,
      apiKey: typeof geminiKey === 'string' ? geminiKey : '',
    });
    res.json(analysis);
  } catch (err) {
    console.error('Schedule analyze error:', err);
    res.status(500).json({ error: 'Failed to analyze schedule.' });
  }
});

// Welcome message generator (useful for guest initialization)
app.post('/api/chat/welcome', (req, res) => {
  const { profile = {} } = req.body || {};
  res.json({ message: getInitialWelcomeMessage(profile) });
});

// Career Chat (persists only if logged in)
app.post('/api/chat', async (req, res) => {
  try {
    const user = getUserFromRequest(req);
    const { message, profile = {}, history = [] } = req.body || {};
    const cleanMsg = String(message || '').trim();
    if (!cleanMsg) {
      return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    const geminiKey = req.headers['x-gemini-api-key'] || '';
    let effectiveProfile = profile;
    let effectiveHistory = history;

    if (user) {
      const ws = getUserWorkspace(user.id);
      effectiveProfile = ws.profile;
      effectiveHistory = ws.messages;
    }

    const userMsgObj = {
      id: `msg-u-${crypto.randomUUID().slice(0, 8)}`,
      sender: 'user',
      content: cleanMsg,
      clarifications: [],
      roadmap: null,
      suggestedRoles: [],
      createdAt: new Date().toISOString(),
    };

    const reply = await generateChatResponse({
      message: cleanMsg,
      profile: effectiveProfile,
      history: effectiveHistory,
      apiKey: typeof geminiKey === 'string' ? geminiKey : '',
    });

    const assistantMsgObj = {
      id: `msg-a-${crypto.randomUUID().slice(0, 8)}`,
      sender: 'assistant',
      content: reply.content,
      clarifications: reply.clarifications || [],
      roadmap: reply.roadmap || null,
      suggestedRoles: reply.suggestedRoles || [],
      createdAt: new Date().toISOString(),
    };

    if (user) {
      const stmt = db.prepare(
        `INSERT INTO chat_messages (id, user_id, sender, content, clarifications_json, roadmap_json, suggested_roles_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      );
      stmt.run(userMsgObj.id, user.id, 'user', userMsgObj.content, '[]', null, '[]', userMsgObj.createdAt);
      stmt.run(
        assistantMsgObj.id,
        user.id,
        'assistant',
        assistantMsgObj.content,
        JSON.stringify(assistantMsgObj.clarifications),
        assistantMsgObj.roadmap ? JSON.stringify(assistantMsgObj.roadmap) : null,
        JSON.stringify(assistantMsgObj.suggestedRoles),
        assistantMsgObj.createdAt
      );
    }

    res.json({
      saved: Boolean(user),
      userMessage: userMsgObj,
      assistantMessage: assistantMsgObj,
    });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Failed to process chat message.' });
  }
});

// Generate a roadmap directly for a role
app.post('/api/roadmap', async (req, res) => {
  const { roleTitle, profile = {} } = req.body || {};
  if (!roleTitle || !String(roleTitle).trim()) {
    return res.status(400).json({ error: 'Role title is required.' });
  }
  const geminiKey = req.headers['x-gemini-api-key'] || '';
  const roadmap = await generateSmartRoadmapForRole(
    String(roleTitle).trim(),
    profile,
    typeof geminiKey === 'string' ? geminiKey : ''
  );
  res.json({ roadmap });
});

// Start a learning path ("Start this path" quick access button)
app.post('/api/paths/start', (req, res) => {
  const user = getUserFromRequest(req);
  const { roadmap, roleTitle, profile = {} } = req.body || {};

  const rawPathObj = roadmap?.modules?.length
    ? {
        ...roadmap,
        id: roadmap.id || `path-${crypto.randomUUID().slice(0, 8)}`,
        unlockedModuleIndex: 0,
        modules: roadmap.modules.map((m) => ({ ...m, passed: false, bestScore: null })),
        createdAt: new Date().toISOString(),
      }
    : {
        ...generateRoadmapForRole(roleTitle || 'Full Stack Developer', profile),
        createdAt: new Date().toISOString(),
      };
  const stackAdvisory = rawPathObj.stackAdvisory || getStackAdvisoryForRole(rawPathObj.roleTitle);
  const defaultStack =
    stackAdvisory?.options?.find((o) => o.recommended)?.name ||
    stackAdvisory?.options?.[0]?.name ||
    null;
  const pathObj = enrichPathResources({
    ...rawPathObj,
    projects: (rawPathObj.projects || []).map((p) => ({
      ...p,
      milestones: buildProjectMilestones(p),
    })),
    stackAdvisory,
    selectedStack: rawPathObj.selectedStack || defaultStack,
  });

  if (!user) {
    return res.json({ saved: false, path: pathObj });
  }

  // Prevent duplicate active path for the exact same roleTitle
  const existing = db
    .prepare('SELECT id FROM learning_paths WHERE user_id = ? AND LOWER(role_title) = LOWER(?)')
    .get(user.id, pathObj.roleTitle);

  if (existing) {
    const ws = getUserWorkspace(user.id);
    const existingPath = ws.paths.find((p) => p.id === existing.id);
    return res.json({ saved: true, alreadyExists: true, path: existingPath });
  }

  db.prepare(
    `INSERT INTO learning_paths (
      id, user_id, role_title, overview, timeline_weeks,
      matched_skills_json, skill_gaps_json, modules_json, projects_json,
      selected_stack, unlocked_module_index, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    pathObj.id,
    user.id,
    pathObj.roleTitle,
    pathObj.overview,
    pathObj.timelineWeeks,
    JSON.stringify(pathObj.matchedSkills || []),
    JSON.stringify(pathObj.skillGaps || []),
    JSON.stringify(pathObj.modules || []),
    JSON.stringify(pathObj.projects || []),
    pathObj.selectedStack,
    0,
    pathObj.createdAt
  );

  res.status(201).json({ saved: true, alreadyExists: false, path: pathObj });
});

// Update selected implementation stack and adapt modules, skill gaps, resources, and projects
app.put('/api/paths/:pathId/stack', (req, res) => {
  const user = getUserFromRequest(req);
  const { selectedStack, pathSnapshot = null, profile: guestProfile = {} } = req.body || {};

  const mergeProgress = (base, prevModules = [], prevId, prevUnlocked = 0, prevCreatedAt) => ({
    ...base,
    id: prevId || base.id,
    unlockedModuleIndex: prevUnlocked,
    createdAt: prevCreatedAt || base.createdAt,
    modules: base.modules.map((m, idx) => {
      const prev = prevModules[idx];
      return prev ? { ...m, passed: Boolean(prev.passed), bestScore: prev.bestScore ?? null } : m;
    }),
  });

  if (!user) {
    if (!pathSnapshot?.roleTitle) {
      return res.json({ saved: false, selectedStack, path: null });
    }
    const fresh = generateRoadmapForRole(pathSnapshot.roleTitle, guestProfile);
    const withProgress = mergeProgress(
      fresh,
      pathSnapshot.modules || [],
      pathSnapshot.id,
      pathSnapshot.unlockedModuleIndex || 0,
      pathSnapshot.createdAt
    );
    const adapted = adaptPathToSelectedStack(
      withProgress,
      selectedStack,
      guestProfile.skills || [],
      analyzeSkillGaps
    );
    return res.json({ saved: false, selectedStack, path: adapted });
  }

  const row = db
    .prepare('SELECT * FROM learning_paths WHERE id = ? AND user_id = ?')
    .get(req.params.pathId, user.id);
  if (!row) return res.status(404).json({ error: 'Learning path not found.' });

  const ws = getUserWorkspace(user.id);
  const prevModules = JSON.parse(row.modules_json || '[]');
  const fresh = generateRoadmapForRole(row.role_title, ws.profile);
  const withProgress = mergeProgress(
    fresh,
    prevModules,
    row.id,
    row.unlocked_module_index,
    row.created_at
  );
  const adapted = adaptPathToSelectedStack(
    withProgress,
    selectedStack,
    ws.profile.skills || [],
    analyzeSkillGaps
  );

  db.prepare(
    `UPDATE learning_paths
     SET selected_stack = ?, matched_skills_json = ?, skill_gaps_json = ?, modules_json = ?, projects_json = ?
     WHERE id = ? AND user_id = ?`
  ).run(
    selectedStack || null,
    JSON.stringify(adapted.matchedSkills || []),
    JSON.stringify(adapted.skillGaps || []),
    JSON.stringify(adapted.modules || []),
    JSON.stringify(adapted.projects || []),
    row.id,
    user.id
  );

  res.json({ saved: true, selectedStack, path: adapted });
});

// Delete a learning path (logged-in users)
app.delete('/api/paths/:pathId', (req, res) => {
  const user = getUserFromRequest(req);
  if (!user) return res.json({ saved: false, ok: true });
  db.prepare('DELETE FROM learning_paths WHERE id = ? AND user_id = ?').run(req.params.pathId, user.id);
  res.json({ saved: true, ok: true });
});

// Grade & save module assessment test
app.post('/api/paths/:pathId/modules/:moduleId/submit-test', (req, res) => {
  const user = getUserFromRequest(req);
  const { answers = {}, mode = 'graded', moduleSnapshot = null } = req.body || {};

  let targetPath = null;
  let targetModule = moduleSnapshot;

  if (user) {
    const row = db
      .prepare('SELECT * FROM learning_paths WHERE id = ? AND user_id = ?')
      .get(req.params.pathId, user.id);
    if (!row) return res.status(404).json({ error: 'Learning path not found.' });
    targetPath = {
      id: row.id,
      roleTitle: row.role_title,
      modules: JSON.parse(row.modules_json || '[]'),
      unlockedModuleIndex: row.unlocked_module_index,
    };
    const modIndex = targetPath.modules.findIndex((m) => m.id === req.params.moduleId);
    if (modIndex === -1) return res.status(404).json({ error: 'Module not found.' });
    targetModule = targetPath.modules[modIndex];

    if (modIndex > targetPath.unlockedModuleIndex && !targetModule.passed) {
      return res.status(403).json({ error: 'Pass the previous module test first to unlock this module.' });
    }
    if (mode === 'practice' && !targetModule.passed) {
      return res.status(403).json({
        error: "Pass this module's graded test first to unlock anytime self-check question access.",
      });
    }
  } else if (mode === 'practice' && !targetModule?.passed) {
    return res.status(403).json({
      error: "Pass this module's graded test first to unlock anytime self-check question access.",
    });
  }

  if (!targetModule || !Array.isArray(targetModule.questions)) {
    return res.status(400).json({ error: 'Module questions are required for evaluation.' });
  }

  const results = targetModule.questions.map((q) => {
    const selectedIndex = typeof answers[q.id] === 'number' ? answers[q.id] : -1;
    const isCorrect = selectedIndex === q.correctIndex;
    return {
      questionId: q.id,
      topic: q.topic,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const correctCount = results.filter((r) => r.isCorrect).length;
  const total = targetModule.questions.length;
  const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const passPct = targetModule.passPercentage || 70;
  const passed = scorePct >= passPct;

  let updatedPath = null;

  if (user && targetPath && mode === 'graded') {
    const modIndex = targetPath.modules.findIndex((m) => m.id === req.params.moduleId);
    const updatedModules = targetPath.modules.map((m, idx) => {
      if (idx !== modIndex) return m;
      return {
        ...m,
        passed: m.passed || passed,
        bestScore: m.bestScore === null || m.bestScore === undefined ? scorePct : Math.max(m.bestScore, scorePct),
      };
    });

    let newUnlockedIndex = targetPath.unlockedModuleIndex;
    if (passed && modIndex >= newUnlockedIndex) {
      newUnlockedIndex = Math.min(updatedModules.length - 1, modIndex + 1);
    }

    db.prepare('UPDATE learning_paths SET modules_json = ?, unlocked_module_index = ? WHERE id = ? AND user_id = ?').run(
      JSON.stringify(updatedModules),
      newUnlockedIndex,
      targetPath.id,
      user.id
    );

    const ws = getUserWorkspace(user.id);
    updatedPath = ws.paths.find((p) => p.id === targetPath.id);
  }

  res.json({
    saved: Boolean(user && mode === 'graded'),
    mode,
    scorePct,
    correctCount,
    total,
    passPercentage: passPct,
    passed,
    results,
    updatedPath,
  });
});

// Save personal notes for a module (logged-in only)
app.put('/api/notes', (req, res) => {
  const user = getUserFromRequest(req);
  const { pathId, moduleId, content = '' } = req.body || {};
  if (!pathId || !moduleId) {
    return res.status(400).json({ error: 'pathId and moduleId are required.' });
  }
  if (!user) {
    return res.json({ saved: false, key: `${pathId}:${moduleId}`, content });
  }
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO user_notes (id, user_id, path_id, module_id, content, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, path_id, module_id) DO UPDATE SET
       content = excluded.content,
       updated_at = excluded.updated_at`
  ).run(`note-${crypto.randomUUID().slice(0, 8)}`, user.id, pathId, moduleId, String(content), now);

  res.json({ saved: true, key: `${pathId}:${moduleId}`, content: String(content) });
});

// Generate interview prep quiz for a selected learning path
app.post('/api/interview/generate', (req, res) => {
  const { roleTitle, focus = 'mixed', count = 6 } = req.body || {};
  if (!roleTitle) {
    return res.status(400).json({ error: 'roleTitle is required.' });
  }
  const quiz = generateInterviewQuiz(String(roleTitle), String(focus), Number(count) || 6);
  res.json(quiz);
});

// Get open-ended mock interview questions for a role
app.post('/api/interview/open-questions', (req, res) => {
  const { roleTitle = 'Software Engineer' } = req.body || {};
  res.json({ questions: getOpenEndedQuestions(roleTitle) });
});

// Evaluate short-answer mock interview response (Gemini + rubric fallback)
app.post('/api/interview/evaluate-open', async (req, res) => {
  try {
    const {
      roleTitle = 'Software Engineer',
      question = '',
      answer = '',
      expectedConcepts = [],
      sampleStrongAnswer = '',
    } = req.body || {};
    if (!String(answer).trim()) {
      return res.status(400).json({ error: 'Answer cannot be empty.' });
    }
    const geminiKey = req.headers['x-gemini-api-key'] || '';
    const evaluation = await evaluateOpenEndedAnswer({
      roleTitle,
      question,
      answer,
      expectedConcepts,
      sampleStrongAnswer,
      apiKey: typeof geminiKey === 'string' ? geminiKey : '',
    });
    res.json(evaluation);
  } catch (err) {
    console.error('Open interview eval error:', err);
    res.status(500).json({ error: 'Failed to evaluate answer.' });
  }
});

// Submit interview prep quiz
app.post('/api/interview/submit', (req, res) => {
  const user = getUserFromRequest(req);
  const { pathId = 'custom', roleTitle = '', focus = 'mixed', questions = [], answers = {} } = req.body || {};

  const results = questions.map((q) => {
    const selectedIndex = typeof answers[q.id] === 'number' ? answers[q.id] : -1;
    const isCorrect = selectedIndex === q.correctIndex;
    return {
      questionId: q.id,
      topic: q.topic,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const score = results.filter((r) => r.isCorrect).length;
  const total = questions.length;
  const weakTopics = [...new Set(results.filter((r) => !r.isCorrect).map((r) => r.topic))];

  const attempt = {
    id: `int-${crypto.randomUUID().slice(0, 8)}`,
    pathId,
    roleTitle,
    focus,
    score,
    total,
    weakTopics,
    createdAt: new Date().toISOString(),
  };

  if (user) {
    db.prepare(
      `INSERT INTO interview_attempts (id, user_id, path_id, role_title, focus, score, total, weak_topics_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      attempt.id,
      user.id,
      attempt.pathId,
      attempt.roleTitle,
      attempt.focus,
      attempt.score,
      attempt.total,
      JSON.stringify(attempt.weakTopics),
      attempt.createdAt
    );
  }

  res.json({
    saved: Boolean(user),
    attempt,
    results,
  });
});

// Create / Start a tracked project (from a Learning Path or user's own project)
app.post('/api/projects', (req, res) => {
  const user = getUserFromRequest(req);
  const {
    title,
    description = '',
    sourceRole = 'Personal Project',
    level = 'Personal',
    skills = [],
    steps = [],
  } = req.body || {};

  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) {
    return res.status(400).json({ error: 'Project title is required.' });
  }

  const now = new Date().toISOString();
  const normalizedSteps =
    Array.isArray(steps) && steps.length > 0
      ? steps.map((s, idx) =>
          typeof s === 'string'
            ? { id: `step-${idx + 1}-${crypto.randomUUID().slice(0, 4)}`, title: s.trim(), done: false }
            : {
                id: s.id || `step-${idx + 1}-${crypto.randomUUID().slice(0, 4)}`,
                title: String(s.title || '').trim(),
                done: Boolean(s.done),
              }
        ).filter((s) => s.title)
      : buildProjectMilestones({ title: cleanTitle, skills }).map((m, idx) => ({
          id: `step-${idx + 1}-${crypto.randomUUID().slice(0, 4)}`,
          title: m,
          done: false,
        }));

  const projectObj = {
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    title: cleanTitle,
    description: String(description || '').trim(),
    sourceRole: String(sourceRole || 'Personal Project').trim(),
    level: String(level || 'Personal').trim(),
    skills: Array.isArray(skills) ? skills.map((s) => String(s).trim()).filter(Boolean) : [],
    steps: normalizedSteps,
    createdAt: now,
    updatedAt: now,
  };

  if (!user) {
    return res.json({ saved: false, project: projectObj });
  }

  // Avoid duplicate if starting the same path project twice
  const existing = db
    .prepare('SELECT * FROM user_projects WHERE user_id = ? AND LOWER(title) = LOWER(?) AND LOWER(source_role) = LOWER(?)')
    .get(user.id, projectObj.title, projectObj.sourceRole);

  if (existing) {
    return res.json({
      saved: true,
      alreadyExists: true,
      project: {
        id: existing.id,
        title: existing.title,
        description: existing.description,
        sourceRole: existing.source_role,
        level: existing.level,
        skills: JSON.parse(existing.skills_json || '[]'),
        steps: JSON.parse(existing.steps_json || '[]'),
        createdAt: existing.created_at,
        updatedAt: existing.updated_at,
      },
    });
  }

  db.prepare(
    `INSERT INTO user_projects (id, user_id, title, description, source_role, level, skills_json, steps_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    projectObj.id,
    user.id,
    projectObj.title,
    projectObj.description,
    projectObj.sourceRole,
    projectObj.level,
    JSON.stringify(projectObj.skills),
    JSON.stringify(projectObj.steps),
    now,
    now
  );

  res.status(201).json({ saved: true, alreadyExists: false, project: projectObj });
});

// Update project steps / checkboxes
app.put('/api/projects/:projectId', (req, res) => {
  const user = getUserFromRequest(req);
  const { steps = [], title, description } = req.body || {};
  const now = new Date().toISOString();

  if (!user) {
    return res.json({ saved: false, ok: true });
  }

  const row = db
    .prepare('SELECT * FROM user_projects WHERE id = ? AND user_id = ?')
    .get(req.params.projectId, user.id);
  if (!row) return res.status(404).json({ error: 'Project not found.' });

  const updatedTitle = title !== undefined ? String(title).trim() || row.title : row.title;
  const updatedDesc = description !== undefined ? String(description).trim() : row.description;
  const updatedSteps = Array.isArray(steps) ? steps : JSON.parse(row.steps_json || '[]');

  db.prepare(
    'UPDATE user_projects SET title = ?, description = ?, steps_json = ?, updated_at = ? WHERE id = ? AND user_id = ?'
  ).run(updatedTitle, updatedDesc, JSON.stringify(updatedSteps), now, row.id, user.id);

  res.json({
    saved: true,
    project: {
      id: row.id,
      title: updatedTitle,
      description: updatedDesc,
      sourceRole: row.source_role,
      level: row.level,
      skills: JSON.parse(row.skills_json || '[]'),
      steps: updatedSteps,
      createdAt: row.created_at,
      updatedAt: now,
    },
  });
});

// Delete a tracked project
app.delete('/api/projects/:projectId', (req, res) => {
  const user = getUserFromRequest(req);
  if (!user) return res.json({ saved: false, ok: true });
  db.prepare('DELETE FROM user_projects WHERE id = ? AND user_id = ?').run(req.params.projectId, user.id);
  res.json({ saved: true, ok: true });
});

// Serve built client in production
const distDir = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`AI Career Development Platform server listening on http://localhost:${PORT}`);
});
