// pages/Achievements/AchievementsPage.tsx — Real activity-backed achievements

import { Award, Lock, CheckCircle2 } from 'lucide-react';

import { useGame } from '@/context/GameContext';
import { ACHIEVEMENTS } from '@/data/achievements';

export function AchievementsPage() {
  const { unlockedAchievements, stats } = useGame();
  const unlockedCount = Object.keys(unlockedAchievements).length;

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-panel-100">
            Achievements
          </h2>
          <p className="text-xs text-panel-400 mt-1">
            Earned automatically from verified commands and mission completions.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-md bg-panel-900 border border-panel-700 text-xs font-mono text-panel-400">
          <span className="text-panel-100 font-semibold">{unlockedCount}</span> /{' '}
          {ACHIEVEMENTS.length} unlocked
        </div>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-3.5">
          <div className="text-[11px] text-panel-500">Commands Run</div>
          <div className="text-base font-semibold font-mono text-panel-100 mt-0.5">
            {stats.commandsExecuted}
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-3.5">
          <div className="text-[11px] text-panel-500">Commits Created</div>
          <div className="text-base font-semibold font-mono text-panel-100 mt-0.5">
            {stats.commitsCreated}
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-3.5">
          <div className="text-[11px] text-panel-500">Branches Created</div>
          <div className="text-base font-semibold font-mono text-panel-100 mt-0.5">
            {stats.branchesCreated}
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-3.5">
          <div className="text-[11px] text-panel-500">Distinct Commands</div>
          <div className="text-base font-semibold font-mono text-panel-100 mt-0.5">
            {stats.uniqueCommandsUsed.length}
          </div>
        </div>
      </div>

      {/* Achievement grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ACHIEVEMENTS.map((ach) => {
          const earnedAt = unlockedAchievements[ach.id];
          const unlocked = Boolean(earnedAt);

          return (
            <div
              key={ach.id}
              className={`bg-panel-900 border rounded-lg p-4 flex items-start gap-3.5 ${
                unlocked ? 'border-accent-500/40' : 'border-panel-700 opacity-80'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 border ${
                  unlocked
                    ? 'bg-accent-500/15 border-accent-500/30 text-accent-500'
                    : 'bg-panel-800 border-panel-700 text-panel-500'
                }`}
              >
                {unlocked ? (
                  <Award className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-panel-100">
                    {ach.name}
                  </h3>
                  {unlocked && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-accent-500 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Earned
                    </span>
                  )}
                </div>
                <p className="text-xs text-panel-400 mt-1">{ach.description}</p>
                <div className="mt-2.5 pt-2 border-t border-panel-700 flex items-center justify-between text-[11px] text-panel-500">
                  <span>{ach.conditionText}</span>
                  {earnedAt && (
                    <span className="font-mono flex-shrink-0 ml-2">
                      {new Date(earnedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
