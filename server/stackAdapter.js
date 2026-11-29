function resItem(tier, title, provider, format, costLabel, url, reason) {
  return { tier, title, provider, format, costLabel, url, reason };
}

const STACK_PROFILES = [
  {
    match: /r \+ tidyverse|bi dashboards/i,
    label: 'R + Tidyverse + BI Dashboards',
    requiredSkills: [
      'R Programming (Tidyverse & dplyr)',
      'SQL',
      'Statistics & Hypothesis Testing',
      'ggplot2 Data Visualization',
      'BI Dashboards (Power BI / Tableau)',
      'Statistical Modeling (tidymodels)',
      'A/B Testing',
    ],
    moduleOverrides: [
      {
        title: 'Module 1: SQL Analytics & R Tidyverse EDA',
        description: 'Query relational warehouses with SQL and wrangle/visualize datasets fluently using R, dplyr, and ggplot2.',
        topics: ['SQL Window Functions & CTEs', 'R Tidyverse (dplyr & tidyr)', 'ggplot2 Visualization', 'Outlier & Missingness Checks'],
      },
      {
        title: 'Module 2: Statistical Inference & A/B Testing in R',
        description: 'Run trustworthy t-tests, chi-square tests, confidence intervals, and power analysis in R.',
        topics: ['Central Limit Theorem', 'p-values & Power in R', 'Confidence Intervals', 'Multiple Testing Correction'],
      },
      {
        title: 'Module 3: Predictive Modeling (tidymodels) & BI Dashboards',
        description: 'Build interpretable regression/classification models in R and interactive Power BI / Tableau / Shiny executive dashboards.',
        topics: ['tidymodels Workflows', 'Threshold & Cost Tuning', 'BI Dashboard KPIs (Tableau/Power BI)', 'R Shiny Interactive Apps'],
      },
      {
        title: 'Module 4: Stakeholder Storytelling & Decision Science',
        description: 'Translate R statistical models and BI dashboards into executive decisions with guardrail metrics.',
        topics: ['North Star & Guardrail Metrics', 'Executive BI Storytelling', 'Reproducible R Markdown / Quarto', 'Causal Inference Intro'],
      },
    ],
    resources: [
      resItem('free', 'R for Data Science (2nd Ed) + Posit/Quarto Free Guides', 'Hadley Wickham (r4ds.hadley.nz)', 'Free Online Book', 'Free ($0)', 'https://r4ds.hadley.nz/', 'The definitive free guide to R, Tidyverse, dplyr, and ggplot2.'),
      resItem('free', 'SQLBolt + Microsoft Power BI / Tableau Public Free Learning', 'SQLBolt & Microsoft Learn', 'Interactive Docs', 'Free ($0)', 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi', 'Hands-on SQL and interactive BI dashboard building at zero cost.'),
      resItem('budget', 'R Programming A–Z + Tableau / Power BI Bootcamp (Udemy Sale)', 'Udemy', 'Video + Datasets', 'Budget (~$12–$18 on sale)', 'https://www.udemy.com/course/r-programming/', 'Practical Tidyverse, ggplot2, and BI dashboard portfolio walkthroughs.'),
      resItem('paid', 'Data Science: Foundations using R Specialization (Johns Hopkins)', 'Coursera', 'Certificate Program', 'Paid (~$49/mo)', 'https://www.coursera.org/specializations/data-science-foundations-r', 'University-backed R statistical modeling and reproducible Quarto/RMarkdown track.'),
    ],
    projectSkillSwap: { Python: 'R (Tidyverse)', Pandas: 'dplyr / ggplot2', 'Matplotlib/Seaborn': 'ggplot2 / Power BI', 'Scikit-Learn': 'tidymodels / Shiny', SciPy: 'R stats' },
  },
  {
    match: /flutter/i,
    label: 'Flutter (Dart)',
    requiredSkills: ['Dart Programming', 'Flutter Widget Trees', 'Navigation & State (Riverpod/Bloc)', 'REST & Offline Caching', 'Native Platform Channels', 'App Store & Play Store Release'],
    moduleOverrides: [
      { title: 'Module 1: Dart, Flutter Widgets & GoRouter Navigation', description: 'Build responsive Flutter widget trees handling SafeArea, keyboards, and GoRouter navigation.', topics: ['Dart Null Safety', 'Stateless vs Stateful Widgets', 'GoRouter Navigation', 'ListView.builder Virtualization'] },
      { title: 'Module 2: Networking, Riverpod/Bloc & Secure Local Storage', description: 'Persist tokens in flutter_secure_storage, cache data offline, and manage async state cleanly.', topics: ['flutter_secure_storage', 'Dio / HTTP & Offline Cache', 'Riverpod / Bloc State', 'Deep Linking'] },
      { title: 'Module 3: Animations, Platform Channels & Performance', description: 'Integrate camera/location permissions, FCM push notifications, and 60fps Impeller animations.', topics: ['Permission Handler UX', 'FCM Push Notifications', 'Implicit & Explicit Animations', 'DevTools Frame Profiling'] },
      { title: 'Module 4: Testing, Crashlytics & Store Releases', description: 'Ship signed Flutter APK/AAB & IPA builds with widget tests and staged store rollouts.', topics: ['Widget & Integration Tests', 'Firebase Crashlytics', 'Code Signing & Flavors', 'Play/App Store Compliance'] },
    ],
    resources: [
      resItem('free', 'Flutter Official Codelabs & Dart Tour', 'Google Flutter Team', 'Interactive Codelabs', 'Free ($0)', 'https://docs.flutter.dev/get-started/codelab', 'Official step-by-step Dart, Widget layout, and state management labs.'),
      resItem('budget', 'Flutter & Dart — The Complete Guide (Max Schwarzmüller Sale)', 'Udemy', 'Video + Projects', 'Budget (~$12–$16 on sale)', 'https://www.udemy.com/course/learn-flutter-dart-to-build-ios-android-apps/', 'Covers Riverpod, native permissions, push notifications, and store publishing.'),
      resItem('paid', 'Kodeco (RayWenderlich) Flutter Pro Apprentice Track', 'Kodeco', 'Pro Mobile Book & Video', 'Paid (~$29–$49/mo)', 'https://www.kodeco.com/flutter', 'Production-grade Flutter architecture, testing, and custom animations.'),
    ],
  },
  {
    match: /native android|kotlin|swift/i,
    label: 'Native Android (Kotlin) / iOS (Swift)',
    requiredSkills: ['Kotlin / Swift Language', 'Jetpack Compose / SwiftUI', 'ViewModel & Clean Architecture', 'Room / CoreData & Keychain', 'Background Work & Push', 'Play Store & App Store Release'],
    moduleOverrides: [
      { title: 'Module 1: Native UI (Jetpack Compose / SwiftUI) & Navigation', description: 'Build modern declarative native screens with Compose / SwiftUI and safe-area edge-to-edge layouts.', topics: ['Kotlin / Swift Foundations', 'Compose / SwiftUI Layouts', 'Navigation & Backstack', 'LazyColumn / List Virtualization'] },
      { title: 'Module 2: Offline Persistence (Room/SwiftData) & Keystore', description: 'Store tokens in Android Keystore / iOS Keychain and sync offline data via Retrofit / URLSession.', topics: ['Keystore / Keychain Security', 'Room / SwiftData Local DB', 'Coroutines / Swift Concurrency', 'App Links / Universal Links'] },
      { title: 'Module 3: Native Hardware, Notifications & Profiling', description: 'Work directly with OS permissions, CameraX/AVFoundation, and Android Profiler / Xcode Instruments.', topics: ['OS Runtime Permissions', 'APNs / FCM Native Push', 'Native Animations', 'Memory & Jank Profiling'] },
      { title: 'Module 4: UI Tests, Signing & Native Store Releases', description: 'Automate Espresso/XCTest suites, configure ProGuard/dSYMs, and ship staged native store builds.', topics: ['XCTest / Compose UI Tests', 'Crashlytics Symbolication', 'Release Signing & Keystores', 'Store Review Readiness'] },
    ],
    resources: [
      resItem('free', 'Android Basics with Compose + Apple SwiftUI Tutorials', 'Google Android & Apple Developer', 'Official Interactive Tracks', 'Free ($0)', 'https://developer.android.com/courses/android-basics-compose/course', 'Official zero-cost curriculum from the Android and Apple teams.'),
      resItem('budget', 'Philipp Lackner / Hacking with Swift+ Budget Courses', 'Hacking with Swift / Udemy', 'Project Courses', 'Budget (~$15–$25)', 'https://www.hackingwithswift.com/100/swiftui', '100 Days of SwiftUI is free; paid packs & Kotlin courses are budget-accessible.'),
      resItem('paid', 'Meta Android / iOS Developer Professional Certificate', 'Coursera', 'Certificate Program', 'Paid (~$49/mo)', 'https://www.coursera.org/professional-certificates/meta-android-developer', 'Structured native mobile engineering certification with graded capstones.'),
    ],
  },
  {
    match: /java \+ spring/i,
    label: 'Java + Spring Boot',
    requiredSkills: ['Java 21 & OOP/Streams', 'Spring Boot & REST APIs', 'Spring Data JPA & PostgreSQL', 'Spring Security & JWT', 'Redis & Kafka/RabbitMQ', 'Testing (JUnit 5) & Docker'],
    resources: [
      resItem('free', 'Spring Official Guides + Java Dev.java Tutorials', 'Spring.io & Oracle', 'Official Guides', 'Free ($0)', 'https://spring.io/guides', 'Hands-on official guides for Spring Web, JPA, Security, and Testing.'),
      resItem('budget', 'Spring Boot 3, Spring 6 & Hibernate (Chad Darby Sale)', 'Udemy', 'Video + Labs', 'Budget (~$12–$16 on sale)', 'https://www.udemy.com/course/spring-hibernate-tutorial/', 'Comprehensive REST API, JPA, and Spring Security walkthrough.'),
      resItem('paid', 'Amigoscode / Baeldung Pro Spring Masterclass', 'Baeldung / Amigoscode', 'Pro Enterprise Track', 'Paid (~$39–$79)', 'https://www.baeldung.com/courses/', 'Enterprise-grade Spring Boot, transactions, testing, and microservices.'),
    ],
  },
  {
    match: /python \+ fastapi/i,
    label: 'Python + FastAPI + PostgreSQL',
    requiredSkills: ['Python Async & Pydantic', 'FastAPI REST Services', 'SQLAlchemy / PostgreSQL', 'Redis & Celery/RQ Queues', 'Auth & Security', 'Pytest & Docker'],
    resources: [
      resItem('free', 'FastAPI Official Tutorial + TestDriven.io Free Guides', 'Tiangolo FastAPI Docs', 'Interactive Docs', 'Free ($0)', 'https://fastapi.tiangolo.com/tutorial/', 'One of the clearest official backend documentation tutorials available.'),
      resItem('budget', 'FastAPI Complete Course + SQLAlchemy (Udemy Sale)', 'Udemy', 'Video + Projects', 'Budget (~$12–$16)', 'https://www.udemy.com/topic/fastapi/', 'Step-by-step Pydantic validation, JWT auth, Alembic migrations, and pytest.'),
      resItem('paid', 'TestDriven.io FastAPI & Docker Production Bundle', 'TestDriven.io', 'Text + Production Code', 'Paid (~$30–$60)', 'https://testdriven.io/', 'Production TDD, async Postgres, caching, and background workers.'),
    ],
  },
  {
    match: /go \+ gin|golang/i,
    label: 'Go + Gin/Chi + Postgres',
    requiredSkills: ['Go Syntax, Interfaces & Goroutines', 'HTTP & Chi/Gin Routers', 'SQLC / pgx & PostgreSQL', 'Channels & Worker Pools', 'Auth & Security', 'Go Testing & Observability'],
    resources: [
      resItem('free', 'A Tour of Go + Go by Example + Effective Go', 'Go.dev', 'Interactive Sandbox', 'Free ($0)', 'https://go.dev/tour/', 'Official interactive Go fundamentals, goroutines, and channels.'),
      resItem('budget', 'Let’s Go & Let’s Go Further (Alex Edwards eBook)', 'Alex Edwards', 'Practical Books', 'Budget (~$29–$49 one-time)', 'https://lets-go-further.alexedwards.net/', 'Industry-favorite practical guide to production JSON APIs in Go.'),
      resItem('paid', 'Boot.dev Backend Go Path / Ardan Labs Ultimate Go', 'Boot.dev / Ardan Labs', 'Interactive + Workshops', 'Paid (~$29–$49/mo)', 'https://www.boot.dev/', 'Gamified backend Go, SQL, and concurrency mastery.'),
    ],
  },
  {
    match: /tensorflow/i,
    label: 'TensorFlow / Keras',
    requiredSkills: ['Python & NumPy', 'Mathematics & Linear Algebra', 'Statistics & Probability', 'Scikit-Learn', 'TensorFlow 2 & Keras', 'TFLite & Serving (TF Serving)'],
    resources: [
      resItem('free', 'TensorFlow Official Tutorials & Keras.io Guides', 'Google TensorFlow & Keras', 'Interactive Colab Notebooks', 'Free ($0)', 'https://www.tensorflow.org/tutorials', 'Official Keras functional/subclassing, CNN, and TFLite guides.'),
      resItem('budget', 'Zero to Mastery TensorFlow Developer (Daniel Bourke Sale)', 'Udemy', 'Video + Notebooks', 'Budget (~$12–$16)', 'https://www.udemy.com/course/tensorflow-developer-certificate-zero-to-mastery/', 'Hands-on TensorFlow pipelines, callbacks, and deployment.'),
      resItem('paid', 'DeepLearning.AI TensorFlow Developer Professional Certificate', 'Coursera', 'Certificate Program', 'Paid (~$49/mo)', 'https://www.coursera.org/professional-certificates/tensorflow-in-practice', 'Structured TensorFlow mastery with graded assignments.'),
    ],
  },
  {
    match: /unreal/i,
    label: 'Unreal Engine (C++ / Blueprints)',
    requiredSkills: ['C++ & Memory Management', 'Unreal Blueprints & Actors', '3D Vector Math & Physics', 'Behavior Trees & NavMesh', 'Profiling (Unreal Insights)', 'Packaging & Playtesting'],
    resources: [
      resItem('free', 'Epic Games Unreal Engine Official Learning Portal', 'Epic Games', 'Official Video & Projects', 'Free ($0)', 'https://dev.epicgames.com/community/learning', 'Free official Unreal 5 C++, Blueprints, and Lumen/Niagara courses.'),
      resItem('budget', 'Unreal Engine 5 C++ Developer (GameDev.tv Udemy Sale)', 'GameDev.tv', 'Project Courses', 'Budget (~$12–$16)', 'https://www.udemy.com/course/unrealcourse/', 'Learn Unreal C++ pointers, actors, AI, and shooter mechanics cleanly.'),
      resItem('paid', 'Tom Looman’s Professional Unreal Engine C++ Course', 'Tom Looman', 'Pro Studio Track', 'Paid (~$150–$299)', 'https://courses.tomlooman.com/', 'Ex-Epic engineer course on production Unreal C++ and optimization.'),
    ],
  },
  {
    match: /godot/i,
    label: 'Godot (GDScript / C#)',
    requiredSkills: ['GDScript / C#', 'Nodes, Scenes & Signals', '2D/3D Physics & Tilemaps', 'State Machines & AI', 'Profiling & Export Templates'],
    resources: [
      resItem('free', 'Godot Official Docs + GDQuest Free Tutorials', 'Godot Engine & GDQuest', 'Docs + Interactive App', 'Free ($0)', 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html', 'Clear official 2D/3D game walkthroughs plus interactive GDScript trainer.'),
      resItem('budget', 'Godot 4 Complete 2D/3D (GameDev.tv / Firebelley Sale)', 'Udemy / GameDev.tv', 'Project Courses', 'Budget (~$12–$18)', 'https://www.gamedev.tv/', 'Build polished 2D and 3D games in Godot 4 affordably.'),
      resItem('paid', 'GDQuest Godot 4 Pro Mastery Bundles', 'GDQuest', 'Structured Pro Labs', 'Paid (~$75–$150)', 'https://www.gdquest.com/', 'Clean architecture, shaders, and state machines in Godot 4.'),
    ],
  },
  {
    match: /selenium/i,
    label: 'Selenium WebDriver (Java)',
    requiredSkills: ['Java Basics & OOP', 'Test Strategy & Edge Cases', 'API Testing (REST Assured)', 'Selenium WebDriver & TestNG', 'Jenkins / GitHub Actions CI', 'JMeter Performance'],
    resources: [
      resItem('free', 'Selenium Official Docs + Test Automation University Java Path', 'Selenium.dev & Applitools TAU', 'Free Courses + Docs', 'Free ($0)', 'https://testautomationu.applitools.com/learningpaths.html?id=java-web-ui-path', 'Free industry-vetted Selenium WebDriver, TestNG, and REST Assured path.'),
      resItem('budget', 'Selenium WebDriver with Java (Rahul Shetty Udemy Sale)', 'Udemy', 'Video + Frameworks', 'Budget (~$12–$16)', 'https://www.udemy.com/course/selenium-real-time-examplesinterview-questions/', 'Classic enterprise Page Object Model, TestNG, and Jenkins CI labs.'),
      resItem('paid', 'Pluralsight / Coursera Java Test Automation Specialization', 'Pluralsight / Coursera', 'Enterprise Tracks', 'Paid (~$29–$49/mo)', 'https://www.pluralsight.com/', 'Enterprise SDET frameworks, Selenium Grid, and CI pipelines.'),
    ],
  },
];

export function adaptPathToSelectedStack(pathObj, selectedStack, userSkills = [], analyzeSkillGapsFn = null) {
  if (!pathObj) return pathObj;
  const stackName = String(selectedStack || '').trim();
  const profile = STACK_PROFILES.find((p) => p.match.test(stackName));

  // If the selected stack is the default template stack (no override profile), rebuild cleanly from base or update label
  if (!profile) {
    return {
      ...pathObj,
      selectedStack: stackName,
    };
  }

  const adaptedModules = (pathObj.modules || []).map((mod, idx) => {
    const ov = profile.moduleOverrides?.[idx];
    return {
      ...mod,
      title: ov?.title || mod.title,
      description: ov?.description || mod.description,
      topics: ov?.topics || mod.topics,
      resources: profile.resources || mod.resources,
    };
  });

  const adaptedProjects = (pathObj.projects || []).map((proj) => {
    const swap = profile.projectSkillSwap || {};
    const swappedSkills = (proj.skills || []).map((s) => swap[s] || s);
    return {
      ...proj,
      skills: swappedSkills,
    };
  });

  let matchedSkills = pathObj.matchedSkills || [];
  let skillGaps = pathObj.skillGaps || [];
  if (analyzeSkillGapsFn && profile.requiredSkills) {
    const gaps = analyzeSkillGapsFn(userSkills, profile.requiredSkills);
    matchedSkills = gaps.matchedSkills;
    skillGaps = gaps.skillGaps;
  }

  return {
    ...pathObj,
    selectedStack: stackName,
    matchedSkills,
    skillGaps,
    modules: adaptedModules,
    projects: adaptedProjects,
  };
}
