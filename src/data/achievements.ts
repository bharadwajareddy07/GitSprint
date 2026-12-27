// data/achievements.ts — Achievement definitions evaluated from real user activity

export interface UserStats {
  commandsExecuted: number;
  commitsCreated: number;
  branchesCreated: number;
  mergesCompleted: number;
  conflictsResolved: number;
  historyInspected: number;
  pushesCompleted: number;
  uniqueCommandsUsed: string[];
}

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  conditionText: string;
  check: (
    stats: UserStats,
    completedLevelIds: string[],
    totalLevels: number,
  ) => boolean;
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-commit',
    name: 'First Commit',
    description: 'Recorded your first snapshot in a Git repository.',
    conditionText: 'Create at least 1 commit in a mission or playground.',
    check: (stats) => stats.commitsCreated >= 1,
  },
  {
    id: 'branch-creator',
    name: 'Branch Creator',
    description: 'Isolated work by creating a new branch.',
    conditionText: 'Create at least 1 branch.',
    check: (stats) => stats.branchesCreated >= 1,
  },
  {
    id: 'merge-master',
    name: 'Merge Master',
    description: 'Integrated branch history back together.',
    conditionText: 'Complete at least 3 merges.',
    check: (stats) => stats.mergesCompleted >= 3,
  },
  {
    id: 'conflict-resolver',
    name: 'Conflict Resolver',
    description: 'Resolved competing edits during a merge conflict.',
    conditionText: 'Resolve at least 1 merge conflict.',
    check: (stats) => stats.conflictsResolved >= 1,
  },
  {
    id: 'history-explorer',
    name: 'History Explorer',
    description: 'Inspected repository history using log or reflog.',
    conditionText: 'Run git log, git reflog, or git diff at least 3 times.',
    check: (stats) => stats.historyInspected >= 3,
  },
  {
    id: 'remote-ready',
    name: 'Remote Ready',
    description: 'Synchronized local work with a remote repository.',
    conditionText: 'Push a branch to origin at least once.',
    check: (stats) => stats.pushesCompleted >= 1,
  },
  {
    id: 'git-explorer',
    name: 'Git Explorer',
    description: 'Demonstrated breadth across the Git command line.',
    conditionText: 'Use at least 8 distinct Git subcommands.',
    check: (stats) => stats.uniqueCommandsUsed.length >= 8,
  },
  {
    id: 'mission-specialist',
    name: 'Mission Specialist',
    description: 'Completed every available GitSprint mission.',
    conditionText: 'Complete all missions in the curriculum.',
    check: (_stats, completedLevelIds, totalLevels) =>
      totalLevels > 0 && completedLevelIds.length >= totalLevels,
  },
];
