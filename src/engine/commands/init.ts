// engine/commands/init.ts — git init command handler

import type { CommandHandler } from '../types';

/**
 * git init — Initialize an empty Git repository (or reinitialize an existing one)
 */
export const init: CommandHandler = (_args, _flags, state) => {
  const hasExistingRepo =
    Object.keys(state.commits).length > 0 || Object.keys(state.branches).length > 0;

  if (hasExistingRepo) {
    return {
      success: true,
      output: 'Reinitialized existing Git repository in /workspace/.git/',
      newState: state,
    };
  }

  return {
    success: true,
    output: 'Initialized empty Git repository in /workspace/.git/',
    newState: {
      ...state,
      head: { type: 'branch', name: 'main' },
    },
  };
};
