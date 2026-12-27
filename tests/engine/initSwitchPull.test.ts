import { describe, it, expect } from 'vitest';
import { parseCommand } from '@/engine/parser';
import { runCommand } from '@/engine/runner';
import type { RepoState } from '@/engine/types';
import { createStateWithCommit } from './helpers';

function exec(cmd: string, state: RepoState) {
  const parsed = parseCommand(cmd);
  if (!parsed.success) throw new Error(parsed.error);
  return runCommand(parsed.parsed, state);
}

describe('git init, switch, and pull', () => {
  it('git init initializes an empty repository on main', () => {
    const empty: RepoState = {
      commits: {},
      branches: {},
      head: { type: 'branch', name: 'main' },
      index: {},
      workingTree: { files: { 'README.md': { status: 'untracked', content: '# App' } } },
      remote: { name: 'origin', branches: {} },
      stash: [],
      reflog: [],
    };
    const res = exec('git init', empty);
    expect(res.success).toBe(true);
    expect(res.output).toContain('Initialized empty Git repository');
    expect(res.newState.workingTree.files['README.md']).toBeDefined();
  });

  it('git switch -c creates and switches to a new branch', () => {
    const state = createStateWithCommit('Initial commit');
    const res = exec('git switch -c feature-login', state);
    expect(res.success).toBe(true);
    expect(res.newState.head).toEqual({ type: 'branch', name: 'feature-login' });
    expect(res.newState.branches['feature-login']).toBeDefined();
  });

  it('git switch switches to an existing branch', () => {
    const state = createStateWithCommit('Initial commit');
    const created = exec('git switch -c feature-login', state).newState;
    const res = exec('git switch main', created);
    expect(res.success).toBe(true);
    expect(res.newState.head).toEqual({ type: 'branch', name: 'main' });
  });

  it('git pull reports up to date when local matches remote', () => {
    const state = createStateWithCommit('Initial commit');
    const res = exec('git pull origin main', state);
    expect(res.success).toBe(true);
    expect(res.output).toContain('Already up to date');
  });
});
