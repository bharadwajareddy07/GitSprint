# GitSprint

An interactive, browser-based game for mastering Git. Type real Git commands in a simulated terminal to transform a repository from its starting state into the target state—no backend or local Git installation required .Tracks progress through the indexex-db

## Overview

In **GitSprint**, each level drops you into a realistic engineering scenario:

- Read **Slack-style briefings** from fictional coworkers for context and hints.
- Track repository history in a **live custom SVG commit graph** with a target-state ghost overlay.
- Inspect staged, unstaged, untracked, and conflicted files in the **Working Tree** panel.
- Resolve merge conflicts visually with the **Conflict Picker** and interactively reorder/squash commits with the **Rebase Picker**.
- Beat the **par command count** to earn up to 3 stars per level.

## How to Play

1. **Pick a Level** — Choose any level from the 4 difficulty tiers (`tier1`–`tier4`), starting from basic commits and branching up to rebasing and merge conflict resolution.
2. **Read the Briefing** — Check the **Slack** panel to see what your coworkers need and watch for follow-up hints as you work.
3. **Inspect the Target State** — Look at the **Git Graph** panel: solid nodes show your current repository state, and the ghost overlay shows the target branch and commit structure you need to reach.
4. **Check Your Files** — Use the **Working Tree** panel to see modified, untracked, staged, or conflicted files.
5. **Run Git Commands** — Type real Git commands in the **Terminal** (for example, `git status`, `git add .`, `git commit -m "..."`, `git checkout -b ...`, `git merge ...`, `git rebase ...`).
6. **Resolve Conflicts or Rebase Steps** — When a merge conflict or interactive rebase occurs, use the **Conflict Picker** or **Rebase Picker** to choose which changes or commits to keep.
7. **Match the Target & Beat Par** — Once your repository matches the target state, the level completes and awards **1–3 stars** based on how close your command count is to **par**. You can **Undo** a step or **Retry** a level anytime to improve your score.

## Features

- **Pure TypeScript Git Engine** — runs entirely in the browser with zero backend calls. Supports:
  `add`, `branch`, `checkout`, `cherry-pick`, `commit`, `diff`, `log`, `merge`, `push`, `rebase`, `reflog`, `reset`, `stash`, `status`.
- **20 Levels Across 4 Difficulty Tiers** — progressing from foundational commits and branching (`tier1`–`tier2`) to rebasing, cherry-picking, stashing, reflog recovery, and conflict resolution (`tier3`–`tier4`).
- **Interactive SVG Commit Graph** — live branch pointers, `HEAD` state, commit nodes, and ghost target overlay.
- **Visual Conflict & Rebase Tools** — side-by-side conflict resolution and interactive rebase editor.
- **Local Progress Persistence** — level completion, best star ratings, and best command counts are saved in `localStorage`.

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
- **UI:** React 18 (functional components + hooks)
- **Styling:** Tailwind CSS
- **State Management:** React Context + `useReducer`
- **Graph Visualization:** Custom SVG
- **Build & Test:** Vite + Vitest

## Project Structure

```
src/
├── engine/          # Pure TypeScript Git simulation (parser, runner, store, refs, commands)
├── levels/          # 20 data-driven scenarios (tier1–tier4) + win-condition evaluator
├── components/      # Layout, TopBar, Terminal, GraphPanel, WorkingTreePanel, SlackPanel, Pickers
├── hooks/           # useGitEngine, useLevel, useTerminal
└── context/         # GameContext for level navigation, scoring, and state
tests/
├── engine/          # Unit tests for parser, runner, and Git commands
└── levels/          # Level and win-condition tests
docs/                # Architecture, level design guide, and product specification
```
