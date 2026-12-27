// components/layout/AppLayout.tsx — Responsive Mission Workspace layout

import { useState, useEffect, useCallback, useRef } from 'react';

import type { LevelState } from '@/hooks/useLevel';
import { useGame } from '@/context/GameContext';
import { resolveConflict } from '@/components/panels/ConflictPicker/ConflictPicker';
import { rebaseApply } from '@/engine/commands/rebase';
import type { RebaseAction } from '@/components/panels/RebasePicker/RebasePicker';
import { TopBar } from './TopBar';
import { GraphPanel } from '../panels/GraphPanel/GraphPanel';
import { WorkingTreePanel } from '../panels/WorkingTreePanel/WorkingTreePanel';
import { Terminal } from '../panels/Terminal/Terminal';
import { SlackPanel } from '../panels/SlackPanel/SlackPanel';
import { ConflictPicker } from '../panels/ConflictPicker/ConflictPicker';
import { LevelComplete } from '../panels/LevelComplete/LevelComplete';
import { RebasePicker } from '../panels/RebasePicker/RebasePicker';

interface AppLayoutProps {
  level: LevelState;
  onNextLevel: () => void;
  onRetry: () => void;
  onShowSelector: () => void;
}

export function AppLayout({
  level,
  onNextLevel,
  onRetry,
  onShowSelector,
}: AppLayoutProps) {
  const { trackConflictResolved } = useGame();
  const { engine, scenario, isWon, visibleMessages, score } = level;
  const {
    state,
    log,
    execute,
    clearLog,
    lastRebaseInteractive,
    clearRebaseInteractive,
  } = engine;

  const [activeConflict, setActiveConflict] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'terminal' | 'repo' | 'briefing'>(
    'terminal',
  );

  const conflictedFiles = Object.entries(state.workingTree.files)
    .filter(([, f]) => f.status === 'conflicted')
    .map(([name]) => name);

  useEffect(() => {
    if (conflictedFiles.length > 0 && activeConflict === null) {
      setActiveConflict(conflictedFiles[0] ?? null);
    }
    if (activeConflict && !conflictedFiles.includes(activeConflict)) {
      if (conflictedFiles.length > 0) {
        setActiveConflict(conflictedFiles[0] ?? null);
      } else {
        setActiveConflict(null);
      }
    }
  }, [conflictedFiles, activeConflict]);

  const resolvedCountRef = useRef(0);
  useEffect(() => {
    resolvedCountRef.current = 0;
  }, [scenario.id]);

  const handleResolve = useCallback(
    (filename: string, resolvedContent: string) => {
      const newState = resolveConflict(state, filename, resolvedContent);
      engine.patchState(newState);
      trackConflictResolved();

      const remaining = conflictedFiles.filter((f) => f !== filename);
      if (remaining.length > 0) {
        setActiveConflict(remaining[0] ?? null);
      } else {
        setActiveConflict(null);
      }
    },
    [state, engine, conflictedFiles, trackConflictResolved],
  );

  const handleDismissConflict = useCallback(() => {
    setActiveConflict(null);
  }, []);

  const handleRebaseApply = useCallback(
    (actions: Array<{ hash: string; action: RebaseAction }>) => {
      if (!lastRebaseInteractive) return;
      const result = rebaseApply(state, lastRebaseInteractive.ontoHash, actions);
      engine.patchState(result.newState);
      clearRebaseInteractive();
    },
    [state, engine, lastRebaseInteractive, clearRebaseInteractive],
  );

  const handleRebaseCancel = useCallback(() => {
    clearRebaseInteractive();
  }, [clearRebaseInteractive]);

  const activeConflictFile = activeConflict
    ? state.workingTree.files[activeConflict]
    : undefined;

  const commandSuggestions = scenario.concepts
    .slice(0, 3)
    .map((c) => (c.startsWith('git ') ? c : `git ${c}`));

  return (
    <div className="h-screen flex flex-col bg-panel-950 text-panel-100 overflow-hidden">
      {/* Top Bar */}
      <TopBar
        state={state}
        scenario={scenario}
        commandCount={engine.commandCount}
        onRetry={onRetry}
        onUndo={engine.undo}
        canUndo={engine.canUndo}
        onShowSelector={onShowSelector}
      />

      {/* Mobile section switcher */}
      <div className="flex lg:hidden border-b border-panel-700 bg-panel-900">
        {(
          [
            { id: 'terminal', label: 'Terminal' },
            { id: 'repo', label: 'Repository & Graph' },
            { id: 'briefing', label: 'Briefing' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMobileTab(tab.id)}
            className={`flex-1 py-2 text-xs font-medium border-b-2 transition-colors ${
              mobileTab === tab.id
                ? 'border-accent-500 text-panel-100 bg-panel-800/50'
                : 'border-transparent text-panel-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Desktop: Briefing strip + WorkingTree/Graph + Terminal */}
      <div
        className={`${
          mobileTab === 'briefing' ? 'block' : 'hidden'
        } lg:block`}
      >
        <SlackPanel messages={visibleMessages} />
      </div>

      {/* Main Repository Visualization (Working Tree + Graph) */}
      <div
        className={`${
          mobileTab === 'repo' ? 'flex' : 'hidden'
        } lg:flex flex-1 min-h-0 flex-col md:flex-row`}
      >
        <WorkingTreePanel state={state} />
        <GraphPanel
          state={state}
          targetState={scenario.targetState}
          startingState={scenario.startingState}
          executedCommands={engine.executedCommands}
        />
      </div>

      {/* Terminal */}
      <div
        className={`${
          mobileTab === 'terminal' ? 'flex flex-1 min-h-0' : 'hidden'
        } lg:block`}
      >
        <Terminal
          lines={log}
          onExecute={execute}
          onClear={clearLog}
          suggestions={commandSuggestions.length > 0 ? commandSuggestions : undefined}
          className={mobileTab === 'terminal' ? 'flex-1 h-full' : undefined}
        />
      </div>

      {/* Conflict Picker modal */}
      {activeConflict && activeConflictFile && (
        <ConflictPicker
          filename={activeConflict}
          file={activeConflictFile}
          onResolve={handleResolve}
          onDismiss={handleDismissConflict}
        />
      )}

      {/* Interactive Rebase Picker modal */}
      {lastRebaseInteractive && (
        <RebasePicker
          info={lastRebaseInteractive}
          onApply={handleRebaseApply}
          onCancel={handleRebaseCancel}
        />
      )}

      {/* Level Complete modal */}
      {isWon && (
        <LevelComplete
          title={scenario.title}
          score={score}
          commandCount={engine.commandCount}
          par={scenario.par}
          onNextLevel={onNextLevel}
          onRetry={onRetry}
          onShowSelector={onShowSelector}
        />
      )}
    </div>
  );
}
