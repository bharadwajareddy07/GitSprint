// components/layout/TopBar.tsx — Top bar with branch indicator, level info, hints, undo, retry, and levels button

import { useState } from 'react';

import type { RepoState } from '@/engine/types';
import type { Scenario } from '@/levels/schema';
import { TIER_TO_DIFFICULTY, DIFFICULTY_LABELS } from '@/levels/schema';
import { useTheme } from '@/hooks/useTheme';
import { useGame } from '@/context/GameContext';

interface TopBarProps {
  state: RepoState;
  scenario: Scenario;
  commandCount: number;
  onRetry: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onShowSelector: () => void;
}

const DIFFICULTY_BADGE_COLORS: Record<string, string> = {
  easy: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30',
  medium: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30',
  hard: 'bg-orange-500/15 text-orange-700 dark:text-orange-400 border border-orange-500/30',
  pro: 'bg-red-500/15 text-red-700 dark:text-red-400 border border-red-500/30',
};

export function TopBar({
  state,
  scenario,
  commandCount,
  onRetry,
  onUndo,
  canUndo,
  onShowSelector,
}: TopBarProps) {
  const { preferences } = useGame();
  const [showHints, setShowHints] = useState(preferences.showHintsByDefault);
  const { theme, toggleTheme } = useTheme();

  const branchDisplay =
    state.head.type === 'branch'
      ? state.head.name
      : `detached @ ${state.head.hash.slice(0, 7)}`;

  const difficulty = TIER_TO_DIFFICULTY[scenario.tier];
  const difficultyLabel = difficulty ? DIFFICULTY_LABELS[difficulty] : `Tier ${scenario.tier}`;
  const badgeColor = difficulty
    ? DIFFICULTY_BADGE_COLORS[difficulty] ?? 'bg-panel-600 text-gray-200'
    : 'bg-panel-600 text-gray-200';

  // Color the move counter: green at/under par, yellow at par+1..par+2, red beyond
  const isOverPar = commandCount > scenario.par;
  const isNearPar = commandCount > scenario.par && commandCount <= scenario.par + 2;
  const moveCountColor = commandCount === 0
    ? 'text-panel-500'
    : isOverPar
      ? isNearPar
        ? 'text-yellow-400'
        : 'text-red-400'
      : 'text-term-400';

  return (
    <>
      <div className="flex items-center justify-between px-4 py-2 bg-panel-900 border-b border-panel-700">
        {/* Left: levels button + branch indicator + move counter */}
        <div className="flex items-center gap-3">
          <button
            onClick={onShowSelector}
            className="text-sm font-mono px-2 py-0.5 rounded text-panel-400 hover:text-panel-100 hover:bg-panel-750 transition-colors border border-panel-700"
            title="Back to level list"
          >
            &#x2190; Levels
          </button>
          <span className="text-accent-400 font-mono text-sm">
            &#x23FA; {branchDisplay}
          </span>
          <span className={`font-mono text-xs ${moveCountColor}`}>
            {commandCount}/{scenario.par} moves
          </span>
        </div>

        {/* Center: difficulty badge + level title + par */}
        <div className="flex items-center gap-2">
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${badgeColor}`}
          >
            {difficultyLabel}
          </span>
          <span className="text-panel-100 font-bold tracking-wide">
            &#x2736; {scenario.title}
          </span>
          <span className="text-xs text-panel-500 font-mono">
            par {scenario.par}
          </span>
        </div>

        {/* Right: undo, retry, hints, theme */}
        <div className="flex items-center gap-2">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`text-sm font-mono px-2 py-0.5 rounded transition-colors ${
              canUndo
                ? 'text-panel-400 hover:text-accent-400 hover:bg-panel-750'
                : 'text-panel-600 cursor-not-allowed'
            }`}
            title="Undo last command"
          >
            undo
          </button>
          <button
            onClick={onRetry}
            className="text-sm font-mono px-2 py-0.5 rounded text-panel-400 hover:text-accent-400 hover:bg-panel-750 transition-colors"
            title="Restart level"
          >
            retry
          </button>
          {scenario.hints && scenario.hints.length > 0 && (
            <button
              onClick={() => setShowHints(!showHints)}
              className="text-sm text-panel-400 hover:text-accent-400 transition-colors font-mono"
            >
              {showHints ? 'hide hints' : '\u273D hints'}
            </button>
          )}
          <button
            onClick={toggleTheme}
            className="text-xs font-mono px-2 py-0.5 rounded text-panel-400 hover:text-panel-100 hover:bg-panel-750 transition-colors border border-panel-700"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* Hints dropdown */}
      {showHints && scenario.hints && (
        <div className="bg-panel-900 border-b border-panel-700 px-4 py-2">
          <ol className="list-decimal list-inside space-y-1">
            {scenario.hints.map((hint, i) => (
              <li key={i} className="text-xs text-panel-400 font-mono">
                {hint}
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
