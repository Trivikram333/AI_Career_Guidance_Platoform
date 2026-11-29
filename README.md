# PathForge AI — AI-Powered Career Development Platform

An interactive AI-powered career development platform built for students and early-career engineers to move from career confusion to a structured, measurable learning journey.

## Features

- **Account Auth & Temporary Guest Mode**:
  - Register or sign in with salted `scrypt` password hashing and persistent SQLite (`node:sqlite`) storage.
  - Try everything immediately as a **Temporary User** — guest session data stays strictly ephemeral in memory and is **only saved** when logged in as an authenticated user.
- **Personalized Profile & Skill Gap Analysis**:
  - Provide your **Name**, **Currently Studying / Working** status, **Target Role**, and **Existing Skills** (optional).
  - Automatically identifies matched strengths vs. priority skill gaps across roadmaps.
- **Career Chat (Default Workspace View)**:
  - Conversational AI companion with clickable **doubt clarification** prompts, role comparisons, and dynamic roadmap generation for **any** provided role.
  - One-click **"Start this path"** button directly on generated roadmaps adds the path to **Current learning paths**.
- **Left Crossbar Navigation**:
  - **Career Chat**
  - **Current learning paths** — Sequential modules gated by platform-made skill assessments with a minimum pass percentage (70%–75%). Users can also access any module's questions anytime in **Self-Check Practice Mode**, plus explore recommended portfolio projects.
  - **Summaries & Notes** — Key takeaways, cheat sheets, common pitfalls, and personal revision notes for every path and module.
  - **Interview prep** — Live interactive quiz generated specifically from the selected learning path with timer, explanations, weak-topic diagnostics, and attempt history.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend**: Node.js, Express 5, Built-in SQLite (`node:sqlite` `DatabaseSync`), Node `crypto` (`scrypt`)
- **AI Integration**: Built-in deterministic Career Intelligence Engine (skill-gap matching, dynamic roadmap synthesis, assessment & interview quiz generation) with optional **Google Gemini API** (`gemini-2.5-flash`) live enhancement via `GEMINI_API_KEY` or in-app `AI Key` setting.

## Setup & Run Instructions

### Prerequisites
- Node.js v22+ (tested on v26.13.1)
- npm

### Installation
```bash
npm install
npm --prefix client install
```

### Development (Backend + Frontend)
```bash
npm run dev
```
- Frontend runs at `http://localhost:5173`
- Backend API runs at `http://localhost:3001`

### Production Build & Single-Server Start
```bash
npm run build
npm start
```
Then open `http://localhost:3001`.
