// engine/commands/pull.ts — git pull command handler

import type { CommandHandler } from '../types';
import { merge } from './merge';

/**
 * git pull [remote] [branch] — fetch from remote and integrate with current branch
 */
export const pull: CommandHandler = (args, flags, state) => {
  if (state.head.type !== 'branch') {
    return {
      success: false,
      output: 'You are not currently on a branch.\nPlease specify which branch you want to merge with.',
      newState: state,
    };
  }

  const currentBranch = state.head.name;
  const targetBranch = args.length >= 2 ? args[1]! : currentBranch;
  const remoteHash = state.remote.branches[targetBranch];

  if (!remoteHash) {
    return {
      success: false,
      output: `fatal: couldn't find remote ref ${targetBranch} on ${state.remote.name}`,
      newState: state,
    };
  }

  const localHash = state.branches[currentBranch];
  if (localHash === remoteHash) {
    return {
      success: true,
      output: 'Already up to date.',
      newState: state,
    };
  }

  // Temporarily ensure remote ref commit is reachable for merge by merging the remote hash
  if (!(remoteHash in state.commits)) {
    return {
      success: false,
      output: `fatal: remote object ${remoteHash.slice(0, 7)} not found in object store.`,
      newState: state,
    };
  }

  const remoteRefName = `${state.remote.name}/${targetBranch}`;
  const stateWithRemoteRef = {
    ...state,
    branches: {
      ...state.branches,
      [remoteRefName]: remoteHash,
    },
  };

  const mergeResult = merge([remoteRefName], flags, stateWithRemoteRef);
  const cleanedBranches = { ...mergeResult.newState.branches };
  delete cleanedBranches[remoteRefName];

  return {
    ...mergeResult,
    newState: {
      ...mergeResult.newState,
      branches: cleanedBranches,
    },
  };
};
