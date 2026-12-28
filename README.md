# GitSprint

An interactive, browser-based puzzle game for mastering Git. Type real Git commands in a simulated terminal to transform a repository from its starting state into the target state—no backend or local Git installation required.

## Overview

In **GitSprint**, each level drops you into a realistic engineering scenario:

- Read **Slack-style briefings** from fictional coworkers for context and hints.
- Track repository history in a **live custom SVG commit graph** with a target-state ghost overlay.
- Inspect staged, unstaged, untracked, and conflicted files in the **Working Tree** panel.
- Resolve merge conflicts visually with the **Conflict Picker** and interactively reorder/squash commits with the **Rebase Picker**.
- Beat the **par command count** to earn up to 3 stars per level.

## How to Play

1. **Explore Learn Mode** — Open **Learn** from the Overview dashboard to start with **Git & GitHub Foundations** (including an interactive **Git vs GitHub** comparison) or browse command lessons across **Basic Commands**, **Branching**, **Remote Operations**, and **Advanced Commands**.
2. **Follow the Learning Path** — Progress through 10 structured modules from repository basics to interactive rebasing, or jump straight into any mission from **Missions**.
3. **Read the Briefing** — Check the **Slack** briefing and follow-up hints to understand the scenario.
4. **Inspect the Repository** — Use the **Working Tree** panel and **Commit Graph** (with target ghost overlay) to see current branches, `HEAD`, staged files, and conflicts.
5. **Run Git Commands** — Type real Git commands in the **Terminal** (e.g., `git init`, `git status`, `git add .`, `git commit -m "..."`, `git switch -c ...`, `git merge ...`, `git rebase ...`).
6. **Resolve Conflicts & Rebase Steps** — Use the **Conflict Picker** and **Rebase Picker** when a merge conflict or interactive rebase occurs.
7. **Beat Par & Unlock Achievements** — Match the target repository state to earn **1–3 stars**, XP, and real activity-based achievements, or experiment freely in the **Git Playground**.

## Features

- **Pure TypeScript Git Engine** — runs 100% in the browser with zero backend calls. Supports 17 commands:
  `add`, `branch`, `checkout`, `cherry-pick`, `commit`, `diff`, `init`, `log`, `merge`, `pull`, `push`, `rebase`, `reflog`, `reset`, `stash`, `status`, `switch`.
- **Interactive Learn Section** — Git & GitHub Foundations with an interactive Git vs GitHub comparison plus dedicated command lessons (description, purpose, syntax, parameters, examples).
- **10-Module Learning Path & 20 Missions** — across 4 difficulty tiers (`Easy`, `Medium`, `Hard`, `Pro`).
- **Git Playground** — isolated sandbox where you can create/edit files, run any Git command, inspect the live SVG commit graph, and reset anytime.
- **Interactive SVG Commit Graph** — live branch pointers, `HEAD` state, commit nodes, and target ghost overlay.
- **Visual Conflict & Rebase Tools** — three-panel conflict resolution and interactive rebase editor.
- **XP, Levels & Achievements** — real progress tracking, skills breakdown, and 8 unlockable achievements stored locally in `localStorage`.
- **Dark & Light Themes + Responsive PWA** — works across desktop, tablet, and mobile with offline-capable Progressive Web App support.

## Quick Start

```bash
git clone https://github.com/bharadwajareddy07/GitSprint.git
cd GitSprint
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc`) and build for production (`vite build`) |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run Vitest in watch mode |
| `npx vitest run` | Run the full test suite once |
| `npm run lint` | Run ESLint with `--max-warnings 0` |

## Tech Stack

- **Language:** TypeScript (strict mode)
- **UI:** React 18 (functional components + hooks) + Lucide icons
- **Styling:** Tailwind CSS (Dark & Light themes, Inter + JetBrains Mono)
- **State & Persistence:** React Context + `useReducer` + `localStorage` (`gitsprint-state-v1`, `gitsprint-theme`)
- **Graph Visualization:** Custom SVG
- **PWA & Build:** Web App Manifest + Service Worker (`public/sw.js`), Vite, Vitest

## Project Structure

```
public/
├── icons/           # PWA app icons (192x192, 512x512)
├── logo.png         # GitSprint logo
├── manifest.webmanifest
└── sw.js            # Offline-capable service worker
src/
├── engine/          # Pure TypeScript Git simulation (parser, runner, store, refs, commands)
├── levels/          # 20 data-driven scenarios (tier1–tier4) + win-condition evaluator
├── data/            # Curriculum modules, achievements, command lessons, foundations content
├── pages/           # Overview, Learn, LearningPath, Missions, Playground, Achievements, Settings
├── components/      # AppShell, TopBar, Terminal, GraphPanel, WorkingTreePanel, SlackPanel, Pickers
├── hooks/           # useGitEngine, useLevel, useTerminal, useTheme
└── context/         # GameContext (navigation, XP, achievements, versioned persistence)
tests/
├── engine/          # Unit tests for parser, runner, and Git commands
└── levels/          # Level and win-condition tests
docs/                # Architecture, level design guide, and product specification
```
