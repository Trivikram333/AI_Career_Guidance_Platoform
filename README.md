# PathForge AI — AI-Powered Career Development Platform

## Abstract / Executive Summary

**PathForge AI** is an end-to-end, AI-powered career development platform designed to guide students, fresh graduates, and early-career professionals from career uncertainty to verifiable job readiness. Instead of leaving learners lost in generic roadmaps and scattered tutorials, the platform acts as an intelligent career companion that understands a learner's educational/work background, existing skills, weekly schedule, and target role—then builds an adaptive, milestone-gated learning journey.

Learners can explore **14+ technology career tracks** (or synthesize custom roles), compare competing implementation stacks with job-market recommendations, access **Free ($0)**, **Budget-Friendly**, and **Best Paid** learning resources, validate mastery through gated skill assessments, track hands-on portfolio builds step by step, revise structured module summaries, practice timed MCQ and open-ended AI mock interviews, and export tailored resume bullets from a live **Job-Readiness Score**.

---

## Working Demonstration & Live Deployment

- **Live Hosted App (Render):** [https://pathforge-ai-career-platform.onrender.com](https://pathforge-ai-career-platform.onrender.com) *(single-server Express + Vite production build configured via [`render.yaml`](./render.yaml))*
- **Screen-Recording Demo (Google Drive):** [Watch Live Working Project Demo](https://drive.google.com/file/d/1z2tgIpyRyPZu63P2U7L8m610eef42LGF/view?usp=drivesdk)

---

## Problem Statement & Solution Overview

Many students struggle to bridge the gap between academic coursework and industry hiring expectations:
1. They don't know which role fits their interests or what skills they are actually missing.
2. They suffer from framework paralysis (e.g., *React Native vs. Flutter vs. Native Kotlin/Swift*, or *Python vs. R*).
3. They consume tutorials passively without verifying competence or adapting plans to their weekly college/work schedule.

**How PathForge AI Solves This:**
- **Account Persistence + Zero-Friction Guest Mode:** Registered users save all profiles, chat threads, active paths, test scores, project checklists, personal notes, and interview attempts in SQLite. Temporary guests can test every feature immediately in ephemeral memory without persistence until they create an account.
- **Schedule-Aware Personalization:** Upload a timetable/schedule image and/or type weekly availability to dynamically scale module timelines (`hoursPerWeek` pacing).
- **Competency-Gated Progression:** Modules unlock sequentially only after passing the platform's skill assessment at `70%–75%`, and anytime self-check question review unlocks only after passing that module.

---

## Detailed Platform Features & Website Tour

### 1. Onboarding, Authentication & Bright/Dark Theme
- **Sign In / Create Account / Temporary Guest (`AuthGate`):**
  - Salted `scrypt` password hashing with bearer-token sessions stored in SQLite.
  - Guests can jump straight into the workspace without creating an account (`Temporary Guest` mode—data is intentionally not saved across refreshes).
- **Rich Profile Inputs:** Capture **Name**, **Currently Studying / Working**, **Target Role** (via searchable dropdown), **Existing Skills**, **Study Hours/Week**, and **Schedule Notes**.
- **Bright Default UI & Dark Mode Toggle:** Launches in a crisp, bright light theme with a 1-click Sun/Moon switch available both on the landing screen and inside the left crossbar.

### 2. Searchable 14+ Career Catalog & Stack Recommendations
Using the searchable **`RoleSelector`** dropdown (available in Onboarding, Profile, Career Chat, Summaries & Notes, and Interview Prep), users can search across **14 deep-curated tech roles** or type any custom role:
- **Software & Web:** `Full Stack Developer`, `Frontend Developer`, `Backend Engineer`
- **Mobile & Cross-Platform:** `Mobile App Developer`
- **Data & AI:** `AI/ML Engineer`, `Data Scientist`, `Data Engineer`
- **Cloud & Infrastructure:** `Cloud & DevOps Engineer`
- **Security & Quality:** `Cybersecurity Analyst`, `QA & Test Automation Engineer`
- **Product & Design:** `UI/UX & Design Engineer`, `Technical Product Manager`
- **Hardware, Games & Systems:** `Game Developer`, `Embedded Systems & IoT Engineer`

### 3. Left Crossbar Navigation (5 Core Workspace Tabs)

1. **Career Chat *(Default First Screen)***
   - Conversational AI Career Companion for goal discovery, role comparisons, and clickable **doubt clarification** chips.
   - Performs instant **Skill Gap Analysis** (aliasing shortcuts like `py` → `Python`, `js` → `JavaScript`, `ts` → `TypeScript`) showing **Matched Skills** vs. **Priority Skill Gaps**.
   - Generates interactive roadmap cards for any role with a quick-access **"Start this path"** button.

2. **Current learning paths**
   - **Job-Readiness Score (`0–100%`) & Resume Bullets Generator:** Combines Skill Match (`20%`), Module Tests Passed (`40%`), Completed Portfolio Milestones (`25%`), and Interview Quiz Performance (`15%`), and generates copyable STAR-format resume bullets.
   - **Schedule & Timeline Pacing (`ScheduleModal`):** Upload a schedule image (PNG/JPG/WebP) and/or enter availability notes; analyzes busy/free slots and dynamically recalculates every roadmap's total weeks and per-module week ranges.
   - **Implementation Stack Choice (Pick One — Don't Learn All!):** Compares competing stacks with a **Best Market Fit** recommendation (e.g., *React Native* over *Flutter*/*Kotlin-Swift*; *Playwright* over *Selenium*). Switching stacks (e.g., *Python + SQL + Pandas* ↔ *R + Tidyverse + BI Dashboards*) dynamically adapts module curricula, skill gaps, projects, and learning resources while preserving test progress.
   - **Where to Learn — Resource Accessibility Filter:** Switch between **All Tiers**, **Free Only (`$0`)**, **Budget-Friendly** (low-cost/sale/financial-aid options), and **Best Paid** curated resources per module.
   - **Gated Skill Assessments & Fast-Track:** Sequential modules require passing a platform test (`70%–75%`) to unlock the next module and unlock post-pass **Self-Check Questions**. Already-skilled learners get a **Fast-Track** indicator on Module 1 to test out immediately.
   - **Projects Possible to Do:** Role-aligned portfolio projects (`Beginner-Intermediate`, `Intermediate`, `Capstone`) with 1-click **"Start Project"** tracking.

3. **Current Projects**
   - Unified milestone tracker for both projects started from Learning Paths and user-created **Personal Projects**.
   - Interactive ordered checkboxes (`Part 1`, `Part 2`, ...), live completion %, and inline custom milestone additions persisted in SQLite.

4. **Summaries & Notes**
   - Structured per-module **Key Takeaways**, **Cheat Sheet & Patterns**, and **Common Pitfalls** for all active paths or any searched role.
   - Includes a **Personal Notes** editor per module saved to the user's account.

5. **Interview prep**
   - **MCQ Quiz Mode:** Configurable timed quiz (`Mixed`, `Core Technical`, `System Design & Scenarios`) tailored to any selected learning path, with weak-topic diagnostics, explanations, and attempt history.
   - **Open-Ended AI Mock Mode:** Role-specific short-answer technical/architecture prompts graded on a `0–100%` rubric with strengths, missed concepts, and a model strong answer.

---

## System Architecture & Database

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons
- **Backend:** Node.js (`>=22.13`), Express 5 (serves both REST APIs under `/api/*` and the production `client/dist` bundle)
- **Database:** **SQLite** via Node's built-in `node:sqlite` (`DatabaseSync` at `data/platform.db` with `PRAGMA foreign_keys = ON`):
  - `users` — account credentials (`scrypt` salted hashes)
  - `sessions` — bearer authentication tokens
  - `profiles` — user details, learned skills, `hours_per_week`, `schedule_notes`, `schedule_image_name`, `schedule_summary`
  - `learning_paths` — enrolled paths, skill matches/gaps, `selected_stack`, module progression/scores, projects
  - `chat_messages` — saved conversation history, clarification chips, roadmaps
  - `user_notes` — per-module personal study notes
  - `interview_attempts` — recorded MCQ quiz scores & weak topics
  - `user_projects` — tracked path & personal projects with JSON step checklists

---

## AI Tools, APIs & Third-Party Services Used

- **Google Gemini API (`gemini-3.5-flash` via REST, with model fallback):** Powers optional live conversational guidance in `CareerChat`, multimodal schedule timetable image + text analysis (`inlineData`) in `ScheduleModal`, custom niche-role roadmap synthesis, and open-ended mock interview rubric grading (configured via `GEMINI_API_KEY` in `.env` / Render environment variables, or the in-app **AI Key** modal).
- **Built-in Career Intelligence Engine (`server/careerEngine.js`, `server/stackAdapter.js`, `server/openInterviewEngine.js`, `server/resourcesCatalog.js`):** Deterministic skill-gap analyzer, stack curriculum adapter, schedule heuristic parser, rubric evaluator, and curated knowledge base across 14 careers ensuring reliable operation even without an external API key.

---

## Setup & Deployment Instructions

### Prerequisites
- Node.js `v22.13+` (tested on `v26.13.1`)
- `npm`

### Local Installation & Run
```bash
npm install
npm --prefix client install
```

Optional `.env` configuration (keep `.env.example` free of real keys):
```env
PORT=3001
GEMINI_API_KEY=your_google_ai_studio_key_here
```

Development mode (hot reload):
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

Production build & single-server start:
```bash
npm run build
npm start
```
Open `http://localhost:3001`.

### Hosting on Render
Configured via [`render.yaml`](./render.yaml):
- **Build Command:** `npm install && npm --prefix client install && npm run build`
- **Start Command:** `npm start`
- **Environment Variables:** `NODE_VERSION=22.14.0` (and optional `GEMINI_API_KEY`)
