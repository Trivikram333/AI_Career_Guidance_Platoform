export function getOpenEndedQuestions(roleTitle = 'Software Engineer') {
  const cleanRole = String(roleTitle || 'Software Engineer').trim();
  const lower = cleanRole.toLowerCase();

  if (lower.includes('data') || lower.includes('ai') || lower.includes('ml')) {
    return [
      {
        id: 'open-ds-1',
        topic: 'Data Leakage & Validation',
        prompt: `As a ${cleanRole}, explain how data leakage happens during preprocessing and how you prevent it in a real training pipeline.`,
        expectedConcepts: ['train', 'test', 'split', 'scaler', 'fit', 'transform', 'validation', 'leak'],
        sampleStrongAnswer:
          'Split the dataset into train, validation, and test sets BEFORE fitting any scaler, encoder, or imputer. Fit preprocessing transformers strictly on the training fold (ideally inside a Pipeline/Cross-Validation loop) and only call transform on validation and test data so test statistics never leak into model training.',
      },
      {
        id: 'open-ds-2',
        topic: 'Class Imbalance & Business Metrics',
        prompt: `Your classifier achieves 98% accuracy on fraud/churn detection where only 2% of samples are positive. Why is accuracy misleading and what metrics/thresholds would you use instead?`,
        expectedConcepts: ['imbalance', 'precision', 'recall', 'f1', 'pr-auc', 'threshold', 'false negative', 'cost'],
        sampleStrongAnswer:
          'A dummy predictor saying "negative" every time gets 98% accuracy while missing 100% of fraud cases. Instead, evaluate Precision, Recall, F1, and PR-AUC, then tune the probability decision threshold according to the asymmetric business cost of false negatives vs false positives.',
      },
      {
        id: 'open-ds-3',
        topic: 'Production Monitoring & Drift',
        prompt: `Six months after deploying a ${cleanRole} model, accuracy drops in production. How do you diagnose data drift vs concept drift and recover?`,
        expectedConcepts: ['drift', 'distribution', 'retrain', 'monitor', 'baseline', 'pipeline', 'feedback', 'shadow'],
        sampleStrongAnswer:
          'Compare incoming feature distributions against training baselines (data drift) and check if the relationship P(Y|X) shifted due to new user/market behavior (concept drift). Log predictions with ground-truth feedback, retrain on recent labeled windows, and validate via shadow/canary evaluation before promoting.',
      },
    ];
  }

  if (lower.includes('mobile')) {
    return [
      {
        id: 'open-mob-1',
        topic: 'Offline-First & Secure Storage',
        prompt: `How do you design authentication token storage and offline resilience in a ${cleanRole} app so it works smoothly on unstable cellular networks?`,
        expectedConcepts: ['keychain', 'keystore', 'secure', 'cache', 'offline', 'retry', 'idempotency', 'sync'],
        sampleStrongAnswer:
          'Store auth/refresh tokens inside OS-encrypted Keychain (iOS) or Keystore (Android) rather than plain storage. Cache read data locally for instant startup (stale-while-revalidate) and queue offline mutations with client-generated UUID idempotency keys so retries never duplicate writes.',
      },
      {
        id: 'open-mob-2',
        topic: 'Rendering Performance',
        prompt: `A feed screen with hundreds of cards stutters when scrolling on mid-range phones. How do you diagnose and fix it?`,
        expectedConcepts: ['virtualized', 'flatlist', 'listview', 'memo', '60fps', 'image', 'main thread', 'profile'],
        sampleStrongAnswer:
          'Profile frame times to target the 16.6ms (60fps) budget. Replace plain ScrollView with a virtualized list (FlatList/ListView.builder), resize/cache thumbnails before rendering, memoize list item components, and move heavy JSON parsing or animations off the JS/main UI thread.',
      },
      {
        id: 'open-mob-3',
        topic: 'Safe Releases',
        prompt: `What safeguards do you put in place before shipping a major mobile release to the Play Store / App Store?`,
        expectedConcepts: ['physical device', 'release build', 'staged rollout', 'crashlytics', 'sentry', 'symbols', 'dsym'],
        sampleStrongAnswer:
          'Test release-minified builds on physical Android/iOS devices, upload source maps/dSYMs to Sentry/Crashlytics for readable stack traces, and launch with a 5% -> 25% -> 100% staged rollout so crashes can be halted early.',
      },
    ];
  }

  return [
    {
      id: 'open-eng-1',
      topic: 'Bottleneck Diagnosis & Scaling',
      prompt: `As a ${cleanRole}, a core workflow suddenly becomes 5x slower under peak traffic. Walk through your step-by-step triage and fix.`,
      expectedConcepts: ['metrics', 'logs', 'profile', 'database', 'index', 'cache', 'bottleneck', 'latency'],
      sampleStrongAnswer:
        'Start with observability: check p95 latency, error rates, and structured logs to isolate whether the bottleneck is DB queries, external APIs, or CPU. Inspect EXPLAIN plans/indexes, eliminate N+1 loops, add TTL caching or rate-limiting as immediate mitigation, and verify the fix under load.',
    },
    {
      id: 'open-eng-2',
      topic: 'Security & Boundary Validation',
      prompt: `How do you protect user data and prevent broken access control or injection bugs at system boundaries?`,
      expectedConcepts: ['parameterized', 'authorization', 'server', 'validate', 'least privilege', 'hash', 'secrets'],
      sampleStrongAnswer:
        'Validate and sanitize all untrusted inputs at server boundaries using strict schemas, use parameterized SQL queries to prevent injection, enforce object-level authorization checks server-side (preventing IDOR), hash passwords with salted scrypt/bcrypt, and keep secrets in env vaults rather than client bundles.',
    },
    {
      id: 'open-eng-3',
      topic: 'Architecture Trade-offs & Testing',
      prompt: `Describe how you decide between shipping fast vs adding architectural abstraction, and how you test critical paths.`,
      expectedConcepts: ['trade-off', 'test', 'integration', 'unit', 'ci', 'rollback', 'requirements', 'maintain'],
      sampleStrongAnswer:
        'Align complexity with measured requirements: keep domain logic decoupled from I/O so it is easy to unit-test, cover critical auth/data boundaries with integration tests in CI, and ship behind feature flags or staged rollouts with a fast rollback plan.',
    },
  ];
}

export async function evaluateOpenEndedAnswer({
  roleTitle,
  question,
  answer,
  expectedConcepts = [],
  sampleStrongAnswer = '',
  apiKey = '',
}) {
  const cleanAnswer = String(answer || '').trim();
  const effectiveKey = apiKey || process.env.GEMINI_API_KEY || '';

  if (effectiveKey && cleanAnswer.length >= 10) {
    try {
      const prompt = `You are a senior technical interviewer for a ${roleTitle} role.
Question: ${question}
Candidate Answer: ${cleanAnswer}
Key concepts expected: ${expectedConcepts.join(', ')}

Return STRICT JSON ONLY (no markdown fences):
{
  "scorePct": number (0-100 integer),
  "strengths": string[] (1-3 concise points the candidate got right),
  "missedConcepts": string[] (1-3 important concepts or trade-offs missed),
  "feedback": string (2 concise sentences of constructive advice),
  "improvedSample": string (a crisp 2-3 sentence model answer)
}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(effectiveKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleaned = raw.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (parsed && typeof parsed.scorePct === 'number') {
          return {
            usedGemini: true,
            scorePct: Math.max(0, Math.min(100, Math.round(parsed.scorePct))),
            strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
            missedConcepts: Array.isArray(parsed.missedConcepts) ? parsed.missedConcepts : [],
            feedback: String(parsed.feedback || ''),
            improvedSample: String(parsed.improvedSample || sampleStrongAnswer),
          };
        }
      }
    } catch {
      // Fallback to concept-rubric evaluator
    }
  }

  // Deterministic concept & reasoning depth rubric fallback
  const lower = cleanAnswer.toLowerCase();
  const matched = expectedConcepts.filter((c) => lower.includes(c.toLowerCase()));
  const missed = expectedConcepts.filter((c) => !lower.includes(c.toLowerCase()));

  const wordCount = cleanAnswer.split(/\s+/).filter(Boolean).length;
  const conceptRatio = expectedConcepts.length > 0 ? matched.length / expectedConcepts.length : 0.5;
  const depthBonus = wordCount >= 35 ? 25 : wordCount >= 18 ? 15 : 5;
  const reasoningBonus = /because|so that|therefore|trade-?off|prevent|instead/i.test(cleanAnswer) ? 10 : 0;
  const scorePct = Math.max(15, Math.min(98, Math.round(conceptRatio * 65 + depthBonus + reasoningBonus)));

  return {
    usedGemini: false,
    scorePct,
    strengths:
      matched.length > 0
        ? [`Covered key concepts: ${matched.slice(0, 4).join(', ')}`]
        : ['Attempted structured reasoning—add concrete technical terms to sharpen precision.'],
    missedConcepts: missed.slice(0, 3),
    feedback:
      scorePct >= 75
        ? 'Strong, structured answer addressing core mechanisms and trade-offs clearly.'
        : 'Good start! Anchor your explanation with concrete mechanisms, edge cases, and why-it-matters trade-offs.',
    improvedSample: sampleStrongAnswer,
  };
}

export async function generateGeminiCustomRoadmap(roleInput, apiKey = '') {
  const effectiveKey = apiKey || process.env.GEMINI_API_KEY || '';
  if (!effectiveKey) return null;

  try {
    const prompt = `Create a structured 4-module career roadmap for the tech role "${roleInput}".
Return STRICT JSON ONLY (no markdown fences) with this exact shape:
{
  "roleTitle": "${roleInput}",
  "overview": string (1-2 crisp sentences),
  "requiredSkills": string[] (6-7 concrete skills),
  "modules": [
    {
      "title": "Module 1: ...",
      "description": string,
      "topics": string[] (4 concrete topics),
      "keyTakeaways": string[] (2 concise takeaways),
      "cheatSheet": string[] (2 concise rules/patterns),
      "commonPitfalls": string[] (2 pitfalls)
    }
  ],
  "projects": [
    {
      "title": string,
      "level": "Beginner-Intermediate" | "Intermediate" | "Capstone",
      "skills": string[] (3 skills),
      "description": string
    }
  ]
}`;
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(effectiveKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!parsed || !Array.isArray(parsed.modules) || parsed.modules.length < 4) return null;
    return parsed;
  } catch {
    return null;
  }
}
