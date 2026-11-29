import crypto from 'node:crypto';
import { getResourcesForModule } from './resourcesCatalog.js';
import { EXTRA_ROLE_TEMPLATES, STACK_ADVISORY_BY_ROLE } from './extraRoles.js';
import { generateGeminiCustomRoadmap } from './openInterviewEngine.js';

const SKILL_ALIASES = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  ml: 'machine learning',
  dl: 'deep learning',
  ai: 'artificial intelligence',
  reactjs: 'react',
  nextjs: 'next.js',
  nodejs: 'node.js',
  node: 'node.js',
  postgres: 'postgresql',
  sql: 'sql',
  nosql: 'databases',
  db: 'databases',
  k8s: 'kubernetes',
  aws: 'cloud',
  gcp: 'cloud',
  azure: 'cloud',
  css3: 'css',
  html5: 'html',
  math: 'mathematics',
  stats: 'statistics',
  dsa: 'data structures & algorithms',
};

function normalizeSkill(s) {
  const clean = String(s || '').trim().toLowerCase();
  return SKILL_ALIASES[clean] || clean;
}

function makeQuestion(id, topic, question, options, correctIndex, explanation) {
  return { id, topic, question, options, correctIndex, explanation };
}

const ROLE_TEMPLATES = {
  'ai/ml engineer': {
    roleTitle: 'AI/ML Engineer',
    keywords: ['ai', 'ml', 'machine learning', 'artificial intelligence', 'deep learning', 'llm', 'genai'],
    overview:
      'Design, train, evaluate, and deploy production machine learning and AI systems—from mathematical foundations and feature pipelines to deep learning and MLOps.',
    timelineWeeks: 14,
    requiredSkills: [
      'Python',
      'Mathematics & Linear Algebra',
      'Statistics & Probability',
      'Data Analysis (NumPy/Pandas)',
      'Machine Learning (Scikit-Learn)',
      'Deep Learning (PyTorch)',
      'LLMs & Prompt/RAG Systems',
      'MLOps & Model Deployment',
    ],
    projects: [
      {
        title: 'Customer Churn Prediction Pipeline',
        level: 'Beginner-Intermediate',
        skills: ['Python', 'Pandas', 'Scikit-Learn'],
        description: 'End-to-end tabular ML pipeline with feature engineering, cross-validation, ROC-AUC tuning, and FastAPI inference.',
      },
      {
        title: 'Domain RAG Document Assistant',
        level: 'Intermediate',
        skills: ['Python', 'Embeddings', 'Vector DB', 'APIs'],
        description: 'Build a retrieval-augmented Q&A system over technical PDFs with chunking, evaluation metrics, and citation grounding.',
      },
      {
        title: 'Real-Time Vision Classifier Service',
        level: 'Capstone',
        skills: ['PyTorch', 'Docker', 'FastAPI'],
        description: 'Fine-tune a pretrained vision backbone, export to ONNX, containerize with Docker, and monitor latency.',
      },
    ],
    modules: [
      {
        id: 'aiml-m1',
        title: 'Module 1: Python, Linear Algebra & Statistics',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Master vectorized Python programming, linear algebra intuition, probability distributions, and hypothesis testing.',
        topics: ['NumPy Vectorization', 'Matrix Multiplication & Eigenvalues', 'Probability & Bayes Theorem', 'Gradient Descent Intuition'],
        summaryNotes: {
          keyTakeaways: [
            'Replace Python loops with NumPy vectorized operations to achieve 10–100x speedups via contiguous C memory.',
            'Dot products measure directional alignment; matrix multiplication transforms feature spaces; gradients point toward steepest ascent.',
            'Always split train/validation/test BEFORE fitting scalers or imputers to prevent data leakage.',
          ],
          cheatSheet: [
            'Mean Squared Error (MSE): (1/n) * sum((y - y_hat)^2) — sensitive to outliers.',
            'Bayes Rule: P(A|B) = P(B|A) * P(A) / P(B).',
            'Cosine Similarity: (A · B) / (||A|| * ||B||) — core to embeddings & RAG.',
          ],
          commonPitfalls: [
            'Fitting StandardScaler on the full dataset before train_test_split.',
            'Confusing correlation with causation when selecting features.',
          ],
        },
        questions: [
          makeQuestion(
            'aiml-m1-q1',
            'Data Leakage',
            'When applying StandardScaler to a dataset before training a model, what is the correct practice?',
            [
              'Fit the scaler on the entire dataset, then split into train and test.',
              'Split into train and test first, fit the scaler only on train, and transform both.',
              'Fit separate scalers independently on train and test.',
              'Only scale the target variable y.',
            ],
            1,
            'Fitting on the full dataset or test set leaks test distribution statistics (mean/variance) into training.'
          ),
          makeQuestion(
            'aiml-m1-q2',
            'NumPy Vectorization',
            'Why are vectorized NumPy operations dramatically faster than standard Python for-loops on large arrays?',
            [
              'NumPy automatically uses multi-node GPU clusters.',
              'NumPy stores homogeneous types in contiguous memory and executes compiled C loops.',
              'Python for-loops cannot iterate over floats.',
              'NumPy skips floating-point precision checks.',
            ],
            1,
            'Contiguous typed buffers eliminate per-element Python object boxing and run tight compiled C/SIMD loops.'
          ),
          makeQuestion(
            'aiml-m1-q3',
            'Optimization',
            'In gradient descent, what happens if the learning rate is set too high?',
            [
              'The model converges instantaneously to the global minimum.',
              'Weights oscillate wildly or diverge instead of settling at a minimum.',
              'The dataset automatically shrinks.',
              'Overfitting is completely eliminated.',
            ],
            1,
            'Oversized steps overshoot the valley floor, causing loss oscillation or divergence.'
          ),
          makeQuestion(
            'aiml-m1-q4',
            'Linear Algebra',
            'What does a cosine similarity close to 1.0 between two embedding vectors indicate?',
            [
              'The vectors point in nearly the same direction (high semantic similarity).',
              'The vectors are orthogonal and unrelated.',
              'Both vectors contain only zeros.',
              'Their Euclidean distance is guaranteed to be 0 even with different magnitudes.',
            ],
            0,
            'Cosine similarity measures the angle between vectors; cos(0°) = 1 means aligned direction regardless of scale.'
          ),
          makeQuestion(
            'aiml-m1-q5',
            'Probability',
            'A classifier predicts 99% accuracy on a dataset where 99% of samples are negative and 1% are positive. What is the main issue?',
            [
              'Accuracy is misleading under severe class imbalance; Precision/Recall or PR-AUC should be used.',
              'The model is guaranteed to have zero false negatives.',
              'Standardization was not applied.',
              'The learning rate was too small.',
            ],
            0,
            'A trivial majority-class predictor gets 99% accuracy while missing 100% of positive cases.'
          ),
        ],
      },
      {
        id: 'aiml-m2',
        title: 'Module 2: Classical ML & Feature Engineering',
        weeks: 'Weeks 4–7',
        passPercentage: 70,
        description: 'Build reliable tabular models using Scikit-Learn, cross-validation, regularization, and ensemble methods.',
        topics: ['Bias-Variance Tradeoff', 'Regularization (L1/L2)', 'Tree Ensembles (Random Forest, XGBoost)', 'Cross-Validation & Metrics'],
        summaryNotes: {
          keyTakeaways: [
            'High bias = underfitting (model too simple); high variance = overfitting (memorizing training noise).',
            'L1 (Lasso) drives irrelevant feature weights to zero; L2 (Ridge) shrinks weights smoothly.',
            'Gradient boosted trees (XGBoost/LightGBM) remain state-of-the-art for structured tabular data.',
          ],
          cheatSheet: [
            'Precision = TP / (TP + FP) — use when false positives are costly (spam filter).',
            'Recall = TP / (TP + FN) — use when false negatives are costly (cancer screening).',
            'F1 = 2 * (Precision * Recall) / (Precision + Recall).',
          ],
          commonPitfalls: [
            'Tuning hyperparameters directly on the test set instead of using k-fold CV on train.',
            'One-hot encoding high-cardinality ID columns causing explosion of sparse features.',
          ],
        },
        questions: [
          makeQuestion(
            'aiml-m2-q1',
            'Bias-Variance',
            'Your model gets 99.5% accuracy on training data and 62% on validation data. What is happening and what helps?',
            [
              'Underfitting; add polynomial features and reduce regularization.',
              'Overfitting (high variance); add regularization, more data, or reduce model complexity.',
              'Label leakage; remove the validation set.',
              'Class imbalance; increase learning rate.',
            ],
            1,
            'A huge gap between train and validation performance is classic overfitting (high variance).'
          ),
          makeQuestion(
            'aiml-m2-q2',
            'Regularization',
            'Which regularization technique encourages sparse feature weights (setting weak coefficients to exactly 0)?',
            ['L2 (Ridge)', 'L1 (Lasso)', 'Batch Normalization', 'Dropout'],
            1,
            'L1 penalty creates diamond-shaped constraint corners on axes, driving small weights to exact zeros.'
          ),
          makeQuestion(
            'aiml-m2-q3',
            'Evaluation Metrics',
            'For a medical screening test where missing a sick patient is far worse than an extra follow-up check, which metric should you prioritize?',
            ['Recall (Sensitivity)', 'Specificity only', 'R-squared', 'Training Loss'],
            0,
            'Recall measures the fraction of actual positive cases correctly caught (minimizing false negatives).'
          ),
          makeQuestion(
            'aiml-m2-q4',
            'Ensembles',
            'How does Gradient Boosting differ fundamentally from Random Forest?',
            [
              'Random Forest trains trees sequentially; Gradient Boosting trains independently.',
              'Gradient Boosting trains trees sequentially where each tree fits the residual errors of prior trees.',
              'Random Forest only works for regression.',
              'Gradient Boosting never requires hyperparameter tuning.',
            ],
            1,
            'Bagging (Random Forest) averages parallel independent trees; Boosting builds sequential error-correcting trees.'
          ),
          makeQuestion(
            'aiml-m2-q5',
            'Cross-Validation',
            'Why use StratifiedKFold instead of regular KFold for classification?',
            [
              'It preserves class label proportions across every fold.',
              'It doubles the dataset size.',
              'It skips validation altogether.',
              'It converts categorical labels to text.',
            ],
            0,
            'Stratification ensures minority classes appear proportionally in every train/validation split.'
          ),
        ],
      },
      {
        id: 'aiml-m3',
        title: 'Module 3: Deep Learning, Transformers & RAG',
        weeks: 'Weeks 8–11',
        passPercentage: 70,
        description: 'Understand neural networks in PyTorch, backpropagation, attention mechanisms, fine-tuning, and Retrieval-Augmented Generation.',
        topics: ['PyTorch Autograd & Training Loop', 'CNNs & Transfer Learning', 'Self-Attention & Transformers', 'Embeddings & RAG Architecture'],
        summaryNotes: {
          keyTakeaways: [
            'PyTorch training step order: optimizer.zero_grad() -> forward -> loss -> loss.backward() -> optimizer.step().',
            'Self-attention computes Q, K, V projections so every token attends to relevant context regardless of distance.',
            'RAG grounds LLMs in external up-to-date documents via vector retrieval, reducing hallucinations without full retraining.',
          ],
          cheatSheet: [
            'Model.eval() + torch.no_grad() disables dropout & gradient tracking during inference.',
            'Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V.',
            'Chunk overlap (10–20%) prevents splitting key facts across embedding boundaries.',
          ],
          commonPitfalls: [
            'Forgetting optimizer.zero_grad() in PyTorch, causing gradients to accumulate across batches.',
            'Using model.train() mode during evaluation so Dropout and BatchNorm behave inconsistently.',
          ],
        },
        questions: [
          makeQuestion(
            'aiml-m3-q1',
            'PyTorch Training Loop',
            'What happens if you forget to call optimizer.zero_grad() inside each PyTorch training batch?',
            [
              'The model runs 10x faster.',
              'Gradients accumulate across batches instead of reflecting only the current batch.',
              'Weights stay frozen at initialization.',
              'The loss function converts from CrossEntropy to MSE.',
            ],
            1,
            'PyTorch accumulates gradients in .grad buffers by default; zero_grad() resets them per step.'
          ),
          makeQuestion(
            'aiml-m3-q2',
            'Inference Mode',
            'Why do we call model.eval() and wrap inference in torch.no_grad()?',
            [
              'To freeze Dropout/BatchNorm inference behavior and skip storing activation graphs in memory.',
              'To train the model faster on CPU.',
              'To automatically upload weights to Hugging Face.',
              'To convert tensors to SQL tables.',
            ],
            0,
            'model.eval() sets deterministic layer behavior, while torch.no_grad() saves memory and compute.'
          ),
          makeQuestion(
            'aiml-m3-q3',
            'Transformers',
            'Why is scaled dot-product attention divided by sqrt(d_k)?',
            [
              'To keep dot-product magnitudes bounded so softmax does not saturate into tiny gradients.',
              'To double the vocabulary size.',
              'To remove positional encodings.',
              'To convert embeddings into integers.',
            ],
            0,
            'Large d_k produces large dot products pushing softmax into flat regions with vanishing gradients.'
          ),
          makeQuestion(
            'aiml-m3-q4',
            'RAG Systems',
            'When should you prefer RAG over fine-tuning an LLM?',
            [
              'When knowledge changes frequently and responses need verifiable source citations.',
              'When you want to teach the model a brand-new output format with zero external lookup.',
              'When you have no documents to retrieve.',
              'When latency budget forbids any retrieval step.',
            ],
            0,
            'RAG excels at dynamic private knowledge and citation grounding without expensive weight updates.'
          ),
          makeQuestion(
            'aiml-m3-q5',
            'Transfer Learning',
            'What is the main advantage of fine-tuning a pretrained model vs training from scratch on a small dataset?',
            [
              'Pretrained weights already encode rich general representations, dramatically reducing data and compute needed.',
              'Fine-tuning guarantees 100% accuracy on unseen domains.',
              'It eliminates the need for a validation split.',
              'It removes all bias from training data.',
            ],
            0,
            'Transfer learning reuses learned feature extractors rather than learning low-level patterns from scratch.'
          ),
        ],
      },
      {
        id: 'aiml-m4',
        title: 'Module 4: Production AI, APIs & MLOps',
        weeks: 'Weeks 12–14',
        passPercentage: 75,
        description: 'Serve models reliably with FastAPI, Docker, experiment tracking, evaluation harnesses, and drift monitoring.',
        topics: ['FastAPI Model Serving', 'Docker & Reproducibility', 'Data & Concept Drift', 'Automated Eval Pipelines'],
        summaryNotes: {
          keyTakeaways: [
            'Load ML models once at server startup (lifespan hook), never inside the per-request handler.',
            'Pin dependencies, containerize with Docker, and log model version + input schema for reproducible serving.',
            'Monitor both data drift (input feature shift) and concept drift (relationship between X and y shifts).',
          ],
          cheatSheet: [
            'Data Drift: P(X) changes (e.g., new user demographics).',
            'Concept Drift: P(Y|X) changes (e.g., inflation shifts credit risk).',
            'Latency p95/p99 matters far more than mean latency in production APIs.',
          ],
          commonPitfalls: [
            'Loading multi-gigabyte weights inside each HTTP request.',
            'Deploying without shadow evaluation or fallback responses.',
          ],
        },
        questions: [
          makeQuestion(
            'aiml-m4-q1',
            'Model Serving',
            'In a FastAPI ML inference service, when should you load the trained model weights into memory?',
            [
              'Inside the POST /predict endpoint on every request.',
              'Once during application startup/lifespan and reuse the in-memory instance.',
              'Inside the client browser.',
              'After returning the HTTP response.',
            ],
            1,
            'Loading weights once at startup avoids massive per-request disk I/O and memory spikes.'
          ),
          makeQuestion(
            'aiml-m4-q2',
            'Production Monitoring',
            'A fraud model performs well for 6 months, then precision drops because scammers changed tactics even though transaction amounts look similar. What is this?',
            ['Concept drift', 'Syntax error', 'Underfitting at training time', 'Zero-shot learning'],
            0,
            'Concept drift occurs when the underlying relationship P(Y|X) shifts over time.'
          ),
          makeQuestion(
            'aiml-m4-q3',
            'Containers',
            'Why is Docker critical in MLOps workflows?',
            [
              'It packages exact Python/CUDA libraries and system dependencies so training and serving environments match.',
              'It automatically labels training datasets.',
              'It replaces unit testing.',
              'It compresses model weights to 1 KB.',
            ],
            0,
            'Containers prevent environment mismatches ("works on my laptop") across dev, CI, and cloud serving.'
          ),
          makeQuestion(
            'aiml-m4-q4',
            'Evaluation',
            'Why should you track p95/p99 latency alongside average latency for an AI endpoint?',
            [
              'Tail latency reveals slow requests experienced by real users that averages hide.',
              'p95 latency is always smaller than average latency.',
              'Average latency cannot be measured in Python.',
              'p95 measures model accuracy.',
            ],
            0,
            'A few slow requests (GC pauses, cold starts, large prompts) hurt real UX even if mean latency looks low.'
          ),
        ],
      },
    ],
  },

  'full stack developer': {
    roleTitle: 'Full Stack Developer',
    keywords: ['full stack', 'fullstack', 'web developer', 'mern', 'software engineer', 'web dev'],
    overview:
      'Build complete, scalable web applications end-to-end—spanning accessible React/TypeScript interfaces, secure REST/GraphQL APIs, relational databases, and cloud deployment.',
    timelineWeeks: 12,
    requiredSkills: [
      'HTML & Semantic CSS',
      'JavaScript (ES6+) & Async',
      'TypeScript',
      'React & State Management',
      'Node.js & Express APIs',
      'SQL & Databases (PostgreSQL/SQLite)',
      'Authentication & Web Security',
      'Git & Cloud Deployment',
    ],
    projects: [
      {
        title: 'Task & Sprint Board with Auth',
        level: 'Beginner-Intermediate',
        skills: ['React', 'Express', 'SQLite/PostgreSQL'],
        description: 'Multi-user Kanban workspace with JWT/session auth, optimistic UI updates, and RESTful CRUD endpoints.',
      },
      {
        title: 'Real-Time Collaborative Notes App',
        level: 'Intermediate',
        skills: ['TypeScript', 'React', 'WebSockets', 'Databases'],
        description: 'Live editing workspace with role-based permissions, debounced persistence, and search indexing.',
      },
      {
        title: 'SaaS Job Tracker & Analytics Platform',
        level: 'Capstone',
        skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
        description: 'Full-stack SaaS with OAuth/session security, paginated filtering, automated tests, and CI/CD deploy.',
      },
    ],
    modules: [
      {
        id: 'fs-m1',
        title: 'Module 1: Modern JavaScript, TypeScript & Web Foundations',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Solidify DOM, event loop, Promises/async-await, semantic HTML, responsive CSS, and static typing with TypeScript.',
        topics: ['Event Loop & Microtasks', 'Async/Await & Fetch Error Handling', 'TypeScript Interfaces & Narrowing', 'Responsive Flexbox & Grid'],
        summaryNotes: {
          keyTakeaways: [
            'fetch() only rejects on network failure—always check response.ok for HTTP 4xx/5xx errors.',
            'Microtasks (Promise callbacks) drain completely before the next macrotask (setTimeout) runs.',
            'Use TypeScript discriminated unions for clean loading/success/error UI state modeling.',
          ],
          cheatSheet: [
            'Promise.all([...]) fails fast; Promise.allSettled([...]) waits for every promise outcome.',
            'CSS Grid excels at 2D layouts; Flexbox excels at 1D row/column alignment.',
          ],
          commonPitfalls: [
            'Mutating state objects directly instead of creating immutable copies.',
            'Using `any` in TypeScript instead of `unknown` + type guards.',
          ],
        },
        questions: [
          makeQuestion(
            'fs-m1-q1',
            'Fetch API',
            'What happens when fetch() receives an HTTP 404 or 500 response from the server?',
            [
              'It automatically throws an exception into the catch block.',
              'It resolves normally with response.ok === false, so you must check response.ok explicitly.',
              'It retries 5 times automatically.',
              'It returns null.',
            ],
            1,
            'fetch() only rejects on network/CORS failures; HTTP error codes still resolve the Promise.'
          ),
          makeQuestion(
            'fs-m1-q2',
            'Event Loop',
            'In JavaScript, which runs first after synchronous code finishes: a resolved Promise.then() or setTimeout(fn, 0)?',
            [
              'setTimeout(fn, 0)',
              'Promise.then() because microtasks run before the next macrotask.',
              'They run in random order.',
              'Neither runs in the browser.',
            ],
            1,
            'The microtask queue (Promises) is flushed before the event loop picks up the next macrotask.'
          ),
          makeQuestion(
            'fs-m1-q3',
            'TypeScript',
            'Why is `unknown` safer than `any` in TypeScript?',
            [
              '`unknown` forces type narrowing before performing operations on the value.',
              '`unknown` compiles faster only in Node.',
              '`unknown` disables all type checking.',
              '`any` cannot hold strings.',
            ],
            0,
            '`unknown` preserves type safety by requiring runtime checks before property access or calls.'
          ),
          makeQuestion(
            'fs-m1-q4',
            'CSS Layout',
            'Which CSS tool is best suited for two-dimensional page layouts with explicit rows and columns?',
            ['CSS Grid', 'z-index', 'float: left', 'text-align'],
            0,
            'CSS Grid handles simultaneous row and column track sizing cleanly.'
          ),
        ],
      },
      {
        id: 'fs-m2',
        title: 'Module 2: React Architecture & State Management',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Build composable React components with hooks, derived state, forms, routing, and clean client-server synchronization.',
        topics: ['Component Composition & Props', 'useState, useEffect & Cleanup', 'Derived State vs Redundant State', 'Performance & Keys'],
        summaryNotes: {
          keyTakeaways: [
            'Never store derived values (e.g., filtered lists or totals) in separate useState—compute them during render or with useMemo.',
            'Always provide stable unique IDs (not array index) as React `key` props in dynamic lists.',
            'Return cleanup functions from useEffect to cancel timers, event listeners, or AbortControllers.',
          ],
          cheatSheet: [
            'Controlled inputs bind value={val} + onChange={...} for single source of truth.',
            'Use AbortController inside useEffect fetches to avoid race conditions.',
          ],
          commonPitfalls: [
            'Missing dependency array items in useEffect causing stale closures.',
            'Using array index as key when items can be reordered or deleted.',
          ],
        },
        questions: [
          makeQuestion(
            'fs-m2-q1',
            'React Keys',
            'Why should you avoid using the array index as the `key` prop in a list where items can be inserted or deleted?',
            [
              'React uses keys to match component state to items; shifting indices causes state/DOM mismatches.',
              'React throws a fatal syntax error for numeric keys.',
              'Array indices cannot be rendered in JSX.',
              'It disables CSS styling.',
            ],
            0,
            'Index keys shift when items are added/removed, causing React to reuse state for the wrong item.'
          ),
          makeQuestion(
            'fs-m2-q2',
            'Hooks & Effects',
            'How do you prevent stale async fetch results from overwriting newer state when search input changes rapidly?',
            [
              'Use an AbortController (or ignore flag) in the useEffect cleanup function.',
              'Remove the dependency array completely.',
              'Store the fetch call inside render directly.',
              'Use two useState hooks for the same string.',
            ],
            0,
            'Cleaning up previous requests via AbortController prevents out-of-order responses from committing stale state.'
          ),
          makeQuestion(
            'fs-m2-q3',
            'State Design',
            'You have `items` in state and want to display `completedCount`. What is the cleanest React pattern?',
            [
              'Compute `completedCount` directly from `items` during render instead of duplicating it in useState.',
              'Create a second useState and sync it inside useEffect.',
              'Store it in window.globalCount.',
              'Force a page reload on each toggle.',
            ],
            0,
            'Deriving values directly avoids synchronization bugs and unnecessary double renders.'
          ),
          makeQuestion(
            'fs-m2-q4',
            'Immutability',
            'Why must React state arrays/objects be updated immutably (e.g., `[...prev, item]`) rather than mutated in place (`prev.push(item)`)?',
            [
              'React checks reference equality (Object.is) to detect state changes and trigger re-renders.',
              'JavaScript arrays do not support push() inside functions.',
              'Mutating arrays deletes localStorage.',
              'Express rejects mutated arrays.',
            ],
            0,
            'In-place mutation keeps the same object reference, so React may skip re-rendering.'
          ),
        ],
      },
      {
        id: 'fs-m3',
        title: 'Module 3: Backend APIs, Databases & Auth Security',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Design RESTful Node/Express services, relational SQL schemas, parameterized queries, and secure authentication.',
        topics: ['REST Design & Status Codes', 'SQL Joins, Indexes & Transactions', 'SQL Injection Prevention', 'Password Hashing & Auth Sessions'],
        summaryNotes: {
          keyTakeaways: [
            'Always use parameterized SQL queries (`?` or `$1`)—never concatenate user input into SQL strings.',
            'Hash passwords with slow salted algorithms (scrypt, bcrypt, Argon2)—never plain SHA-256.',
            'Use proper HTTP status codes: 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found.',
          ],
          cheatSheet: [
            '401 = Unauthenticated (who are you?); 403 = Unauthorized (I know you, but not allowed).',
            'Database indexes speed up WHERE/JOIN reads at a slight cost to INSERT/UPDATE writes.',
          ],
          commonPitfalls: [
            'Trusting client-sent `userId` in request body instead of deriving it from verified session/JWT.',
            'N+1 query loops inside API handlers instead of SQL JOINs.',
          ],
        },
        questions: [
          makeQuestion(
            'fs-m3-q1',
            'SQL Security',
            'What is the primary defense against SQL Injection in backend database queries?',
            [
              'Removing spaces from user input.',
              'Using parameterized queries / prepared statements.',
              'Hiding error messages in CSS.',
              'Converting all strings to base64.',
            ],
            1,
            'Parameterized queries separate SQL code structure from user-supplied data values.'
          ),
          makeQuestion(
            'fs-m3-q2',
            'HTTP Status Codes',
            'A user is logged in, but tries to delete another user’s private resource. Which status code should the API return?',
            ['200 OK', '403 Forbidden', '404 Not Implemented', '502 Bad Gateway'],
            1,
            '401 indicates missing/invalid authentication; 403 indicates authenticated user lacks permission.'
          ),
          makeQuestion(
            'fs-m3-q3',
            'Password Security',
            'Why should passwords be hashed with scrypt/bcrypt/Argon2 instead of fast hashes like SHA-256?',
            [
              'Slow, salted key-derivation functions resist brute-force and rainbow-table attacks.',
              'SHA-256 cannot hash strings longer than 8 characters.',
              'bcrypt allows decrypting passwords back to plaintext.',
              'SQLite only stores bcrypt strings.',
            ],
            0,
            'Memory-hard/cost-tunable KDFs with per-user salts make offline cracking orders of magnitude harder.'
          ),
          makeQuestion(
            'fs-m3-q4',
            'Database Performance',
            'What problem does adding an index on a frequently queried foreign key column solve?',
            [
              'Avoids full table scans during WHERE and JOIN lookups.',
              'Automatically encrypts the table.',
              'Eliminates the need for primary keys.',
              'Makes INSERT statements infinitely faster.',
            ],
            0,
            'B-tree indexes allow logarithmic lookups instead of scanning every row.'
          ),
        ],
      },
      {
        id: 'fs-m4',
        title: 'Module 4: Testing, Git Workflows & Production Deployment',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Ship production-ready full-stack apps with automated tests, environment config, CORS/CSP hygiene, and CI/CD.',
        topics: ['Integration & API Testing', 'CORS & Environment Secrets', 'Git Branching & PR Reviews', 'Production Build & Hosting'],
        summaryNotes: {
          keyTakeaways: [
            'Never commit `.env` secrets or API keys to Git—use environment variables and `.env.example`.',
            'Test critical API endpoints (auth, permissions, validation) and core UI flows end-to-end.',
            'Configure CORS allowlists explicitly in production rather than wildcarding authenticated routes.',
          ],
          cheatSheet: [
            'git switch -c feat/name -> commit -> rebase/merge -> PR review.',
            'Build artifacts (`dist/`) are served statically in production behind reverse proxy or Express.',
          ],
          commonPitfalls: [
            'Exposing backend secret keys in Vite `VITE_*` frontend variables.',
            'Skipping error boundaries and loading states in production UI.',
          ],
        },
        questions: [
          makeQuestion(
            'fs-m4-q1',
            'Secrets Management',
            'Why must sensitive API keys never be placed in `VITE_` prefixed client environment variables?',
            [
              'Vite bundles `VITE_*` values directly into public browser JavaScript anyone can inspect.',
              'Vite variables do not work in React.',
              'They slow down CSS compilation.',
              'Browsers delete `VITE_` variables.',
            ],
            0,
            'Anything shipped in frontend bundles is visible in DevTools; secrets belong strictly on the backend.'
          ),
          makeQuestion(
            'fs-m4-q2',
            'CORS',
            'What causes a CORS error in the browser?',
            [
              'The server did not send Access-Control-Allow-Origin headers permitting the frontend origin.',
              'SQLite ran out of disk space.',
              'TypeScript failed to compile.',
              'The user clicked twice.',
            ],
            0,
            'Browsers enforce Same-Origin Policy unless the target server explicitly opts in via CORS headers.'
          ),
          makeQuestion(
            'fs-m4-q3',
            'Git Workflow',
            'What is the purpose of committing a `.env.example` file while ignoring `.env` in `.gitignore`?',
            [
              'Documents required configuration keys for teammates without leaking actual secrets.',
              'Encrypts `.env` automatically.',
              'Allows GitHub Actions to bypass authentication.',
              'Replaces `package.json`.',
            ],
            0,
            'Teammates know which env vars to configure locally while real credentials stay private.'
          ),
          makeQuestion(
            'fs-m4-q4',
            'Production Readiness',
            'What is the best place to validate request payloads before writing to the database?',
            [
              'Only in HTML `required` attributes.',
              'On the backend API handler (and optionally mirrored on the frontend for UX).',
              'Only inside CSS media queries.',
              'Never—databases reject everything safely.',
            ],
            1,
            'Client validation improves UX, but server validation is mandatory because clients can be bypassed.'
          ),
        ],
      },
    ],
  },

  'data scientist': {
    roleTitle: 'Data Scientist',
    keywords: ['data scientist', 'data science', 'analytics', 'analyst', 'statistics'],
    overview:
      'Turn messy real-world datasets into actionable business decisions through statistical inference, EDA, predictive modeling, A/B experimentation, and compelling storytelling.',
    timelineWeeks: 12,
    requiredSkills: ['Python', 'SQL', 'Statistics & Hypothesis Testing', 'Pandas & Data Cleaning', 'Data Visualization', 'Machine Learning', 'A/B Testing'],
    projects: [
      {
        title: 'E-Commerce Funnel & Cohort Retention Analysis',
        level: 'Beginner-Intermediate',
        skills: ['SQL', 'Pandas', 'Matplotlib/Seaborn'],
        description: 'Analyze user drop-off across checkout stages and compute 30/60/90-day cohort retention curves.',
      },
      {
        title: 'A/B Test Experimentation Engine',
        level: 'Intermediate',
        skills: ['Statistics', 'Python', 'SciPy'],
        description: 'Design sample size calculators, run t-tests/chi-square tests, and detect novelty/peeking effects.',
      },
      {
        title: 'Dynamic Pricing & Demand Forecast Model',
        level: 'Capstone',
        skills: ['Scikit-Learn', 'Time Series', 'Storytelling'],
        description: 'Forecast SKU demand across seasonality windows and quantify revenue uplift with confidence intervals.',
      },
    ],
    modules: [
      {
        id: 'ds-m1',
        title: 'Module 1: SQL Analytics & Exploratory Data Analysis',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Query relational warehouses fluently with window functions and perform rigorous EDA in Pandas.',
        topics: ['SQL Window Functions & CTEs', 'Handling Missing Values & Outliers', 'Distribution Analysis', 'Visual Storytelling'],
        summaryNotes: {
          keyTakeaways: [
            'Window functions (ROW_NUMBER, LAG, SUM OVER) compute rankings and running totals without collapsing rows.',
            'Inspect missingness mechanisms (MCAR vs MAR vs MNAR) before imputing.',
          ],
          cheatSheet: ['Median + IQR are robust to skewed outliers; Mean + SD are sensitive to them.'],
          commonPitfalls: ['Dropping missing rows blindly and introducing survivorship bias.'],
        },
        questions: [
          makeQuestion('ds-m1-q1', 'SQL', 'Which SQL feature calculates a 7-day rolling average without collapsing rows?', ['GROUP BY only', 'Window functions (OVER PARTITION BY / ORDER BY)', 'DROP TABLE', 'INNER JOIN'], 1, 'Window functions retain row granularity while computing aggregates across a frame.'),
          makeQuestion('ds-m1-q2', 'Statistics', 'For heavily right-skewed income data, which metric best represents the "typical" earner?', ['Median', 'Maximum', 'Range', 'Variance'], 0, 'Median is unaffected by extreme high-income outliers.'),
          makeQuestion('ds-m1-q3', 'Data Cleaning', 'Why inspect WHY values are missing before filling them with the column mean?', ['Mean imputation distorts variance and fails if missingness is correlated with the outcome.', 'Pandas forbids mean imputation.', 'Means only work on text.', 'It deletes primary keys.'], 0, 'Non-random missingness carries signal that naive mean imputation destroys.'),
          makeQuestion('ds-m1-q4', 'EDA', 'What does a correlation coefficient r = 0 between X and Y guarantee?', ['No linear relationship—though a strong non-linear relationship (e.g., parabola) may still exist.', 'X and Y are completely independent.', 'Both variables have mean 0.', 'Y is constant.'], 0, 'Pearson correlation only measures linear association.'),
        ],
      },
      {
        id: 'ds-m2',
        title: 'Module 2: Statistical Inference & A/B Testing',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Design trustworthy experiments, compute p-values, confidence intervals, statistical power, and avoid p-hacking.',
        topics: ['Central Limit Theorem', 'p-values & Type I/II Errors', 'Power & Sample Size', 'Multiple Testing Correction'],
        summaryNotes: {
          keyTakeaways: [
            'Never stop an A/B test early just because p < 0.05 ("peeking" inflates false positives).',
            'Statistical significance ≠ practical business significance; always check effect size and CI.',
          ],
          cheatSheet: ['Alpha (Type I error) = false positive rate; Power = 1 - Beta = probability of detecting a true effect.'],
          commonPitfalls: ['Running 20 metrics at alpha=0.05 without Bonferroni/FDR correction.'],
        },
        questions: [
          makeQuestion('ds-m2-q1', 'A/B Testing', 'What happens when a team checks p-values daily and stops the A/B test the moment p < 0.05?', ['False positive rate increases substantially above 5% (peeking problem).', 'Statistical power reaches 100%.', 'Sample size bias disappears.', 'Confidence intervals become narrower accurately.'], 0, 'Repeated significance testing without sequential bounds inflates Type I errors.'),
          makeQuestion('ds-m2-q2', 'Inference', 'A 95% confidence interval for lift is [+0.01%, +0.02%]. How should you advise stakeholders?', ['Statistically significant, but likely too tiny in practical business impact to justify costly rollout.', 'Guaranteed 95% revenue increase.', 'The sample size was too small to detect significance.', 'Reject the data immediately.'], 0, 'Huge sample sizes make tiny effects statistically significant; effect size determines ROI.'),
          makeQuestion('ds-m2-q3', 'Power', 'Increasing sample size in an experiment primarily:', ['Increases statistical power and narrows confidence intervals.', 'Increases Type I error alpha.', 'Changes the true population parameter.', 'Eliminates randomization.'], 0, 'Larger N reduces standard error, boosting power to detect smaller true differences.'),
          makeQuestion('ds-m2-q4', 'Hypothesis Testing', 'What is a p-value?', ['The probability of observing data at least this extreme assuming the null hypothesis is true.', 'The probability that the null hypothesis is true.', 'The model accuracy on test data.', 'The percentage of missing rows.'], 0, 'p-value is P(data | H0), NOT P(H0 | data).'),
        ],
      },
      {
        id: 'ds-m3',
        title: 'Module 3: Predictive Modeling & Interpretability',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Build regression, classification, and time-series models while explaining predictions with SHAP and feature importance.',
        topics: ['Regression Diagnostics', 'Classification Threshold Tuning', 'Time-Series Splits', 'SHAP & Model Explainability'],
        summaryNotes: {
          keyTakeaways: [
            'Never use random K-fold cross-validation on time-series data—use forward-chaining / expanding window splits.',
            'SHAP values attribute each prediction fairly across features using cooperative game theory.',
          ],
          cheatSheet: ['Probability threshold 0.5 is arbitrary—tune threshold to business cost matrix.'],
          commonPitfalls: ['Using future data features ("lookahead leakage") in time-series forecasting.'],
        },
        questions: [
          makeQuestion('ds-m3-q1', 'Time Series', 'Why is random K-fold cross-validation invalid for forecasting next month’s sales?', ['Future observations would leak into training folds, giving overly optimistic errors.', 'K-fold cannot run on numerical columns.', 'Sales data has no variance.', 'Random splits take longer than sequential splits.'], 0, 'Temporal ordering must be respected so models only train on the past to predict the future.'),
          makeQuestion('ds-m3-q2', 'Explainability', 'Why are SHAP values often preferred over global tree split counts?', ['SHAP provides consistent local (per-prediction) and global feature attributions.', 'SHAP removes the need for training data.', 'SHAP increases inference speed by 100x.', 'Tree split counts are always zero.'], 0, 'SHAP explains individual decisions as well as global impact consistently.'),
          makeQuestion('ds-m3-q3', 'Thresholds', 'When predicting loan default probabilities, how should the classification cutoff be chosen?', ['By optimizing expected business cost/profit rather than defaulting blindly to 0.5.', 'Always use 0.5.', 'Always use 0.99.', 'Sort alphabetically.'], 0, 'False positives and false negatives carry asymmetric financial costs.'),
          makeQuestion('ds-m3-q4', 'Feature Engineering', 'What does multicollinearity among linear regression predictors cause?', ['Unstable, high-variance coefficient estimates that are hard to interpret individually.', '100% test R-squared.', 'Zero residuals.', 'Automatic conversion to classification.'], 0, 'Correlated predictors make individual slopes indeterminate without affecting overall prediction much.'),
        ],
      },
      {
        id: 'ds-m4',
        title: 'Module 4: Stakeholder Communication & Decision Science',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Translate model metrics into executive recommendations, KPIs, and reproducible notebooks/dashboards.',
        topics: ['North Star Metrics & Guardrails', 'Executive Storytelling', 'Reproducible Pipelines', 'Causal Inference Intro'],
        summaryNotes: {
          keyTakeaways: [
            'Pair every primary target KPI with guardrail metrics (e.g., clicks vs bounce rate/refunds).',
            'Lead presentations with the decision and business impact first, methodology second.',
          ],
          cheatSheet: ['Difference-in-Differences & Propensity Matching help estimate causal impact when A/B tests are impossible.'],
          commonPitfalls: ['Presenting ROC-AUC to non-technical stakeholders instead of dollar/user impact.'],
        },
        questions: [
          makeQuestion('ds-m4-q1', 'Product Metrics', 'You optimize a feed algorithm for clicks and clicks rise 15%, but 7-day user retention drops. What type of metric was missing?', ['Guardrail metric', 'Hyperparameter', 'Learning rate', 'Primary key'], 0, 'Guardrail metrics protect long-term user trust and health while optimizing short-term targets.'),
          makeQuestion('ds-m4-q2', 'Communication', 'What makes a data science executive summary effective?', ['Leading with clear recommendation, quantified impact, key assumptions, and risks.', 'Showing 40 raw Python tracebacks.', 'Only reporting p-values to 8 decimal places.', 'Hiding data limitations.'], 0, 'Decision-makers need actionable clarity plus honest caveats.'),
          makeQuestion('ds-m4-q3', 'Causal Inference', 'When a randomized A/B test is unethical or infeasible, which approach estimates causal effects from observational data?', ['Propensity score matching / Difference-in-Differences', 'Shuffling column names', 'Removing validation data', 'K-means clustering'], 0, 'Quasi-experimental designs help control confounding in observational settings.'),
          makeQuestion('ds-m4-q4', 'Reproducibility', 'Why package data cleaning scripts into modular pipelines instead of ad-hoc notebook cells executed out of order?', ['Ensures deterministic, auditable, and repeatable results across runs.', 'Notebooks cannot plot charts.', 'Python forbids functions inside notebooks.', 'It eliminates the need for SQL.'], 0, 'Out-of-order notebook state is a major source of irreproducible analyses.'),
        ],
      },
    ],
  },

  'cloud & devops engineer': {
    roleTitle: 'Cloud & DevOps Engineer',
    keywords: ['devops', 'cloud', 'sre', 'kubernetes', 'aws', 'docker', 'platform engineer'],
    overview:
      'Automate infrastructure, CI/CD delivery pipelines, container orchestration, security posture, and observable reliability at cloud scale.',
    timelineWeeks: 12,
    requiredSkills: ['Linux & Networking', 'Git & CI/CD', 'Docker & Containers', 'Kubernetes', 'Terraform (IaC)', 'Cloud (AWS/GCP/Azure)', 'Monitoring & Observability'],
    projects: [
      {
        title: 'Containerized Multi-Service CI/CD Pipeline',
        level: 'Beginner-Intermediate',
        skills: ['Docker', 'GitHub Actions', 'Linux'],
        description: 'Automated build, security scan, test, and zero-downtime deploy pipeline for a full-stack app.',
      },
      {
        title: 'Terraform VPC + Managed Kubernetes Infrastructure',
        level: 'Intermediate',
        skills: ['Terraform', 'AWS/GCP', 'Networking'],
        description: 'Provision reproducible private/public subnets, IAM least-privilege roles, and autoscaling cluster.',
      },
      {
        title: 'SLO Observability & Incident Runbook Stack',
        level: 'Capstone',
        skills: ['Prometheus', 'Grafana', 'Kubernetes'],
        description: 'Instrument golden signals (latency, traffic, errors, saturation) with automated alert routing.',
      },
    ],
    modules: [
      {
        id: 'do-m1',
        title: 'Module 1: Linux, Networking & Shell Automation',
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: 'Master Linux processes, permissions, systemd, DNS, HTTP/TLS, TCP ports, and bash scripting.',
        topics: ['Processes, Ports & File Permissions', 'DNS, TCP/IP & TLS Handshake', 'SSH & Reverse Proxies (Nginx)', 'Shell Scripting'],
        summaryNotes: {
          keyTakeaways: [
            'Inspect ports with `ss -tulnp`, processes with `ps/top`, and service logs with `journalctl`.',
            'Reverse proxies terminate TLS, balance load, and shield backend application ports.',
          ],
          cheatSheet: ['chmod 600 ~/.ssh/id_ed25519 (owner read/write only).', 'DNS A -> IPv4, CNAME -> alias, TXT -> verification.'],
          commonPitfalls: ['Running application containers as root or using `chmod 777` to "fix" permissions.'],
        },
        questions: [
          makeQuestion('do-m1-q1', 'Linux', 'Why is `chmod 777` considered a dangerous anti-pattern on servers?', ['It grants read, write, and execute permissions to every local user and compromised process.', 'It deletes the file.', 'It blocks SSH completely.', 'It disables TCP.'], 0, 'World-writable/executable files violate least privilege.'),
          makeQuestion('do-m1-q2', 'Networking', 'Which protocol translates human-readable domain names into IP addresses?', ['DNS', 'SSH', 'ARP only', 'SMTP'], 0, 'Domain Name System resolves hostnames to IPs.'),
          makeQuestion('do-m1-q3', 'Reverse Proxy', 'What is a primary benefit of placing Nginx in front of Node/Python app servers?', ['TLS termination, static caching, rate limiting, and load balancing.', 'It compiles Python to C++.', 'It replaces databases.', 'It writes React components.'], 0, 'Reverse proxies handle edge concerns cleanly before traffic hits app workers.'),
          makeQuestion('do-m1-q4', 'Troubleshooting', 'A service fails to start claiming port 8080 is in use. Which command helps identify the process holding port 8080 on Linux?', ['ss -tulnp | grep 8080', 'rm -rf /tmp', 'mkdir 8080', 'cat /etc/hostname'], 0, '`ss -tulnp` lists listening TCP/UDP sockets and owning PIDs.'),
        ],
      },
      {
        id: 'do-m2',
        title: 'Module 2: Docker & CI/CD Pipelines',
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: 'Write slim multi-stage Dockerfiles and automated GitHub Actions build/test/deploy workflows.',
        topics: ['Multi-Stage Docker Builds', 'Layer Caching', 'CI/CD Gates & Artifacts', 'Container Security'],
        summaryNotes: {
          keyTakeaways: [
            'Order Dockerfile steps from least frequently changing (package install) to most frequent (source copy) for fast layer caching.',
            'Multi-stage builds keep compilers/devDependencies out of final production images.',
          ],
          cheatSheet: ['Always run containers with a non-root `USER` in production Dockerfiles.'],
          commonPitfalls: ['Copying `.git` or `node_modules` without a `.dockerignore` file.'],
        },
        questions: [
          makeQuestion('do-m2-q1', 'Docker', 'What is the main purpose of multi-stage Docker builds?', ['Produce small, secure runtime images without build tools or dev dependencies.', 'Run 5 databases in one container.', 'Skip writing tests.', 'Bypass Linux permissions.'], 0, 'Separating build and runtime stages cuts image size and attack surface dramatically.'),
          makeQuestion('do-m2-q2', 'Caching', 'Why copy `package.json` and run `npm ci` BEFORE copying application source code in a Dockerfile?', ['So dependency layers remain cached when only source code changes.', 'Docker forbids copying source first.', 'npm ci deletes source code.', 'It doubles CPU cores.'], 0, 'Layer cache invalidates at the first changed instruction; keeping stable dependencies earlier speeds rebuilds.'),
          makeQuestion('do-m2-q3', 'CI/CD', 'In a CI pipeline, what is the difference between `npm install` and `npm ci`?', ['`npm ci` strictly installs exact versions from package-lock.json cleanly.', '`npm ci` ignores package-lock.json.', '`npm ci` deploys directly to AWS.', 'They are identical.'], 0, '`npm ci` guarantees deterministic lockfile builds for CI.'),
          makeQuestion('do-m2-q4', 'Security', 'Why include a `.dockerignore` file?', ['Excludes `.env`, `.git`, and local caches from the build context for speed and secret safety.', 'Installs Docker Compose.', 'Restarts stopped containers.', 'Formats YAML files.'], 0, 'Prevents accidental secret leakage and bloated build context uploads.'),
        ],
      },
      {
        id: 'do-m3',
        title: 'Module 3: Cloud Infrastructure & Terraform (IaC)',
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: 'Provision networks, IAM least-privilege roles, and declarative infrastructure using Terraform.',
        topics: ['IAM Least Privilege', 'VPC Subnets & Security Groups', 'Terraform State & Plan/Apply', 'Kubernetes Pods & Deployments'],
        summaryNotes: {
          keyTakeaways: [
            'Store Terraform state remotely (e.g., encrypted S3 + state locking) for team collaboration—never commit state secrets to Git.',
            'Run `terraform plan` to review exact diffs before `terraform apply`.',
          ],
          cheatSheet: ['Kubernetes Deployment manages ReplicaSets -> Pods; Service provides stable virtual IP/DNS.'],
          commonPitfalls: ['Granting wildcard `AdministratorAccess` IAM policies to application roles.'],
        },
        questions: [
          makeQuestion('do-m3-q1', 'IaC', 'Why must Terraform state files be stored in a secure remote backend with locking for teams?', ['Prevents concurrent conflicting `apply` runs and protects sensitive resource attributes.', 'Terraform only runs on S3.', 'Local state deletes AWS accounts.', 'Git automatically executes Terraform.'], 0, 'State locking avoids race conditions and state corruption across teammates/CI.'),
          makeQuestion('do-m3-q2', 'Cloud Security', 'What does the Principle of Least Privilege mean for cloud IAM?', ['Grant each user or service only the minimal actions and resources needed for its job.', 'Share one root password across the team.', 'Make every S3 bucket public.', 'Disable logging.'], 0, 'Minimizes blast radius if credentials are compromised.'),
          makeQuestion('do-m3-q3', 'Kubernetes', 'Why do Kubernetes workloads sit behind a Service rather than talking directly to Pod IPs?', ['Pod IPs are ephemeral and change on restarts/scaling; Services provide stable discovery and load balancing.', 'Pods cannot receive TCP traffic.', 'Services encrypt passwords.', 'Services replace Dockerfiles.'], 0, 'Services decouple consumers from ephemeral pod lifecycles.'),
          makeQuestion('do-m3-q4', 'Probes', 'In Kubernetes, what happens when a Pod’s `readinessProbe` fails?', ['Traffic stops being routed to that Pod via its Service until it becomes ready again.', 'Kubernetes deletes the cluster.', 'The Pod gets more CPU.', 'Docker uninstalls itself.'], 0, 'Readiness controls traffic routing; liveness controls container restarts.'),
        ],
      },
      {
        id: 'do-m4',
        title: 'Module 4: Observability, SLOs & Incident Response',
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: 'Implement structured logging, Prometheus metrics, error budgets, and blameless postmortems.',
        topics: ['Logs, Metrics & Distributed Traces', 'SLIs, SLOs & Error Budgets', 'Alert Fatigue Prevention', 'Blameless Postmortems'],
        summaryNotes: {
          keyTakeaways: [
            'SLI = measured indicator (e.g., % requests < 200ms); SLO = target goal (99.9%); Error Budget = allowed unreliability (0.1%).',
            'Alert on symptoms affecting users (burn rate/error budget), not every noisy CPU spike.',
          ],
          cheatSheet: ['Four Golden Signals: Latency, Traffic, Errors, Saturation.'],
          commonPitfalls: ['Blaming individuals in postmortems instead of fixing systemic gaps in tooling/runbooks.'],
        },
        questions: [
          makeQuestion('do-m4-q1', 'SRE', 'If a service has a 99.9% availability SLO over 30 days, what is its Error Budget?', ['0.1% allowable downtime/errors (~43 minutes) to spend on releases and experiments.', '100% uptime required with zero deploys.', '99.9% CPU usage.', 'Zero logging allowed.'], 0, 'Error budgets balance reliability with release velocity.'),
          makeQuestion('do-m4-q2', 'Observability', 'Which pillar of observability connects a single user request across multiple microservices?', ['Distributed Tracing (Trace/Span IDs)', 'Cron jobs', 'CSS Grid', 'Static HTML'], 0, 'Traces follow causal spans end-to-end across service boundaries.'),
          makeQuestion('do-m4-q3', 'Alerting', 'How do SRE teams avoid pager/alert fatigue?', ['Page only on actionable user-impacting SLO burn/symptoms; route non-urgent warnings to tickets.', 'Mute all alerts permanently.', 'Send SMS for every INFO log.', 'Restart servers every hour.'], 0, 'Actionable symptom-based alerts protect on-call focus.'),
          makeQuestion('do-m4-q4', 'Culture', 'Why are postmortems kept "blameless"?', ['Encourages engineers to surface root causes openly so systems and guardrails improve.', 'To avoid writing documentation.', 'Because incidents never have technical causes.', 'To skip fixing bugs.'], 0, 'Psychological safety reveals systemic failures rather than hiding mistakes.'),
        ],
      },
    ],
  },
};

const BASE_CATEGORIES = {
  'ai/ml engineer': 'Data & AI',
  'full stack developer': 'Software & Web',
  'data scientist': 'Data & AI',
  'cloud & devops engineer': 'Cloud & Infrastructure',
};

const ALL_ROLE_TEMPLATES = Object.fromEntries(
  Object.entries({ ...ROLE_TEMPLATES, ...EXTRA_ROLE_TEMPLATES }).map(([key, tpl]) => [
    key,
    {
      ...tpl,
      category: tpl.category || BASE_CATEGORIES[key] || 'Technology',
      stackAdvisory: tpl.stackAdvisory || STACK_ADVISORY_BY_ROLE[key] || null,
    },
  ])
);

export function getAvailableRolesCatalog() {
  return Object.values(ALL_ROLE_TEMPLATES).map((tpl) => {
    const rec = tpl.stackAdvisory?.options?.find((o) => o.recommended) || tpl.stackAdvisory?.options?.[0] || null;
    return {
      roleTitle: tpl.roleTitle,
      category: tpl.category,
      timelineWeeks: tpl.timelineWeeks,
      overview: tpl.overview,
      recommendedStack: rec ? rec.name : null,
    };
  });
}

function findTemplateForRole(roleInput) {
  const lower = String(roleInput || '').toLowerCase();
  for (const key of Object.keys(ALL_ROLE_TEMPLATES)) {
    const tpl = ALL_ROLE_TEMPLATES[key];
    if (lower.includes(key) || tpl.keywords.some((kw) => lower.includes(kw))) {
      return tpl;
    }
  }
  return null;
}

export function getStackAdvisoryForRole(roleTitle) {
  const tpl = findTemplateForRole(roleTitle);
  return tpl?.stackAdvisory || null;
}

function buildDynamicRoleTemplate(rawRole) {
  const cleanRole = String(rawRole || 'Software Engineer')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const slug = cleanRole.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return {
    roleTitle: cleanRole,
    overview: `Structured, industry-aligned roadmap to become job-ready as a ${cleanRole}—covering core fundamentals, domain tooling, real-world architecture, portfolio projects, and production best practices.`,
    timelineWeeks: 12,
    requiredSkills: [
      `${cleanRole} Core Fundamentals`,
      'Problem Solving & Data Structures',
      'Git & Collaborative Workflows',
      'System & Architecture Design',
      'Testing & Debugging',
      'APIs & Data Persistence',
      'Production Deployment & Security',
    ],
    projects: [
      {
        title: `${cleanRole} Starter Toolkit & CLI/App`,
        level: 'Beginner-Intermediate',
        skills: ['Core Fundamentals', 'Git', 'Testing'],
        description: `Build a clean, well-tested foundational project applying core ${cleanRole} principles with automated checks.`,
      },
      {
        title: `End-to-End ${cleanRole} Production System`,
        level: 'Intermediate',
        skills: ['APIs', 'Data Persistence', 'Architecture'],
        description: `Design and implement a multi-component workflow tailored to real ${cleanRole} day-to-day scenarios.`,
      },
      {
        title: `Scalable ${cleanRole} Capstone Portfolio Piece`,
        level: 'Capstone',
        skills: ['System Design', 'Deployment', 'Observability'],
        description: `Ship a documented, benchmarked capstone demonstrating production reliability, metrics, and trade-off analysis.`,
      },
    ],
    modules: [
      {
        id: `${slug}-m1`,
        title: `Module 1: ${cleanRole} Foundations & Tooling`,
        weeks: 'Weeks 1–3',
        passPercentage: 70,
        description: `Master core concepts, environment setup, Git workflows, and problem-solving patterns essential for ${cleanRole}.`,
        topics: [`${cleanRole} Core Concepts`, 'Version Control (Git)', 'Debugging & Clean Code', 'Complexity & Trade-offs'],
        summaryNotes: {
          keyTakeaways: [
            `Strong ${cleanRole} engineers prioritize clear problem decomposition before writing code or configuring tools.`,
            'Use small, atomic Git commits with descriptive messages and automated checks early.',
            'Understand time, memory, and operational trade-offs when choosing abstractions.',
          ],
          cheatSheet: [
            'Read error stack traces bottom-to-top or at the first failing user frame.',
            'Break unfamiliar requirements into inputs, transformations, edge cases, and outputs.',
          ],
          commonPitfalls: [
            'Jumping into frameworks without understanding underlying fundamentals.',
            'Skipping small verifiable milestones in favor of giant untested rewrites.',
          ],
        },
        questions: [
          makeQuestion(
            `${slug}-m1-q1`,
            'Engineering Fundamentals',
            `When starting a new ${cleanRole} task with ambiguous requirements, what is the strongest first step?`,
            [
              'Clarify inputs, constraints, success criteria, and edge cases before designing the solution.',
              'Copy random snippets without reading constraints.',
              'Optimize prematurely before a working baseline exists.',
              'Skip version control until the end.',
            ],
            0,
            'Clarifying constraints and success criteria prevents wasted effort and rework.'
          ),
          makeQuestion(
            `${slug}-m1-q2`,
            'Version Control',
            'Why are small, focused Git commits on feature branches preferred over one massive commit?',
            [
              'Easier code reviews, safer rollbacks, and clearer bisecting when bugs appear.',
              'Git limits commits to 10 lines.',
              'Small commits bypass unit tests.',
              'Large commits cannot be pushed to GitHub.',
            ],
            0,
            'Atomic commits make debugging, reviewing, and reverting surgical and safe.'
          ),
          makeQuestion(
            `${slug}-m1-q3`,
            'Debugging',
            'What is the most reliable debugging workflow when a component fails unexpectedly?',
            [
              'Reproduce reliably with minimal input, inspect state/logs, isolate the failing boundary, and add a regression test.',
              'Restart the machine repeatedly without checking logs.',
              'Delete error handling so exceptions disappear.',
              'Change five unrelated files at once.',
            ],
            0,
            'Reproducing and isolating the boundary ensures you fix the root cause, not a symptom.'
          ),
          makeQuestion(
            `${slug}-m1-q4`,
            'Trade-offs',
            'When evaluating two technical approaches, what should guide your choice?',
            [
              'Measured requirements: correctness, maintainability, latency/cost, and team familiarity.',
              'Always picking the newest hyped library regardless of fit.',
              'Picking whichever requires the most code.',
              'Avoiding documentation completely.',
            ],
            0,
            'Good engineering aligns technical complexity directly with real system constraints.'
          ),
        ],
      },
      {
        id: `${slug}-m2`,
        title: `Module 2: Core ${cleanRole} Stack & Data Flows`,
        weeks: 'Weeks 4–6',
        passPercentage: 70,
        description: `Build practical competence with core ${cleanRole} workflows, data contracts, APIs, and validation.`,
        topics: ['Data Contracts & Validation', 'Error Handling & Resilience', 'Modular Design', 'Integration Patterns'],
        summaryNotes: {
          keyTakeaways: [
            'Validate all external inputs at system boundaries so internal logic remains clean and predictable.',
            'Design clear interfaces/contracts between modules so components can evolve independently.',
          ],
          cheatSheet: [
            'Fail fast with actionable error messages rather than silently corrupting state.',
            'Separate pure business logic from I/O (network, DB, filesystem) for effortless testing.',
          ],
          commonPitfalls: [
            'Tightly coupling UI/transport code with business rules and storage queries.',
            'Swallowing exceptions silently in empty catch blocks.',
          ],
        },
        questions: [
          makeQuestion(
            `${slug}-m2-q1`,
            'Architecture',
            'Why separate core domain logic from external I/O (databases, HTTP requests, file system)?',
            [
              'Makes core logic fast to unit test, easier to reason about, and resilient to infrastructure changes.',
              'Because languages forbid I/O inside functions.',
              'To double network latency.',
              'To eliminate all configuration files.',
            ],
            0,
            'Decoupling business rules from I/O keeps systems modular and testable.'
          ),
          makeQuestion(
            `${slug}-m2-q2`,
            'Error Handling',
            'What is the danger of an empty `catch (err) {}` block in production code?',
            [
              'Failures go completely unnoticed, leading to silent data corruption and impossible debugging.',
              'It crashes the CPU hardware.',
              'It makes code run slower.',
              'It leaks passwords to CSS.',
            ],
            0,
            'Silent failures mask real bugs until downstream damage compounds.'
          ),
          makeQuestion(
            `${slug}-m2-q3`,
            'Validation',
            'Where should untrusted external data be validated and sanitized?',
            [
              'At the server/system entry boundary before reaching core logic or storage.',
              'Only in client tooltips.',
              'Never—assume callers always send valid payloads.',
              'Only after saving to the database.',
            ],
            0,
            'Boundary validation guards integrity and security across all callers.'
          ),
          makeQuestion(
            `${slug}-m2-q4`,
            'Modularity',
            'What makes an interface or API contract easy for teammates to maintain?',
            [
              'Consistent naming, predictable error shapes, explicit types/schemas, and backward compatibility.',
              'Undocumented magic numbers.',
              'Returning different schemas randomly per call.',
              'Requiring 15 positional parameters.',
            ],
            0,
            'Predictable, explicit contracts reduce integration bugs.'
          ),
        ],
      },
      {
        id: `${slug}-m3`,
        title: `Module 3: Applied Systems, Testing & Performance`,
        weeks: 'Weeks 7–9',
        passPercentage: 70,
        description: `Apply automated testing, profiling, security hygiene, and scalable architecture to ${cleanRole} systems.`,
        topics: ['Unit & Integration Testing', 'Security & Least Privilege', 'Caching & Bottleneck Profiling', 'Concurrency Safety'],
        summaryNotes: {
          keyTakeaways: [
            'Measure bottlenecks with profiling/metrics before optimizing—intuition often guesses wrong.',
            'Write tests covering happy paths, boundary conditions, and failure/permission cases.',
          ],
          cheatSheet: [
            'Test pyramid: many fast unit tests -> focused integration tests -> critical end-to-end tests.',
          ],
          commonPitfalls: [
            'Testing implementation internals rather than observable behavior, causing brittle tests.',
            'Adding caching without an invalidation strategy.',
          ],
        },
        questions: [
          makeQuestion(
            `${slug}-m3-q1`,
            'Performance',
            'What should always precede performance optimization work?',
            [
              'Measuring/profiling actual latency, throughput, or memory bottlenecks.',
              'Rewriting everything in assembly immediately.',
              'Removing all tests.',
              'Guessing which function looks slowest.',
            ],
            0,
            'Profiling identifies the true hot path rather than wasting time optimizing non-bottlenecks.'
          ),
          makeQuestion(
            `${slug}-m3-q2`,
            'Testing',
            'Why prioritize testing observable behavior over private internal implementation details?',
            [
              'Tests survive healthy refactoring without breaking while still catching real regressions.',
              'Private methods cannot fail.',
              'Observable tests never require assertions.',
              'It skips edge cases.',
            ],
            0,
            'Behavior-focused tests validate what users/callers rely on rather than coupling to internal structure.'
          ),
          makeQuestion(
            `${slug}-m3-q3`,
            'Security',
            'What does "defense in depth" mean when building systems?',
            [
              'Layering independent safeguards (auth, validation, least privilege, logging) so one failure does not compromise everything.',
              'Relying solely on frontend hidden buttons.',
              'Putting all secrets in one public file.',
              'Disabling HTTPS internally and externally.',
            ],
            0,
            'Multiple independent controls reduce single points of security failure.'
          ),
          makeQuestion(
            `${slug}-m3-q4`,
            'Caching',
            'What is the hardest operational risk when introducing a cache layer?',
            [
              'Serving stale data or triggering cache stampedes if invalidation/TTL is poorly designed.',
              'Caches delete databases.',
              'Caches consume zero RAM.',
              'Caching prevents HTTP GET requests.',
            ],
            0,
            'Cache invalidation consistency and stampede protection require deliberate design.'
          ),
        ],
      },
      {
        id: `${slug}-m4`,
        title: `Module 4: Production Readiness & ${cleanRole} Capstone`,
        weeks: 'Weeks 10–12',
        passPercentage: 75,
        description: `Ship an end-to-end ${cleanRole} capstone with monitoring, documentation, and interview-ready trade-off mastery.`,
        topics: ['Production Deployment & Rollback', 'Telemetry & Health Checks', 'Architecture Documentation', 'Stakeholder Demos'],
        summaryNotes: {
          keyTakeaways: [
            'Every production service needs health checks, structured logs, and a fast rollback plan.',
            'Document architecture decisions (ADRs): what you chose, alternatives considered, and why.',
          ],
          cheatSheet: [
            'Ready for interviews: explain your project’s bottleneck, failure mode, and one metric you improved.',
          ],
          commonPitfalls: [
            'Deploying without smoke tests or monitoring.',
            'Unable to explain why a technology was chosen beyond "it was popular."',
          ],
        },
        questions: [
          makeQuestion(
            `${slug}-m4-q1`,
            'Deployment',
            'What makes a production release safe when deploying a risky update?',
            [
              'Automated CI checks, gradual/canary rollout, health monitoring, and a tested rollback path.',
              'Deploying straight from an unreviewed local folder on Friday night without logs.',
              'Deleting backups to save disk space.',
              'Disabling error tracking.',
            ],
            0,
            'Staged rollouts + instant rollback minimize blast radius if regressions occur.'
          ),
          makeQuestion(
            `${slug}-m4-q2`,
            'Documentation',
            'What is the value of writing an Architecture Decision Record (ADR) for your project?',
            [
              'Captures context, options evaluated, and trade-offs so future teammates (and interviewers) understand why.',
              'Replaces source code entirely.',
              'Prevents Git merges.',
              'Required for HTML compilation.',
            ],
            0,
            'ADRs preserve the reasoning behind architectural choices over time.'
          ),
          makeQuestion(
            `${slug}-m4-q3`,
            'Observability',
            'Why expose a `/health` endpoint on production services?',
            [
              'Allows load balancers and orchestrators to verify readiness and route traffic only to healthy instances.',
              'Automatically fixes memory leaks.',
              'Encrypts user passwords.',
              'Increases database storage.',
            ],
            0,
            'Health checks automate traffic draining and recovery.'
          ),
          makeQuestion(
            `${slug}-m4-q4`,
            'Career Readiness',
            `In a ${cleanRole} technical interview, what makes walking through your capstone project stand out?`,
            [
              'Explaining concrete trade-offs, measured bottlenecks, edge cases handled, and what you would improve next.',
              'Reciting library names without explaining what they solve.',
              'Claiming the project has zero limitations.',
              'Showing only the login screen.',
            ],
            0,
            'Senior-minded reflection on constraints and trade-offs sets candidates apart.'
          ),
        ],
      },
    ],
  };
}

export function analyzeSkillGaps(userSkills = [], requiredSkills = []) {
  const normalizedUser = userSkills.map((s) => ({ raw: s, norm: normalizeSkill(s) }));
  const matchedSkills = [];
  const skillGaps = [];

  for (const req of requiredSkills) {
    const reqNorm = normalizeSkill(req);
    const hit = normalizedUser.find(
      (u) =>
        reqNorm.includes(u.norm) ||
        u.norm.includes(reqNorm) ||
        reqNorm.split(/[^a-z0-9]+/).some((tok) => tok.length > 2 && u.norm === tok)
    );
    if (hit) {
      matchedSkills.push(req);
    } else {
      skillGaps.push(req);
    }
  }

  return { matchedSkills, skillGaps };
}

export function buildProjectMilestones(project) {
  if (Array.isArray(project?.milestones) && project.milestones.length > 0) {
    return project.milestones;
  }
  const skills = Array.isArray(project?.skills) ? project.skills : [];
  const s1 = skills[0] || 'Core Setup';
  const s2 = skills[1] || 'Integration';
  const s3 = skills[2] || 'Verification';
  return [
    `Scope requirements, initialize repository & environment (${s1})`,
    `Build core ${s1} architecture and happy-path workflow`,
    `Integrate ${s2}, validation, and error/edge-case handling`,
    `Add ${s3}, tests, README documentation, and demo walkthrough`,
  ];
}

export function scaleTimelineModules(modules, baseWeeks, hoursPerWeek = 10) {
  const safeHours = Math.max(2, Math.min(45, Number(hoursPerWeek) || 10));
  const scaledTotal = Math.max(4, Math.round(((baseWeeks || 12) * 10) / safeHours));
  const count = modules.length || 4;
  let cursor = 1;
  const scaledModules = modules.map((m, idx) => {
    const remaining = count - idx;
    const weeksLeft = Math.max(remaining, scaledTotal - cursor + 1);
    const span = idx === count - 1 ? weeksLeft : Math.max(1, Math.round(weeksLeft / remaining));
    const end = Math.min(scaledTotal, cursor + span - 1);
    const label = cursor === end ? `Week ${cursor}` : `Weeks ${cursor}–${end}`;
    cursor = end + 1;
    return { ...m, weeks: label };
  });
  return { timelineWeeks: scaledTotal, modules: scaledModules };
}

export async function analyzeUserSchedule({
  scheduleNotes = '',
  imageDataUrl = '',
  hoursPerWeek = 10,
  apiKey = '',
}) {
  const effectiveKey = apiKey || process.env.GEMINI_API_KEY || '';
  const notesText = String(scheduleNotes || '').trim();

  if (effectiveKey && (imageDataUrl || notesText)) {
    try {
      const parts = [
        {
          text: `Analyze this student/professional schedule and availability. Return STRICT JSON ONLY (no markdown fences) with keys:
{
  "estimatedHoursPerWeek": number (integer 2..40),
  "recommendedSlots": string[] (2-4 concise study windows like "Mon/Wed/Fri 7:00 PM - 8:30 PM"),
  "summary": string (2 concise sentences summarizing busy blocks and realistic weekly study plan)
}
User notes: ${notesText || 'None provided'}
Current estimate: ${hoursPerWeek} hrs/week`,
        },
      ];
      if (imageDataUrl && imageDataUrl.startsWith('data:image/')) {
        const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
        if (match) {
          parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
        }
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(effectiveKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts }] }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleaned = raw.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (parsed && typeof parsed.estimatedHoursPerWeek === 'number') {
          return {
            usedGemini: true,
            estimatedHoursPerWeek: Math.max(2, Math.min(40, Math.round(parsed.estimatedHoursPerWeek))),
            recommendedSlots: Array.isArray(parsed.recommendedSlots) ? parsed.recommendedSlots : [],
            summary: String(parsed.summary || ''),
          };
        }
      }
    } catch {
      // Fall back cleanly to deterministic parser
    }
  }

  // Deterministic heuristic schedule analyzer
  let detectedHours = Number(hoursPerWeek) || 10;
  const hrsMatch = notesText.match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours?)\s*(?:\/|\s*per\s*)?\s*(?:wk|week)/i);
  const dailyMatch = notesText.match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours?)\s*(?:\/|\s*per\s*)?\s*(?:day|daily|weekday)/i);
  if (hrsMatch) {
    detectedHours = Math.max(2, Math.min(40, Math.round(Number(hrsMatch[1]))));
  } else if (dailyMatch) {
    detectedHours = Math.max(2, Math.min(40, Math.round(Number(dailyMatch[1]) * 6)));
  } else if (/full[- ]?time|free all|vacation/i.test(notesText)) {
    detectedHours = 25;
  } else if (/busy|9[- ]?5|9[- ]?6|full[- ]?day|classes/i.test(notesText)) {
    detectedHours = 8;
  }

  const slots = [];
  if (/morning|6\s*am|7\s*am|8\s*am/i.test(notesText)) {
    slots.push('Weekday Mornings · 7:00 AM – 8:15 AM');
  } else {
    slots.push('Weekday Evenings (Mon/Wed/Fri) · 7:00 PM – 8:30 PM');
  }
  if (/weekend|sat|sun/i.test(notesText) || !/no weekend/i.test(notesText)) {
    slots.push('Weekend Deep-Work (Sat & Sun) · 10:00 AM – 12:30 PM');
  }

  const imageNote = imageDataUrl
    ? 'Schedule image attached' + (effectiveKey ? '' : ' (add an optional Gemini AI Key for automatic visual OCR parsing)')
    : 'Availability parsed';

  return {
    usedGemini: false,
    estimatedHoursPerWeek: detectedHours,
    recommendedSlots: slots,
    summary: `${imageNote}: Pacing roadmaps for ~${detectedHours} hrs/week across ${slots.join(' and ')}.`,
  };
}

export function generateRoadmapForRole(roleInput, profile = {}) {
  const tpl = findTemplateForRole(roleInput) || buildDynamicRoleTemplate(roleInput);
  const { matchedSkills, skillGaps } = analyzeSkillGaps(profile.skills || [], tpl.requiredSkills);
  const stackAdvisory = tpl.stackAdvisory || null;
  const recommendedOption =
    stackAdvisory?.options?.find((o) => o.recommended) || stackAdvisory?.options?.[0] || null;

  const hoursPerWeek = Math.max(2, Math.min(45, Number(profile.hoursPerWeek) || 10));
  const rawModules = tpl.modules.map((m) => ({
    ...m,
    resources: getResourcesForModule(tpl.roleTitle, m),
    passed: false,
    bestScore: null,
  }));
  const { timelineWeeks, modules } = scaleTimelineModules(rawModules, tpl.timelineWeeks, hoursPerWeek);

  return {
    id: `path-${crypto.randomUUID().slice(0, 8)}`,
    roleTitle: tpl.roleTitle,
    category: tpl.category || 'Technology',
    overview: tpl.overview,
    baseTimelineWeeks: tpl.timelineWeeks,
    timelineWeeks,
    hoursPerWeek,
    matchedSkills,
    skillGaps,
    stackAdvisory,
    selectedStack: recommendedOption ? recommendedOption.name : null,
    projects: tpl.projects.map((p) => ({
      ...p,
      milestones: buildProjectMilestones(p),
    })),
    modules,
    unlockedModuleIndex: 0,
    personalizedNote: profile.name
      ? `Tailored for ${profile.name}${profile.currentStatus ? ` (${profile.currentStatus})` : ''} at ${hoursPerWeek} hrs/week (~${timelineWeeks} weeks): ${
          matchedSkills.length > 0
            ? `You already bring ${matchedSkills.slice(0, 3).join(', ')}, so focus intensely on closing gaps in ${skillGaps.slice(0, 3).join(', ') || 'advanced production projects'}.`
            : `Start from Module 1 foundations and pass each module's checkpoint test (70–75%) to unlock the next stage.`
        }`
      : `Paced for ${hoursPerWeek} hrs/week (~${timelineWeeks} weeks). Pass each module's assessment (70–75%) to unlock the next stage.`,
  };
}

export async function generateSmartRoadmapForRole(roleInput, profile = {}, apiKey = '') {
  const curated = findTemplateForRole(roleInput);
  if (curated) {
    return generateRoadmapForRole(roleInput, profile);
  }
  const base = generateRoadmapForRole(roleInput, profile);
  const aiCustom = await generateGeminiCustomRoadmap(roleInput, apiKey);
  if (!aiCustom) return base;

  const { matchedSkills, skillGaps } = analyzeSkillGaps(
    profile.skills || [],
    aiCustom.requiredSkills || []
  );
  const mergedModules = base.modules.map((m, idx) => {
    const aiMod = aiCustom.modules[idx];
    if (!aiMod) return m;
    return {
      ...m,
      title: aiMod.title || m.title,
      description: aiMod.description || m.description,
      topics: Array.isArray(aiMod.topics) && aiMod.topics.length ? aiMod.topics : m.topics,
      summaryNotes: {
        keyTakeaways: aiMod.keyTakeaways || m.summaryNotes.keyTakeaways,
        cheatSheet: aiMod.cheatSheet || m.summaryNotes.cheatSheet,
        commonPitfalls: aiMod.commonPitfalls || m.summaryNotes.commonPitfalls,
      },
      resources: getResourcesForModule(base.roleTitle, { ...m, topics: aiMod.topics || m.topics }),
    };
  });
  const mergedProjects =
    Array.isArray(aiCustom.projects) && aiCustom.projects.length > 0
      ? aiCustom.projects.map((p) => ({ ...p, milestones: buildProjectMilestones(p) }))
      : base.projects;

  return {
    ...base,
    overview: aiCustom.overview || base.overview,
    matchedSkills,
    skillGaps: skillGaps.length > 0 ? skillGaps : aiCustom.requiredSkills || base.skillGaps,
    modules: mergedModules,
    projects: mergedProjects,
  };
}

export function generateInterviewQuiz(roleTitle, focus = 'mixed', count = 6) {
  const tpl = findTemplateForRole(roleTitle) || buildDynamicRoleTemplate(roleTitle);
  const pool = tpl.modules.flatMap((m) =>
    m.questions.map((q) => ({
      ...q,
      moduleTitle: m.title,
    }))
  );

  // Add extra scenario & behavioral/system questions tailored to the role
  const scenarioExtras = [
    makeQuestion(
      `${tpl.roleTitle}-int-s1`,
      'System Design & Trade-offs',
      `As a ${tpl.roleTitle}, your production feature suddenly experiences 5x traffic and latency spikes. What is your prioritized triage sequence?`,
      [
        'Check error/latency metrics & logs first, isolate the bottleneck (DB/API/compute), apply immediate mitigation (cache/scale/rate-limit), then root-cause fix.',
        'Immediately rewrite the whole app in a different language.',
        'Ignore alerts until traffic drops.',
        'Delete historical logs to save memory.',
      ],
      0,
      'Structured triage stabilizes users first using observability data before making risky code changes.'
    ),
    makeQuestion(
      `${tpl.roleTitle}-int-s2`,
      'Collaboration & Debugging',
      `You discover a subtle bug in a shared ${tpl.roleTitle} repository right before a release deadline. How do you handle it?`,
      [
        'Quantify user impact, communicate transparently with the team, add a minimal verified fix + regression test, and verify staging.',
        'Hide the bug and hope QA misses it.',
        'Push an untested hotfix directly without telling anyone.',
        'Revert all teammate commits from the past month.',
      ],
      0,
      'Transparent impact assessment plus tested minimal fixes protect release stability and team trust.'
    ),
    makeQuestion(
      `${tpl.roleTitle}-int-s3`,
      'Architecture Review',
      `What is the strongest way to justify choosing a technology stack during a ${tpl.roleTitle} interview?`,
      [
        'Tie the choice directly to workload requirements, operational complexity, team skillset, and failure modes.',
        'Say it had the most stars on GitHub this week.',
        'Avoid mentioning any downsides or trade-offs.',
        'Claim it scales infinitely with zero configuration.',
      ],
      0,
      'Every architecture choice has trade-offs; interviewers evaluate how thoughtfully you weigh them.'
    ),
  ];

  let combined = [...pool, ...scenarioExtras];
  if (focus === 'scenario') {
    combined = [...scenarioExtras, ...pool.filter((q) => /design|production|security|error|trade|testing/i.test(q.topic + q.question))];
  } else if (focus === 'technical') {
    combined = pool;
  }

  // Deterministic shuffle variation with Math.random for fresh practice runs
  const shuffled = [...combined].sort(() => Math.random() - 0.5);
  return {
    roleTitle: tpl.roleTitle,
    focus,
    questions: shuffled.slice(0, Math.min(count, shuffled.length)),
  };
}

function detectRequestedRole(message, profile) {
  const lower = message.toLowerCase();
  for (const key of Object.keys(ALL_ROLE_TEMPLATES)) {
    const tpl = ALL_ROLE_TEMPLATES[key];
    if (lower.includes(key) || tpl.keywords.some((kw) => lower.includes(kw))) {
      return tpl.roleTitle;
    }
  }

  // Match phrases like "roadmap for X", "become a X", "role of X", "apply for X", "want to be X"
  const patterns = [
    /(?:roadmap\s+for|path\s+for|become\s+(?:an?|the)|want\s+to\s+be\s+(?:an?|the)|apply\s+(?:for|as)\s+(?:an?|the)?|learn\s+to\s+be\s+(?:an?|the)?|role\s*(?:is|:)?)\s+([a-zA-Z0-9/+& .-]{2,40})/i,
  ];
  for (const re of patterns) {
    const m = message.match(re);
    if (m && m[1]) {
      const candidate = m[1].replace(/[?.!,].*$/, '').trim();
      if (candidate.length >= 2 && !/^(something|career|job|not sure|help)$/i.test(candidate)) {
        return candidate;
      }
    }
  }

  if (profile?.targetRole && /roadmap|my role|my path|start|plan|guide me/i.test(lower)) {
    return profile.targetRole;
  }
  return null;
}

async function callOptionalGemini(message, profile, history = [], apiKey = '') {
  if (!apiKey) return null;
  try {
    const systemText = `You are an expert AI Career Development Companion.
User profile: Name=${profile.name || 'Student'}, Status=${profile.currentStatus || 'Not specified'}, TargetRole=${profile.targetRole || 'Exploring'}, ExistingSkills=${(profile.skills || []).join(', ') || 'None specified'}.
Provide concise, practical, encouraging guidance in 2-4 crisp paragraphs or bullets. Clarify doubts directly and suggest actionable next steps.`;

    const contents = [
      ...history.slice(-6).map((h) => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents,
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || null;
  } catch {
    return null;
  }
}

export async function generateChatResponse({ message, profile = {}, history = [], apiKey = '' }) {
  const lower = String(message || '').toLowerCase().trim();
  const detectedRole = detectRequestedRole(message, profile);
  const nameGreeting = profile.name ? `${profile.name}, ` : '';
  const skillsList = Array.isArray(profile.skills) ? profile.skills : [];

  // Optional live Gemini enhancement for conversational text
  const geminiText = await callOptionalGemini(message, profile, history, apiKey || process.env.GEMINI_API_KEY || '');

  // Case 1: Career discovery / undecided / general greeting
  const isUndecided =
    /not sure|confused|which career|what role|explore|recommend|help me choose|don't know|unsure/i.test(lower) &&
    !detectedRole;

  if (isUndecided) {
    const hasPython = skillsList.some((s) => /python|ml|ai|data|math/i.test(s));
    const hasWeb = skillsList.some((s) => /html|css|js|javascript|react|node/i.test(s));
    const suggestedRoles = hasPython
      ? ['AI/ML Engineer', 'Data Scientist', 'Cloud & DevOps Engineer']
      : hasWeb
      ? ['Full Stack Developer', 'Cloud & DevOps Engineer', 'AI/ML Engineer']
      : ['Full Stack Developer', 'AI/ML Engineer', 'Data Scientist'];

    return {
      content:
        geminiText ||
        `${nameGreeting}based on ${
          skillsList.length ? `your existing skills (${skillsList.join(', ')})` : 'your interest in growing in tech'
        }${profile.currentStatus ? ` as ${profile.currentStatus}` : ''}, here are the strongest career paths to explore:\n\n• **${suggestedRoles[0]}** — High demand, strong project portfolio leverage.\n• **${suggestedRoles[1]}** — Great fit for analytical problem-solving and system building.\n• **${suggestedRoles[2]}** — Essential infrastructure & scalability skillset.\n\nClick any role below to inspect its full personalized roadmap and start learning immediately, or tell me what excites you most!`,
      clarifications: [
        `Compare ${suggestedRoles[0]} vs ${suggestedRoles[1]}`,
        'How many hours per week should I study?',
        'Do I need strong DSA before starting projects?',
        `Generate roadmap for ${suggestedRoles[0]}`,
      ],
      suggestedRoles,
      roadmap: null,
    };
  }

  // Case 1b: Stack / implementation choice comparison (e.g., React Native vs Flutter vs Kotlin/Swift)
  if (/stack|framework|react native|flutter|kotlin|swift|unity|unreal|godot|playwright|selenium|pytorch|tensorflow|which .*choose|job market/i.test(lower)) {
    const target = detectedRole || profile.targetRole || 'Mobile App Developer';
    const roadmap = generateRoadmapForRole(target, profile);
    const adv = roadmap.stackAdvisory;
    if (adv) {
      const bullets = adv.options
        .map(
          (o) =>
            `• **${o.name}**${o.recommended ? ' ⭐ *(Recommended)*' : ''} — **${o.marketVerdict}**: ${o.summary}`
        )
        .join('\n');

      return {
        content:
          geminiText ||
          `Great question${profile.name ? `, ${profile.name}` : ''}! For **${roadmap.roleTitle}**, you do **not** need to learn every option:\n\n${adv.guidanceNote}\n\n${bullets}\n\nI’ve attached the **${roadmap.roleTitle}** roadmap below with **${roadmap.selectedStack}** pre-selected—you can also switch stacks inside **Current learning paths**.`,
        clarifications: [
          `What projects should I build for ${roadmap.roleTitle}?`,
          'Show me Free vs Budget vs Paid resources',
          'How many hours per week should I study?',
        ],
        suggestedRoles: [],
        roadmap,
      };
    }
  }

  // Case 2: Doubt clarification queries without explicitly asking only for a brand new role
  if (/difference|compare|vs\b/i.test(lower)) {
    const roleA = detectedRole || profile.targetRole || 'AI/ML Engineer';
    const roadmap = generateRoadmapForRole(roleA, profile);
    return {
      content:
        geminiText ||
        `Great question${profile.name ? `, ${profile.name}` : ''}! Here is a clear breakdown to resolve that doubt:\n\n• **AI/ML Engineer** focuses on building, fine-tuning, and deploying production ML/LLM pipelines (PyTorch, FastAPI, Docker, MLOps).\n• **Data Scientist** focuses on statistical inference, A/B experimentation, EDA, predictive modeling, and stakeholder insights (SQL, Statistics, Python).\n• **Full Stack Developer** builds end-to-end user-facing products, APIs, and databases (React, TypeScript, Node/SQL).\n• **Mobile App Developer** builds cross-platform/native phone apps (React Native recommended for widest job-market synergy).\n\nSince your target leans toward **${roadmap.roleTitle}**, I’ve also attached an interactive roadmap below—click **"Start this path"** whenever you’re ready!`,
      clarifications: [
        `Which stack is best for the job market for ${roadmap.roleTitle}?`,
        `What projects matter most for ${roadmap.roleTitle}?`,
        'How are module tests & passing scores structured?',
      ],
      suggestedRoles: ['AI/ML Engineer', 'Full Stack Developer', 'Mobile App Developer', 'Cybersecurity Analyst'],
      roadmap,
    };
  }

  if (/hours|time|schedule|week|how long|dsa|math|prerequisite/i.test(lower) && !/roadmap|path for|become/i.test(lower)) {
    const target = detectedRole || profile.targetRole || 'Full Stack Developer';
    const roadmap = generateRoadmapForRole(target, profile);
    return {
      content:
        geminiText ||
        `Great clarification to sort out early:\n\n• **Weekly Time:** At **8–10 hrs/week**, you can finish a complete 4-module roadmap in ~12–14 weeks (2–3 hours of concepts + 5–7 hours hands-on building & checkpoint tests).\n• **Prerequisites & DSA:** You don’t need competitive programming mastery before starting! Learn foundational arrays/maps/trees alongside building real projects, and practice role-specific problems in **Interview Prep**.\n• **Skill Gap Check:** For **${roadmap.roleTitle}**, ${
          roadmap.matchedSkills.length
            ? `you already cover **${roadmap.matchedSkills.join(', ')}** and should prioritize **${roadmap.skillGaps.slice(0, 3).join(', ')}**.`
            : `focus first on **${roadmap.skillGaps.slice(0, 3).join(', ')}**.`
        }`,
      clarifications: [
        `Show practical projects for ${roadmap.roleTitle}`,
        'Give me a roadmap for Cloud & DevOps Engineer',
        'How do the module checkpoint tests work?',
      ],
      suggestedRoles: [],
      roadmap,
    };
  }

  // Case 3: User mentioned a role or wants a roadmap
  const targetRole = detectedRole || profile.targetRole || 'Full Stack Developer';
  const roadmap = await generateSmartRoadmapForRole(targetRole, profile, apiKey);

  const gapSummary =
    roadmap.matchedSkills.length > 0
      ? `✅ **Existing Strengths Matched:** ${roadmap.matchedSkills.join(', ')}\n🎯 **Priority Skill Gaps to Close:** ${
          roadmap.skillGaps.length ? roadmap.skillGaps.join(', ') : 'Advanced capstone mastery'
        }`
      : `🎯 **Core Skills You’ll Build:** ${roadmap.skillGaps.join(', ')}`;

  const stackLine = roadmap.selectedStack
    ? `\n🧭 **Job-Market Recommended Stack:** **${roadmap.selectedStack}** *(you don’t need to learn competing stacks simultaneously)*`
    : '';

  const defaultReply = `${nameGreeting}here is your personalized **${roadmap.roleTitle}** roadmap (${roadmap.timelineWeeks} weeks, 4 gated modules).\n\n${gapSummary}${stackLine}\n\nEach module includes **study summaries**, **Free / Budget / Paid learning resources**, and a **platform assessment test** (min **70–75% pass score**) to unlock the next stage. Click **"Start this path"** below to add it to your Current Learning Paths!`;

  return {
    content: geminiText ? `${geminiText}\n\n${gapSummary}${stackLine}` : defaultReply,
    clarifications: [
      ...(roadmap.stackAdvisory
        ? [`Which stack is best for the job market for ${roadmap.roleTitle}?`]
        : []),
      `What projects should I build for ${roadmap.roleTitle}?`,
      `Compare ${roadmap.roleTitle} with another role`,
      'How many hours per week does this take?',
    ],
    suggestedRoles: [],
    roadmap,
  };
}

export function getInitialWelcomeMessage(profile = {}) {
  const namePart = profile.name ? `Welcome back, **${profile.name}**!` : 'Welcome to your **AI Career Companion**!';
  const contextParts = [];
  if (profile.currentStatus) contextParts.push(`Status: **${profile.currentStatus}**`);
  if (profile.targetRole) contextParts.push(`Target Role: **${profile.targetRole}**`);
  if (profile.skills?.length) contextParts.push(`Skills: **${profile.skills.join(', ')}**`);

  const contextLine = contextParts.length
    ? `\n\nI’ve loaded your profile (${contextParts.join(' · ')}).`
    : '\n\nTell me what you want to achieve, your current background/skills, or ask any career doubt!';

  const initialRoadmap = profile.targetRole ? generateRoadmapForRole(profile.targetRole, profile) : null;

  return {
    id: `msg-welcome-${Date.now()}`,
    sender: 'assistant',
    content: `${namePart}${contextLine}\n\nAsk me to clarify any doubts, recommend career paths, or generate a personalized roadmap for **any role**—then click **"Start this path"** to add it to **Current learning paths**.`,
    clarifications: [
      profile.targetRole ? `Refine roadmap for ${profile.targetRole}` : 'Generate a roadmap for AI/ML Engineer',
      'I’m not sure which tech career fits me best',
      'Compare AI/ML Engineer vs Data Scientist',
      'How many hours per week should I study?',
    ],
    suggestedRoles: profile.targetRole ? [] : ['AI/ML Engineer', 'Full Stack Developer', 'Data Scientist', 'Cloud & DevOps Engineer'],
    roadmap: initialRoadmap,
    createdAt: new Date().toISOString(),
  };
}
