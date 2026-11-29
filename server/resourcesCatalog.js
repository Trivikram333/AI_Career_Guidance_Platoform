function resItem(tier, title, provider, format, costLabel, url, reason) {
  return { tier, title, provider, format, costLabel, url, reason };
}

const MODULE_RESOURCES_BY_ID = {
  // AI/ML Engineer
  'aiml-m1': [
    resItem(
      'free',
      'Essence of Linear Algebra + NumPy Official Quickstart',
      '3Blue1Brown & NumPy Docs',
      'Video + Docs',
      'Free ($0)',
      'https://numpy.org/doc/stable/user/quickstart.html',
      'Builds crystal-clear geometric intuition for matrices alongside vectorized Python code.'
    ),
    resItem(
      'free',
      'Kaggle Learn: Intro to Python & Data Manipulation',
      'Kaggle',
      'Interactive Notebooks',
      'Free ($0)',
      'https://www.kaggle.com/learn',
      'Hands-on browser exercises with zero local setup.'
    ),
    resItem(
      'budget',
      'Mathematics for Machine Learning & Data Science (Financial Aid / Audit)',
      'DeepLearning.AI (Coursera)',
      'Structured Course',
      'Budget (~$10–$15/mo or Free Audit)',
      'https://www.coursera.org/specializations/mathematics-for-machine-learning-and-data-science',
      'Apply for Coursera Financial Aid or audit lectures free for structured math practice.'
    ),
    resItem(
      'paid',
      'Complete Python & Math for AI Bootcamp / Brilliant STEM Membership',
      'Brilliant.org / Udemy Pro',
      'Interactive Mastery',
      'Paid (~$25–$49/mo)',
      'https://brilliant.org',
      'Best interactive visual problem-solving track for probability, calculus, and linear algebra.'
    ),
  ],
  'aiml-m2': [
    resItem(
      'free',
      'Scikit-Learn Official User Guide & Kaggle Intro to ML',
      'Scikit-Learn & Kaggle',
      'Docs + Practice',
      'Free ($0)',
      'https://scikit-learn.org/stable/user_guide.html',
      'Gold-standard reference for cross-validation, pipelines, and preventing data leakage.'
    ),
    resItem(
      'budget',
      'Hands-On Machine Learning with Scikit-Learn, Keras & PyTorch (eBook Sale)',
      "O'Reilly (Aurélien Géron)",
      'Book / Code Repo',
      'Budget (~$15–$25 eBook)',
      'https://github.com/ageron/handson-ml3',
      'Code notebooks are free on GitHub; eBook is an affordable long-term reference.'
    ),
    resItem(
      'paid',
      'Machine Learning Specialization by Andrew Ng',
      'DeepLearning.AI / Coursera',
      'Certificate Program',
      'Paid (~$49/mo)',
      'https://www.coursera.org/specializations/machine-learning-introduction',
      'Industry-recognized structured curriculum covering supervised, unsupervised, and best practices.'
    ),
  ],
  'aiml-m3': [
    resItem(
      'free',
      'Practical Deep Learning for Coders & PyTorch Tutorials',
      'fast.ai & PyTorch',
      'Video + Notebooks',
      'Free ($0)',
      'https://course.fast.ai/',
      'Top-down practical deep learning plus official PyTorch autograd & transformer guides.'
    ),
    resItem(
      'free',
      'Hugging Face LLM & RAG Course',
      'Hugging Face',
      'Interactive Course',
      'Free ($0)',
      'https://huggingface.co/learn/llm-course',
      'Covers tokenizers, attention, embeddings, fine-tuning, and retrieval pipelines.'
    ),
    resItem(
      'budget',
      'PyTorch for Deep Learning Bootcamp (Sale Pricing)',
      'Udemy (Daniel Bourke)',
      'Video Bootcamp',
      'Budget (~$12–$18 on sale)',
      'https://www.udemy.com/course/pytorch-for-deep-learning/',
      'Code-first walkthrough of PyTorch training loops, evaluation, and transfer learning.'
    ),
    resItem(
      'paid',
      'Deep Learning Specialization + Generative AI with LLMs',
      'DeepLearning.AI',
      'Specialization',
      'Paid (~$49/mo)',
      'https://www.coursera.org/specializations/deep-learning',
      'Comprehensive deep learning & LLM engineering credentials with graded assignments.'
    ),
  ],
  'aiml-m4': [
    resItem(
      'free',
      'Made With ML — MLOps Course & FastAPI Official Docs',
      'Made With ML & Tiangolo',
      'Open Guide + Docs',
      'Free ($0)',
      'https://madewithml.com/',
      'End-to-end production ML engineering, testing, serving, and monitoring.'
    ),
    resItem(
      'budget',
      'Docker & FastAPI for ML Deployment (Udemy Sale / O’Reilly Trial)',
      'Udemy / Docker Docs',
      'Hands-on Labs',
      'Budget (~$12–$16 on sale)',
      'https://fastapi.tiangolo.com/',
      'Practical containerization and production API patterns at low cost.'
    ),
    resItem(
      'paid',
      'Machine Learning Engineering for Production (MLOps) Specialization',
      'DeepLearning.AI',
      'Certificate Program',
      'Paid (~$49/mo)',
      'https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops',
      'Best structured paid track for data drift, concept drift, and serving pipelines.'
    ),
  ],

  // Full Stack Developer
  'fs-m1': [
    resItem(
      'free',
      'MDN Web Docs + JavaScript.info + TypeScript Handbook',
      'MDN / TypeScriptLang',
      'Interactive Docs',
      'Free ($0)',
      'https://javascript.info/',
      'Deepest free coverage of the event loop, async/await, fetch, and TypeScript narrowing.'
    ),
    resItem(
      'budget',
      'The Complete JavaScript / TypeScript Course (Sale Pricing)',
      'Udemy (Jonas Schmedtmann / Max Schwarzmüller)',
      'Video + Projects',
      'Budget (~$12–$16 on sale)',
      'https://www.udemy.com/course/the-complete-javascript-course/',
      'High-value structured JS & TS curriculum accessible on regular Udemy discounts.'
    ),
    resItem(
      'paid',
      'Frontend Masters: JavaScript The Hard Parts & TypeScript Path',
      'Frontend Masters',
      'Expert Workshops',
      'Paid (~$39/mo)',
      'https://frontendmasters.com/learn/typescript/',
      'Senior-engineer-taught deep dives into closures, event loop internals, and TS architecture.'
    ),
  ],
  'fs-m2': [
    resItem(
      'free',
      'React Official Docs (react.dev) & Full Stack Open Part 1–2',
      'Meta React Team & Univ. of Helsinki',
      'Interactive Docs + Course',
      'Free ($0)',
      'https://react.dev/learn',
      'Best-in-class mental model for state design, keys, effects, and immutability.'
    ),
    resItem(
      'budget',
      'Ultimate React Course / Scrimba Pro Monthly Pass',
      'Udemy / Scrimba',
      'Interactive Video',
      'Budget (~$12–$20)',
      'https://scrimba.com/learn/learnreact',
      'Interactive scrims and budget-friendly project walkthroughs.'
    ),
    resItem(
      'paid',
      'Joy of React (Josh Comeau) / Epic React (Kent C. Dodds)',
      'Independent Flagship Courses',
      'Interactive Cohort/Self-Paced',
      'Paid (~$150–$300 one-time)',
      'https://www.joyofreact.com/',
      'Gold-standard paid React mastery covering hooks, performance, and component architecture.'
    ),
  ],
  'fs-m3': [
    resItem(
      'free',
      'The Odin Project (NodeJS Path) & PostgreSQL Tutorial',
      'The Odin Project / PostgreSQL',
      'Full Curriculum',
      'Free ($0)',
      'https://www.theodinproject.com/paths/full-stack-javascript',
      'Project-driven backend APIs, relational schemas, authentication, and SQL security.'
    ),
    resItem(
      'budget',
      'Node.js, Express, MongoDB & SQL Bootcamp (Sale Pricing)',
      'Udemy / Boot.dev Intro',
      'Video + Labs',
      'Budget (~$12–$18)',
      'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/',
      'Step-by-step REST API security, hashing, indexing, and error handling.'
    ),
    resItem(
      'paid',
      'Educative.io Grokking Modern System Design & Backend Engineering',
      'Educative / Frontend Masters',
      'Interactive Text + Labs',
      'Paid (~$39–$59/mo)',
      'https://frontendmasters.com/learn/node-js/',
      'Deep production backend engineering, SQL optimization, and security reviews.'
    ),
  ],
  'fs-m4': [
    resItem(
      'free',
      'GitHub Skills + Testing Library Docs + PlayWright Docs',
      'GitHub / Playwright',
      'Interactive Repos',
      'Free ($0)',
      'https://skills.github.com/',
      'Hands-on Git branching, PR workflows, CI actions, and end-to-end testing.'
    ),
    resItem(
      'budget',
      'Testing JavaScript / Full-Stack CI/CD Labs (Udemy / Codecademy Pro)',
      'Udemy / Codecademy',
      'Labs + Quizzes',
      'Budget (~$12–$19)',
      'https://playwright.dev/',
      'Affordable structured testing and deployment pipelines.'
    ),
    resItem(
      'paid',
      'TestingJavaScript.com (Kent C. Dodds) / ByteByteGo',
      'TestingJavaScript / ByteByteGo',
      'Comprehensive Suite',
      'Paid (~$79–$199)',
      'https://testingjavascript.com/',
      'Industry-best coverage of unit, integration, and production deployment confidence.'
    ),
  ],

  // Data Scientist
  'ds-m1': [
    resItem(
      'free',
      'Mode SQL Tutorial + Kaggle Pandas & Data Visualization',
      'Mode Analytics & Kaggle',
      'Interactive SQL + Notebooks',
      'Free ($0)',
      'https://mode.com/sql-tutorial/',
      'Covers window functions, CTEs, and real-world EDA datasets for free.'
    ),
    resItem(
      'budget',
      'DataCamp / 365 Data Science Monthly Promo or SQL Bootcamp',
      'Udemy / DataCamp',
      'Interactive Tracks',
      'Budget (~$12–$20)',
      'https://www.udemy.com/course/the-complete-sql-bootcamp/',
      'Affordable guided SQL and Pandas drills with exercises.'
    ),
    resItem(
      'paid',
      'IBM / Google Data Analytics Professional Certificate',
      'Coursera',
      'Certificate Program',
      'Paid (~$49/mo)',
      'https://www.coursera.org/professional-certificates/google-data-analytics',
      'Structured portfolio case studies and recognized credential.'
    ),
  ],
  'ds-m2': [
    resItem(
      'free',
      'StatQuest with Josh Starmer + Udacity A/B Testing by Google',
      'YouTube / Udacity Free',
      'Video Series',
      'Free ($0)',
      'https://statquest.org/',
      'Crystal-clear visual explanations of p-values, confidence intervals, power, and peeking.'
    ),
    resItem(
      'budget',
      'Trustworthy Online Controlled Experiments (Book) + Statistics Udemy',
      'Cambridge Press / Udemy',
      'Book + Course',
      'Budget (~$15–$25)',
      'https://experimentguide.com/',
      'Written by experimentation leaders from Microsoft/Airbnb—best practical A/B testing book.'
    ),
    resItem(
      'paid',
      'Statistics with Python Specialization',
      'University of Michigan (Coursera)',
      'Specialization',
      'Paid (~$49/mo)',
      'https://www.coursera.org/specializations/statistics-with-python',
      'Rigorous university-backed inference and experimental design track.'
    ),
  ],
  'ds-m3': [
    resItem(
      'free',
      'An Introduction to Statistical Learning (ISLR Python Edition PDF)',
      'Hastie, Tibshirani et al.',
      'Free Textbook + Labs',
      'Free ($0)',
      'https://www.statlearning.com/',
      'The #1 statistical learning & predictive modeling book, legally free with Python labs.'
    ),
    resItem(
      'budget',
      'Python for Data Science & Machine Learning Bootcamp (Sale)',
      'Udemy (Jose Portilla)',
      'Video + Notebooks',
      'Budget (~$12–$16)',
      'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/',
      'Accessible step-by-step modeling, SHAP, and threshold evaluation.'
    ),
    resItem(
      'paid',
      'Applied Data Science with Python Specialization',
      'University of Michigan (Coursera)',
      'Specialization',
      'Paid (~$49/mo)',
      'https://www.coursera.org/specializations/data-science-python',
      'Graded real-world modeling, text mining, and evaluation projects.'
    ),
  ],
  'ds-m4': [
    resItem(
      'free',
      'Causal Inference for the Brave and True + Storytelling Guides',
      'Matheus Facure (Open Book)',
      'Online Book',
      'Free ($0)',
      'https://matheusfacure.github.io/python-causality-handbook/',
      'Free, entertaining Python guide to causal inference and decision metrics.'
    ),
    resItem(
      'budget',
      'Storytelling with Data (Cole Nussbaumer Knaflic) eBook',
      'Wiley',
      'Book',
      'Budget (~$18–$25)',
      'https://www.storytellingwithdata.com/',
      'Teaches executive-grade chart clarity and business communication.'
    ),
    resItem(
      'paid',
      'Reforge / Maven Product Analytics & Experimentation Cohort',
      'Maven / Coursera Plus',
      'Executive Workshop',
      'Paid (~$59/mo–$250)',
      'https://www.coursera.org/courseraplus',
      'Decision-science frameworks used by senior product data scientists.'
    ),
  ],

  // Cloud & DevOps Engineer
  'do-m1': [
    resItem(
      'free',
      'Linux Journey + OverTheWire Bandit + Cloudflare Learning DNS/TLS',
      'Open Community',
      'Interactive Labs',
      'Free ($0)',
      'https://linuxjourney.com/',
      'Best free hands-on Linux permissions, networking, SSH, and shell mastery.'
    ),
    resItem(
      'budget',
      'Linux Administration & Networking Bootcamp (Udemy Sale)',
      'Udemy',
      'Video + VM Labs',
      'Budget (~$12–$16)',
      'https://www.udemy.com/topic/linux/',
      'Guided VM troubleshooting labs for ports, systemd, and Nginx.'
    ),
    resItem(
      'paid',
      'Linux Foundation LFS201 / KodeKloud Pro Subscription',
      'KodeKloud / Linux Foundation',
      'Browser Terminal Labs',
      'Paid (~$30–$49/mo)',
      'https://kodekloud.com/',
      'Real live browser Linux & DevOps sandboxes with graded tasks.'
    ),
  ],
  'do-m2': [
    resItem(
      'free',
      'Docker Official Getting Started + Play with Docker + GitHub Actions Docs',
      'Docker & GitHub',
      'Browser Sandbox + Docs',
      'Free ($0)',
      'https://docs.docker.com/get-started/',
      'Learn multi-stage Dockerfiles, layer caching, and CI/CD pipelines directly from official guides.'
    ),
    resItem(
      'budget',
      'Docker & Kubernetes: The Complete Guide (Stephen Grider, Sale)',
      'Udemy',
      'Video + CI/CD Project',
      'Budget (~$12–$16)',
      'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/',
      'Crystal-clear mental models for multi-container CI/CD workflows.'
    ),
    resItem(
      'paid',
      'KodeKloud Docker + CI/CD DevOps Engineer Track',
      'KodeKloud',
      'Interactive Sandboxes',
      'Paid (~$35/mo)',
      'https://kodekloud.com/learning-path/devops/',
      'Hands-on simulated production container troubleshooting labs.'
    ),
  ],
  'do-m3': [
    resItem(
      'free',
      'HashiCorp Terraform Tutorials + Kubernetes Official Interactive Tutorials',
      'HashiCorp & CNCF',
      'Official Labs',
      'Free ($0)',
      'https://developer.hashicorp.com/terraform/tutorials',
      'Authoritative labs for Terraform state, VPCs, IAM, and Kubernetes deployments.'
    ),
    resItem(
      'budget',
      'Certified Kubernetes Administrator (CKA) & Terraform Prep (Mumshad Sale)',
      'Udemy (KodeKloud)',
      'Course + Practice Tests',
      'Budget (~$14–$19 on sale)',
      'https://www.udemy.com/course/certified-kubernetes-administrator-with-practice-tests/',
      'Widely considered the best budget prep with realistic cluster exercises.'
    ),
    resItem(
      'paid',
      'AWS Solutions Architect / CNCF Official Certification Training',
      'A Cloud Guru / Linux Foundation',
      'Cloud Sandbox + Cert Prep',
      'Paid (~$45–$79/mo)',
      'https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/',
      'Includes real cloud sandbox accounts and official certification exam readiness.'
    ),
  ],
  'do-m4': [
    resItem(
      'free',
      'Google SRE Book (Free Online) + Prometheus / Grafana Official Guides',
      'Google SRE & CNCF',
      'Free Book + Docs',
      'Free ($0)',
      'https://sre.google/sre-book/table-of-contents/',
      'The foundational guide to SLIs, SLOs, error budgets, and blameless postmortems.'
    ),
    resItem(
      'budget',
      'Prometheus & Grafana Observability Masterclass (Udemy Sale)',
      'Udemy',
      'Hands-on Stack',
      'Budget (~$12–$16)',
      'https://prometheus.io/docs/introduction/overview/',
      'Build real dashboards and golden-signal alerts locally at low cost.'
    ),
    resItem(
      'paid',
      'Datadog / Cloud Observability & SRE Specialization',
      'Coursera / Cloud Academy',
      'Enterprise Labs',
      'Paid (~$49/mo)',
      'https://www.coursera.org/learn/site-reliability-engineering-slos',
      'Deep incident simulation and enterprise observability training.'
    ),
  ],
};

const ROLE_PREFIX_RESOURCES = {
  fe: [
    resItem('free', 'web.dev Learn HTML/CSS/Performance + react.dev', 'Google web.dev & Meta React Docs', 'Interactive Guides', 'Free ($0)', 'https://web.dev/learn', 'Authoritative free courses on accessibility, Core Web Vitals, and React patterns.'),
    resItem('budget', 'Scrimba Frontend Career Path / Udemy React+TS (Sale)', 'Scrimba / Udemy', 'Interactive Coding', 'Budget (~$12–$20)', 'https://scrimba.com/learn/frontend', 'Hands-on interactive UI coding challenges on a budget.'),
    resItem('paid', 'Frontend Masters Complete Frontend Engineering Path', 'Frontend Masters', 'Expert Workshops', 'Paid (~$39/mo)', 'https://frontendmasters.com/learn/react/', 'Deep workshops by framework authors on TypeScript, React, and performance.'),
  ],
  be: [
    resItem('free', 'Use The Index, Luke! + MDN HTTP + Roadmap.sh Backend', 'SQL Indexing & Backend Guides', 'Open Reference', 'Free ($0)', 'https://use-the-index-luke.com/', 'Master SQL B-tree indexing, REST semantics, and caching patterns free.'),
    resItem('budget', 'Designing Data-Intensive Applications (eBook) / Udemy Node/Java', 'O’Reilly / Udemy Sale', 'Book + Video', 'Budget (~$14–$25)', 'https://www.udemy.com/topic/backend-web-development/', 'Affordable deep dives into APIs, transactions, and queues.'),
    resItem('paid', 'ByteByteGo System Design + Educative Grokking Backend', 'ByteByteGo / Educative', 'Interactive Diagrams', 'Paid (~$39–$59/mo)', 'https://bytebytego.com/', 'Visual distributed systems, caching, queues, and backend interview prep.'),
  ],
  mob: [
    resItem('free', 'Expo & React Native Official Docs (or Flutter.dev Codelabs)', 'Expo / Meta / Google', 'Interactive Docs + Sandboxes', 'Free ($0)', 'https://docs.expo.dev/tutorial/introduction/', 'Zero-setup mobile app tutorials running directly on your phone via Expo Go.'),
    resItem('budget', 'React Native — The Practical Guide (Max Schwarzmüller Sale)', 'Udemy', 'Video + Projects', 'Budget (~$12–$16)', 'https://www.udemy.com/course/react-native-the-practical-guide/', 'Covers navigation, offline storage, native device APIs, and store publishing.'),
    resItem('paid', 'Galaxies.dev PRO / CodeWithChris / Kodeco Pro', 'Galaxies.dev / Kodeco', 'Pro Mobile Tracks', 'Paid (~$29–$49/mo)', 'https://galaxies.dev/', 'Production animations, push notifications, CI/CD (EAS), and native modules.'),
  ],
  de: [
    resItem('free', 'DataTalks.Club Data Engineering Zoomcamp + dbt Learn', 'DataTalks.Club & dbt Labs', 'Full Open Bootcamp', 'Free ($0)', 'https://github.com/DataTalksClub/data-engineering-zoomcamp', 'Industry-acclaimed free cohort curriculum covering SQL, Airflow, Spark, and Warehouses.'),
    resItem('budget', 'Fundamentals of Data Engineering (O’Reilly eBook) + Udemy Airflow/Spark', 'O’Reilly / Udemy', 'Book + Labs', 'Budget (~$15–$25)', 'https://www.udemy.com/course/the-ultimate-hands-on-course-to-master-apache-airflow/', 'Affordable orchestration, data modeling, and warehouse tuning.'),
    resItem('paid', 'Snowflake / Databricks Official Engineer Academy + Coursera DE', 'DeepLearning.AI / Coursera', 'Certificate Track', 'Paid (~$49/mo)', 'https://www.coursera.org/specializations/data-engineering', 'Structured cloud data pipelines and enterprise lakehouse labs.'),
  ],
  sec: [
    resItem('free', 'PortSwigger Web Security Academy + TryHackMe Free Rooms', 'PortSwigger & TryHackMe', 'Interactive Hacking Labs', 'Free ($0)', 'https://portswigger.net/web-security', 'World-class free interactive labs for SQLi, XSS, SSRF, and access control.'),
    resItem('budget', 'TryHackMe Premium / Hack The Box Academy Student Tier', 'TryHackMe', 'Guided Browser VMs', 'Budget (~$8–$14/mo)', 'https://tryhackme.com/paths', 'SOC Level 1, SIEM, and defensive security labs in-browser.'),
    resItem('paid', 'Google Cybersecurity Cert / CompTIA Security+ / Blue Team Level 1', 'Coursera / Security Blue Team', 'Exam + Practical Labs', 'Paid (~$49/mo–$399)', 'https://www.coursera.org/professional-certificates/google-cybersecurity', 'Recruiter-recognized defensive security & incident response credentials.'),
  ],
  qa: [
    resItem('free', 'Playwright Official Docs + Test Automation University', 'Microsoft Playwright & Applitools TAU', 'Free Courses + Docs', 'Free ($0)', 'https://testautomationu.applitools.com/', 'Free expert courses on Playwright, API testing, CI gates, and test strategy.'),
    resItem('budget', 'Playwright JS/TS Automation from Scratch (Udemy Sale)', 'Udemy', 'Video + CI Repo', 'Budget (~$12–$16)', 'https://playwright.dev/docs/intro', 'Step-by-step Page Object Model, traces, and GitHub Actions integration.'),
    resItem('paid', 'Ministry of Testing Pro / Pluralsight SDET Mastery', 'Ministry of Testing / Pluralsight', 'Community + Workshops', 'Paid (~$29–$45/mo)', 'https://www.ministryoftesting.com/', 'Senior QA strategy, contract testing, and performance engineering.'),
  ],
  ux: [
    resItem('free', 'Figma Learn Design + Laws of UX + Material 3 / WCAG QuickRef', 'Figma & Laws of UX', 'Interactive Guides', 'Free ($0)', 'https://help.figma.com/hc/en-us/categories/360002051613', 'Free official Figma Auto-Layout, Variables, and UX heuristics.'),
    resItem('budget', 'Don’t Make Me Think (Book) + Figma UI/UX Essentials (Udemy Sale)', 'New Riders / Udemy', 'Book + Projects', 'Budget (~$14–$22)', 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/', 'Budget-friendly wireframing, design systems, and portfolio case studies.'),
    resItem('paid', 'Google UX Design Certificate / Refactoring UI / IxDF Membership', 'Coursera / IxDF', 'Portfolio + Critiques', 'Paid (~$20–$49/mo)', 'https://www.coursera.org/professional-certificates/google-ux-design', 'Structured end-to-end UX case studies and usability testing frameworks.'),
  ],
  pm: [
    resItem('free', 'Lenny’s Newsletter Free Archives + Exponent PM Guides + Mode SQL', 'Lenny’s / Exponent / Mode', 'Case Studies + SQL', 'Free ($0)', 'https://www.tryexponent.com/guides/pm', 'Free PRD templates, metrics teardowns, and PM interview case breakdowns.'),
    resItem('budget', 'Inspired by Marty Cagan (Book) + PM Course (Udemy Sale)', 'Wiley / Udemy', 'Book + Frameworks', 'Budget (~$15–$22)', 'https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love/', 'Foundational product discovery and prioritization mindset.'),
    resItem('paid', 'Reforge / Product School / Exponent Full Mock Interview Track', 'Exponent / Coursera', 'Mock Cases + Cohorts', 'Paid (~$39–$79/mo)', 'https://www.tryexponent.com/', 'Peer mock PM interviews, SQL product sense drills, and coaching.'),
  ],
  gd: [
    resItem('free', 'Unity Learn Pathways (Junior Programmer) + Game Programming Patterns', 'Unity & Bob Nystrom', 'Official Pathways + Free Book', 'Free ($0)', 'https://learn.unity.com/', 'Structured free Unity C# pathways plus the classic Game Programming Patterns book.'),
    resItem('budget', 'GameDev.tv Complete Unity C# 2D/3D (Udemy Sale)', 'GameDev.tv / Udemy', 'Project Courses', 'Budget (~$12–$16)', 'https://www.udemy.com/course/unitycourse/', 'Build 4–5 complete playable mini-games with clean C# architecture.'),
    resItem('paid', 'CG Spectrum / Coursera Game Design & Unity Pro Specialization', 'Coursera / Specialized Mentorship', 'Guided Portfolio', 'Paid (~$49/mo+)', 'https://www.coursera.org/specializations/game-design-and-development', 'Structured portfolio critique and multiplayer/optimization tracks.'),
  ],
  emb: [
    resItem('free', 'FastBit Embedded Brain / Quantum Leaps Modern Embedded C + FreeRTOS Docs', 'YouTube / FreeRTOS.org', 'Video + Official Docs', 'Free ($0)', 'https://www.freertos.org/Documentation/RTOS_book.html', 'Deep bare-metal registers, interrupts, and free official Mastering FreeRTOS book.'),
    resItem('budget', 'ESP32 / STM32 Starter Dev Board + Mastering Microcontroller C (Udemy)', 'FastBit / Udemy Sale', 'Hardware + Video', 'Budget (~$12 course + ~$10 ESP32)', 'https://www.udemy.com/course/mastering-microcontroller-with-embedded-driver-development/', 'Hands-on UART/I2C/SPI driver writing directly on low-cost dev boards.'),
    resItem('paid', 'Embedded Systems Specialization (CU Boulder / Univ. of Texas)', 'Coursera / edX', 'University Certificate', 'Paid (~$49/mo)', 'https://www.coursera.org/specializations/embedded-systems-security', 'Rigorous RTOS, firmware architecture, and IoT security certification.'),
  ],
};

export function getResourcesForModule(roleTitle, module) {
  if (Array.isArray(module.resources) && module.resources.length > 0) {
    return module.resources;
  }
  if (MODULE_RESOURCES_BY_ID[module.id]) {
    return MODULE_RESOURCES_BY_ID[module.id];
  }
  const prefix = String(module.id || '').split('-')[0];
  if (ROLE_PREFIX_RESOURCES[prefix]) {
    return ROLE_PREFIX_RESOURCES[prefix];
  }

  const query = encodeURIComponent(`${roleTitle} ${module.topics?.[0] || module.title}`);
  return [
    resItem(
      'free',
      `freeCodeCamp & Official Docs Search: ${module.topics?.[0] || roleTitle}`,
      'freeCodeCamp / GitHub Open Guides',
      'Tutorials & Docs',
      'Free ($0)',
      `https://www.freecodecamp.org/news/search/?query=${query}`,
      `Free structured tutorials and community guides covering ${module.topics?.slice(0, 2).join(' & ') || module.title}.`
    ),
    resItem(
      'free',
      `MIT OpenCourseWare / roadmap.sh: ${roleTitle}`,
      'roadmap.sh & OpenCourseWare',
      'Open Curriculum',
      'Free ($0)',
      'https://roadmap.sh/',
      'Community-vetted open references and fundamentals.'
    ),
    resItem(
      'budget',
      `${roleTitle}: ${module.topics?.[0] || 'Core Skills'} Hands-On Course`,
      'Udemy (Sale Pricing) / Coursera Financial Aid',
      'Structured Video + Exercises',
      'Budget (~$12–$18 or Free Audit)',
      `https://www.udemy.com/courses/search/?q=${query}`,
      'Accessible project-based courses during regular discounts or Coursera financial aid.'
    ),
    resItem(
      'paid',
      `O'Reilly Learning / Coursera Plus: ${roleTitle} Mastery Track`,
      "O'Reilly / Coursera Plus / Pluralsight",
      'Expert Books + Labs + Certs',
      'Paid (~$49/mo)',
      `https://www.coursera.org/search?query=${query}`,
      'Comprehensive flagship courses, interactive sandboxes, and verified certificates.'
    ),
  ];
}

export function enrichPathResources(pathObj) {
  if (!pathObj || !Array.isArray(pathObj.modules)) return pathObj;
  return {
    ...pathObj,
    modules: pathObj.modules.map((mod) => ({
      ...mod,
      resources: getResourcesForModule(pathObj.roleTitle, mod),
    })),
  };
}
