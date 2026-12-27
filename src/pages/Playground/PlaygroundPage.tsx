// pages/Playground/PlaygroundPage.tsx — Free-form Git sandbox powered by the simulation engine

import { useState, useCallback } from 'react';
import { RotateCcw, FilePlus2 } from 'lucide-react';

import type { RepoState } from '@/engine/types';
import { useGitEngine } from '@/hooks/useGitEngine';
import { useGame } from '@/context/GameContext';
import { WorkingTreePanel } from '@/components/panels/WorkingTreePanel/WorkingTreePanel';
import { GraphPanel } from '@/components/panels/GraphPanel/GraphPanel';
import { Terminal } from '@/components/panels/Terminal/Terminal';

function createInitialPlaygroundState(): RepoState {
  return {
    commits: {
      a1b2c3d: {
        hash: 'a1b2c3d',
        message: 'Initial commit',
        parentHashes: [],
        tree: {
          'README.md': { content: '# GitSprint Playground\nExperiment freely.' },
        },
        timestamp: 1700000000000,
      },
    },
    branches: {
      main: 'a1b2c3d',
    },
    head: { type: 'branch', name: 'main' },
    index: {},
    workingTree: {
      files: {},
    },
    remote: {
      name: 'origin',
      branches: {
        main: 'a1b2c3d',
      },
    },
    stash: [],
    reflog: [{ hash: 'a1b2c3d', description: 'commit (initial): Initial commit' }],
  };
}

const PLAYGROUND_SUGGESTIONS = [
  'git status',
  'git switch -c feature',
  'git add .',
  'git commit -m "Update"',
];

export function PlaygroundPage() {
  const { trackCommand } = useGame();
  const engine = useGitEngine(createInitialPlaygroundState(), trackCommand);
  const { state, log, execute, clearLog, patchState, reset } = engine;

  const [filename, setFilename] = useState('app.ts');
  const [fileContent, setFileContent] = useState('export const ready = true;\n');

  const handleCreateOrModifyFile = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedName = filename.trim();
      if (!trimmedName) return;

      const headHash =
        state.head.type === 'branch'
          ? state.branches[state.head.name]
          : state.head.hash;
      const headCommit = headHash ? state.commits[headHash] : undefined;
      const isTracked = Boolean(headCommit?.tree[trimmedName]);

      patchState({
        ...state,
        workingTree: {
          files: {
            ...state.workingTree.files,
            [trimmedName]: {
              status: isTracked ? 'modified' : 'untracked',
              content: fileContent,
            },
          },
        },
      });
    },
    [filename, fileContent, state, patchState],
  );

  const handleReset = useCallback(() => {
    reset(createInitialPlaygroundState());
  }, [reset]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-3.5rem)] flex flex-col bg-panel-950 text-panel-100">
      {/* Playground toolbar */}
      <div className="px-3 sm:px-4 py-2.5 bg-panel-900 border-b border-panel-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <form
          onSubmit={handleCreateOrModifyFile}
          className="flex flex-wrap items-center gap-2"
        >
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="filename.ts"
            aria-label="File name"
            className="px-2.5 min-h-[38px] rounded-md text-xs font-mono bg-panel-800 border border-panel-700 text-panel-100 placeholder-panel-500 w-full sm:w-36 focus:outline-none focus:border-accent-500"
          />
          <input
            type="text"
            value={fileContent}
            onChange={(e) => setFileContent(e.target.value)}
            placeholder="file contents..."
            aria-label="File contents"
            className="px-2.5 min-h-[38px] rounded-md text-xs font-mono bg-panel-800 border border-panel-700 text-panel-100 placeholder-panel-500 w-full sm:w-56 focus:outline-none focus:border-accent-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] rounded-md text-xs font-medium bg-accent-500 hover:bg-accent-600 text-white transition-colors"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            Write File
          </button>
        </form>

        <button
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] rounded-md text-xs font-medium bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-400 hover:text-panel-100 transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Sandbox
        </button>
      </div>

      {/* Repo visualization */}
      <div className="flex flex-1 min-h-[260px] flex-col md:flex-row">
        <WorkingTreePanel state={state} />
        <GraphPanel
          state={state}
          executedCommands={engine.executedCommands}
        />
      </div>

      {/* Interactive terminal */}
      <Terminal
        lines={log}
        onExecute={execute}
        onClear={clearLog}
        suggestions={PLAYGROUND_SUGGESTIONS}
      />
    </div>
  );
}
