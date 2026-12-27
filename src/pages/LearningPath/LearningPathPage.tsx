// pages/LearningPath/LearningPathPage.tsx — Structured 10-module vertical learning path

import { CheckCircle2, Circle, ArrowRight, Lock } from 'lucide-react';

import { useGame } from '@/context/GameContext';
import { LEARNING_MODULES } from '@/data/curriculum';
import { DIFFICULTY_LABELS } from '@/levels/schema';

export function LearningPathPage() {
  const { allLevels, progress, switchLevel } = useGame();

  const levelMap = new Map(allLevels.map((l) => [l.id, l]));

  const isModuleCompleted = (missionIds: string[]) =>
    missionIds.length > 0 && missionIds.every((id) => Boolean(progress[id]));

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-panel-100">
          Structured Curriculum
        </h2>
        <p className="text-sm text-panel-400 mt-1">
          Progress through 10 practical modules—from repository basics and
          branching to conflict resolution and interactive rebasing.
        </p>
      </div>

      <div className="relative space-y-4">
        {LEARNING_MODULES.map((mod) => {
          const completedMissions = mod.missionIds.filter((id) =>
            Boolean(progress[id]),
          ).length;
          const totalMissions = mod.missionIds.length;
          const done = isModuleCompleted(mod.missionIds);

          const prereqsMet = mod.prerequisites.every((prereqId) => {
            const prereq = LEARNING_MODULES.find((m) => m.id === prereqId);
            return prereq ? isModuleCompleted(prereq.missionIds) : true;
          });

          return (
            <section
              key={mod.id}
              className="bg-panel-900 border border-panel-700 rounded-lg p-5"
            >
              {/* Module Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-accent-500" />
                    ) : prereqsMet ? (
                      <Circle className="w-5 h-5 text-panel-500" />
                    ) : (
                      <Lock className="w-5 h-5 text-panel-500" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-panel-500">
                        {String(mod.order).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm font-semibold text-panel-100">
                        {mod.title}
                      </h3>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-panel-800 border border-panel-700 text-panel-400">
                        {DIFFICULTY_LABELS[mod.difficulty]}
                      </span>
                    </div>
                    <p className="text-xs text-panel-400 mt-1.5 leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-mono text-panel-400">
                  {completedMissions}/{totalMissions} complete
                </div>
              </div>

              {/* Objectives & Commands */}
              <div className="mt-4 pt-4 border-t border-panel-700 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] font-medium text-panel-500 uppercase tracking-wider mb-1.5">
                    Objectives
                  </div>
                  <ul className="space-y-1">
                    {mod.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="text-xs text-panel-400 flex items-start gap-1.5"
                      >
                        <span className="text-accent-500 mt-0.5">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-panel-500 uppercase tracking-wider mb-1.5">
                    Key Commands
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {mod.commands.map((cmd) => (
                      <code
                        key={cmd}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-panel-800 border border-panel-700 text-panel-100"
                      >
                        {cmd}
                      </code>
                    ))}
                  </div>
                </div>
              </div>

              {/* Module Missions */}
              <div className="mt-4 pt-3 border-t border-panel-700 flex flex-wrap gap-2">
                {mod.missionIds.map((id) => {
                  const scenario = levelMap.get(id);
                  if (!scenario) return null;
                  const saved = progress[id];
                  return (
                    <button
                      key={id}
                      onClick={() => switchLevel(scenario)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-100 transition-colors"
                    >
                      {saved ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-panel-500" />
                      )}
                      <span>{scenario.title}</span>
                      <ArrowRight className="w-3 h-3 text-panel-500" />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
