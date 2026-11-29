# PathForge AI — AI-Powered Career Development Platform

An intelligent, full-stack career companion built for students and early-career engineers to move from career confusion to an actionable, personalized, and measurable engineering journey.

## Working Demonstration Video

> **Demo Video (Google Drive):** _[Paste your public Google Drive link here before final submission — set sharing to "Anyone with the link can view"]_

---

## Brief Explanation of the Solution

Students often struggle with scattered tutorials, generic roadmaps, overlapping tech stacks (e.g., *React Native vs. Flutter vs. Kotlin/Swift*), and uncertainty about whether they are actually job-ready. **PathForge AI** solves this end-to-end:

1. **Personalized Onboarding & Persistence**: Users provide their Name, Studying/Working status, Target Role, Existing Skills, and Weekly Schedule/Timetable—or test everything immediately as a **Temporary Guest** (guest data stays strictly ephemeral in memory; logged-in users save all progress in SQLite).
2. **AI Career Companion & Dynamic Roadmaps**: Opens directly on an interactive chat that resolves career doubts, recommends roles, analyzes skill gaps, and builds a personalized roadmap for **14 deep-curated tech careers** (plus any custom role) with a 1-click **"Start this path"** button.
3. **Stack Choice & Resource Accessibility**: Advises learners to pick **one** job-market-optimal stack (and dynamically adapts modules, skill gaps, projects, and resources when switching stacks—e.g., *Python + Pandas* ↔ *R + Tidyverse + BI Dashboards*), while offering **Free ($0)**, **Budget-Friendly**, and **Best Paid** learning recommendations.
4. **Gated Skill Assessments & Schedule Pacing**: Adapts roadmap week timelines to the user's uploaded schedule/weekly hours, enforces minimum pass percentages (`70%`–`75%`) on module tests before unlocking subsequent stages and post-pass self-check reviews, and highlights **Fast-Track** diagnostics when prior skills match.
5. **Project Tracking, Notes, Interview Prep & Resume Export**: Tracks recommended and personal projects step-by-step in **Current Projects**, provides structured per-path **Summaries & Notes**, runs **Interview Prep** (both timed MCQ quizzes and Open-Ended AI Mock evaluations), and calculates a live **Job-Readiness Score** with copyable **Resume Bullets**.

---

## Key Features

- **Account Auth & Temporary Guest Mode**: Salted `scrypt` password hashing + SQLite (`node:sqlite`) persistence for registered accounts; ephemeral in-memory exploration for temporary guests.
- **Left Crossbar Navigation**:
  1. **Career Chat** — Doubt clarifications, role comparisons, searchable `14+` role picker, and `"Start this path"`.
  2. **Current learning paths** — Job-Readiness Score + Resume Bullet generator, Implementation Stack switcher (auto-adapts curriculum), Schedule & Timeline Pacing (`image + textbox`), Free/Budget/Paid resource filter, gated module tests + post-pass self-check review, and **Projects Possible to Do**.
  3. **Current Projects** — Track started path projects or personal custom projects with ordered milestone checkboxes and progress bars.
  4. **Summaries & Notes** — Key takeaways, cheat sheets, common pitfalls, and saved personal study notes for every path/module.
  5. **Interview prep** — Timed path-aligned **MCQ Quiz** + **Open-Ended AI Mock Evaluator** with rubric scoring, missed-concept feedback, and sample strong answers.
- **Bright Default UI & Dark Mode Toggle**: Crisp bright starting theme with seamless Light/Dark switching across the entire app.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons
- **Backend**: Node.js (v22+), Express 5, Built-in SQLite (`node:sqlite` `DatabaseSync` at `data/platform.db`), Node `crypto` (`scrypt`)
- **AI Tools, APIs & Third-Party Services Used**:
  - **Google Gemini API (`gemini-2.5-flash` via REST)**: Used optionally (via `GEMINI_API_KEY` in `.env` or the in-app **AI Key** setting) for conversational career guidance, multimodal schedule timetable image parsing, custom niche-role roadmap generation, and open-ended mock interview rubric grading.
  - **Built-in Career Intelligence Engine**: Deterministic skill-gap matcher, stack adapter, schedule parser, rubric evaluator, and assessment engine ensuring 100% offline/fallback reliability even without an external API key.

---

## Setup & Run Instructions

### Prerequisites
- Node.js `v22.13+` (tested on `v26.13.1`)
- `npm`

### Installation
```bash
npm install
npm --prefix client install
```

### Environment Variables (Optional Gemini Integration)
Copy `.env.example` to `.env` (never put real keys in `.env.example`):
```env
PORT=3001
GEMINI_API_KEY=your_google_ai_studio_key_here
```

### Development (Hot Reload)
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

### Production Build & Single-Server Start
```bash
npm run build
npm start
```
Open `http://localhost:3001`.

---

## 5-Minute Cloud Deployment (Render)

1. Push this repository to **GitHub** (ensure visibility is **Public**).
2. On [Render](https://render.com), click **New → Blueprint** (uses included `render.yaml`) or **New → Web Service** connected to your repo:
   - **Build Command**: `npm install && npm --prefix client install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: `NODE_VERSION=22.14.0` (and optionally `GEMINI_API_KEY`)
3. Deploy and copy your live `https://*.onrender.com` URL.
