// data/foundationsLesson.ts — Git & GitHub Foundations lesson content and interactive comparison

export interface FoundationSection {
  id: string;
  title: string;
  body: string;
  points?: string[];
}

export interface TerminologyItem {
  term: string;
  definition: string;
}

export interface ComparisonSide {
  id: 'git' | 'github';
  name: string;
  role: string;
  points: string[];
}

export const GIT_VS_GITHUB_COMPARISON: Record<'git' | 'github', ComparisonSide> = {
  git: {
    id: 'git',
    name: 'Git',
    role: 'Distributed version control system',
    points: [
      'Distributed version control system.',
      'Tracks changes in files.',
      'Works locally.',
      'Supports commits, branches and merging.',
      'Manages project history.',
    ],
  },
  github: {
    id: 'github',
    name: 'GitHub',
    role: 'Cloud-based Git repository hosting platform',
    points: [
      'Cloud-based Git repository hosting platform.',
      'Hosts remote repositories.',
      'Supports collaboration.',
      'Provides Pull Requests, Issues and code reviews.',
      'Helps developers share projects.',
    ],
  },
};

export const FOUNDATION_SECTIONS: FoundationSection[] = [
  {
    id: 'version-control',
    title: 'What is Version Control?',
    body: 'Version control is a system that records changes to files over time so you can recall specific versions, compare edits, and collaborate without overwriting each other’s work.',
  },
  {
    id: 'what-is-git',
    title: 'What is Git?',
    body: 'Git is a free, open-source distributed version control system installed on your computer. It tracks file changes, creates snapshots (commits), and manages branching and merging locally.',
  },
  {
    id: 'what-is-github',
    title: 'What is GitHub?',
    body: 'GitHub is a cloud-based platform built around Git. It hosts remote repositories online and adds collaboration tools like Pull Requests, Issues, and code reviews.',
  },
  {
    id: 'difference',
    title: 'Difference between Git and GitHub',
    body: 'Git is the local command-line tool that tracks your code history on your machine; GitHub is the online service where you store and share those Git repositories with others.',
  },
  {
    id: 'why-use',
    title: 'Why developers use Git and GitHub',
    body: 'Together they protect code from accidental loss, make experimentation safe through branches, and let teams review and ship changes reliably.',
    points: [
      'Revert mistakes to any previous working state.',
      'Work on new features in parallel without breaking main.',
      'Review code and track bugs before merging.',
    ],
  },
  {
    id: 'how-together',
    title: 'How Git and GitHub work together',
    body: 'You write and commit code locally with Git, then push those commits to a GitHub remote repository. Teammates pull your updates, open Pull Requests, and merge reviewed changes.',
  },
  {
    id: 'local-vs-remote',
    title: 'Local repositories vs Remote repositories',
    body: 'A local repository lives on your own computer and works offline; a remote repository lives on a server (like GitHub) so multiple developers can sync and share code.',
  },
  {
    id: 'basic-workflow',
    title: 'Basic Git workflow',
    body: 'Most daily Git work follows a simple four-step cycle:',
    points: [
      '1. Modify files in your working directory.',
      '2. Stage the changes you want to include (git add).',
      '3. Save a snapshot to local history (git commit).',
      '4. Sync with the remote repository (git push / git pull).',
    ],
  },
  {
    id: 'upload-to-github',
    title: 'How developers upload projects to GitHub',
    body: 'Initialize Git in your project folder, commit your files locally, link the GitHub repository URL as a remote (origin), and push your branch.',
    points: [
      'git init',
      'git add .',
      'git commit -m "Initial commit"',
      'git remote add origin <repository-url>',
      'git push -u origin main',
    ],
  },
];

export const COMMON_TERMINOLOGY: TerminologyItem[] = [
  {
    term: 'Repository (Repo)',
    definition: 'A project folder tracked by Git, including all files and commit history.',
  },
  {
    term: 'Commit',
    definition: 'A saved snapshot of staged changes with a unique hash and message.',
  },
  {
    term: 'Branch',
    definition: 'An independent line of development pointing to a sequence of commits.',
  },
  {
    term: 'Merge',
    definition: 'Combining changes from one branch into another.',
  },
  {
    term: 'Origin',
    definition: 'The default name Git gives to your primary remote repository.',
  },
  {
    term: 'Clone',
    definition: 'Downloading a full copy of a remote repository to your local machine.',
  },
  {
    term: 'Push / Pull',
    definition: 'Push uploads local commits to a remote; Pull downloads and integrates remote commits.',
  },
  {
    term: 'Pull Request (PR)',
    definition: 'A GitHub proposal to review and merge changes from one branch into another.',
  },
];
