// engine/commands/switch.ts — git switch command handler

import type { CommandHandler } from '../types';
import { checkout } from './checkout';

/**
 * git switch <branch>     — switch to an existing branch
 * git switch -c <name>    — create and switch to a new branch
 */
export const switchBranch: CommandHandler = (args, flags, state) => {
  const mappedFlags: Record<string, string | boolean> = { ...flags };
  if (flags['c'] === true) {
    mappedFlags['b'] = true;
  }
  return checkout(args, mappedFlags, state);
};
