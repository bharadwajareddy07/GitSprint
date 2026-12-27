// data/lessons.ts — Categorized Git command lessons (Description, Purpose, Syntax, Parameters)

export type LessonCategoryId =
  | 'basic-commands'
  | 'branching'
  | 'remote-operations'
  | 'advanced-commands';

export interface CommandParameter {
  flag: string;
  description: string;
}

export interface CommandLesson {
  id: string;
  command: string;
  summary: string;
  description: string;
  purpose: string;
  syntax: string;
  parameters: CommandParameter[];
  example: string;
}

export interface LessonCategory {
  id: LessonCategoryId;
  title: string;
  subtitle: string;
  lessons: CommandLesson[];
}

export const LESSON_CATEGORIES: LessonCategory[] = [
  {
    id: 'basic-commands',
    title: 'Basic Commands',
    subtitle: 'Initialize repositories, inspect file state, stage edits, and record commits.',
    lessons: [
      {
        id: 'git-init',
        command: 'git init',
        summary: 'Create a new empty Git repository.',
        description:
          'Initializes a new Git repository in the current working directory by creating the hidden .git metadata directory.',
        purpose:
          'Use this once at the start of a new local project to begin tracking file history with Git.',
        syntax: 'git init [directory]',
        parameters: [
          {
            flag: '[directory]',
            description: 'Optional folder path to initialize; defaults to the current directory.',
          },
          {
            flag: '-b <branch>',
            description: 'Set the name of the initial branch (for example, main).',
          },
        ],
        example: 'git init -b main',
      },
      {
        id: 'git-status',
        command: 'git status',
        summary: 'Inspect the working tree and staging area.',
        description:
          'Displays the current branch, staged changes ready to be committed, modified tracked files, and untracked files.',
        purpose:
          'Run frequently before staging or committing to confirm exactly which files will be included in the next snapshot.',
        syntax: 'git status [options]',
        parameters: [
          {
            flag: '-s, --short',
            description: 'Show output in a compact two-column status format.',
          },
          {
            flag: '-b, --branch',
            description: 'Include current branch and tracking info even in short format.',
          },
        ],
        example: 'git status',
      },
      {
        id: 'git-add',
        command: 'git add',
        summary: 'Stage file changes for the next commit.',
        description:
          'Copies new, modified, or deleted file states from the working tree into the staging area (index).',
        purpose:
          'Lets you carefully group only related changes into a clean, atomic commit.',
        syntax: 'git add <pathspec>',
        parameters: [
          {
            flag: '<file>',
            description: 'Stage a specific file or directory path.',
          },
          {
            flag: '.',
            description: 'Stage all new, modified, and deleted files in the current directory.',
          },
          {
            flag: '-p, --patch',
            description: 'Interactively review and stage individual hunks of a file.',
          },
        ],
        example: 'git add src/app.ts',
      },
      {
        id: 'git-commit',
        command: 'git commit',
        summary: 'Record staged changes as a permanent snapshot.',
        description:
          'Creates a new commit object in repository history containing the staged snapshot, author metadata, and parent link.',
        purpose:
          'Saves a logical checkpoint in project history with a clear message explaining why the change was made.',
        syntax: 'git commit -m "<message>" [options]',
        parameters: [
          {
            flag: '-m "<message>"',
            description: 'Provide the commit message inline from the command line.',
          },
          {
            flag: '--amend',
            description: 'Replace the most recent commit with updated staged changes or message.',
          },
          {
            flag: '-a, --all',
            description: 'Automatically stage modified tracked files before committing.',
          },
        ],
        example: 'git commit -m "Add user authentication handler"',
      },
      {
        id: 'git-diff',
        command: 'git diff',
        summary: 'View line-by-line changes between states.',
        description:
          'Compares file contents between the working tree, staging area, and commits.',
        purpose:
          'Review exact code modifications before staging or committing to catch unintended edits.',
        syntax: 'git diff [options] [<commit>]',
        parameters: [
          {
            flag: '(no flags)',
            description: 'Show unstaged changes in the working tree compared to the staging area.',
          },
          {
            flag: '--staged',
            description: 'Show changes currently staged for the next commit.',
          },
          {
            flag: '<commit>',
            description: 'Compare the working tree against a specific commit hash or branch.',
          },
        ],
        example: 'git diff --staged',
      },
      {
        id: 'git-log',
        command: 'git log',
        summary: 'Inspect repository commit history.',
        description:
          'Lists commits reachable from HEAD in reverse chronological order along with commit hashes and messages.',
        purpose:
          'Trace when and why changes were introduced and find commit hashes for reset or cherry-pick.',
        syntax: 'git log [options]',
        parameters: [
          {
            flag: '--oneline',
            description: 'Display each commit as a compact single line with short hash and title.',
          },
          {
            flag: '-n <count>',
            description: 'Limit output to the most recent <count> commits.',
          },
          {
            flag: '--graph',
            description: 'Render an ASCII branch and merge graph alongside commit history.',
          },
        ],
        example: 'git log --oneline -n 10',
      },
    ],
  },
  {
    id: 'branching',
    title: 'Branching',
    subtitle: 'Create isolated lines of development, switch context, and merge work cleanly.',
    lessons: [
      {
        id: 'git-branch',
        command: 'git branch',
        summary: 'List, create, or delete branches.',
        description:
          'Manages lightweight movable pointers to commits without changing the currently checked-out working tree.',
        purpose:
          'Inspect existing branches, start a new branch pointer, or clean up merged feature branches.',
        syntax: 'git branch [options] [<branch-name>]',
        parameters: [
          {
            flag: '(no args)',
            description: 'List all local branches and highlight the active branch.',
          },
          {
            flag: '<branch-name>',
            description: 'Create a new branch pointing to the current HEAD commit.',
          },
          {
            flag: '-d <branch>',
            description: 'Delete a branch that has already been merged.',
          },
          {
            flag: '-D <branch>',
            description: 'Force-delete a branch even if it contains unmerged commits.',
          },
        ],
        example: 'git branch -d feature-login',
      },
      {
        id: 'git-switch',
        command: 'git switch',
        summary: 'Switch to or create a branch.',
        description:
          'Updates HEAD and the working tree to match the target branch, or creates a new branch and switches to it.',
        purpose:
          'Move safely between feature branches using a dedicated, unambiguous command.',
        syntax: 'git switch [options] <branch>',
        parameters: [
          {
            flag: '<branch>',
            description: 'Switch HEAD and working directory to an existing branch.',
          },
          {
            flag: '-c <new-branch>',
            description: 'Create a new branch at HEAD and switch to it immediately.',
          },
        ],
        example: 'git switch -c feature-payments',
      },
      {
        id: 'git-checkout',
        command: 'git checkout',
        summary: 'Switch branches or inspect a specific commit.',
        description:
          'Updates HEAD to point to another branch or commit hash (detached HEAD) and updates the working tree.',
        purpose:
          'Navigate between branches or temporarily inspect historical commits.',
        syntax: 'git checkout [options] <branch-or-commit>',
        parameters: [
          {
            flag: '<branch>',
            description: 'Switch to an existing local branch.',
          },
          {
            flag: '-b <new-branch>',
            description: 'Create and switch to a new branch in one step.',
          },
          {
            flag: '<commit-hash>',
            description: 'Inspect a historical commit in detached HEAD state.',
          },
        ],
        example: 'git checkout -b hotfix-auth',
      },
      {
        id: 'git-merge',
        command: 'git merge',
        summary: 'Combine another branch into the current branch.',
        description:
          'Integrates commits from the specified branch into HEAD via fast-forward or a three-way merge commit.',
        purpose:
          'Bring completed feature work into main or pull latest main updates into a feature branch.',
        syntax: 'git merge [options] <branch>',
        parameters: [
          {
            flag: '<branch>',
            description: 'Name of the source branch whose commits will be merged into HEAD.',
          },
          {
            flag: '--no-ff',
            description: 'Always create a merge commit even when fast-forward is possible.',
          },
          {
            flag: '--abort',
            description: 'Cancel an in-progress conflicted merge and restore pre-merge state.',
          },
        ],
        example: 'git merge feature-login',
      },
    ],
  },
  {
    id: 'remote-operations',
    title: 'Remote Operations',
    subtitle: 'Connect local repositories to remotes and synchronize branches.',
    lessons: [
      {
        id: 'git-remote',
        command: 'git remote',
        summary: 'Manage tracked remote repositories.',
        description:
          'Lists, adds, renames, or removes named references to remote repositories such as origin.',
        purpose:
          'Verify which remote URLs your local repository fetches from and pushes to.',
        syntax: 'git remote [subcommand] [options]',
        parameters: [
          {
            flag: '-v',
            description: 'Display remote names alongside their fetch and push URLs.',
          },
          {
            flag: 'add <name> <url>',
            description: 'Register a new remote repository under the given short name.',
          },
          {
            flag: 'remove <name>',
            description: 'Remove an existing remote reference from local configuration.',
          },
        ],
        example: 'git remote -v',
      },
      {
        id: 'git-push',
        command: 'git push',
        summary: 'Upload local branch commits to a remote.',
        description:
          'Transfers new local commits and updates the corresponding branch pointer on the remote repository.',
        purpose:
          'Share your committed work with collaborators or trigger remote CI/CD workflows.',
        syntax: 'git push [options] [<remote> [<branch>]]',
        parameters: [
          {
            flag: '<remote>',
            description: 'Target remote name (commonly origin).',
          },
          {
            flag: '<branch>',
            description: 'Local branch name to publish or update on the remote.',
          },
          {
            flag: '-u, --set-upstream',
            description: 'Link the local branch to the remote branch for future push/pull.',
          },
        ],
        example: 'git push -u origin feature-login',
      },
      {
        id: 'git-pull',
        command: 'git pull',
        summary: 'Fetch and integrate remote changes into HEAD.',
        description:
          'Downloads new commits from a remote branch and immediately merges (or rebases) them into the active local branch.',
        purpose:
          'Keep your local branch synchronized with updates pushed by teammates.',
        syntax: 'git pull [options] [<remote> [<branch>]]',
        parameters: [
          {
            flag: '<remote>',
            description: 'Remote repository name to fetch from (typically origin).',
          },
          {
            flag: '<branch>',
            description: 'Remote branch to integrate into the current branch.',
          },
          {
            flag: '--rebase',
            description: 'Replay local commits on top of fetched remote commits instead of merging.',
          },
        ],
        example: 'git pull origin main',
      },
      {
        id: 'git-fetch',
        command: 'git fetch',
        summary: 'Download remote commits without modifying HEAD.',
        description:
          'Retrieves new commits and branch references from a remote repository into remote-tracking refs without altering your working tree.',
        purpose:
          'Safely inspect what changed on the remote before deciding how to merge or rebase.',
        syntax: 'git fetch [options] [<remote>]',
        parameters: [
          {
            flag: '<remote>',
            description: 'Remote name to fetch updates from (defaults to origin).',
          },
          {
            flag: '--all',
            description: 'Fetch updates from all configured remotes.',
          },
          {
            flag: '--prune',
            description: 'Remove stale remote-tracking refs that no longer exist on the remote.',
          },
        ],
        example: 'git fetch origin --prune',
      },
    ],
  },
  {
    id: 'advanced-commands',
    title: 'Advanced Commands',
    subtitle: 'Rewrite history cleanly, shelve work, cherry-pick fixes, and recover commits.',
    lessons: [
      {
        id: 'git-rebase',
        command: 'git rebase',
        summary: 'Replay commits onto a new base commit.',
        description:
          'Moves or combines a sequence of commits from the current branch onto a target base commit, producing linear history.',
        purpose:
          'Keep feature branches up to date with main or squash noisy work-in-progress commits before merging.',
        syntax: 'git rebase [options] <upstream>',
        parameters: [
          {
            flag: '<upstream>',
            description: 'Target branch or commit onto which local commits are replayed.',
          },
          {
            flag: '-i, --interactive',
            description: 'Open interactive mode to pick, squash, reword, or drop commits.',
          },
          {
            flag: '--abort',
            description: 'Abort an in-progress rebase and restore the original branch state.',
          },
        ],
        example: 'git rebase -i main',
      },
      {
        id: 'git-cherry-pick',
        command: 'git cherry-pick',
        summary: 'Apply a specific commit onto HEAD.',
        description:
          'Copies the diff introduced by an existing commit hash and creates a new commit with those changes on the current branch.',
        purpose:
          'Backport an urgent bug fix to a release or main branch without merging unrelated work.',
        syntax: 'git cherry-pick <commit-hash>',
        parameters: [
          {
            flag: '<commit-hash>',
            description: 'Hash of the commit to copy onto the current branch.',
          },
          {
            flag: '--no-commit',
            description: 'Apply the changes to the working tree and index without creating a commit.',
          },
        ],
        example: 'git cherry-pick a1b2c3d',
      },
      {
        id: 'git-stash',
        command: 'git stash',
        summary: 'Temporarily shelve uncommitted changes.',
        description:
          'Saves tracked working tree and staged edits onto a stack and reverts the working directory to match HEAD.',
        purpose:
          'Switch branches or pull urgent updates cleanly without committing unfinished work.',
        syntax: 'git stash [push | pop | list | drop]',
        parameters: [
          {
            flag: 'push / (none)',
            description: 'Save current uncommitted modifications onto the stash stack.',
          },
          {
            flag: 'pop',
            description: 'Re-apply the most recent stashed changes and remove them from the stack.',
          },
          {
            flag: 'list',
            description: 'Display all saved stash entries.',
          },
        ],
        example: 'git stash pop',
      },
      {
        id: 'git-reset',
        command: 'git reset',
        summary: 'Move HEAD/branch pointer or unstage files.',
        description:
          'Resets the current branch pointer to a specified commit and optionally updates the staging area and working tree.',
        purpose:
          'Unstage files, undo local commits, or discard uncommitted changes cleanly.',
        syntax: 'git reset [--soft | --mixed | --hard] [<commit>]',
        parameters: [
          {
            flag: '--soft <commit>',
            description: 'Move branch pointer only; keep changes staged.',
          },
          {
            flag: '--mixed <commit>',
            description: 'Move branch pointer and unstage changes, keeping working tree edits (default).',
          },
          {
            flag: '--hard <commit>',
            description: 'Move branch pointer and discard both staged and working tree changes.',
          },
        ],
        example: 'git reset --soft HEAD~1',
      },
      {
        id: 'git-reflog',
        command: 'git reflog',
        summary: 'View the local log of HEAD movements.',
        description:
          'Records every local update to HEAD (commits, checkouts, resets, rebases), even for commits no longer reachable by any branch.',
        purpose:
          'Recover commits that were accidentally lost after a hard reset or mistaken rebase.',
        syntax: 'git reflog [show] [options]',
        parameters: [
          {
            flag: '(no args)',
            description: 'Show recent HEAD movements with their target commit hashes and actions.',
          },
          {
            flag: '-n <count>',
            description: 'Limit output to the most recent <count> reflog entries.',
          },
        ],
        example: 'git reflog -n 10',
      },
    ],
  },
];
