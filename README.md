# GitSprint

An interactive, browser-based puzzle game for mastering Git. Type real Git commands in a simulated terminal to transform a repository from its starting state into the target state—no backend or local Git installation required.

## Overview

In **GitSprint**, each level drops you into a realistic engineering scenario:

- Read **Slack-style briefings** from fictional coworkers for context and hints.
- Track repository history in a **live custom SVG commit graph** with a target-state ghost overlay.
- Inspect staged, unstaged, untracked, and conflicted files in the **Working Tree** panel.
- Resolve merge conflicts visually with the **Conflict Picker** and interactively reorder/squash commits with the **Rebase Picker**.
- Beat the **par command count** to earn up to 3 stars per level.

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

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions, code style guidelines, and how to author new levels.
