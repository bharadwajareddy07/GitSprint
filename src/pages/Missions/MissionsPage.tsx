// pages/Missions/MissionsPage.tsx — Filterable mission catalog across all difficulty tiers

import { useState, useMemo } from 'react';
import { CheckCircle2, Star, ArrowRight } from 'lucide-react';

import { useGame } from '@/context/GameContext';
import {
  TIER_TO_DIFFICULTY,
  DIFFICULTY_LABELS,
  type Difficulty,
} from '@/levels/schema';

const DIFFICULTY_FILTERS: Array<{ id: 'all' | Difficulty; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
  { id: 'pro', label: 'Pro' },
];

export function MissionsPage() {
  const { allLevels, progress, switchLevel } = useGame();
  const [filter, setFilter] = useState<'all' | Difficulty>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return allLevels;
    return allLevels.filter((lvl) => TIER_TO_DIFFICULTY[lvl.tier] === filter);
  }, [allLevels, filter]);

  const completedCount = Object.keys(progress).length;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 space-y-5">
      {/* Header + Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-panel-100">Missions</h2>
          <p className="text-xs text-panel-400 mt-0.5">
            {completedCount} of {allLevels.length} missions completed
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DIFFICULTY_FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                  active
                    ? 'bg-panel-800 text-panel-100 border-panel-600'
                    : 'bg-panel-900 text-panel-400 hover:text-panel-100 border-panel-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mission Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((scenario) => {
          const saved = progress[scenario.id];
          const difficulty = TIER_TO_DIFFICULTY[scenario.tier];
          return (
            <button
              key={scenario.id}
              onClick={() => switchLevel(scenario)}
              className="group bg-panel-900 hover:bg-panel-800/70 border border-panel-700 hover:border-panel-600 rounded-lg p-4 text-left transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-panel-800 border border-panel-700 text-panel-400">
                    {DIFFICULTY_LABELS[difficulty]}
                  </span>
                  {saved ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-accent-500 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Solved
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-panel-500">
                      Par {scenario.par}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-panel-100">
                  {scenario.title}
                </h3>
                <p className="text-xs text-panel-400 mt-1 line-clamp-2 leading-relaxed">
                  {scenario.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-panel-700 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        saved && n <= saved.stars
                          ? 'text-accent-500 fill-accent-500'
                          : 'text-panel-600'
                      }`}
                    />
                  ))}
                  {saved && saved.bestMoves > 0 && (
                    <span className="text-[11px] font-mono text-panel-500 ml-1.5">
                      {saved.bestMoves} moves
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-panel-400 group-hover:text-accent-500 transition-colors">
                  Launch
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
