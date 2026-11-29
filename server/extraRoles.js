function makeQ(id, topic, question, options, correctIndex, explanation) {
  return { id, topic, question, options, correctIndex, explanation };
}

function makeStack(name, recommended, marketVerdict, summary, bestFor) {
  return { name, recommended, marketVerdict, summary, bestFor };
}

export const STACK_ADVISORY_BY_ROLE = {
  'ai/ml engineer': {
    guidanceNote:
      'Pick ONE deep-learning framework first (PyTorch dominates jobs and LLM tooling)—do not split time across PyTorch, TensorFlow, and JAX simultaneously.',
    options: [
      makeStack(
        'PyTorch + Python + FastAPI/RAG',
        true,
        'Best Job-Market Fit (~75%+ AI/LLM roles)',
        'Standard across Hugging Face, LLM fine-tuning, research, and modern startups.',
        'ML Engineering, GenAI/RAG & Applied AI roles'
      ),
      makeStack(
        'TensorFlow / Keras',
        false,
        'Legacy Enterprise & Edge TFLite',
        'Still seen in older enterprise pipelines and mobile TFLite deployments.',
        'Companies maintaining existing TF codebases'
      ),
    ],
  },
  'full stack developer': {
    guidanceNote:
      'Focus on ONE frontend + ONE backend language stack until you ship 2–3 production apps.',
    options: [
      makeStack(
        'React + TypeScript + Node.js + PostgreSQL',
        true,
        'Best Job-Market Fit (Highest Startup & Product Hiring)',
        'One language (TS/JS) end-to-end with massive ecosystem and remote/startup demand.',
        'Product startups, SaaS, and general SWE hiring'
      ),
      makeStack(
        'Next.js Full-Stack + Prisma + Postgres',
        false,
        'Fastest Solo/SaaS Shipping',
        'Great React meta-framework combining SSR, API routes, and rapid deployment.',
        'Modern web apps, SEO-heavy products & indie builders'
      ),
      makeStack(
        'React + Java (Spring Boot) + SQL',
        false,
        'Strong MNC & Banking Enterprise Demand',
        'Heavier boilerplate, but widely used in large fintech/enterprise backend teams.',
        'Large enterprise & campus MNC placements'
      ),
    ],
  },
  'data scientist': {
    guidanceNote:
      'Choose Python over R unless targeting specialized academic biostatistics—Python covers analytics, ML, and production seamlessly.',
    options: [
      makeStack(
        'Python + SQL + Pandas + Scikit-Learn',
        true,
        'Best Job-Market Fit (90%+ Industry DS Roles)',
        'Unifies SQL querying, statistical experimentation, and ML modeling in one stack.',
        'Tech companies, fintech, e-commerce & product DS'
      ),
      makeStack(
        'R + Tidyverse + BI Dashboards',
        false,
        'Niche Academic & Pharma/Biostats',
        'Strong statistical packages, but narrower engineering integration.',
        'Bioinformatics, academic research & pure statistics'
      ),
    ],
  },
  'cloud & devops engineer': {
    guidanceNote:
      'Learn ONE major cloud provider deeply (AWS has the largest job share) alongside Docker, Terraform, and Kubernetes—cloud concepts transfer easily afterward.',
    options: [
      makeStack(
        'AWS + Docker + Kubernetes + Terraform',
        true,
        'Best Job-Market Fit (#1 Cloud Market Share)',
        'AWS leads global cloud market share while Terraform + K8s remain vendor-neutral.',
        'DevOps, Cloud Infrastructure & SRE roles'
      ),
      makeStack(
        'Azure + GitHub Actions + Terraform',
        false,
        'Strong Microsoft Enterprise Fit',
        'Popular in enterprises heavily invested in Active Directory and .NET.',
        'Enterprise IT & Microsoft-partner companies'
      ),
      makeStack(
        'GCP + Cloud Run + GKE',
        false,
        'Great Developer UX & Data/AI Infra',
        'Cleanest Kubernetes (GKE) and BigQuery/Vertex AI integration.',
        'Data-heavy & AI-native startups'
      ),
    ],
  },
};

export const EXTRA_ROLE_TEMPLATES = {
  'frontend developer': {
    roleTitle: 'Frontend Developer',
    category: 'Software & Web',
    keywords: ['frontend', 'front-end', 'react developer', 'ui developer', 'web designer'],
    overview:
      'Craft fast, accessible, interactive user interfaces using modern TypeScript, component architectures, state management, and web performance optimization.',
    timelineWeeks: 10,
    requiredSkills: ['HTML & Accessibility (a11y)', 'Modern CSS & Tailwind', 'JavaScript & DOM', 'TypeScript', 'React', 'Testing & Web Performance'],
    stackAdvisory: {
      guidanceNote:
        'You do NOT need React, Angular, and Vue together—master ONE framework deeply (React leads the job market by a wide margin).',
      options: [
        makeStack('React + TypeScript + Tailwind CSS', true, 'Best Job-Market Fit (~65%+ Frontend Listings)', 'Largest ecosystem, job volume, and easy transition to Next.js or React Native.', 'Product startups, big tech & remote roles'),
        makeStack('Next.js (React Meta-Framework)', false, 'High Demand for SSR & Full-Frontend', 'Builds directly on React with routing, SSR, and image optimization.', 'SEO, e-commerce & modern SaaS UIs'),
        makeStack('Angular (TypeScript)', false, 'Enterprise & Banking Teams', 'Opinionated framework common in large corporate portals.', 'Enterprise & legacy corporate teams'),
      ],
    },
    projects: [
      { title: 'Accessible Design System & Component Library', level: 'Beginner-Intermediate', skills: ['HTML', 'Tailwind', 'TypeScript'], description: 'Build reusable keyboard-accessible modals, tabs, and form controls with WCAG contrast compliance.' },
      { title: 'Interactive Analytics Dashboard', level: 'Intermediate', skills: ['React', 'TypeScript', 'Data Viz'], description: 'Responsive multi-filter dashboard with URL query state sync, skeleton loading, and virtualization.' },
      { title: 'Collaborative Rich-Text / Kanban Web App', level: 'Capstone', skills: ['React', 'Testing', 'Web Performance'], description: 'Drag-and-drop workspace scoring 95+ Lighthouse performance with unit & Playwright E2E tests.' },
    ],
    modules: [
      {
        id: 'fe-m1',
        title: 'Module 1: Semantic HTML, Accessibility & Modern CSS',
        weeks: 'Weeks 1–2',
        passPercentage: 70,
        description: 'Build responsive layouts with Flexbox/Grid and ensure keyboard & screen-reader accessibility.',
        topics: ['Semantic Landmarks & ARIA', 'CSS Grid & Flexbox', 'Responsive Design', 'Color Contrast & Focus Management'],
        summaryNotes: {
          keyTakeaways: ['Prefer native `<button>`, `<a href>`, and `<label>` over clickable `<div>` elements.', 'Always preserve visible keyboard `:focus-visible` outlines for accessibility.'],
          cheatSheet: ['Grid = 2D page tracks; Flexbox = 1D alignment along main/cross axes.'],
          commonPitfalls: ['Removing focus outlines (`outline: none`) without providing a clear replacement.'],
        },
        questions: [
          makeQ('fe-m1-q1', 'Accessibility', 'Why should interactive actions use `<button>` rather than `<div onClick={...}>`?', ['Buttons provide built-in keyboard Enter/Space activation, focusability, and screen-reader role semantics.', 'Divs cannot have CSS classes.', 'Buttons load images faster.', 'HTML forbids onClick on divs.'], 0, 'Native semantic controls handle keyboard navigation and assistive tech automatically.'),
          makeQ('fe-m1-q2', 'CSS Layout', 'When is CSS Grid preferable over Flexbox?', ['When controlling both rows and columns simultaneously in a 2D layout.', 'Only for bold text.', 'When styling inline links.', 'Grid replaces JavaScript.'], 0, 'Grid excels at two-dimensional layouts; Flexbox excels at single-axis alignment.'),
          makeQ('fe-m1-q3', 'Forms', 'How do you link a `<label>` to an `<input>` for screen readers and click-to-focus?', ['Match `<label htmlFor="id">` with `<input id="id">` (or wrap the input inside label).', 'Use the same placeholder text.', 'Put them in separate forms.', 'Add a CSS z-index.'], 0, 'Explicit `for`/`id` association makes form inputs accessible and easier to tap.'),
          makeQ('fe-m1-q4', 'UX', 'What is the consequence of setting `outline: none` on buttons without an alternative focus style?', ['Keyboard-only users cannot see which element currently has focus.', 'The page stops scrolling.', 'React state resets.', 'APIs return 404.'], 0, 'Visible focus indicators are essential for keyboard accessibility (WCAG).'),
        ],
      },
      {
        id: 'fe-m2',
        title: 'Module 2: JavaScript Internals & TypeScript UI Safety',
        weeks: 'Weeks 3–5',
        passPercentage: 70,
        description: 'Master closures, async fetch flows, TypeScript props/unions, and browser storage.',
        topics: ['Closures & Event Delegation', 'Async/Await & Race Conditions', 'TypeScript Generics & Unions', 'Browser DOM & History API'],
        summaryNotes: {
          keyTakeaways: ['Model async UI state with discriminated unions (`idle | loading | success | error`) to prevent impossible states.'],
          cheatSheet: ['Debounce search inputs (~250–300ms) to reduce redundant API requests.'],
          commonPitfalls: ['Forgetting error and empty states when fetching remote JSON.'],
        },
        questions: [
          makeQ('fe-m2-q1', 'TypeScript', 'Why use a discriminated union `{ status: "loading" } | { status: "error"; message: string } | { status: "success"; data: User[] }`?', ['Prevents impossible UI states like `loading: true` and `error` both active simultaneously.', 'Compiles CSS faster.', 'Replaces React hooks.', 'Automatically caches images.'], 0, 'Discriminated unions enforce mutually exclusive state invariants at compile time.'),
          makeQ('fe-m2-q2', 'Performance', 'What does debouncing a search input achieve?', ['Waits until the user pauses typing for X ms before firing the API call.', 'Runs the API call twice per keystroke.', 'Deletes localStorage.', 'Disables form submission.'], 0, 'Debouncing cuts unnecessary network chatter and race conditions.'),
          makeQ('fe-m2-q3', 'DOM', 'What is event delegation in the browser DOM?', ['Attaching one listener on a parent element to handle events bubbling up from many child elements.', 'Sending events to the backend server.', 'Disabling click events.', 'Creating one global variable per button.'], 0, 'Bubbling lets one parent listener handle dynamic child elements efficiently.'),
          makeQ('fe-m2-q4', 'Async', 'How do you cancel an outdated fetch request when a user types a new filter quickly?', ['Pass an `AbortController.signal` to `fetch()` and call `controller.abort()` on cleanup.', 'Call `window.reload()`.', 'Use `var` instead of `const`.', 'Disable Wi-Fi.'], 0, 'AbortController cleanly aborts in-flight requests to avoid stale updates.'),
        ],
      },
      {
        id: 'fe-m3',
        title: 'Module 3: React Architecture, Hooks & State Patterns',
        weeks: 'Weeks 6–8',
        passPercentage: 70,
        description: 'Design maintainable React component trees, custom hooks, forms, and URL-driven state.',
        topics: ['Component Composition', 'Custom Hooks', 'Controlled vs Uncontrolled Forms', 'Context & Server-State Caching'],
        summaryNotes: {
          keyTakeaways: ['Keep state as close as possible to where it is used; lift up only when siblings must share it.', 'Use URL search params for shareable filters/tabs.'],
          cheatSheet: ['Derive computed values during render rather than syncing redundant `useState` via `useEffect`.'],
          commonPitfalls: ['Overusing global Context for high-frequency state, triggering wide re-renders.'],
        },
        questions: [
          makeQ('fe-m3-q1', 'React State', 'Where should shareable table filters and pagination page numbers ideally live?', ['In URL query parameters (`?page=2&sort=asc`) so links are bookmarkable and Back works.', 'Only inside `sessionStorage`.', 'In `window.alert`.', 'Hardcoded in CSS.'], 0, 'URL state survives refresh and allows sharing exact views.'),
          makeQ('fe-m3-q2', 'Re-renders', 'What happens when a React Context value object is recreated inline (`value={{ user, setUser }}`) on every parent render?', ['Every consumer of that Context re-renders even if `user` did not change.', 'React crashes.', 'Context becomes read-only.', 'TypeScript errors occur.'], 0, 'New object references notify all consumers unless memoized or split.'),
          makeQ('fe-m3-q3', 'Custom Hooks', 'When should you extract logic into a custom React hook (`use...`)?', ['When stateful hook logic is reused across components or clarifies complex component behavior.', 'Whenever you write plain math functions.', 'Only for CSS animations.', 'Never in TypeScript.'], 0, 'Plain pure functions stay normal utilities; reusable hook compositions become custom hooks.'),
          makeQ('fe-m3-q4', 'Lists', 'Which prop helps React reconcile reordered list items without losing input focus or state?', ['A stable unique `key` ID from the data item.', 'Array index `i`.', '`Math.random()`.', '`className`.'], 0, 'Random keys remount every render; index keys break on reorder/insert.'),
        ],
      },
      {
        id: 'fe-m4',
        title: 'Module 4: Web Performance, Core Web Vitals & Testing',
        weeks: 'Weeks 9–10',
        passPercentage: 75,
        description: 'Optimize Core Web Vitals (LCP, INP, CLS), code-splitting, and automated UI testing.',
        topics: ['Core Web Vitals (LCP, CLS, INP)', 'Lazy Loading & Code Splitting', 'React Testing Library', 'End-to-End Testing (Playwright)'],
        summaryNotes: {
          keyTakeaways: ['Prevent Cumulative Layout Shift (CLS) by giving images/skeletons explicit dimensions.', 'Split heavy routes/charts with `React.lazy` so initial bundle stays fast.'],
          cheatSheet: ['LCP = Largest Contentful Paint (< 2.5s); CLS = Layout Shift (< 0.1); INP = Interaction responsiveness (< 200ms).'],
          commonPitfalls: ['Testing internal component state names instead of user-visible roles/text.'],
        },
        questions: [
          makeQ('fe-m4-q1', 'Web Vitals', 'How do you eliminate Cumulative Layout Shift (CLS) caused by loading images?', ['Specify explicit `width`/`height` or CSS `aspect-ratio` so space is reserved before load.', 'Remove all CSS files.', 'Use larger JPEG files.', 'Disable caching.'], 0, 'Reserved layout boxes stop surrounding text from jumping once images arrive.'),
          makeQ('fe-m4-q2', 'Bundling', 'What does route-level code splitting (`React.lazy` / dynamic `import()`) improve?', ['Initial JavaScript bundle size and Time-to-Interactive for the first page load.', 'SQL query speed.', 'Password hashing.', 'DNS lookup time.'], 0, 'Users only download code needed for the active view first.'),
          makeQ('fe-m4-q3', 'UI Testing', 'In React Testing Library, why prefer `getByRole("button", { name: /submit/i })` over `querySelector(".btn-primary")`?', ['Verifies both accessible semantics and visible UI behavior rather than brittle CSS class names.', 'CSS selectors cannot match buttons.', 'getByRole skips assertions.', 'It runs on the database.'], 0, 'Role-based queries test how real users and screen readers interact with the app.'),
          makeQ('fe-m4-q4', 'Caching', 'Why set long `Cache-Control: immutable` headers on hashed Vite JS/CSS assets (`index-abc123.js`)?', ['Browsers cache static bundles indefinitely while new deploys get new content hashes.', 'It disables HTTPS.', 'It prevents CSS animations.', 'It deletes cookies.'], 0, 'Content-hashed filenames allow aggressive caching without stale updates.'),
        ],
      },
    ],
  },

  'backend engineer': {
    roleTitle: 'Backend Engineer',
    category: 'Software & Web',
    keywords: ['backend', 'back-end', 'api developer', 'server', 'microservices', 'java spring', 'node backend'],
    overview:
      'Architect reliable, secure, high-throughput APIs, relational data models, caching layers, async queues, and scalable distributed backend services.',
    timelineWeeks: 12,
    requiredSkills: ['Server Language (Node/Python/Java/Go)', 'REST & API Contracts', 'SQL & Database Indexing', 'Caching (Redis) & Queues', 'Authentication & Security', 'System Design & Observability'],
    stackAdvisory: {
      guidanceNote:
        'Pick ONE backend language/framework to master deeply—database, HTTP, caching, and distributed concepts apply across every language.',
      options: [
        makeStack('Node.js (TypeScript) + Express/NestJS + PostgreSQL', true, 'Best All-Round Speed & Startup/Full-Stack Fit', 'Fast iteration, strong typing with TS, and seamless overlap with React teams.', 'Startups, SaaS & product engineering'),
        makeStack('Java + Spring Boot + PostgreSQL', false, 'Top Enterprise & MNC Campus Hiring', 'Industry standard for banking, fintech, and large-scale enterprise backends.', 'Large MNCs, fintech & enterprise systems'),
        makeStack('Python + FastAPI + PostgreSQL', false, 'Best for AI-Heavy & Data Backends', 'Clean async syntax, automatic OpenAPI docs, and native ML library access.', 'AI-integrated products & data APIs'),
        makeStack('Go + Gin/Chi + Postgres', false, 'High-Throughput Cloud & Infra', 'Low memory footprint and simple concurrency for platform/infra teams.', 'Cloud infra, microservices & DevOps tooling'),
      ],
    },
    projects: [
      { title: 'Rate-Limited URL Shortener & Analytics API', level: 'Beginner-Intermediate', skills: ['REST API', 'SQL', 'Caching'], description: 'High-read redirect service with collision-free short codes, Redis caching, and sliding-window rate limiting.' },
      { title: 'Idempotent Order & Payment Webhook Service', level: 'Intermediate', skills: ['Transactions', 'Queues', 'Security'], description: 'ACID order state machine with idempotency keys, background retry workers, and HMAC webhook verification.' },
      { title: 'Multi-Tenant RBAC Notification Platform', level: 'Capstone', skills: ['PostgreSQL', 'Queues', 'Observability'], description: 'Role-based API gateway with dead-letter queues, structured logs, and load-tested p95 latency.' },
    ],
    modules: [
      {
        id: 'be-m1',
        title: 'Module 1: HTTP, RESTful APIs & Input Validation',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Design clean REST endpoints, status codes, pagination, rate limiting, and schema validation.',
        topics: ['REST Semantics & Idempotency', 'Cursor vs Offset Pagination', 'Schema Validation', 'Rate Limiting'],
        summaryNotes: {
          keyTakeaways: ['PUT and DELETE should be idempotent; POST payments/orders should support an `Idempotency-Key` header.', 'Prefer cursor-based pagination for large live feeds to avoid offset drift and slow scans.'],
          cheatSheet: ['400 Bad Request, 401 Unauthenticated, 403 Forbidden, 409 Conflict, 429 Too Many Requests.'],
          commonPitfalls: ['Returning 200 OK with `{ error: "..." }` instead of proper HTTP status codes.'],
        },
        questions: [
          makeQ('be-m1-q1', 'Idempotency', 'Why add an `Idempotency-Key` header on payment `POST /charges` endpoints?', ['Safely handles client network retries without charging the user twice.', 'Encrypts the database automatically.', 'Increases page CSS speed.', 'Bypasses authentication.'], 0, 'Idempotency keys let the server return the original result on duplicate retries.'),
          makeQ('be-m1-q2', 'Pagination', 'Why is cursor-based pagination preferred over `OFFSET 100000` on massive tables?', ['`OFFSET` still scans and discards 100k rows; indexed cursor `WHERE id > last_id` jumps directly.', 'SQL forbids `OFFSET`.', 'Cursor pagination removes primary keys.', 'Offset only works on strings.'], 0, 'Keyset/cursor pagination stays O(log N) regardless of page depth.'),
          makeQ('be-m1-q3', 'Status Codes', 'Which HTTP status code should a rate limiter return when a client exceeds allowed requests per minute?', ['429 Too Many Requests', '201 Created', '301 Moved Permanently', '418 OK'], 0, '429 signals rate throttling, ideally paired with a `Retry-After` header.'),
          makeQ('be-m1-q4', 'Validation', 'Why enforce max payload limits and strict schema validation at API boundaries?', ['Protects against malformed state, memory exhaustion, and mass-assignment vulnerabilities.', 'Slows down attackers by removing HTTPS.', 'Replaces database constraints.', 'Prevents JSON parsing.'], 0, 'Boundary validation prevents bad data and DoS payloads from entering business logic.'),
        ],
      },
      {
        id: 'be-m2',
        title: 'Module 2: Relational Databases, Indexing & Transactions',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Master SQL modeling, B-tree indexes, EXPLAIN plans, ACID transactions, and N+1 query elimination.',
        topics: ['Normalization & Foreign Keys', 'Composite B-Tree Indexes', 'ACID Transactions & Locking', 'Solving N+1 Queries'],
        summaryNotes: {
          keyTakeaways: ['In composite index `(tenant_id, created_at)`, equality columns go first and range/sort columns go second.', 'Wrap multi-step balance/inventory updates in a single database transaction.'],
          cheatSheet: ['ACID = Atomicity, Consistency, Isolation, Durability.'],
          commonPitfalls: ['Indexing every column blindly (slows writes) or running queries inside a `for` loop (N+1).'],
        },
        questions: [
          makeQ('be-m2-q1', 'Indexing', 'You query `WHERE user_id = ? AND created_at >= ? ORDER BY created_at DESC`. Which composite index order is optimal?', ['`(user_id, created_at)` (equality column first, range/sort column second).', '`(created_at, user_id)`', 'Index on `body_text` only.', 'No index needed.'], 0, 'B-tree indexes narrow by exact `user_id` first, then scan ordered `created_at` range.'),
          makeQ('be-m2-q2', 'Transactions', 'Two concurrent requests read balance $100 and each tries to withdraw $80. What prevents negative balance?', ['Database transaction with row-level lock (`SELECT ... FOR UPDATE`) or atomic conditional `UPDATE ... WHERE balance >= 80`.', 'Checking `if (balance >= 80)` only in Node memory.', 'Adding CSS `disabled`.', 'Using `GET` instead of `POST`.'], 0, 'Atomic DB updates or row locks prevent TOCTOU race conditions.'),
          makeQ('be-m2-q3', 'N+1 Problem', 'Fetching 50 orders and then running 1 SQL query per order inside a loop to get its customer is called:', ['The N+1 query problem — fix with a JOIN or `WHERE id IN (...)` batch query.', 'Horizontal sharding.', 'Consistent hashing.', 'Blue-green deployment.'], 0, 'Batching or JOINing reduces 51 round-trips down to 1–2.'),
          makeQ('be-m2-q4', 'Query Tuning', 'Which SQL command shows whether PostgreSQL/SQLite uses an Index Scan or Full Table Scan?', ['`EXPLAIN` / `EXPLAIN ANALYZE`', '`TRUNCATE TABLE`', '`VACUUM FULL`', '`ALTER USER`'], 0, 'EXPLAIN reveals the query planner’s actual scan strategy and cost.'),
        ],
      },
      {
        id: 'be-m3',
        title: 'Module 3: Caching, Message Queues & Async Workers',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Scale read/write paths using Redis cache-aside patterns, TTLs, and background job queues.',
        topics: ['Cache-Aside & Write-Through', 'Cache Stampede & TTL Jitter', 'Background Job Queues', 'Dead-Letter Queues & Retries'],
        summaryNotes: {
          keyTakeaways: ['Offload slow tasks (emails, PDF generation, webhooks) to async worker queues so HTTP handlers respond fast.', 'Always configure exponential backoff + max retries + a Dead-Letter Queue (DLQ).'],
          cheatSheet: ['Cache-Aside: check cache -> on miss read DB -> populate cache with TTL -> return.'],
          commonPitfalls: ['Retrying failing jobs infinitely in a tight loop without backoff.'],
        },
        questions: [
          makeQ('be-m3-q1', 'Async Jobs', 'Why move PDF generation and welcome emails out of the `POST /signup` HTTP handler into a job queue?', ['Keeps API response latency low and allows safe retries if the email provider temporarily fails.', 'HTTP cannot send JSON otherwise.', 'Queues delete SQL databases.', 'Workers bypass RAM limits.'], 0, 'Decoupling slow I/O improves user latency and fault tolerance.'),
          makeQ('be-m3-q2', 'Caching', 'Adding small random jitter to cache TTL expirations prevents:', ['Cache stampede (thundering herd) where thousands of keys expire simultaneously and slam the DB.', 'SQL injection.', 'TLS expiration.', 'Syntax errors.'], 0, 'Jitter spreads cache refreshes smoothly over time.'),
          makeQ('be-m3-q3', 'Reliability', 'What is the role of a Dead-Letter Queue (DLQ)?', ['Isolates messages that repeatedly fail after max retries so operators can inspect and replay them without blocking healthy jobs.', 'Deletes user accounts.', 'Stores CSS stylesheets.', 'Compresses logs.'], 0, 'DLQs prevent poison-pill jobs from clogging worker queues.'),
          makeQ('be-m3-q4', 'Retries', 'When retrying calls to an overloaded downstream API, why use exponential backoff + jitter?', ['Prevents synchronized retry storms from hammering a recovering service.', 'Makes failures silent.', 'Disables TCP.', 'Doubles database size.'], 0, 'Backoff gives downstream dependencies breathing room to recover.'),
        ],
      },
      {
        id: 'be-m4',
        title: 'Module 4: Security, Observability & System Design',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Harden authentication, secrets, structured logging, metrics, and horizontal scaling.',
        topics: ['JWT vs Session Tokens', 'RBAC & Authorization Checks', 'Correlation IDs & Structured Logs', 'Load Balancing & Graceful Shutdown'],
        summaryNotes: {
          keyTakeaways: ['Always verify resource ownership (`WHERE id = ? AND owner_id = ?`) to prevent IDOR vulnerabilities.', 'Handle `SIGTERM` gracefully by closing HTTP listeners and draining DB pools.'],
          cheatSheet: ['Stateless backend instances scale horizontally behind a load balancer when session state lives in DB/Redis.'],
          commonPitfalls: ['Storing unrevokable multi-year JWTs without rotation or checking object ownership.'],
        },
        questions: [
          makeQ('be-m4-q1', 'Authorization', 'A user changes `/api/invoices/102` to `/api/invoices/103` and sees someone else’s invoice. What vulnerability is this?', ['IDOR / Broken Object Level Authorization (BOLA).', 'Cross-Site Styling.', 'Buffer Overflow.', 'DNS Spoofing.'], 0, 'Endpoints must always verify the authenticated caller owns or is permitted to access the requested record.'),
          makeQ('be-m4-q2', 'Observability', 'Why attach a unique `requestId` / correlation ID to every log line across a request?', ['Lets engineers trace all logs and errors belonging to one user request across services.', 'Compresses JSON.', 'Replaces unit tests.', 'Encrypts passwords.'], 0, 'Correlation IDs make debugging concurrent production traffic vastly faster.'),
          makeQ('be-m4-q3', 'Scaling', 'What makes a backend service "stateless" so it can scale horizontally across 10 servers?', ['No user session or critical state lives only in local process memory; shared state lives in DB/Redis.', 'It has no endpoints.', 'It uses only HTML.', 'It runs without a port.'], 0, 'Any instance behind a load balancer can serve any request seamlessly.'),
          makeQ('be-m4-q4', 'Operations', 'What should a backend server do when receiving `SIGTERM` during a rolling deploy?', ['Stop accepting new connections, finish in-flight requests, close DB connections cleanly, and exit.', 'Kill all active requests immediately.', 'Wipe the database.', 'Ignore the signal forever.'], 0, 'Graceful shutdown prevents dropped user requests and half-written transactions.'),
        ],
      },
    ],
  },

  'mobile app developer': {
    roleTitle: 'Mobile App Developer',
    category: 'Mobile & Cross-Platform',
    keywords: ['mobile', 'android', 'ios', 'react native', 'flutter', 'kotlin', 'swift', 'app developer'],
    overview:
      'Build responsive, offline-capable iOS and Android applications with smooth 60fps navigation, native device capabilities, secure local storage, and store deployment.',
    timelineWeeks: 12,
    requiredSkills: ['Cross-Platform or Native UI', 'Navigation & State Management', 'REST/GraphQL & Offline Caching', 'Native APIs (Camera, Push, Auth)', 'Performance & Memory Profiling', 'App Store & Play Store Release'],
    stackAdvisory: {
      guidanceNote:
        'You do NOT need React Native, Flutter, AND Native Kotlin/Swift—pick ONE path! For most students and freshers, React Native offers the best job-market ROI.',
      options: [
        makeStack(
          'React Native (TypeScript + Expo)',
          true,
          'Recommended · Best Job-Market Fit & Career Versatility',
          'Shares TypeScript & React skills with web engineering—meaning you qualify for both Mobile AND Frontend/Full-Stack roles while shipping iOS & Android from one codebase.',
          'Startups, product companies & maximizing job eligibility'
        ),
        makeStack(
          'Flutter (Dart)',
          false,
          'Strong Cross-Platform UI Alternative',
          'Delivers ultra-consistent custom 60fps UI and fast prototyping, popular in agencies and consumer startups—though Dart is rarely used outside Flutter.',
          'UI-heavy consumer apps & freelance/agency mobile work'
        ),
        makeStack(
          'Native Android (Kotlin) or Native iOS (Swift)',
          false,
          'Specialist / Big-Tech Dedicated Teams',
          'Maximum native OS performance and deep hardware/AR/wearable APIs, but requires separate codebases for Android vs iOS.',
          'Targeting dedicated Android/iOS roles at large enterprises'
        ),
      ],
    },
    projects: [
      { title: 'Offline-First Habit & Expense Tracker', level: 'Beginner-Intermediate', skills: ['Mobile UI', 'Local Storage', 'State'], description: 'Cross-platform app with local SQLite/AsyncStorage persistence, dark mode, and animated charts.' },
      { title: 'Location & Camera Field Notes App', level: 'Intermediate', skills: ['Native Permissions', 'REST APIs', 'Media'], description: 'Capture photos with GPS tags, queue uploads offline, and sync automatically when online.' },
      { title: 'Real-Time Ride/Delivery Tracker', level: 'Capstone', skills: ['Push Notifications', 'Maps', 'CI/CD (EAS/Fastlane)'], description: 'Live WebSocket tracking, secure biometric login, and automated TestFlight / Play Internal build.' },
    ],
    modules: [
      {
        id: 'mob-m1',
        title: 'Module 1: Mobile Layouts, Components & Navigation',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Build adaptive mobile screens handling safe areas, keyboards, stack/tab navigation, and touch ergonomics.',
        topics: ['Flexbox Mobile Layouts & Safe Areas', 'Stack, Tab & Drawer Navigation', 'Keyboard Avoiding & Forms', 'Platform UI Guidelines'],
        summaryNotes: {
          keyTakeaways: ['Always respect SafeAreaView / window insets so notches and home bars never overlap buttons.', 'Use `FlatList` / `ListView.builder` (virtualized lists) instead of `ScrollView` for long lists.'],
          cheatSheet: ['Minimum touch target size: 44x44pt (iOS) / 48x48dp (Android).'],
          commonPitfalls: ['Rendering 500 items inside a plain `ScrollView`, causing out-of-memory crashes.'],
        },
        questions: [
          makeQ('mob-m1-q1', 'Performance', 'Why use a virtualized list (`FlatList` / `RecyclerView`) instead of mapping 500 cards inside a `ScrollView`?', ['Virtualized lists only mount items near the viewport, saving massive RAM and maintaining 60fps scroll.', 'ScrollView does not support images.', 'FlatList requires no keys.', 'ScrollView only works on iOS.'], 0, 'Windowed rendering prevents memory spikes and frame drops on long feeds.'),
          makeQ('mob-m1-q2', 'UI Ergonomics', 'What does `SafeAreaView` / WindowInsets solve on modern smartphones?', ['Prevents UI from clipping under camera notches, dynamic islands, and bottom gesture bars.', 'Encrypts SQLite databases.', 'Increases battery life by 50%.', 'Translates text automatically.'], 0, 'Safe areas keep interactive headers and bottom bars unobstructed across device shapes.'),
          makeQ('mob-m1-q3', 'Navigation', 'In mobile apps, what is the difference between Stack Navigation and Tab Navigation?', ['Stack pushes/pops drill-down screens with back history; Tabs switch between top-level app sections.', 'Tabs cannot contain stacks.', 'Stack only works offline.', 'They are identical.'], 0, 'Apps typically nest Stack navigators inside top-level bottom Tabs.'),
          makeQ('mob-m1-q4', 'Touch UX', 'What is the recommended minimum tappable target size for mobile buttons?', ['~44–48 dp/pt so fingers can tap comfortably without mis-clicks.', '10x10 px.', '200x200 px.', '2 px.'], 0, 'Human-factor guidelines recommend ~44–48dp minimum hit targets.'),
        ],
      },
      {
        id: 'mob-m2',
        title: 'Module 2: Networking, Offline-First Storage & Auth',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Persist tokens securely in Keychain/Keystore, cache API data offline, and handle flaky mobile networks.',
        topics: ['Secure Storage (Keychain/Keystore)', 'Offline Caching & Sync Queues', 'Optimistic UI & Retries', 'Deep Linking'],
        summaryNotes: {
          keyTakeaways: ['Store auth tokens in encrypted Keychain/Keystore (`SecureStore`), NEVER plain `AsyncStorage` or `SharedPreferences`.', 'Mobile networks drop constantly (elevators, subways)—cache read data locally and show clear retry states.'],
          cheatSheet: ['Deep links (`myapp://item/42` or Universal Links) route users directly into specific app screens.'],
          commonPitfalls: ['Assuming Wi-Fi speed and forgetting offline/slow-3G edge cases.'],
        },
        questions: [
          makeQ('mob-m2-q1', 'Mobile Security', 'Where should JWT refresh tokens or sensitive credentials be stored on a mobile device?', ['OS-encrypted storage (iOS Keychain / Android Keystore via SecureStore).', 'Plaintext `AsyncStorage` / `localStorage`.', 'Inside component props.', 'In public GitHub README.'], 0, 'Keychain/Keystore encrypts secrets using hardware-backed OS keys.'),
          makeQ('mob-m2-q2', 'Offline UX', 'What makes an app feel responsive even on unstable cellular connections?', ['Showing cached local data immediately while revalidating in the background (stale-while-revalidate).', 'Blocking the entire app with a fullscreen error immediately.', 'Deleting local data on disconnect.', 'Disabling scrolling.'], 0, 'Local cache + background sync delivers instant startup and resilience.'),
          makeQ('mob-m2-q3', 'Navigation', 'What enables tapping an email link or push notification to open a specific screen inside your mobile app?', ['Deep Linking / Universal Links & App Links.', 'CSS Grid.', 'Hot Reload.', 'SQLite triggers.'], 0, 'Deep links map URLs/URI schemes directly to in-app navigation routes.'),
          makeQ('mob-m2-q4', 'Sync', 'When queueing offline user writes to sync later, what prevents duplicate submissions when connectivity returns?', ['Client-generated UUIDs / idempotency keys per queued mutation.', 'Clearing the queue before sending.', 'Sending 10 parallel requests.', 'Using random colors.'], 0, 'Unique mutation IDs allow the backend to deduplicate retries safely.'),
        ],
      },
      {
        id: 'mob-m3',
        title: 'Module 3: Native Capabilities, Animations & Performance',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Integrate permissions, camera, push notifications, and smooth UI-thread animations without jank.',
        topics: ['Runtime Permissions UX', 'Push Notifications (FCM/APNs)', 'UI-Thread Animations', 'Image Caching & Bundle Size'],
        summaryNotes: {
          keyTakeaways: ['Explain WHY you need Camera/Location permission before triggering the OS prompt—denied prompts require Settings navigation.', 'Run animations on the native UI thread rather than spamming JS bridge frames.'],
          cheatSheet: ['60fps = 16.6ms budget per frame; heavy synchronous JSON parsing on main thread causes visible stutter.'],
          commonPitfalls: ['Requesting 5 permissions immediately on app launch before the user sees any value.'],
        },
        questions: [
          makeQ('mob-m3-q1', 'Permissions', 'When should a mobile app request Camera or Location permissions?', ['Just-in-time when the user taps the feature that needs it, with a brief explanation.', 'All 6 permissions on the very first splash screen.', 'Never—read hardware without permission.', 'Inside the backend server.'], 0, 'Contextual permission requests dramatically improve user grant rates.'),
          makeQ('mob-m3-q2', 'Performance', 'To maintain smooth 60fps scrolling and animations, roughly how much time does each frame have to render?', ['~16.6 milliseconds.', '500 milliseconds.', '2 seconds.', '1 microsecond.'], 0, '1000ms / 60fps ≈ 16.6ms per frame.'),
          makeQ('mob-m3-q3', 'Push Notifications', 'Which services deliver remote push notifications when the app is closed on Android and iOS?', ['FCM (Firebase Cloud Messaging) and APNs (Apple Push Notification service).', 'HTML `<marquee>`.', 'Local SQLite.', 'CSS media queries.'], 0, 'OS-level push gateways wake apps and display notifications reliably.'),
          makeQ('mob-m3-q4', 'Media', 'Why compress/resize user-picked photos on-device before uploading?', ['Saves mobile data, speeds up uploads, and prevents server/memory bloat.', 'OS forbids JPEG files.', 'Increases resolution artificially.', 'Disables camera flash.'], 0, 'Mobile cameras shoot huge 12–48MP files unnecessary for profile/feed thumbnails.'),
        ],
      },
      {
        id: 'mob-m4',
        title: 'Module 4: Testing, Crash Reporting & Store Releases',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Ship signed builds to App Store & Google Play with crash telemetry, OTA/staged rollouts, and E2E tests.',
        topics: ['App Signing & Keystores', 'Crashlytics / Sentry Telemetry', 'OTA & Staged Rollouts', 'Store Review Guidelines'],
        summaryNotes: {
          keyTakeaways: ['Never lose your Android upload keystore or Apple distribution cert—store signing secrets securely in CI/EAS.', 'Use staged rollouts (e.g., 5% -> 25% -> 100%) and Sentry/Crashlytics to catch device-specific crashes early.'],
          cheatSheet: ['Always test release/production builds on physical devices, not only simulators.'],
          commonPitfalls: ['Submitting apps with placeholder data, broken privacy policy links, or missing account deletion flows.'],
        },
        questions: [
          makeQ('mob-m4-q1', 'Release Safety', 'Why test a release-mode build on a real physical phone before submitting to the store?', ['Debug builds hide ProGuard/minification bugs, real thermal throttling, and native hardware behavior.', 'Simulators cannot run TypeScript.', 'Physical phones skip permissions.', 'Release builds run slower than debug.'], 0, 'Release optimizations and real sensors often expose issues unseen in debug simulators.'),
          makeQ('mob-m4-q2', 'Deployment', 'What is the purpose of a staged rollout (e.g., 10% of users first) on Google Play / App Store?', ['Catches unexpected crashes on specific OS/device models before affecting 100% of users.', 'Makes app icon brighter.', 'Doubles download size.', 'Skips code signing.'], 0, 'Phased rollouts limit blast radius and let you halt bad releases.'),
          makeQ('mob-m4-q3', 'Telemetry', 'Why upload source maps / dSYM symbol files to Sentry or Crashlytics on every release?', ['Translates obfuscated/minified stack traces back into readable file names and line numbers.', 'Reduces app APK size.', 'Unlocks iOS Simulator.', 'Replaces unit tests.'], 0, 'Without symbolication, production crash reports show unreadable memory offsets or minified names.'),
          makeQ('mob-m4-q4', 'Store Compliance', 'What commonly causes App Store / Play Store rejections for apps with user accounts?', ['Missing privacy policy, unrequested permissions, or missing an in-app account deletion option.', 'Using TypeScript.', 'Supporting dark mode.', 'Having fast load times.'], 0, 'Both stores enforce strict privacy, permission, and account-deletion rules.'),
        ],
      },
    ],
  },

  'data engineer': {
    roleTitle: 'Data Engineer',
    category: 'Data & AI',
    keywords: ['data engineer', 'etl', 'elt', 'spark', 'airflow', 'kafka', 'data pipeline', 'warehouse'],
    overview:
      'Design scalable batch and streaming data pipelines, reliable data warehouses/lakehouses, and automated data quality tests that power analytics and ML.',
    timelineWeeks: 12,
    requiredSkills: ['Advanced SQL', 'Python', 'Data Modeling (Star Schema)', 'ETL/ELT & dbt', 'Orchestration (Airflow)', 'Distributed Processing (Spark)', 'Cloud Warehouses (BigQuery/Snowflake)'],
    stackAdvisory: {
      guidanceNote:
        'Start with SQL + Python + modern ELT (dbt + Cloud Warehouse + Airflow) before diving into heavy Spark clusters—most teams hire heavily for modern ELT first.',
      options: [
        makeStack('Python + SQL + dbt + Airflow + Snowflake/BigQuery', true, 'Recommended · Highest Modern Data Team Demand', 'Core modern data stack powering analytics, BI, and ML feature tables cleanly.', 'Analytics & Data Engineering teams'),
        makeStack('PySpark + Databricks / Delta Lake', false, 'High-Scale Lakehouse & Big Data', 'Essential when processing terabyte-scale unstructured or streaming data.', 'Large-scale enterprise & big-data orgs'),
      ],
    },
    projects: [
      { title: 'Idempotent API-to-Warehouse ELT Pipeline', level: 'Beginner-Intermediate', skills: ['Python', 'SQL', 'Airflow'], description: 'Ingest daily public APIs into partitioned Parquet/warehouse tables with schema validation.' },
      { title: 'dbt Star-Schema Analytics Warehouse', level: 'Intermediate', skills: ['dbt', 'SQL', 'Data Quality Tests'], description: 'Transform raw events into fact/dimension marts with uniqueness, not-null, and freshness checks.' },
      { title: 'Real-Time Clickstream Lakehouse', level: 'Capstone', skills: ['Kafka/Streaming', 'PySpark', 'Parquet'], description: 'Stream simulated e-commerce events with late-arriving data handling and hourly aggregates.' },
    ],
    modules: [
      {
        id: 'de-m1',
        title: 'Module 1: Advanced SQL & Dimensional Data Modeling',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Master CTEs, window functions, Star Schemas (facts & dimensions), and Slowly Changing Dimensions.',
        topics: ['Window Functions & CTEs', 'Fact vs Dimension Tables', 'SCD Type 1 & Type 2', 'Columnar Formats (Parquet)'],
        summaryNotes: {
          keyTakeaways: ['Parquet columnar storage skips irrelevant columns and compresses vastly better than CSV/JSON.', 'SCD Type 2 preserves historical dimension changes using `valid_from` / `valid_to` dates.'],
          cheatSheet: ['Fact tables hold measurable events (orders, clicks); Dimension tables hold descriptive context (users, products).'],
          commonPitfalls: ['Storing raw mutable analytics in CSV files or overwriting historical attributes needed for trend reports.'],
        },
        questions: [
          makeQ('de-m1-q1', 'Storage', 'Why do data lakes store analytical tables in Apache Parquet instead of CSV?', ['Parquet is columnar, strongly typed, and supports column pruning + predicate pushdown for fast compressed reads.', 'CSV cannot store numbers.', 'Parquet requires no disk space.', 'SQL cannot query Parquet.'], 0, 'Columnar layouts read only requested columns and compress homogeneous data tightly.'),
          makeQ('de-m1-q2', 'Modeling', 'A customer changes their city from Delhi to Bengaluru, and analysts still need old orders attributed to Delhi. Which pattern handles this?', ['Slowly Changing Dimension (SCD) Type 2 with effective date ranges.', 'TRUNCATE TABLE.', 'SCD Type 0 delete.', 'Hardcoding strings in Python.'], 0, 'SCD Type 2 versions dimension rows so historical facts keep accurate context.'),
          makeQ('de-m1-q3', 'SQL', 'What is the difference between a Fact table and a Dimension table in a Star Schema?', ['Facts store quantitative event/transaction rows; Dimensions store descriptive attributes for slicing/grouping.', 'Facts only store text.', 'Dimensions never have primary keys.', 'They are identical.'], 0, 'Star schemas join central numeric/event facts to descriptive dimension tables.'),
          makeQ('de-m1-q4', 'Partitioning', 'Why partition a 10-billion-row event table by `event_date`?', ['Queries filtering recent dates scan only relevant date partitions instead of the entire table.', 'It removes all duplicates automatically.', 'It disables indexes.', 'It turns SQL into NoSQL.'], 0, 'Partition pruning drastically cuts scan cost and query runtime.'),
        ],
      },
      {
        id: 'de-m2',
        title: 'Module 2: Python Ingestion, Idempotency & Orchestration',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Build resilient DAGs in Airflow/Prefect with incremental loads, backfills, and idempotent retries.',
        topics: ['ETL vs ELT', 'Idempotent Backfills', 'DAG Dependencies & Retries', 'Schema Evolution'],
        summaryNotes: {
          keyTakeaways: ['Re-running a failed daily job for `2026-11-01` must produce the exact same result without duplicating rows (idempotency).'],
          cheatSheet: ['Merge/UPSERT or delete-partition-then-insert guarantees clean idempotent backfills.'],
          commonPitfalls: ['Using `datetime.now()` inside pipeline transforms instead of the logical execution date, breaking historical backfills.'],
        },
        questions: [
          makeQ('de-m2-q1', 'Idempotency', 'What makes a daily data pipeline "idempotent"?', ['Running the same date partition twice produces the exact same final table without duplicate records.', 'It never fails on syntax errors.', 'It deletes all previous months.', 'It runs only once per year.'], 0, 'Idempotent pipelines allow safe retries and historical backfills.'),
          makeQ('de-m2-q2', 'Architecture', 'How does ELT differ from traditional ETL?', ['ELT loads raw data into the cloud warehouse first, then transforms it inside the warehouse using SQL/dbt.', 'ELT skips extraction.', 'ETL does not transform data.', 'ELT cannot use SQL.'], 0, 'Modern cloud warehouses make in-warehouse SQL transforms fast and auditable.'),
          makeQ('de-m2-q3', 'Backfills', 'Why parameterize pipeline queries with the scheduled `logical_date` rather than `CURRENT_TIMESTAMP()`?', ['Allows reliably re-running or backfilling past dates deterministically.', 'Makes Python run faster.', 'Disables Airflow retries.', 'Avoids writing SQL.'], 0, 'Logical execution dates make historical reprocessing deterministic.'),
          makeQ('de-m2-q4', 'Incremental Loads', 'What is a "watermark" in incremental data ingestion?', ['The max timestamp/ID processed so the next run only fetches newer records.', 'A dashboard logo.', 'A database crash.', 'A CSV header.'], 0, 'Watermarks avoid re-extracting unchanged historical tables every run.'),
        ],
      },
      {
        id: 'de-m3',
        title: 'Module 3: dbt Transformations & Data Quality Testing',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Treat data transforms like software with version-controlled dbt models, lineage, and automated assertions.',
        topics: ['Staging vs Mart Layers', 'Schema & Freshness Tests', 'Data Contracts', 'Lineage & Documentation'],
        summaryNotes: {
          keyTakeaways: ['Test `unique`, `not_null`, `accepted_values`, and `relationships` before downstream dashboards consume marts.'],
          cheatSheet: ['Raw -> Staging (clean/rename) -> Intermediate -> Marts (business-ready).'],
          commonPitfalls: ['Catching broken upstream nulls only when an executive complains about a blank dashboard.'],
        },
        questions: [
          makeQ('de-m3-q1', 'Data Quality', 'Which automated checks should run right after building staging/mart models?', ['Uniqueness on primary keys, not-null checks, referential integrity, and freshness SLAs.', 'Only checking file size > 0.', 'Manual eyeballing on Fridays.', 'CSS linting.'], 0, 'Automated data tests halt bad data before it reaches BI or ML.'),
          makeQ('de-m3-q2', 'Modeling Layers', 'Why separate `staging` models from `mart` models in dbt?', ['Staging standardizes raw sources once; marts join clean blocks for specific business domains.', 'dbt forbids joins in staging.', 'Marts cannot be queried in SQL.', 'Staging deletes raw tables.'], 0, 'Layered modularity avoids duplicating cleaning logic across dozens of reports.'),
          makeQ('de-m3-q3', 'Contracts', 'What problem do upstream "Data Contracts" solve?', ['Prevents backend teams from silently renaming/breaking event columns that pipelines depend on.', 'Replaces SQL.', 'Compresses Parquet files.', 'Increases latency.'], 0, 'Explicit schemas + CI checks stop silent upstream breaking changes.'),
          makeQ('de-m3-q4', 'Lineage', 'Why is automated column/table lineage valuable in a warehouse?', ['Shows every downstream dashboard/model impacted before modifying a source table.', 'Speeds up Wi-Fi.', 'Encrypts passwords.', 'Replaces backups.'], 0, 'Impact analysis prevents accidental downstream breakages.'),
        ],
      },
      {
        id: 'de-m4',
        title: 'Module 4: Distributed Processing, Streaming & Cost Control',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Understand Spark shuffles/skew, streaming semantics, and warehouse cost/performance governance.',
        topics: ['Spark Partitions & Data Skew', 'Streaming & Late Data', 'Clustering & Warehouse Costs', 'Monitoring & SLAs'],
        summaryNotes: {
          keyTakeaways: ['Avoid `SELECT *` on columnar warehouses—only select needed columns to cut query cost.', 'Broadcast small dimension tables in Spark joins to avoid massive network shuffles.'],
          cheatSheet: ['Skew happens when one hot key (e.g., `null` or mega-customer) overloads a single executor.'],
          commonPitfalls: ['Unbounded full-table scans on petabyte warehouses without partition filters.'],
        },
        questions: [
          makeQ('de-m4-q1', 'Distributed Compute', 'In Apache Spark, when joining a 500GB table with a 5MB lookup table, what optimizes performance?', ['Broadcast join—send the small 5MB table to all executors to avoid shuffling 500GB.', 'Cross-join both tables.', 'Write both to CSV first.', 'Use 1 executor thread.'], 0, 'Broadcast joins eliminate expensive network shuffles of the massive table.'),
          makeQ('de-m4-q2', 'Cost Optimization', 'Why does `SELECT *` cost significantly more than `SELECT user_id, total` on BigQuery/Snowflake?', ['Columnar warehouses charge/scan by the bytes of each column read.', 'Star queries run twice.', 'SQL counts `*` as an error.', 'It disables authentication.'], 0, 'Reading fewer columns reduces I/O and compute billing directly.'),
          makeQ('de-m4-q3', 'Data Skew', 'A Spark job finishes 99 tasks in 10 seconds, while 1 final task runs for 40 minutes. What is the likely cause?', ['Data skew—one partition key holds disproportionately huge records (e.g., NULLs or bot IDs).', 'The monitor is unplugged.', 'Parquet expired.', 'SQL syntax error.'], 0, 'Straggler tasks usually indicate hot/skewed partition keys.'),
          makeQ('de-m4-q4', 'Streaming', 'In event streaming, what is the difference between Event Time and Processing Time?', ['Event Time is when the action actually happened; Processing Time is when the pipeline received/processed it.', 'They are always identical.', 'Event time only exists in batch jobs.', 'Processing time is stored on the user device.'], 0, 'Offline mobile apps cause late arrivals, making Event Time windows essential.'),
        ],
      },
    ],
  },

  'cybersecurity analyst': {
    roleTitle: 'Cybersecurity Analyst',
    category: 'Security & Quality',
    keywords: ['cybersecurity', 'security', 'soc', 'pentest', 'ethical hacking', 'infosec', 'appsec'],
    overview:
      'Protect networks, cloud workloads, and web applications through threat modeling, vulnerability analysis, OWASP defenses, SIEM monitoring, and incident response.',
    timelineWeeks: 12,
    requiredSkills: ['Networking & TCP/IP', 'Linux & Windows Internals', 'OWASP Top 10 Web Security', 'SIEM & Log Analysis', 'Threat Modeling', 'Incident Response'],
    stackAdvisory: {
      guidanceNote:
        'Start with Defensive/SOC & AppSec fundamentals before jumping into offensive bug bounties—entry-level cybersecurity jobs hire far more heavily in SOC & Security Analysis.',
      options: [
        makeStack('SOC / Defensive Security + Cloud/AppSec (Blue Team)', true, 'Recommended · Highest Entry-Level Job Volume', 'SIEM log triage, networking, OWASP remediation, and IAM hardening have the largest hiring pipeline.', 'SOC Analyst, Security Engineer & AppSec roles'),
        makeStack('Offensive Security / Penetration Testing (Red Team)', false, 'Competitive Specialist Track', 'Focuses on vulnerability exploitation, Burp Suite, and red-team assessments; fewer junior openings.', 'Pentesting & security consulting firms'),
      ],
    },
    projects: [
      { title: 'Home Lab SIEM & Intrusion Detection Stack', level: 'Beginner-Intermediate', skills: ['Linux', 'Wazuh/ELK', 'Networking'], description: 'Collect SSH/auth/web logs, write detection rules for brute-force & port scans, and triage alerts.' },
      { title: 'OWASP Juice Shop Vulnerability Audit & Patch Report', level: 'Intermediate', skills: ['OWASP Top 10', 'HTTP', 'Remediation'], description: 'Identify SQLi, XSS, and Broken Access Control flaws and document code-level fixes.' },
      { title: 'Threat Model & Incident Playbook for a SaaS App', level: 'Capstone', skills: ['STRIDE', 'IAM', 'Incident Response'], description: 'Produce a complete STRIDE threat model, IAM hardening checklist, and ransomware/credential-leak playbook.' },
    ],
    modules: [
      {
        id: 'sec-m1',
        title: 'Module 1: Networking, Protocols & Cryptography Basics',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Understand TCP/UDP, DNS, TLS encryption, hashing vs encryption, and firewall/packet inspection.',
        topics: ['OSI/TCP-IP & Common Ports', 'TLS & PKI Certificates', 'Hashing vs Encryption vs Encoding', 'Packet Capture (Wireshark)'],
        summaryNotes: {
          keyTakeaways: ['Encoding (Base64) is NOT security; Hashing (SHA-256/Argon2) is one-way; Encryption (AES/RSA) is reversible with a key.'],
          cheatSheet: ['Ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP.'],
          commonPitfalls: ['Confusing Base64 encoding with encryption or storing reversible encrypted passwords.'],
        },
        questions: [
          makeQ('sec-m1-q1', 'Cryptography', 'What is the fundamental difference between Base64 encoding, SHA-256 hashing, and AES encryption?', ['Encoding changes representation reversibly without a key; hashing is one-way; encryption hides data using a secret key.', 'Base64 is unbreakable encryption.', 'SHA-256 can be decrypted with a key.', 'They are identical.'], 0, 'Only encryption provides confidentiality with keys; hashing verifies integrity/passwords.'),
          makeQ('sec-m1-q2', 'Network Security', 'What security guarantees does HTTPS (TLS) provide over plain HTTP?', ['Confidentiality (encryption), integrity (tamper detection), and server identity verification via certificates.', 'Makes SQL injection impossible.', 'Hides the domain IP from DNS.', 'Prevents phishing emails.'], 0, 'TLS protects data in transit, not application logic bugs like SQLi.'),
          makeQ('sec-m1-q3', 'Ports', 'Which protocol/port commonly exposes remote Linux shell access and is a frequent target of brute-force scans?', ['SSH on port 22', 'HTTPS on port 443', 'DNS on port 53', 'SMTP on port 25'], 0, 'SSH (22) should be hardened with key-based auth and rate limiting/fail2ban.'),
          makeQ('sec-m1-q4', 'Traffic Analysis', 'An analyst inspects suspicious outbound traffic to an unknown IP on port 4444. Which tool inspects raw packet payloads?', ['Wireshark / tcpdump', 'CSS Validator', 'Git rebase', 'npm build'], 0, 'Packet analyzers capture and decode network frames and protocols.'),
        ],
      },
      {
        id: 'sec-m2',
        title: 'Module 2: Web & API Security (OWASP Top 10)',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Identify and remediate Broken Access Control, Injection, XSS, CSRF, and SSRF.',
        topics: ['Broken Access Control & IDOR', 'SQL Injection & XSS', 'CSRF & SameSite Cookies', 'SSRF'],
        summaryNotes: {
          keyTakeaways: ['Defense against XSS: context-aware output escaping + Content Security Policy (CSP) + HttpOnly cookies.', 'Defense against SSRF: validate/allowlist outbound target hosts and block cloud metadata IPs (`169.254.169.254`).'],
          cheatSheet: ['#1 OWASP risk is Broken Access Control—always enforce authorization server-side.'],
          commonPitfalls: ['Checking permissions only in frontend React routes while leaving API endpoints unprotected.'],
        },
        questions: [
          makeQ('sec-m2-q1', 'XSS Defense', 'Why mark authentication session cookies with the `HttpOnly` flag?', ['Prevents client-side JavaScript (`document.cookie`) from reading the session cookie if an XSS bug occurs.', 'Forces HTTP instead of HTTPS.', 'Compresses the cookie.', 'Allows cross-site tracking.'], 0, '`HttpOnly` blocks JS access to sensitive session cookies.'),
          makeQ('sec-m2-q2', 'SSRF', 'An app lets users enter a URL to fetch a profile preview, and an attacker passes `http://169.254.169.254/latest/meta-data/`. What attack is this?', ['Server-Side Request Forgery (SSRF).', 'SQL Injection.', 'Clickjacking.', 'Buffer Underflow.'], 0, 'SSRF tricks the server into making requests to internal networks or cloud metadata endpoints.'),
          makeQ('sec-m2-q3', 'Access Control', 'Where must role and ownership authorization checks always be enforced?', ['On the backend server for every protected request.', 'Only in hidden UI buttons.', 'In browser `localStorage`.', 'In CSS classes.'], 0, 'Attackers can call APIs directly with curl/Burp bypassing frontend UI.'),
          makeQ('sec-m2-q4', 'CSRF', 'Which cookie attribute helps mitigate Cross-Site Request Forgery (CSRF) attacks?', ['`SameSite=Lax` or `Strict` (alongside CSRF tokens).', '`Max-Age=999999`', '`Path=/images`', '`Domain=*`'], 0, 'SameSite restricts cookies on cross-origin state-changing requests.'),
        ],
      },
      {
        id: 'sec-m3',
        title: 'Module 3: SOC Monitoring, SIEM & Threat Hunting',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Correlate authentication, endpoint, and firewall logs to distinguish false positives from real intrusions.',
        topics: ['SIEM Correlation Rules', 'IOCs vs Behavioral Detections', 'Phishing & Credential Stuffing', 'Privilege Escalation Signs'],
        summaryNotes: {
          keyTakeaways: ['Impossible travel logins, sudden MFA fatigue bursts, and unusual child processes from web servers are high-signal alerts.'],
          cheatSheet: ['Triage priority: Verify scope -> Confirm true/false positive -> Contain affected account/host.'],
          commonPitfalls: ['Alerting on single failed logins instead of correlated brute-force + success sequences.'],
        },
        questions: [
          makeQ('sec-m3-q1', 'SIEM', 'A user logs in from Mumbai at 10:00 AM and a different IP in Eastern Europe at 10:05 AM without VPN. What pattern is this?', ['Impossible travel anomaly—likely compromised credentials or session hijacking.', 'Normal DNS caching.', 'Harmless CSS error.', 'Disk defragmentation.'], 0, 'Geographically impossible sequential logins strongly indicate credential compromise.'),
          makeQ('sec-m3-q2', 'Detection', 'Why combine behavioral detections (e.g., `nginx` spawning `/bin/sh`) with static file hashes (IOCs)?', ['Attackers easily change file hashes, whereas malicious post-exploitation behaviors stay detectable.', 'Hashes are illegal.', 'Behaviors require no logs.', 'IOCs never match anything.'], 0, 'Behavioral TTP detections catch novel/recompiled malware variants.'),
          makeQ('sec-m3-q3', 'Authentication', 'What is "MFA Fatigue" (push bombing)?', ['Flooding a user with repeated MFA prompts until they accidentally approve login using stolen password.', 'Forgetting a username.', 'Typing too fast.', 'Expiring TLS certificates.'], 0, 'Number-matching MFA and rate-limiting prompts counter MFA fatigue.'),
          makeQ('sec-m3-q4', 'Log Hygiene', 'Why ship system and auth logs immediately to a central, append-only SIEM?', ['Prevents attackers who compromise a host from deleting local logs to cover their tracks.', 'Saves CPU on the SIEM.', 'Automatically patches Linux.', 'Disables firewalls.'], 0, 'Centralized immutable logging preserves forensic evidence.'),
        ],
      },
      {
        id: 'sec-m4',
        title: 'Module 4: Incident Response & Threat Modeling',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Execute the NIST incident response lifecycle and apply STRIDE threat modeling to architectures.',
        topics: ['NIST IR Lifecycle', 'Containment vs Eradication', 'STRIDE Threat Modeling', 'Post-Incident Lessons Learned'],
        summaryNotes: {
          keyTakeaways: ['NIST IR phases: Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity.', 'Contain compromised hosts (isolate network, revoke tokens) BEFORE wiping so forensic evidence is preserved.'],
          cheatSheet: ['STRIDE: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.'],
          commonPitfalls: ['Rebooting or wiping a compromised machine immediately, destroying volatile memory evidence.'],
        },
        questions: [
          makeQ('sec-m4-q1', 'Incident Response', 'When a server shows active compromise, why isolate its network access before wiping the disk?', ['Stops lateral spread while preserving memory/disk forensic evidence to find root cause and entry point.', 'Wiping takes zero seconds.', 'Network isolation patches the bug.', 'Memory is stored in DNS.'], 0, 'Containment stops damage without blindly destroying clues needed to prevent re-infection.'),
          makeQ('sec-m4-q2', 'Threat Modeling', 'In STRIDE, what does "Elevation of Privilege" assess?', ['Whether an unprivileged user or component can gain admin/higher permissions.', 'Page load speed.', 'Data compression ratio.', 'UI font size.'], 0, 'STRIDE systematically surfaces privilege escalation and access flaws early in design.'),
          makeQ('sec-m4-q3', 'Credential Leaks', 'An engineer accidentally pushes an AWS secret key to a public GitHub repo. What is the FIRST remediation step?', ['Immediately revoke/rotate the exposed key and audit CloudTrail for unauthorized usage—removing the commit alone is insufficient.', 'Just delete the line in a new commit.', 'Rename the repository.', 'Turn off Wi-Fi.'], 0, 'Bots scrape public commits within seconds; leaked keys must be rotated immediately.'),
          makeQ('sec-m4-q4', 'Post-Incident', 'What is the primary goal of a post-incident lessons-learned review?', ['Strengthen detections, patching, and controls so the same class of incident cannot recur.', 'Fire the on-call analyst.', 'Hide the report.', 'Disable monitoring alerts.'], 0, 'Continuous improvement turns incidents into stronger security posture.'),
        ],
      },
    ],
  },

  'qa & test automation engineer': {
    roleTitle: 'QA & Test Automation Engineer',
    category: 'Security & Quality',
    keywords: ['qa', 'quality assurance', 'sdet', 'test automation', 'playwright', 'selenium', 'cypress', 'testing'],
    overview:
      'Ensure software quality at speed through risk-based test strategies, reliable Playwright/Cypress E2E automation, API contract testing, and CI quality gates.',
    timelineWeeks: 10,
    requiredSkills: ['Test Strategy & Edge Cases', 'API Testing (Postman/REST)', 'E2E Automation (Playwright/Selenium)', 'TypeScript/Python Scripting', 'CI/CD Test Pipelines', 'Performance Testing (k6)'],
    stackAdvisory: {
      guidanceNote:
        'You only need ONE E2E framework! Playwright (TypeScript) is the fastest-growing modern standard, while Selenium (Java) still appears in legacy enterprise suites.',
      options: [
        makeStack('Playwright (TypeScript) + API Tests + k6', true, 'Recommended · Fastest Growing Modern SDET Standard', 'Auto-waiting, built-in trace viewer, parallel execution, and native API + UI testing in one tool.', 'Modern product teams, startups & SDET roles'),
        makeStack('Selenium WebDriver (Java) + TestNG', false, 'Legacy Enterprise Maintainer Demand', 'Common in older enterprise QA teams migrating gradually toward modern frameworks.', 'Large consulting/service firms & legacy suites'),
      ],
    },
    projects: [
      { title: 'E-Commerce Checkout Playwright E2E Suite', level: 'Beginner-Intermediate', skills: ['Playwright', 'TypeScript', 'POM'], description: 'Page Object Model suite testing auth, cart, checkout edge cases, and trace artifacts in CI.' },
      { title: 'Automated REST API Contract & Regression Suite', level: 'Intermediate', skills: ['API Testing', 'Schema Validation', 'CI'], description: 'Validate status codes, JSON schemas, auth boundaries, and negative inputs on every PR.' },
      { title: 'Load & Chaos Test Harness with k6', level: 'Capstone', skills: ['k6', 'p95 Thresholds', 'GitHub Actions'], description: 'Enforce latency SLOs and zero-flake E2E gates inside automated deployment pipelines.' },
    ],
    modules: [
      {
        id: 'qa-m1',
        title: 'Module 1: Test Strategy, Boundary Cases & Bug Reporting',
        weeks: 'Weeks 1–2',
        passPercentage: 70,
        description: 'Apply equivalence partitioning, boundary value analysis, and the test pyramid to find bugs early.',
        topics: ['Test Pyramid', 'Boundary Value Analysis', 'Reproducible Bug Reports', 'Risk-Based Testing'],
        summaryNotes: {
          keyTakeaways: ['Test Pyramid: fast unit tests at the base, focused API/integration tests in the middle, critical user-journey E2E tests at the top.'],
          cheatSheet: ['For range 1–100, test boundaries: 0, 1, 2, 99, 100, 101 plus non-numeric/empty inputs.'],
          commonPitfalls: ['Writing hundreds of slow brittle E2E UI tests for logic better tested by unit/API tests.'],
        },
        questions: [
          makeQ('qa-m1-q1', 'Test Design', 'An input accepts ages 18 to 65. Which boundary values best test off-by-one defects?', ['17, 18, 65, 66', '25 and 40 only', '0 and 1000 only', '30'], 0, 'Boundary value analysis targets the exact edges and immediate outside values.'),
          makeQ('qa-m1-q2', 'Test Pyramid', 'Why keep E2E browser tests focused on critical user flows rather than every edge validation?', ['E2E tests are slower and costlier to maintain; fast unit/API tests cover permutations efficiently.', 'Browsers cannot test forms.', 'Unit tests replace integration.', 'E2E tests cannot assert text.'], 0, 'Balanced pyramids maximize confidence while keeping CI feedback fast.'),
          makeQ('qa-m1-q3', 'Bug Reports', 'What makes a bug report immediately actionable for developers?', ['Exact reproduction steps, environment, expected vs actual result, and logs/screenshots.', 'Writing "it is broken pls fix".', 'Omitting URLs.', 'Reporting 10 unrelated bugs in one ticket.'], 0, 'Clear repro steps cut triage back-and-forth dramatically.'),
          makeQ('qa-m1-q4', 'Risk Analysis', 'Before a release with limited time, which areas get priority testing?', ['High-impact, high-frequency flows (auth, payments, core workflows) and recently changed modules.', 'Footer copyright year only.', 'Alphabetical order.', 'Unused internal pages.'], 0, 'Risk-based prioritization protects the most critical user paths first.'),
        ],
      },
      {
        id: 'qa-m2',
        title: 'Module 2: API Testing & Contract Verification',
        weeks: 'Weeks 3–5',
        passPercentage: 70,
        description: 'Automate API functional tests, schema checks, negative auth tests, and deterministic test data.',
        topics: ['Status & Schema Assertions', 'Auth & Permission Matrix', 'Mocking vs Real Integration', 'Test Data Isolation'],
        summaryNotes: {
          keyTakeaways: ['Test both happy paths (200/201) AND negative paths (400 invalid payload, 401 unauthenticated, 403 unauthorized).'],
          cheatSheet: ['Each automated test should create or seed its own isolated data so tests never depend on run order.'],
          commonPitfalls: ['Letting Test B rely on data created by Test A—breaks immediately in parallel runs.'],
        },
        questions: [
          makeQ('qa-m2-q1', 'Test Isolation', 'Why must automated tests avoid depending on state left behind by an earlier test?', ['Order-dependent tests fail unpredictably when run individually or in parallel.', 'Databases forbid DELETE.', 'Assertions stop working.', 'JSON becomes invalid.'], 0, 'Self-contained tests run reliably in parallel and any order.'),
          makeQ('qa-m2-q2', 'API Testing', 'Beyond 200 OK responses, what critical negative cases should API suites verify?', ['Invalid inputs (400), missing token (401), cross-user access (403), and missing IDs (404).', 'Only UI colors.', 'CSS font weights.', 'Browser zoom level.'], 0, 'Security and validation regressions often hide in error paths.'),
          makeQ('qa-m2-q3', 'Contracts', 'What does JSON Schema / Contract testing catch?', ['Unexpected field renames, missing required properties, or type changes (e.g., string vs number).', 'Slow CSS animations.', 'Memory leaks in Chrome.', 'Typo in README.'], 0, 'Contract checks catch breaking API changes before UI deploys fail.'),
          makeQ('qa-m2-q4', 'Determinism', 'How can an API test handle endpoints that return dynamic timestamps or generated UUIDs?', ['Assert format/presence/type rather than hardcoding exact timestamps.', 'Skip assertions completely.', 'Freeze the server clock manually.', 'Hardcode yesterday’s date.'], 0, 'Structural/regex matchers keep assertions strict yet resilient.'),
        ],
      },
      {
        id: 'qa-m3',
        title: 'Module 3: Resilient UI Automation (Playwright)',
        weeks: 'Weeks 6–8',
        passPercentage: 70,
        description: 'Eliminate flaky tests using auto-waiting locators, Page Object patterns, and trace debugging.',
        topics: ['Accessible Locators vs XPath', 'Auto-Waiting vs Hard Sleeps', 'Page Object Model', 'Network Interception'],
        summaryNotes: {
          keyTakeaways: ['NEVER use fixed `sleep(5000)` waits—use Playwright’s web-first auto-waiting assertions (`expect(locator).toBeVisible()`).'],
          cheatSheet: ['Prefer `getByRole`, `getByLabel`, `getByTestId` over brittle deep CSS/XPath chains.'],
          commonPitfalls: ['Writing `div > div:nth-child(3) > span` locators that break on any UI tweak.'],
        },
        questions: [
          makeQ('qa-m3-q1', 'Flakiness', 'Why are hardcoded `sleep(3000)` calls an anti-pattern in UI automation?', ['They waste time when fast and still flake when CI is slightly slower; auto-waiting polls smartly.', 'Sleep deletes cookies.', 'Playwright forbids timeouts.', 'They break HTTPS.'], 0, 'Condition-based auto-waiting is both faster and far more reliable.'),
          makeQ('qa-m3-q2', 'Locators', 'Which locator strategy is most resilient to styling refactors?', ['Role/label locators (`getByRole`, `getByLabel`) or dedicated `data-testid` attributes.', 'Deep positional XPath `/html/body/div[2]/div[4]`.', 'Random class hashes.', 'Pixel coordinates `(x, y)`.'], 0, 'Semantic locators stay stable across CSS/layout updates.'),
          makeQ('qa-m3-q3', 'Architecture', 'What benefit does the Page Object Model (POM) provide?', ['Encapsulates page selectors and actions in one place so UI updates only need edits in one class.', 'Replaces the browser.', 'Increases network bandwidth.', 'Skips CI execution.'], 0, 'POM reduces duplication across large test suites.'),
          makeQ('qa-m3-q4', 'Debugging', 'What makes Playwright Traces useful when a CI test fails remotely?', ['Captures DOM snapshots, network calls, console logs, and screenshots for every test step.', 'Automatically edits production DB.', 'Disables CSS.', 'Reboots GitHub runners.'], 0, 'Traces let engineers replay exact CI failures locally.'),
        ],
      },
      {
        id: 'qa-m4',
        title: 'Module 4: CI Quality Gates & Performance Testing',
        weeks: 'Weeks 9–10',
        passPercentage: 75,
        description: 'Integrate fast parallel test suites and k6 load thresholds into pull-request CI pipelines.',
        topics: ['Parallel Sharding in CI', 'Quarantining Flaky Tests', 'Load & Spike Testing (k6)', 'Release Sign-Off Metrics'],
        summaryNotes: {
          keyTakeaways: ['Track and fix flaky tests aggressively—if a suite cries wolf, developers ignore real failures.'],
          cheatSheet: ['Load test checks steady concurrency; Spike test checks sudden bursts; Soak test catches memory leaks over hours.'],
          commonPitfalls: ['Running load tests against production without permission or isolated staging data.'],
        },
        questions: [
          makeQ('qa-m4-q1', 'CI Culture', 'Why are unfixed flaky tests dangerous for engineering velocity?', ['Developers lose trust in CI and ignore real regressions or blindly re-run pipelines.', 'Flaky tests delete Git history.', 'They speed up deployments.', 'They reduce server CPU.'], 0, 'High signal-to-noise ratio is vital for automated CI gates.'),
          makeQ('qa-m4-q2', 'Performance Testing', 'Which test type checks whether a service slowly leaks memory over 4 hours of steady traffic?', ['Soak / Endurance test', 'Smoke test', 'Unit test', 'CSS lint'], 0, 'Extended steady load uncovers gradual resource exhaustion and leaks.'),
          makeQ('qa-m4-q3', 'CI Speed', 'How do teams keep a 200-test E2E suite under 5 minutes in CI?', ['Run tests headless in parallel shards across multiple CI workers.', 'Delete 190 assertions.', 'Run tests once a month.', 'Use `sleep(10000)`.'], 0, 'Sharding parallelizes independent isolated tests cleanly.'),
          makeQ('qa-m4-q4', 'SLOs', 'In k6 load tests, what threshold better reflects user pain: average latency or `http_req_duration p(95)`?', ['`p(95)` / `p(99)` because tail latency exposes slow responses hidden by averages.', 'Minimum latency.', 'First request only.', 'Total bytes of CSS.'], 0, 'Tail percentiles measure worst-case real user experience.'),
        ],
      },
    ],
  },

  'ui/ux & design engineer': {
    roleTitle: 'UI/UX & Design Engineer',
    category: 'Product & Design',
    keywords: ['ui/ux', 'ui ux', 'ux designer', 'product designer', 'figma', 'design engineer'],
    overview:
      'Bridge user research, wireframing, Figma design systems, accessibility, and interactive frontend prototyping to craft intuitive digital products.',
    timelineWeeks: 10,
    requiredSkills: ['User Research & Flows', 'Wireframing & IA', 'Figma Components & Auto-Layout', 'Design Systems & Tokens', 'Accessibility (WCAG)', 'Prototyping & Usability Testing'],
    stackAdvisory: {
      guidanceNote:
        'Figma is the universal industry design tool—combine it with basic HTML/CSS/Tailwind literacy to stand out in the job market as a Design-capable Product Designer.',
      options: [
        makeStack('Figma (Design Systems) + Usability Testing + HTML/CSS Basics', true, 'Recommended · #1 Product Design & Design-Eng Market Fit', 'Figma dominates 85%+ of product teams, and knowing CSS/React constraints makes handoff seamless.', 'Product Designer, UI/UX & Design Engineer roles'),
        makeStack('Pure UX Research & Strategy Track', false, 'Specialized Enterprise UX Research', 'Deep focus on interviews, journey mapping, and quantitative usability studies at large orgs.', 'Dedicated UX Researcher roles'),
      ],
    },
    projects: [
      { title: 'Mobile Onboarding UX Redesign Case Study', level: 'Beginner-Intermediate', skills: ['User Flows', 'Wireframes', 'Figma'], description: 'Diagnose drop-off friction, test 5 users on low-fi prototypes, and present before/after metrics.' },
      { title: 'Multi-Brand Design System with Tokens', level: 'Intermediate', skills: ['Figma Variables', 'WCAG', 'Auto-Layout'], description: 'Build light/dark semantic color, spacing, and typography tokens across 25 reusable components.' },
      { title: 'Interactive SaaS Prototype & Developer Handoff', level: 'Capstone', skills: ['Prototyping', 'Usability Test', 'CSS/React'], description: 'Ship an audited clickable prototype plus live coded interactive component spec.' },
    ],
    modules: [
      {
        id: 'ux-m1',
        title: 'Module 1: UX Research, User Flows & Information Architecture',
        weeks: 'Weeks 1–2',
        passPercentage: 70,
        description: 'Turn user problems into clear task flows, sitemaps, and low-fidelity wireframes before styling.',
        topics: ['Problem Discovery Interviews', 'User Flows & Edge States', 'Information Architecture', 'Low-Fi Wireframing'],
        summaryNotes: {
          keyTakeaways: ['Design empty, loading, and error states—not only ideal "happy path" screens.', 'Good interview questions ask about past behavior ("Walk me through the last time you...") rather than hypothetical futures.'],
          cheatSheet: ['Hick’s Law: fewer clear choices reduce decision paralysis.'],
          commonPitfalls: ['Jumping straight into colors and shadows before validating user flow clarity.'],
        },
        questions: [
          makeQ('ux-m1-q1', 'UX Research', 'Which interview question yields the most reliable user insight?', ['"Tell me about the last time you tried to solve this task—what frustrated you?"', '"Would you use an app that does X if we built it?"', '"Do you like our blue button?"', '"How much would you pay next year?"'], 0, 'Past concrete behavior reveals true pain points without hypothetical politeness bias.'),
          makeQ('ux-m1-q2', 'UI States', 'Besides the populated "happy path" screen, what states must every data screen design for?', ['Empty state, loading state, partial/overflow text, and actionable error state.', 'Only dark mode.', 'Only desktop 4K.', 'Only printed PDF.'], 0, 'Real users frequently encounter empty lists, slow networks, and long names.'),
          makeQ('ux-m1-q3', 'Wireframing', 'Why start with grayscale low-fidelity wireframes?', ['Keeps team feedback focused on layout hierarchy and task flow instead of color debates.', 'Figma forbids colors early.', 'Wireframes compile to SQL.', 'It skips user research.'], 0, 'Low-fi iteration is fast and keeps critique on structure.'),
          makeQ('ux-m1-q4', 'Usability', 'What does Hick’s Law suggest when designing navigation or onboarding forms?', ['Increasing the number and complexity of choices slows down user decisions.', 'More popups increase retention.', 'Smaller fonts are faster to read.', 'Animations replace labels.'], 0, 'Progressive disclosure reduces cognitive overload.'),
        ],
      },
      {
        id: 'ux-m2',
        title: 'Module 2: Visual Hierarchy, Typography & WCAG Accessibility',
        weeks: 'Weeks 3–5',
        passPercentage: 70,
        description: 'Apply spacing scales, typographic hierarchy, color contrast, and inclusive accessibility standards.',
        topics: ['8pt Spacing Grid', 'Typographic Scale', 'WCAG AA Contrast (4.5:1)', 'Colorblind-Safe Indicators'],
        summaryNotes: {
          keyTakeaways: ['Never communicate status (error/success) using color alone—pair color with icons or text labels.', 'Normal body text requires at least 4.5:1 contrast ratio against its background (WCAG AA).'],
          cheatSheet: ['Proximity & alignment signal grouping far more cleanly than heavy boxes/borders around everything.'],
          commonPitfalls: ['Light gray placeholder text used as the only field label (disappears as soon as the user types).'],
        },
        questions: [
          makeQ('ux-m2-q1', 'Accessibility', 'What is the minimum WCAG AA contrast ratio required for normal-sized body text?', ['4.5 : 1', '1.2 : 1', '21 : 1', '2.0 : 1'], 0, '4.5:1 ensures readability for users with low vision or bright-sunlight screens.'),
          makeQ('ux-m2-q2', 'Inclusive Design', 'Why pair red/green validation states with icons and helper text?', ['Colorblind users may not distinguish red from green by hue alone.', 'Icons double network speed.', 'CSS forbids red borders.', 'Text cannot be colored.'], 0, 'Redundant visual cues make states clear to all users.'),
          makeQ('ux-m2-q3', 'Forms', 'Why is using placeholder text instead of a visible `<label>` a UX anti-pattern?', ['Placeholders vanish when typing, straining memory and hurting screen-reader accessibility.', 'Placeholders cannot be styled.', 'Browsers block form submission.', 'Labels slow down React.'], 0, 'Persistent labels keep context clear before and during input.'),
          makeQ('ux-m2-q4', 'Visual Hierarchy', 'How does an 8pt spacing system improve UI polish?', ['Creates predictable visual rhythm, cleaner alignment, and faster developer handoff.', 'Limits screen width to 800px.', 'Removes typography.', 'Prevents scrolling.'], 0, 'Consistent spacing tokens eliminate arbitrary 13px/17px guesswork.'),
        ],
      },
      {
        id: 'ux-m3',
        title: 'Module 3: Figma Design Systems, Variants & Tokens',
        weeks: 'Weeks 6–8',
        passPercentage: 70,
        description: 'Build scalable Auto-Layout components, semantic design tokens, and light/dark theme modes.',
        topics: ['Auto-Layout & Constraints', 'Component Variants & Props', 'Semantic Tokens (Surface/Text/Accent)', 'Figma-to-Code Handoff'],
        summaryNotes: {
          keyTakeaways: ['Name tokens semantically (`color.bg.surface`, `color.text.muted`) rather than literally (`blue-500`) so Dark Mode swaps effortlessly.'],
          cheatSheet: ['Auto-Layout mirrors CSS Flexbox—hug contents vs fill container.'],
          commonPitfalls: ['Detaching components everywhere, turning a design system into unmaintainable one-off frames.'],
        },
        questions: [
          makeQ('ux-m3-q1', 'Design Tokens', 'Why define semantic tokens like `bg-surface` and `text-primary` instead of referencing `slate-900` directly on every card?', ['Semantic tokens allow switching Light and Dark modes cleanly from a single token theme.', 'Semantic tokens compress PNGs.', 'CSS does not support hex codes.', 'Figma requires 100 tokens.'], 0, 'Semantic abstraction decouples intent from literal color palettes.'),
          makeQ('ux-m3-q2', 'Figma Architecture', 'In Figma Auto-Layout, what does setting a child button width to "Fill container" accomplish?', ['The button stretches fluidly to match its parent container width across responsive breakpoints.', 'Deletes padding.', 'Locks height to 0.', 'Converts vectors to JPEG.'], 0, 'Fill/Hug rules mimic responsive CSS Flexbox behavior.'),
          makeQ('ux-m3-q3', 'Maintainability', 'Why use Component Variants (e.g., `size=sm|md`, `state=default|disabled`) instead of separate disconnected frames?', ['Keeps design parity with React/CSS component props and updates all screens from one source.', 'Variants use less Wi-Fi.', 'Disabled buttons cannot be drawn otherwise.', 'Frames cannot be exported.'], 0, 'Variant properties map 1-to-1 to coded UI component APIs.'),
          makeQ('ux-m3-q4', 'Handoff', 'What makes developer handoff smooth?', ['Documented interactive states (hover, focus, disabled, loading), spacing tokens, and edge-case notes.', 'Sending one flattened JPEG screenshot.', 'Leaving 40 unnamed `Frame 99` layers.', 'Using custom fonts without fallback.'], 0, 'Explicit state specs prevent guesswork during frontend implementation.'),
        ],
      },
      {
        id: 'ux-m4',
        title: 'Module 4: Interactive Prototyping & Usability Testing',
        weeks: 'Weeks 9–10',
        passPercentage: 75,
        description: 'Validate designs with 5-user usability tests, task completion metrics, and strong portfolio case studies.',
        topics: ['Moderated Usability Testing', 'Think-Aloud Protocol', 'Measuring Task Success & Friction', 'Portfolio Storytelling'],
        summaryNotes: {
          keyTakeaways: ['Never lead test participants ("Try clicking the top right button")—give a realistic goal and watch silently where they hesitate.'],
          cheatSheet: ['Strong UX case study: Problem -> Research Insight -> Iterations/Trade-offs -> Final Design + Measurable Outcome.'],
          commonPitfalls: ['Defending your design during a usability test instead of observing confusion curiously.'],
        },
        questions: [
          makeQ('ux-m4-q1', 'Usability Testing', 'During a usability test, a participant struggles to find Checkout. What should the moderator do?', ['Stay quiet, note where they look, and ask "What are you expecting to see right now?"', 'Immediately point and say "Click the blue icon."', 'End the test immediately.', 'Explain why your layout is logical.'], 0, 'Observing unassisted behavior reveals true discoverability gaps.'),
          makeQ('ux-m4-q2', 'Sample Size', 'Why do Jakob Nielsen’s guidelines recommend testing early prototypes with ~5 users per iteration?', ['5 users uncover ~80–85% of major usability bottlenecks quickly so you can iterate before coding.', '5 is the maximum Figma allows.', '5 users guarantee 100% revenue.', 'More than 5 breaks prototypes.'], 0, 'Small rapid iterations find big flaws fast without blowing schedules.'),
          makeQ('ux-m4-q3', 'Case Studies', 'What elevates a UI/UX portfolio case study from a gallery of pretty screens to hire-ready?', ['Explaining user insights, rejected alternatives, constraints, and measured impact/learnings.', 'Only showing Dribbble gradient mockups.', 'Hiding wireframes.', 'Listing 20 font names.'], 0, 'Hiring managers evaluate product thinking and problem solving, not just visuals.'),
          makeQ('ux-m4-q4', 'Metrics', 'Which metric directly measures whether users can complete a core workflow cleanly?', ['Task Completion Rate and Time-on-Task / Error Rate.', 'Number of layers in Figma.', 'Monitor brightness.', 'Total CSS lines.'], 0, 'Behavioral success and error rates quantify usability objectively.'),
        ],
      },
    ],
  },

  'technical product manager': {
    roleTitle: 'Technical Product Manager',
    category: 'Product & Design',
    keywords: ['product manager', 'pm', 'apm', 'product management', 'product owner'],
    overview:
      'Discover high-value user problems, write crisp PRDs, prioritize roadmaps with data & SQL, run A/B experiments, and align engineering and design to ship impact.',
    timelineWeeks: 10,
    requiredSkills: ['Product Discovery & User Empathy', 'PRD & Spec Writing', 'Prioritization Frameworks', 'SQL & Product Analytics', 'A/B Experimentation', 'Technical System Literacy'],
    stackAdvisory: {
      guidanceNote:
        'Great Technical PMs pair customer discovery + crisp specs with hands-on SQL/analytics literacy—you do not need to code production features, but you MUST read data and understand API/system trade-offs.',
      options: [
        makeStack('B2B/SaaS Product Analytics + SQL + Roadmapping', true, 'Recommended · Broadest APM & PM Job Demand', 'Prepares you for consumer, SaaS, and platform APM interviews with metrics, PRDs, and prioritization.', 'APM programs, SaaS & Consumer Tech PM'),
        makeStack('AI / Platform Technical PM', false, 'Specialized Engineering-Heavy PM', 'Deep focus on model evals, APIs, latency/cost trade-offs, and developer platforms.', 'Ex-engineers pivoting to AI/Infra PM'),
      ],
    },
    projects: [
      { title: 'Product Teardown & Onboarding Funnel Audit', level: 'Beginner-Intermediate', skills: ['Product Sense', 'Metrics', 'UX'], description: 'Analyze an existing product’s activation bottleneck and propose 3 prioritized experiments.' },
      { title: 'End-to-End PRD with API & Edge-Case Specs', level: 'Intermediate', skills: ['PRD Writing', 'Tech Literacy', 'Wireframes'], description: 'Author a crisp PRD covering goals, non-goals, success/guardrail metrics, and launch criteria.' },
      { title: 'SQL Retention Analysis & Roadmap Pitch', level: 'Capstone', skills: ['SQL', 'Experimentation', 'Storytelling'], description: 'Query cohort drop-offs, estimate ROI, and defend a 2-quarter roadmap deck.' },
    ],
    modules: [
      {
        id: 'pm-m1',
        title: 'Module 1: Product Discovery, User Problems & Strategy',
        weeks: 'Weeks 1–2',
        passPercentage: 70,
        description: 'Separate symptoms from root user problems and define clear North Star & counter-metrics.',
        topics: ['Jobs-to-be-Done', 'Problem vs Solution Space', 'North Star & Guardrail Metrics', 'Competitive Moats'],
        summaryNotes: {
          keyTakeaways: ['Fall in love with the user problem, not your first feature idea.', 'Every North Star metric needs a guardrail metric (e.g., Signups vs 7-day retention / spam rate).'],
          cheatSheet: ['Outcome (user behavior changed) > Output (number of features shipped).'],
          commonPitfalls: ['Building a requested feature literally without asking WHY the user asked for it.'],
        },
        questions: [
          makeQ('pm-m1-q1', 'Discovery', 'An enterprise customer demands "Export everything to Excel every morning." What should a PM ask first?', ['"What decision or workflow are you using that spreadsheet for?" to uncover the underlying job-to-be-done.', '"Sure, we’ll add an Excel button tomorrow."', '"Excel is outdated, no."', '"Ask engineering directly."'], 0, 'Understanding the underlying workflow often reveals a far better native alert or dashboard solution.'),
          makeQ('pm-m1-q2', 'Metrics', 'You optimize push notifications and daily opens jump 20%, but app uninstalls double. What was missing?', ['A guardrail metric (uninstall / opt-out rate) alongside the engagement target.', 'More push notifications.', 'Dark mode.', 'Faster CSS.'], 0, 'Guardrail metrics prevent gaming short-term clicks at the expense of long-term trust.'),
          makeQ('pm-m1-q3', 'Outcomes', 'What is the difference between Output and Outcome?', ['Output is shipping a feature; Outcome is measurable positive change in user/business behavior.', 'Output is revenue; Outcome is lines of code.', 'They are identical.', 'Outcome means sprint velocity.'], 0, 'Great PMs measure success by outcomes delivered, not tickets closed.'),
          makeQ('pm-m1-q4', 'Strategy', 'When entering a crowded market, what defines a meaningful product wedge?', ['Solving one painful underserved workflow 10x better for a specific segment first.', 'Copying every competitor feature at launch.', 'Lowering quality to launch faster.', 'Hiding pricing.'], 0, 'Focused wedges win initial adoption before expanding horizontally.'),
        ],
      },
      {
        id: 'pm-m2',
        title: 'Module 2: Writing Crisp PRDs & Technical Literacy',
        weeks: 'Weeks 3–5',
        passPercentage: 70,
        description: 'Write clear Product Requirements Documents with explicit non-goals, edge cases, and API/latency awareness.',
        topics: ['PRD Structure & Non-Goals', 'Acceptance Criteria', 'API/Database Trade-offs', 'Scope Cutting (MVP)'],
        summaryNotes: {
          keyTakeaways: ['Explicit "Non-Goals" in a PRD save weeks of scope creep.', 'Partner with engineering on "how" while owning "who, why, and what success looks like".'],
          cheatSheet: ['Good MVP = smallest slice that proves or disproves the core user value hypothesis.'],
          commonPitfalls: ['Writing 20-page rigid specs that dictate internal database schemas without consulting engineers.'],
        },
        questions: [
          makeQ('pm-m2-q1', 'PRDs', 'Why include an explicit "Non-Goals / Out of Scope" section in a PRD?', ['Aligns stakeholders on what will NOT be built in v1 so the team ships focused value faster.', 'Makes the document longer.', 'Excludes QA testing.', 'Removes user research.'], 0, 'Clear boundaries prevent silent scope creep mid-sprint.'),
          makeQ('pm-m2-q2', 'Collaboration', 'How should a PM work with engineers when a proposed feature takes 8 weeks instead of 2?', ['Review which 20% of scope causes 80% of engineering complexity and negotiate a phased v1.', 'Demand engineers work weekends.', 'Cancel the feature immediately.', 'Rewrite the backend yourself.'], 0, 'Understanding technical cost drivers unlocks smart scope trade-offs.'),
          makeQ('pm-m2-q3', 'Specs', 'What belongs in clear Acceptance Criteria for a user story?', ['Testable behaviors, boundary/error states, and permissions.', 'Only a motivational quote.', 'CSS hex codes only.', 'Database passwords.'], 0, 'Clear criteria align PM, design, engineering, and QA before coding begins.'),
          makeQ('pm-m2-q4', 'MVP', 'What makes an MVP truly "Minimum Viable"?', ['Delivers real end-to-end value reliably for the core use case so you can learn from real usage.', 'Broken half-working login buttons.', 'Zero user value.', 'Every feature from the 5-year vision.'], 0, 'Viable means genuinely usable for its narrow core purpose.'),
        ],
      },
      {
        id: 'pm-m3',
        title: 'Module 3: Prioritization, SQL Analytics & Experimentation',
        weeks: 'Weeks 6–8',
        passPercentage: 70,
        description: 'Prioritize backlogs with RICE/ICE, query product funnels in SQL, and interpret A/B test results.',
        topics: ['RICE Prioritization', 'Funnel & Cohort Retention', 'A/B Test Pitfalls', 'Opportunity Sizing'],
        summaryNotes: {
          keyTakeaways: ['RICE = (Reach * Impact * Confidence) / Effort.', 'Cohort retention curves show whether product changes actually stick over weeks 2–8, not just day-1 hype.'],
          cheatSheet: ['Always size the funnel drop-off before investing weeks into optimizing a tiny step.'],
          commonPitfalls: ['Treating RICE scores as infallible math instead of structured judgment aids.'],
        },
        questions: [
          makeQ('pm-m3-q1', 'Prioritization', 'In the RICE framework, what lowers a massive high-impact idea’s priority score?', ['Very high Engineering Effort and/or low Confidence.', 'High Reach.', 'Clear user pain.', 'Good SQL data.'], 0, 'Dividing by Effort surfaces high-ROI quick wins and realistic bets.'),
          makeQ('pm-m3-q2', 'Analytics', 'A feature spikes Day-1 signups, but Week-4 cohort retention drops to 2%. What does this indicate?', ['An acquisition/curiosity spike without lasting product-market value ("leaky bucket").', 'Guaranteed long-term growth.', 'SQL server is down.', 'Too many unit tests.'], 0, 'Retention curves reveal whether users actually get ongoing value.'),
          makeQ('pm-m3-q3', 'Funnels', 'Your checkout funnel has 80% drop-off at Step 2 (Address) and 5% drop-off at Step 4. Where should PM focus first?', ['Step 2—the largest bottleneck yields the biggest overall conversion lift.', 'Step 4.', 'Footer links.', 'Logo color.'], 0, 'Addressing the widest funnel leak produces maximum leverage.'),
          makeQ('pm-m3-q4', 'A/B Testing', 'If an A/B test loses on the primary metric despite weeks of engineering work, what is the right decision?', ['Ship only if valid guardrail/segment insights justify it—otherwise log the learning and do NOT ship a regression.', 'Hide the data and ship anyway.', 'Run the test until it looks positive.', 'Blame QA.'], 0, 'Disciplined experimentation avoids shipping features that actively hurt users.'),
        ],
      },
      {
        id: 'pm-m4',
        title: 'Module 4: Go-To-Market, Launches & Stakeholder Alignment',
        weeks: 'Weeks 9–10',
        passPercentage: 75,
        description: 'Coordinate staged rollouts, support/sales enablement, pricing logic, and executive communication.',
        topics: ['Staged Feature Rollouts', 'Cross-Functional GTM', 'Post-Launch Reviews', 'PM Interview Case Frameworks'],
        summaryNotes: {
          keyTakeaways: ['Launch is the start of learning, not the finish line—run 14-day and 30-day post-launch metric reviews.', 'In PM interviews, structure answers clearly: Clarify Goal -> Segment Users -> Identify Pain -> Propose Solutions -> Trade-offs & Metrics.'],
          cheatSheet: ['Feature flags decouple code deployment from public feature launch.'],
          commonPitfalls: ['Launching a major UX change to 100% of users on day 1 without informing Support or Docs teams.'],
        },
        questions: [
          makeQ('pm-m4-q1', 'Launch Strategy', 'Why use feature flags and a 5% -> 25% -> 100% rollout for major product launches?', ['Validates real metrics and error rates safely before exposing the entire user base.', 'Removes need for backend servers.', 'Skips user onboarding.', 'Doubles pricing.'], 0, 'Progressive rollouts de-risk launches and catch unforeseen edge cases early.'),
          makeQ('pm-m4-q2', 'GTM Alignment', 'Who besides Engineering and Design should be briefed before a major user-facing change ships?', ['Customer Support, Sales/Success, Marketing, and Documentation teams.', 'Only the CEO.', 'Nobody—surprise everyone.', 'External competitors.'], 0, 'Customer-facing teams need playbooks and FAQs ready on launch day.'),
          makeQ('pm-m4-q3', 'PM Interviews', 'In a Product Design interview ("Design X for Y"), what should you establish BEFORE brainstorming features?', ['Target user segment, their primary pain points, and the product goal/metric.', 'Database indexing.', 'Font family.', 'Office location.'], 0, 'Jumping straight into features without user & goal grounding is the #1 PM interview mistake.'),
          makeQ('pm-m4-q4', 'Post-Launch', 'What should a PM review 2–4 weeks after launching a new feature?', ['Adoption, retention impact, support tickets generated, and whether hypotheses held true.', 'Only lines of code written.', 'Number of Slack messages.', 'Dark mode contrast only.'], 0, 'Post-launch retrospectives inform whether to iterate, expand, or sunset.'),
        ],
      },
    ],
  },

  'game developer': {
    roleTitle: 'Game Developer',
    category: 'Hardware, Games & Systems',
    keywords: ['game dev', 'game developer', 'unity', 'unreal', 'godot', 'c#', 'gameplay'],
    overview:
      'Design responsive gameplay mechanics, physics loops, 2D/3D rendering pipelines, AI behaviors, and frame-rate-optimized builds across PC, mobile, or console.',
    timelineWeeks: 14,
    requiredSkills: ['C# or C++', 'Game Loop & Physics', 'Vector Math (2D/3D)', 'Engine Architecture (Unity/Unreal/Godot)', 'UI/Audio/Juice', 'Profiling & Optimization'],
    stackAdvisory: {
      guidanceNote:
        'Do NOT jump between Unity, Unreal, and Godot simultaneously—pick ONE engine and finish small playable games!',
      options: [
        makeStack('Unity (C#)', true, 'Recommended · Broadest Job Market (Mobile, Indie & Mid-Size)', 'Powers huge share of mobile, indie, AR/VR, and mid-size studio jobs with approachable C#.', 'Most entry-level & mobile/indie game dev jobs'),
        makeStack('Unreal Engine (C++ / Blueprints)', false, 'AAA 3D & High-Fidelity Graphics', 'Industry standard for AAA 3D, photorealism, and heavy C++ performance engineering.', 'AAA studios & 3D technical artists'),
        makeStack('Godot (GDScript / C#)', false, 'Lightweight Open-Source Indie Favorite', 'Zero royalties and fast 2D workflow, though fewer commercial job postings currently.', 'Solo indie devs & rapid 2D prototyping'),
      ],
    },
    projects: [
      { title: 'Tight-Feel 2D Platformer Slice', level: 'Beginner-Intermediate', skills: ['Game Loop', 'Physics', 'Input Buffering'], description: 'Polished 3-minute platformer with coyote time, jump buffering, and camera shake.' },
      { title: 'Wave Survival / Action AI Arena', level: 'Intermediate', skills: ['State Machines', 'Object Pooling', 'Math'], description: 'Pathfinding enemies, pooled projectiles, audio feedback, and clean pause/HUD flow.' },
      { title: 'Vertical-Slice 3D/Co-op Game Build', level: 'Capstone', skills: ['Profiling', 'Level Design', 'Release Build'], description: 'Playable packaged build running locked 60fps with save/load persistence and playtest notes.' },
    ],
    modules: [
      {
        id: 'gd-m1',
        title: 'Module 1: Game Loop, Delta Time & Vector Math',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Build frame-rate-independent movement, normalized diagonals, dot/cross products, and state machines.',
        topics: ['Update vs FixedUpdate', 'Delta Time Scaling', 'Vector Normalization', 'Finite State Machines'],
        summaryNotes: {
          keyTakeaways: ['Multiply velocity by `deltaTime` so characters move at the same speed on 60Hz and 144Hz monitors.', 'Normalize diagonal input vectors (`(1, 1)` -> length 1) so players do not run 41% faster diagonally.'],
          cheatSheet: ['Dot product > 0 = facing same general direction; < 0 = behind.'],
          commonPitfalls: ['Running physics forces inside variable frame-rate `Update()` instead of `FixedUpdate()`.'],
        },
        questions: [
          makeQ('gd-m1-q1', 'Game Math', 'Why normalize a 2D movement vector `(inputX, inputY)` before multiplying by speed?', ['Prevents diagonal movement `(1, 1)` from having magnitude ~1.414x faster than cardinal movement.', 'Increases frame rate.', 'Disables gravity.', 'Fixes texture blur.'], 0, 'Normalization keeps movement speed uniform in every direction.'),
          makeQ('gd-m1-q2', 'Game Loop', 'Why multiply movement increments by `deltaTime`?', ['Keeps gameplay speed consistent across different monitor refresh rates and frame times.', 'Removes collisions.', 'Compiles shaders.', 'Reduces APK size.'], 0, 'Without `deltaTime`, 120fps machines run the game twice as fast as 60fps machines.'),
          makeQ('gd-m1-q3', 'Physics', 'Where should deterministic physics forces and collision steps run?', ['Fixed-timestep physics loop (`FixedUpdate`), not variable render `Update`.', 'Inside `Start()` once.', 'Inside UI text.', 'On disk.'], 0, 'Fixed timesteps prevent tunneling and erratic jump heights at variable FPS.'),
          makeQ('gd-m1-q4', 'Architecture', 'Why model player states (Idle, Run, Jump, Attack) with a State Machine instead of 15 nested booleans?', ['Prevents impossible combinations like `isJumping && isSwimming && isDead` at once.', 'Uses zero RAM.', 'Draws 3D meshes automatically.', 'Skips input handling.'], 0, 'Explicit state transitions eliminate spaghetti boolean bugs.'),
        ],
      },
      {
        id: 'gd-m2',
        title: 'Module 2: Gameplay Feel, Collisions & Game AI',
        weeks: 'Weeks 4–7',
        passPercentage: 70,
        description: 'Implement responsive controls (coyote time, input buffering), raycasts, and navmesh enemy AI.',
        topics: ['Coyote Time & Jump Buffering', 'Raycasting & Hitboxes', 'NavMesh Pathfinding', 'Scriptable Data Configs'],
        summaryNotes: {
          keyTakeaways: ['Coyote time (~0.1s grace after stepping off a ledge) and jump buffering make platformers feel fair and crisp.'],
          cheatSheet: ['Store weapon/enemy stats in data assets rather than hardcoding magic numbers in scripts.'],
          commonPitfalls: ['Strict pixel-exact edge checks that punish players and feel unresponsive.'],
        },
        questions: [
          makeQ('gd-m2-q1', 'Game Feel', 'What is "coyote time" in a 2D/3D platformer?', ['A brief ~80–120ms window after walking off a ledge where pressing Jump still succeeds.', 'Waiting 10 seconds to respawn.', 'Slow-motion cutscenes.', 'Random enemy spawns.'], 0, 'Small forgiveness windows make controls feel responsive rather than frustrating.'),
          makeQ('gd-m2-q2', 'Collisions', 'Why use collision layers/masks (e.g., PlayerBullet only collides with Enemy & Wall)?', ['Skips irrelevant physics checks and stops bullets from hitting the shooter or triggers.', 'Makes textures transparent.', 'Disables audio.', 'Deletes prefabs.'], 0, 'Layer matrices keep physics clean and faster.'),
          makeQ('gd-m2-q3', 'AI', 'How do 3D enemies typically navigate around obstacles toward a player?', ['Navigation Mesh (NavMesh) pathfinding.', 'Hardcoded straight lines.', 'Random rotation.', 'UI sliders.'], 0, 'NavMeshes bake walkable surfaces for efficient A* pathfinding.'),
          makeQ('gd-m2-q4', 'Input', 'What does "input buffering" solve during fast combat or jumping?', ['Registers a Jump/Attack pressed a few frames BEFORE landing so it fires immediately on touchdown.', 'Increases ping.', 'Locks frame rate to 15fps.', 'Deletes save files.'], 0, 'Input buffers remove dropped-input frustration in fast games.'),
        ],
      },
      {
        id: 'gd-m3',
        title: 'Module 3: Performance, Object Pooling & Memory Hygiene',
        weeks: 'Weeks 8–11',
        passPercentage: 70,
        description: 'Avoid GC stutter with object pooling, reduce draw calls, and profile CPU/GPU bottlenecks.',
        topics: ['Object Pooling', 'GC Allocation Spikes', 'Draw Call Batching & LODs', 'Profiler Diagnosis'],
        summaryNotes: {
          keyTakeaways: ['Reuse bullets, particles, and enemies via Object Pooling instead of `Instantiate`/`Destroy` every frame (which triggers GC stutter).'],
          cheatSheet: ['Always profile first—determine whether a frame spike is CPU-bound, GPU-bound, or GC-bound.'],
          commonPitfalls: ['Calling `FindObjectOfType` or allocating arrays every `Update()` frame.'],
        },
        questions: [
          makeQ('gd-m3-q1', 'Optimization', 'Why use Object Pooling for rapid-fire bullets and damage popups?', ['Reusing pre-allocated objects avoids constant creation/destruction and Garbage Collection frame spikes.', 'Bullets look brighter.', 'It skips collisions.', 'It doubles disk space.'], 0, 'Eliminating per-frame heap allocations prevents sudden micro-stutters.'),
          makeQ('gd-m3-q2', 'Rendering', 'What do LODs (Levels of Detail) optimize in 3D scenes?', ['Swaps distant meshes for simpler lower-polygon versions to save GPU vertex work.', 'Increases audio volume.', 'Encrypts save files.', 'Adds multiplayer.'], 0, 'Distant objects need far fewer triangles than close-up hero assets.'),
          makeQ('gd-m3-q3', 'CPU Hygiene', 'Why cache component references in `Awake`/`Start` instead of calling lookup helpers every `Update()`?', ['Repeated scene/component searches every frame waste significant CPU time.', 'Lookup calls only work once.', 'Update cannot read variables.', 'It breaks shaders.'], 0, 'Caching references makes per-frame loops O(1).'),
          makeQ('gd-m3-q4', 'Profiling', 'Your game drops to 20fps in a scene with 5,000 tiny unbatched rocks. What is likely bottlenecking?', ['Excessive draw calls on CPU/render thread—fix via GPU instancing or static batching.', 'Too much RAM free.', 'Audio volume too low.', 'Keyboard polling.'], 0, 'Thousands of separate draw calls overwhelm CPU-to-GPU submission.'),
        ],
      },
      {
        id: 'gd-m4',
        title: 'Module 4: Polish, Save Systems & Playtest Shipping',
        weeks: 'Weeks 12–14',
        passPercentage: 75,
        description: 'Implement versioning-safe saves, audio/camera juice, playtesting, and packaged builds.',
        topics: ['Save/Load Serialization', 'Audio & Camera Feedback', 'Playtest Observation', 'Build Packaging'],
        summaryNotes: {
          keyTakeaways: ['Include a `saveVersion` integer in save JSON/binary files so future patches migrate old player saves gracefully.'],
          cheatSheet: ['Finish small complete games—a polished 5-minute game beats an unfinished 20-hour RPG in your portfolio.'],
          commonPitfalls: ['Never watching new players play without explaining controls beforehand.'],
        },
        questions: [
          makeQ('gd-m4-q1', 'Persistence', 'Why store a `schemaVersion` field inside game save files?', ['Lets newer game updates migrate older player save formats safely without corrupting progress.', 'Increases FPS.', 'Unlocks achievements.', 'Compresses textures.'], 0, 'Versioned saves prevent breaking player progress across updates.'),
          makeQ('gd-m4-q2', 'Playtesting', 'When watching someone playtest your build for the first time, what should you avoid?', ['Telling them which buttons to press—observe where UI/level design fails to communicate naturally.', 'Taking notes.', 'Checking frame rate.', 'Testing on a different PC.'], 0, 'Unassisted playtests expose unclear onboarding and confusing mechanics.'),
          makeQ('gd-m4-q3', 'Portfolio', 'What impresses game studio recruiters most in a junior Game Developer portfolio?', ['Playable, finished small projects + clean code breakdowns explaining mechanics & optimization.', '10 half-finished open-world prototypes.', 'Only 3D downloaded asset flips.', 'No playable builds or video.'], 0, 'Shipped, polished vertical slices prove execution discipline.'),
          makeQ('gd-m4-q4', 'Audio/UX', 'Why add hit-stop, sound variation (pitch jitter), and subtle camera recoil on attacks?', ['Provides tactile "game feel" feedback confirming impact cleanly to the player.', 'Slows down server queries.', 'Replaces physics.', 'Hides bugs.'], 0, 'Multi-sensory feedback makes interactions feel crisp and satisfying.'),
        ],
      },
    ],
  },

  'embedded systems & iot engineer': {
    roleTitle: 'Embedded Systems & IoT Engineer',
    category: 'Hardware, Games & Systems',
    keywords: ['embedded', 'iot', 'firmware', 'c++', 'microcontroller', 'rtos', 'arduino', 'stm32', 'esp32'],
    overview:
      'Write deterministic, resource-constrained C/C++ firmware for microcontrollers, interface sensors via I2C/SPI/UART, use RTOS tasks, and connect edge IoT devices reliably.',
    timelineWeeks: 14,
    requiredSkills: ['Embedded C / C++', 'Memory & Bitwise Ops', 'Microcontrollers (ESP32/STM32)', 'Bus Protocols (UART, I2C, SPI)', 'Interrupts & RTOS', 'IoT Telemetry (MQTT/BLE)'],
    stackAdvisory: {
      guidanceNote:
        'Master bare-metal Embedded C + STM32/ESP32 + FreeRTOS before heavy Embedded Linux—nearly all entry-level firmware roles test C pointers, volatile, interrupts, and I2C/SPI.',
      options: [
        makeStack('Embedded C/C++ + STM32/ESP32 + FreeRTOS', true, 'Recommended · Core Firmware & IoT Job Market Standard', 'Tests every fundamental interviewers ask (pointers, registers, ISR, FreeRTOS, UART/SPI/I2C).', 'Firmware, IoT, Automotive & Robotics jobs'),
        makeStack('Embedded Linux (Yocto / Kernel / C++)', false, 'Higher-Compute Edge Devices', 'Targets Cortex-A gateways, cameras, and industrial Linux boards.', 'Edge gateways & OS platform teams'),
      ],
    },
    projects: [
      { title: 'Interrupt-Driven Sensor Logger (UART/I2C)', level: 'Beginner-Intermediate', skills: ['C', 'I2C', 'Ring Buffer'], description: 'Read temperature/IMU sensors via I2C without blocking loops and stream formatted packets over UART.' },
      { title: 'FreeRTOS Multi-Task Smart Controller', level: 'Intermediate', skills: ['FreeRTOS', 'Queues', 'PWM'], description: 'Separate sensor sampling, PID/threshold control, and display tasks using mutexes and queues.' },
      { title: 'Low-Power MQTT IoT Telemetry Node with OTA', level: 'Capstone', skills: ['ESP32', 'MQTT', 'Deep Sleep'], description: 'Battery-optimized Wi-Fi/BLE node publishing JSON telemetry with watchdog recovery and OTA updates.' },
    ],
    modules: [
      {
        id: 'emb-m1',
        title: 'Module 1: Embedded C, Bitwise Manipulation & Memory',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Master pointers, `volatile`, `const`, bitwise register masks, and avoiding heap fragmentation.',
        topics: ['Bitwise Set/Clear/Toggle', '`volatile` Keyword', 'Stack vs Static Allocation', 'Struct Alignment'],
        summaryNotes: {
          keyTakeaways: ['Use `volatile` for hardware registers and globals modified inside Interrupt Service Routines (ISRs) so the compiler never caches stale values in CPU registers.', 'Avoid `malloc`/`free` in long-running bare-metal firmware—prefer static/ring buffers.'],
          cheatSheet: ['Set bit n: `reg |= (1U << n)`; Clear bit n: `reg &= ~(1U << n)`; Toggle: `reg ^= (1U << n)`.'],
          commonPitfalls: ['Forgetting `volatile` on ISR flags—works in `-O0` debug mode and silently hangs in `-O2` release mode!'],
        },
        questions: [
          makeQ('emb-m1-q1', 'Embedded C', 'Why must a global flag modified inside an Interrupt Service Routine (ISR) be declared `volatile`?', ['Prevents the compiler optimizer from caching the variable in a register and missing ISR updates.', 'Makes the variable stored in Flash.', 'Doubles clock speed.', 'Prevents integer overflow.'], 0, '`volatile` forces every read/write to hit actual memory.'),
          makeQ('emb-m1-q2', 'Bitwise Ops', 'Which C expression clears ONLY bit 3 of `reg` without altering other bits?', ['`reg &= ~(1U << 3);`', '`reg = 0;`', '`reg |= (1U << 3);`', '`reg >>= 3;`'], 0, 'ANDing with inverted bitmask clears the target bit cleanly.'),
          makeQ('emb-m1-q3', 'Memory Safety', 'Why do safety-critical bare-metal systems avoid dynamic `malloc`/`free` during runtime?', ['Heap fragmentation and non-deterministic allocation times can crash devices running for months.', 'C forbids malloc.', 'Static buffers use external internet.', 'Stack memory is infinite.'], 0, 'Deterministic static pools guarantee bounded RAM usage.'),
          makeQ('emb-m1-q4', 'Data Types', 'Why prefer `<stdint.h>` types (`uint8_t`, `int32_t`) over plain `int` in firmware?', ['Guarantees exact bit-widths across 8-bit, 16-bit, and 32-bit microcontroller architectures.', 'Compiles without a linker.', 'Encrypts UART.', 'Eliminates headers.'], 0, 'Fixed-width types prevent subtle overflow bugs when porting MCUs.'),
        ],
      },
      {
        id: 'emb-m2',
        title: 'Module 2: Hardware Buses (UART, I2C, SPI) & Interrupts',
        weeks: 'Weeks 4–7',
        passPercentage: 70,
        description: 'Interface peripherals reliably using UART, I2C, SPI, DMA, and short deterministic ISRs.',
        topics: ['UART vs I2C vs SPI', 'Pull-up Resistors & Addressing', 'Short ISRs & Ring Buffers', 'Logic Analyzer Debugging'],
        summaryNotes: {
          keyTakeaways: ['Keep ISRs tiny: copy byte/set flag and return—never call `printf()` or `delay()` inside an ISR.', 'I2C uses 2 wires (SDA/SCL) with pull-ups and addresses; SPI uses 4 wires (MOSI/MISO/SCK/CS) for much higher speed.'],
          cheatSheet: ['UART = async 2-wire point-to-point (TX/RX) requiring matching baud rates.'],
          commonPitfalls: ['Missing I2C pull-up resistors or forgetting that TX connects to RX across devices.'],
        },
        questions: [
          makeQ('emb-m2-q1', 'Buses', 'Which protocol uses 2 shared wires (SDA, SCL) with 7-bit device addresses and requires pull-up resistors?', ['I2C', 'SPI', 'Ethernet', 'PCIe'], 0, 'I2C supports multi-device addressing over two open-drain lines with pull-ups.'),
          makeQ('emb-m2-q2', 'ISRs', 'Why is calling `printf()` or a blocking `delay_ms(100)` inside an Interrupt Service Routine dangerous?', ['Blocks lower-priority interrupts, breaks real-time deadlines, and risks non-reentrant lockups.', 'printf deletes Flash.', 'Microcontrollers lack UART.', 'Delays speed up SPI.'], 0, 'ISRs should simply capture data/set a flag and defer heavy work to main loop or task.'),
          makeQ('emb-m2-q3', 'Throughput', 'Between I2C and SPI, which is generally chosen for high-speed displays or SD cards?', ['SPI (full-duplex push-pull clocking reaches tens of MHz).', 'I2C at 100kHz.', 'RS-232 at 9600 baud.', 'Manual GPIO bit-bang.'], 0, 'SPI’s dedicated push-pull data/clock lines support much higher bitrates.'),
          makeQ('emb-m2-q4', 'Buffering', 'What data structure safely passes incoming UART RX bytes from an ISR to the main processing loop?', ['Lock-free single-producer/single-consumer Ring (Circular) Buffer.', 'Recursive linked list with malloc.', 'External SQL DB.', 'Recursive quicksort.'], 0, 'Ring buffers need zero dynamic allocation and have O(1) push/pop.'),
        ],
      },
      {
        id: 'emb-m3',
        title: 'Module 3: Real-Time Operating Systems (FreeRTOS)',
        weeks: 'Weeks 8–11',
        passPercentage: 70,
        description: 'Coordinate concurrent firmware tasks with FreeRTOS priorities, queues, semaphores, and priority inversion fixes.',
        topics: ['Preemptive Task Scheduling', 'Queues vs Semaphores', 'Mutexes & Priority Inheritance', 'Watchdog Timers'],
        summaryNotes: {
          keyTakeaways: ['Never block a task with busy-wait `for` loops—use `vTaskDelay` or queue waits so lower-priority tasks and idle sleep run.', 'Use Mutexes (with priority inheritance) rather than binary semaphores for resource ownership.'],
          cheatSheet: ['Hardware Watchdog resets a hung MCU automatically if firmware stops "kicking" it periodically.'],
          commonPitfalls: ['Priority inversion starving a high-priority task waiting on a low-priority mutex holder.'],
        },
        questions: [
          makeQ('emb-m3-q1', 'RTOS', 'Why use `vTaskDelay()` or wait on a Queue instead of a `while` busy-wait loop inside an RTOS task?', ['Yields the CPU so other tasks (or low-power sleep) can execute while waiting.', 'Increases clock MHz.', 'Clears Flash memory.', 'Disables interrupts.'], 0, 'Blocking OS primitives let the scheduler run ready tasks efficiently.'),
          makeQ('emb-m3-q2', 'Synchronization', 'How does a Mutex with Priority Inheritance solve Priority Inversion?', ['Temporarily boosts the low-priority mutex holder’s priority so it finishes and releases the lock quickly.', 'Deletes the high-priority task.', 'Disables the scheduler forever.', 'Restarts the MCU.'], 0, 'Priority inheritance prevents medium-priority tasks from starving a high-priority waiter.'),
          makeQ('emb-m3-q3', 'Reliability', 'What is the purpose of a Hardware Watchdog Timer (WDT) in deployed IoT devices?', ['Automatically resets the microcontroller if firmware hangs in an infinite loop or deadlock.', 'Measures Wi-Fi signal strength.', 'Charges the battery.', 'Compresses MQTT payloads.'], 0, 'Watchdogs enable unattended field recovery from rare lockups.'),
          makeQ('emb-m3-q4', 'ISR + RTOS', 'When signaling an RTOS task from an ISR in FreeRTOS, which API variant must be used?', ['`...FromISR` variants (e.g., `xQueueSendFromISR`), never standard blocking calls.', 'Standard `malloc`.', '`printf`.', '`vTaskDelay(1000)`.'], 0, 'ISRs cannot block and require interrupt-safe RTOS primitives.'),
        ],
      },
      {
        id: 'emb-m4',
        title: 'Module 4: IoT Connectivity, Low Power & Field OTA',
        weeks: 'Weeks 12–14',
        passPercentage: 75,
        description: 'Connect edge nodes via MQTT/TLS, optimize battery deep-sleep budgets, and ship safe A/B OTA firmware updates.',
        topics: ['MQTT Pub/Sub & QoS', 'Deep Sleep Power Budgets', 'TLS & Device Provisioning', 'Dual-Bank OTA Rollback'],
        summaryNotes: {
          keyTakeaways: ['Radio transmission (Wi-Fi/BLE/Cellular) dominates battery draw—batch readings, wake briefly, transmit, and return to Deep Sleep.', 'Use dual-partition (A/B) OTA slots so power loss mid-update falls back cleanly to the working firmware.'],
          cheatSheet: ['MQTT QoS 0 = at most once; QoS 1 = at least once; QoS 2 = exactly once.'],
          commonPitfalls: ['Shipping single-partition OTA updates that brick devices if Wi-Fi drops mid-flash.'],
        },
        questions: [
          makeQ('emb-m4-q1', 'OTA Safety', 'Why use dual-partition (A/B) flash layouts for Over-The-Air (OTA) firmware updates?', ['If power fails or the new image fails boot self-checks, the bootloader rolls back safely to the last good slot.', 'Doubles CPU clock speed.', 'Eliminates RAM.', 'Removes need for UART.'], 0, 'A/B slots prevent bricking remote devices during interrupted updates.'),
          makeQ('emb-m4-q2', 'Power Budget', 'For a coin-cell/battery IoT sensor reporting every 15 minutes, what yields the biggest battery life extension?', ['Minimizing radio-on time and keeping the MCU in Deep Sleep between short wakeups.', 'Using brighter LEDs.', 'Polling UART continuously in a busy loop.', 'Disabling compiler optimization.'], 0, 'Deep sleep draws microamps vs tens/hundreds of milliamps when Wi-Fi/radio is active.'),
          makeQ('emb-m4-q3', 'MQTT', 'Why is MQTT favored over heavy HTTP polling for constrained IoT telemetry?', ['Lightweight binary header, persistent pub/sub broker decoupling, and built-in QoS + Last Will.', 'MQTT needs no TCP/IP.', 'MQTT encrypts batteries.', 'HTTP cannot send JSON.'], 0, 'Tiny packet overhead saves bandwidth and battery on constrained links.'),
          makeQ('emb-m4-q4', 'IoT Security', 'Why must each IoT device have a unique device certificate/key instead of one hardcoded global password across 10,000 units?', ['Compromising one physical unit does not let attackers impersonate or hijack the entire fleet.', 'Hardcoded passwords do not compile in C.', 'Unique certs double clock frequency.', 'It skips TLS.'], 0, 'Per-device identity enables surgical revocation without breaking the whole fleet.'),
        ],
      },
    ],
  },
};
