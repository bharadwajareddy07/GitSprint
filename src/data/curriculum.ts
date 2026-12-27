// data/curriculum.ts — Structured Learning Path modules and skill mappings

import type { Difficulty } from '@/levels/schema';

export interface LearningModule {
  id: string;
  order: number;
  title: string;
  difficulty: Difficulty;
  summary: string;
  objectives: string[];
  commands: string[];
  missionIds: string[];
  prerequisites: string[];
}

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'git-fundamentals',
    order: 1,
    title: 'Git Fundamentals',
    difficulty: 'easy',
    summary:
      'Understand how Git tracks snapshots across the working directory, staging area, and repository history.',
    objectives: [
      'Inspect repository state with git status',
      'Stage changes and create your first snapshot commit',
      'Compare working changes before committing',
    ],
    commands: ['git status', 'git add', 'git commit', 'git diff'],
    missionIds: ['tier1-01-first-commit', 'tier1-05-check-your-work'],
    prerequisites: [],
  },
  {
    id: 'repository-initialization',
    order: 2,
    title: 'Repository Initialization',
    difficulty: 'easy',
    summary:
      'Initialize a new repository from scratch and prepare files for initial tracking.',
    objectives: [
      'Initialize a repository with git init',
      'Identify untracked files in the working tree',
      'Create an initial commit on main',
    ],
    commands: ['git init', 'git status', 'git add .', 'git commit -m'],
    missionIds: ['tier1-01-first-commit'],
    prerequisites: ['git-fundamentals'],
  },
  {
    id: 'staging-and-commits',
    order: 3,
    title: 'Staging and Commits',
    difficulty: 'easy',
    summary:
      'Control exactly what goes into each commit by staging selectively, unstaging mistakes, and amending commits.',
    objectives: [
      'Stage specific files instead of everything at once',
      'Unstage accidentally added files with git reset',
      'Amend the most recent commit message or contents',
    ],
    commands: ['git add <file>', 'git reset HEAD <file>', 'git commit --amend'],
    missionIds: [
      'tier1-02-stage-selectively',
      'tier1-03-amend-commit',
      'tier1-04-unstage-file',
    ],
    prerequisites: ['repository-initialization'],
  },
  {
    id: 'git-history',
    order: 4,
    title: 'Git History',
    difficulty: 'medium',
    summary:
      'Navigate commit logs, undo mistakes safely, and recover lost commits using the reflog.',
    objectives: [
      'Read commit history with git log',
      'Undo or adjust recent commits with git reset',
      'Recover orphaned commits via git reflog',
    ],
    commands: ['git log', 'git log --oneline', 'git reset', 'git reflog'],
    missionIds: [
      'tier1-05-check-your-work',
      'tier3-04-fix-last-commit',
      'tier4-04-recover-from-reset',
    ],
    prerequisites: ['staging-and-commits'],
  },
  {
    id: 'branching',
    order: 5,
    title: 'Branching',
    difficulty: 'medium',
    summary:
      'Isolate feature work on dedicated branches without disrupting the main codebase.',
    objectives: [
      'Create feature branches with git branch or git switch -c',
      'Switch between branches cleanly',
      'Delete merged branches to keep the repository tidy',
    ],
    commands: ['git branch', 'git switch -c', 'git checkout -b', 'git branch -d'],
    missionIds: [
      'tier2-01-new-feature-branch',
      'tier2-02-switch-and-commit',
      'tier2-05-delete-branch',
    ],
    prerequisites: ['staging-and-commits'],
  },
  {
    id: 'merging',
    order: 6,
    title: 'Merging',
    difficulty: 'medium',
    summary:
      'Integrate completed feature branches back into main and temporarily shelve in-progress edits.',
    objectives: [
      'Perform fast-forward merges cleanly',
      'Stash uncommitted work before switching context',
      'Restore stashed edits with git stash pop',
    ],
    commands: ['git merge', 'git stash', 'git stash pop'],
    missionIds: ['tier2-03-fast-forward-merge', 'tier2-04-stash-your-work'],
    prerequisites: ['branching'],
  },
  {
    id: 'merge-conflicts',
    order: 7,
    title: 'Merge Conflicts',
    difficulty: 'hard',
    summary:
      'Resolve competing edits between branches confidently and complete the merge commit.',
    objectives: [
      'Identify conflicted files during a merge',
      'Choose or combine incoming and current changes',
      'Stage resolved files and finalize the merge',
    ],
    commands: ['git merge', 'git status', 'git add', 'git commit'],
    missionIds: [
      'tier3-01-merge-conflict',
      'tier3-02-conflict-no-hints',
      'tier3-03-stash-before-merge',
    ],
    prerequisites: ['merging'],
  },
  {
    id: 'remote-repositories',
    order: 8,
    title: 'Remote Repositories',
    difficulty: 'hard',
    summary:
      'Synchronize local branches with a remote repository by pushing and pulling updates.',
    objectives: [
      'Push local branches to origin',
      'Fetch and integrate remote updates with git pull',
      'Verify remote branch tracking state',
    ],
    commands: ['git push origin', 'git pull origin'],
    missionIds: ['tier4-05-the-full-workflow'],
    prerequisites: ['merge-conflicts'],
  },
  {
    id: 'github-collaboration',
    order: 9,
    title: 'GitHub Collaboration',
    difficulty: 'pro',
    summary:
      'Apply targeted hotfixes across branches and coordinate clean team workflows.',
    objectives: [
      'Cherry-pick specific bug-fix commits across branches',
      'Ship clean feature branches to remote for review',
    ],
    commands: ['git cherry-pick', 'git push'],
    missionIds: ['tier4-02-cherry-pick-a-fix', 'tier4-05-the-full-workflow'],
    prerequisites: ['remote-repositories'],
  },
  {
    id: 'advanced-git',
    order: 10,
    title: 'Advanced Git',
    difficulty: 'pro',
    summary:
      'Rewrite history cleanly with interactive rebase, partial resets, and multi-step repository cleanup.',
    objectives: [
      'Replay branch commits onto an updated base with git rebase',
      'Squash or drop noisy commits using interactive rebase',
      'Combine reset, stash, and cherry-pick in complex scenarios',
    ],
    commands: ['git rebase', 'git rebase -i', 'git reset --soft', 'git reset --hard'],
    missionIds: [
      'tier3-05-partial-reset',
      'tier4-01-the-cleanup',
      'tier4-03-rebase-onto-main',
    ],
    prerequisites: ['git-history', 'merge-conflicts'],
  },
];

export interface SkillDefinition {
  id: string;
  label: string;
  missionIds: string[];
}

export const SKILL_DEFINITIONS: SkillDefinition[] = [
  {
    id: 'fundamentals',
    label: 'Git Fundamentals',
    missionIds: ['tier1-01-first-commit', 'tier1-05-check-your-work'],
  },
  {
    id: 'commits',
    label: 'Commits',
    missionIds: [
      'tier1-02-stage-selectively',
      'tier1-03-amend-commit',
      'tier1-04-unstage-file',
      'tier3-04-fix-last-commit',
    ],
  },
  {
    id: 'branching',
    label: 'Branching',
    missionIds: [
      'tier2-01-new-feature-branch',
      'tier2-02-switch-and-commit',
      'tier2-05-delete-branch',
    ],
  },
  {
    id: 'merging',
    label: 'Merging',
    missionIds: ['tier2-03-fast-forward-merge', 'tier2-04-stash-your-work'],
  },
  {
    id: 'conflicts',
    label: 'Merge Conflicts',
    missionIds: [
      'tier3-01-merge-conflict',
      'tier3-02-conflict-no-hints',
      'tier3-03-stash-before-merge',
    ],
  },
  {
    id: 'remotes',
    label: 'Remote Repositories',
    missionIds: ['tier4-05-the-full-workflow'],
  },
  {
    id: 'collaboration',
    label: 'GitHub Collaboration',
    missionIds: [
      'tier4-02-cherry-pick-a-fix',
      'tier4-03-rebase-onto-main',
      'tier4-05-the-full-workflow',
    ],
  },
];
