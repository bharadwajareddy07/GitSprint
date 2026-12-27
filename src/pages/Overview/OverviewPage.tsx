// pages/Overview/OverviewPage.tsx — Learning dashboard grounded in real application state

import {
  ArrowRight,
  CheckCircle2,
  Award,
  Terminal,
  GitBranch,
  FlaskConical,
  BookOpen,
} from 'lucide-react';

import { useGame } from '@/context/GameContext';
import { LEARNING_MODULES, SKILL_DEFINITIONS } from '@/data/curriculum';
import { ACHIEVEMENTS } from '@/data/achievements';
import { TIER_TO_DIFFICULTY, DIFFICULTY_LABELS } from '@/levels/schema';

export function OverviewPage() {
  const {
    allLevels,
    progress,
    xp,
    userLevel,
    xpIntoLevel,
    xpForNextLevel,
    recentActivity,
    unlockedAchievements,
    switchLevel,
    setActivePage,
  } = useGame();

  const completedCount = Object.keys(progress).length;
  const totalCount = allLevels.length;

  // Next uncompleted mission (or first mission if all completed)
  const nextMission =
    allLevels.find((lvl) => !progress[lvl.id]) ?? allLevels[0]!;

  // Current module containing nextMission
  const currentModule =
    LEARNING_MODULES.find((mod) => mod.missionIds.includes(nextMission.id)) ??
    LEARNING_MODULES[0]!;

  const currentModuleCompleted = currentModule.missionIds.filter(
    (id) => Boolean(progress[id]),
  ).length;

  const unlockedCount = Object.keys(unlockedAchievements).length;
  const nextDifficulty = TIER_TO_DIFFICULTY[nextMission.tier];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 space-y-6">
      {/* Welcome & Continue Learning */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Welcome */}
        <section className="lg:col-span-1 bg-panel-900 border border-panel-700 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-panel-100 mt-1">
              Welcome to GitSprint
            </h2>
            <p className="text-sm text-panel-400 mt-1.5 leading-relaxed">
              Practice real Git workflows in an interactive repository
              environment.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-panel-700 flex items-center justify-between text-xs">
            <span className="text-panel-400">
              Current Rank:{' '}
              <span className="text-panel-100 font-semibold">
                Level {userLevel}
              </span>
            </span>
            <span className="font-mono text-accent-500 font-medium">
              {xpIntoLevel}/{xpForNextLevel} XP
            </span>
          </div>
        </section>

        {/* Continue Learning */}
        <section className="lg:col-span-2 bg-panel-900 border border-panel-700 rounded-lg p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-panel-500">
                <span>Continue Learning</span>
                <span>·</span>
                <span className="text-panel-400 font-medium">
                  Module {currentModule.order}: {currentModule.title}
                </span>
              </div>
              <h3 className="text-base font-semibold text-panel-100 mt-1.5">
                {nextMission.title}
              </h3>
              <p className="text-sm text-panel-400 mt-1 max-w-xl">
                {nextMission.description}
              </p>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-panel-800 border border-panel-700 text-panel-400">
              {DIFFICULTY_LABELS[nextDifficulty]} · Par {nextMission.par}
            </span>
          </div>

          <div className="mt-5 pt-4 border-t border-panel-700 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[180px] max-w-xs">
              <div className="flex items-center justify-between text-xs text-panel-400 mb-1.5">
                <span>Module progress</span>
                <span className="font-mono">
                  {currentModuleCompleted}/{currentModule.missionIds.length}
                </span>
              </div>
              <div className="h-1.5 bg-panel-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (currentModuleCompleted /
                        Math.max(1, currentModule.missionIds.length)) *
                      100,
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActivePage('learn')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-panel-800 hover:bg-panel-750 text-panel-100 border border-panel-700 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-accent-500" />
                Learn
              </button>
              <button
                onClick={() => setActivePage('playground')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-panel-800 hover:bg-panel-750 text-panel-100 border border-panel-700 transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5 text-panel-400" />
                Open Playground
              </button>
              <button
                onClick={() => switchLevel(nextMission)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-accent-500 hover:bg-accent-600 text-white transition-colors"
              >
                <span>
                  {completedCount === totalCount ? 'Replay Mission' : 'Continue Mission'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Learning Statistics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-4">
          <div className="text-xs text-panel-500">Completed Missions</div>
          <div className="text-xl font-semibold text-panel-100 mt-1 font-mono">
            {completedCount}
            <span className="text-sm text-panel-500 font-normal">
              /{totalCount}
            </span>
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-4">
          <div className="text-xs text-panel-500">XP Earned</div>
          <div className="text-xl font-semibold text-panel-100 mt-1 font-mono">
            {xp}
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-4">
          <div className="text-xs text-panel-500">Current Level</div>
          <div className="text-xl font-semibold text-accent-500 mt-1 font-mono">
            Lv. {userLevel}
          </div>
        </div>
        <div className="bg-panel-900 border border-panel-700 rounded-lg p-4">
          <div className="text-xs text-panel-500">Achievements</div>
          <div className="text-xl font-semibold text-panel-100 mt-1 font-mono">
            {unlockedCount}
            <span className="text-sm text-panel-500 font-normal">
              /{ACHIEVEMENTS.length}
            </span>
          </div>
        </div>
      </section>

      {/* Skills Overview + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Skills Overview */}
        <section className="bg-panel-900 border border-panel-700 rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-accent-500" />
              <h3 className="text-sm font-semibold text-panel-100">
                Skills Overview
              </h3>
            </div>
            <button
              onClick={() => setActivePage('learning-path')}
              className="text-xs text-panel-400 hover:text-panel-100 transition-colors"
            >
              View path
            </button>
          </div>
          <div className="space-y-3">
            {SKILL_DEFINITIONS.map((skill) => {
              const done = skill.missionIds.filter((id) =>
                Boolean(progress[id]),
              ).length;
              const pct = Math.round(
                (done / Math.max(1, skill.missionIds.length)) * 100,
              );
              return (
                <div key={skill.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-panel-100 font-medium">
                      {skill.label}
                    </span>
                    <span className="font-mono text-panel-500">
                      {done}/{skill.missionIds.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-panel-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="bg-panel-900 border border-panel-700 rounded-lg p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-accent-500" />
              <h3 className="text-sm font-semibold text-panel-100">
                Recent Activity
              </h3>
            </div>
            <button
              onClick={() => setActivePage('achievements')}
              className="text-xs text-panel-400 hover:text-panel-100 transition-colors"
            >
              Achievements
            </button>
          </div>

          {recentActivity.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
              <p className="text-sm text-panel-400">
                No completed missions or achievements yet.
              </p>
              <p className="text-xs text-panel-500 mt-1">
                Start your first mission to record progress.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-panel-700">
              {recentActivity.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="py-2.5 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {item.type === 'achievement' ? (
                      <Award className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-panel-100 truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-panel-500 truncate">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-panel-500 flex-shrink-0 font-mono">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
