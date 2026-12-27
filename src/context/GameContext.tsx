// context/GameContext.tsx — Global application state, navigation, XP, achievements, and versioned persistence

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useState,
  useMemo,
  type ReactNode,
} from 'react';

import type { Scenario } from '@/levels/schema';
import { ALL_LEVELS, getNextLevel } from '@/levels/index';
import { ACHIEVEMENTS, type UserStats } from '@/data/achievements';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface LevelProgress {
  stars: number; // 1-3
  bestMoves: number;
  completedAt?: string;
}

export type SavedProgress = Record<string, LevelProgress>;

export type AppPage =
  | 'overview'
  | 'learn'
  | 'learning-path'
  | 'missions'
  | 'playground'
  | 'achievements'
  | 'settings'
  | 'workspace';

export interface ActivityEntry {
  id: string;
  type: 'mission' | 'achievement';
  title: string;
  detail: string;
  timestamp: string;
}

export interface UserPreferences {
  showHintsByDefault: boolean;
  compactGraph: boolean;
}

interface PersistedStateV1 {
  version: 1;
  progress: SavedProgress;
  stats: UserStats;
  unlockedAchievements: Record<string, string>; // achievementId -> ISO timestamp
  recentActivity: ActivityEntry[];
  preferences: UserPreferences;
}

export interface CommandTelemetry {
  command: string;
  success: boolean;
  createdBranch: boolean;
  committed: boolean;
  merged: boolean;
  pushed: boolean;
}

// ---------------------------------------------------------------------------
// Persistence (versioned, with safe migration from gitquest-scores)
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'gitsprint-state-v1';
const LEGACY_STORAGE_KEY = 'gitquest-scores';

const DEFAULT_STATS: UserStats = {
  commandsExecuted: 0,
  commitsCreated: 0,
  branchesCreated: 0,
  mergesCompleted: 0,
  conflictsResolved: 0,
  historyInspected: 0,
  pushesCompleted: 0,
  uniqueCommandsUsed: [],
};

const DEFAULT_PREFERENCES: UserPreferences = {
  showHintsByDefault: false,
  compactGraph: false,
};

function migrateLegacyProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const result: SavedProgress = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'number') {
        result[key] = { stars: value, bestMoves: 0 };
      } else if (
        typeof value === 'object' &&
        value !== null &&
        'stars' in value &&
        'bestMoves' in value
      ) {
        result[key] = value as LevelProgress;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function loadPersistedState(): PersistedStateV1 {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        version: 1,
        progress: migrateLegacyProgress(),
        stats: { ...DEFAULT_STATS },
        unlockedAchievements: {},
        recentActivity: [],
        preferences: { ...DEFAULT_PREFERENCES },
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedStateV1>;
    return {
      version: 1,
      progress: parsed.progress ?? {},
      stats: {
        ...DEFAULT_STATS,
        ...(parsed.stats ?? {}),
        uniqueCommandsUsed: Array.isArray(parsed.stats?.uniqueCommandsUsed)
          ? parsed.stats.uniqueCommandsUsed
          : [],
      },
      unlockedAchievements: parsed.unlockedAchievements ?? {},
      recentActivity: Array.isArray(parsed.recentActivity)
        ? parsed.recentActivity
        : [],
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(parsed.preferences ?? {}),
      },
    };
  } catch {
    return {
      version: 1,
      progress: {},
      stats: { ...DEFAULT_STATS },
      unlockedAchievements: {},
      recentActivity: [],
      preferences: { ...DEFAULT_PREFERENCES },
    };
  }
}

function savePersistedState(state: PersistedStateV1): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function evaluateAchievements(
  stats: UserStats,
  progress: SavedProgress,
  existingUnlocked: Record<string, string>,
): {
  unlocked: Record<string, string>;
  newlyUnlocked: ActivityEntry[];
} {
  const completedIds = Object.keys(progress);
  const next = { ...existingUnlocked };
  const newlyUnlocked: ActivityEntry[] = [];
  const now = new Date().toISOString();

  for (const ach of ACHIEVEMENTS) {
    if (!next[ach.id] && ach.check(stats, completedIds, ALL_LEVELS.length)) {
      next[ach.id] = now;
      newlyUnlocked.push({
        id: `ach-${ach.id}-${Date.now()}`,
        type: 'achievement',
        title: `Unlocked: ${ach.name}`,
        detail: ach.description,
        timestamp: now,
      });
    }
  }

  return { unlocked: next, newlyUnlocked };
}

// ---------------------------------------------------------------------------
// State + Reducer
// ---------------------------------------------------------------------------

interface GameState {
  currentScenario: Scenario;
  activePage: AppPage;
  persisted: PersistedStateV1;
}

type GameAction =
  | { type: 'SET_PAGE'; page: AppPage }
  | { type: 'SWITCH_LEVEL'; scenario: Scenario }
  | { type: 'RECORD_SCORE'; levelId: string; title: string; stars: number; moves: number }
  | { type: 'TRACK_COMMAND'; telemetry: CommandTelemetry }
  | { type: 'TRACK_CONFLICT_RESOLVED' }
  | { type: 'UPDATE_PREFERENCES'; patch: Partial<UserPreferences> }
  | { type: 'RESET_ALL_PROGRESS' };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, activePage: action.page };

    case 'SWITCH_LEVEL':
      return {
        ...state,
        currentScenario: action.scenario,
        activePage: 'workspace',
      };

    case 'RECORD_SCORE': {
      const prev = state.persisted.progress[action.levelId];
      const shouldUpdate =
        !prev ||
        action.stars > prev.stars ||
        (action.stars === prev.stars && action.moves < prev.bestMoves);

      if (!shouldUpdate) return state;

      const now = new Date().toISOString();
      const updatedProgress: SavedProgress = {
        ...state.persisted.progress,
        [action.levelId]: {
          stars: action.stars,
          bestMoves: action.moves,
          completedAt: prev?.completedAt ?? now,
        },
      };

      const { unlocked, newlyUnlocked } = evaluateAchievements(
        state.persisted.stats,
        updatedProgress,
        state.persisted.unlockedAchievements,
      );

      const missionEntry: ActivityEntry = {
        id: `mission-${action.levelId}-${Date.now()}`,
        type: 'mission',
        title: `Completed: ${action.title}`,
        detail: `${action.stars}/3 stars in ${action.moves} commands`,
        timestamp: now,
      };

      const nextPersisted: PersistedStateV1 = {
        ...state.persisted,
        progress: updatedProgress,
        unlockedAchievements: unlocked,
        recentActivity: [
          ...newlyUnlocked,
          missionEntry,
          ...state.persisted.recentActivity,
        ].slice(0, 15),
      };

      savePersistedState(nextPersisted);
      return { ...state, persisted: nextPersisted };
    }

    case 'TRACK_COMMAND': {
      const { telemetry } = action;
      const prevStats = state.persisted.stats;
      const uniqueSet = new Set(prevStats.uniqueCommandsUsed);
      uniqueSet.add(telemetry.command);

      const isHistoryCmd =
        telemetry.command === 'log' ||
        telemetry.command === 'reflog' ||
        telemetry.command === 'diff';

      const nextStats: UserStats = {
        commandsExecuted: prevStats.commandsExecuted + 1,
        commitsCreated:
          prevStats.commitsCreated + (telemetry.committed ? 1 : 0),
        branchesCreated:
          prevStats.branchesCreated + (telemetry.createdBranch ? 1 : 0),
        mergesCompleted:
          prevStats.mergesCompleted + (telemetry.merged ? 1 : 0),
        conflictsResolved: prevStats.conflictsResolved,
        historyInspected:
          prevStats.historyInspected + (isHistoryCmd && telemetry.success ? 1 : 0),
        pushesCompleted:
          prevStats.pushesCompleted + (telemetry.pushed ? 1 : 0),
        uniqueCommandsUsed: Array.from(uniqueSet),
      };

      const { unlocked, newlyUnlocked } = evaluateAchievements(
        nextStats,
        state.persisted.progress,
        state.persisted.unlockedAchievements,
      );

      const nextPersisted: PersistedStateV1 = {
        ...state.persisted,
        stats: nextStats,
        unlockedAchievements: unlocked,
        recentActivity: [
          ...newlyUnlocked,
          ...state.persisted.recentActivity,
        ].slice(0, 15),
      };

      savePersistedState(nextPersisted);
      return { ...state, persisted: nextPersisted };
    }

    case 'TRACK_CONFLICT_RESOLVED': {
      const nextStats: UserStats = {
        ...state.persisted.stats,
        conflictsResolved: state.persisted.stats.conflictsResolved + 1,
      };
      const { unlocked, newlyUnlocked } = evaluateAchievements(
        nextStats,
        state.persisted.progress,
        state.persisted.unlockedAchievements,
      );
      const nextPersisted: PersistedStateV1 = {
        ...state.persisted,
        stats: nextStats,
        unlockedAchievements: unlocked,
        recentActivity: [
          ...newlyUnlocked,
          ...state.persisted.recentActivity,
        ].slice(0, 15),
      };
      savePersistedState(nextPersisted);
      return { ...state, persisted: nextPersisted };
    }

    case 'UPDATE_PREFERENCES': {
      const nextPersisted: PersistedStateV1 = {
        ...state.persisted,
        preferences: {
          ...state.persisted.preferences,
          ...action.patch,
        },
      };
      savePersistedState(nextPersisted);
      return { ...state, persisted: nextPersisted };
    }

    case 'RESET_ALL_PROGRESS': {
      const fresh: PersistedStateV1 = {
        version: 1,
        progress: {},
        stats: { ...DEFAULT_STATS },
        unlockedAchievements: {},
        recentActivity: [],
        preferences: state.persisted.preferences,
      };
      try {
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {
        // ignore
      }
      savePersistedState(fresh);
      return {
        ...state,
        persisted: fresh,
      };
    }

    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface GameContextValue {
  currentScenario: Scenario;
  progress: SavedProgress;
  allLevels: Scenario[];
  activePage: AppPage;
  setActivePage: (page: AppPage) => void;
  switchLevel: (scenario: Scenario) => void;
  goToNextLevel: () => boolean;
  retry: () => void;
  recordScore: (levelId: string, stars: number, moves: number) => void;
  trackCommand: (telemetry: CommandTelemetry) => void;
  trackConflictResolved: () => void;
  showSelector: () => void;
  sessionKey: number;
  xp: number;
  userLevel: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  stats: UserStats;
  unlockedAchievements: Record<string, string>;
  recentActivity: ActivityEntry[];
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  resetAllProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const firstLevel = ALL_LEVELS[0];
  if (!firstLevel) {
    throw new Error('No levels found in ALL_LEVELS');
  }

  const [state, dispatch] = useReducer(gameReducer, {
    currentScenario: firstLevel,
    activePage: 'overview' as AppPage,
    persisted: loadPersistedState(),
  });

  const [sessionKey, setSessionKey] = useState(0);

  const setActivePage = useCallback((page: AppPage) => {
    dispatch({ type: 'SET_PAGE', page });
  }, []);

  const switchLevel = useCallback((scenario: Scenario) => {
    dispatch({ type: 'SWITCH_LEVEL', scenario });
    setSessionKey((k) => k + 1);
  }, []);

  const goToNextLevel = useCallback((): boolean => {
    const next = getNextLevel(state.currentScenario.id);
    if (!next) return false;
    dispatch({ type: 'SWITCH_LEVEL', scenario: next });
    setSessionKey((k) => k + 1);
    return true;
  }, [state.currentScenario.id]);

  const retry = useCallback(() => {
    setSessionKey((k) => k + 1);
  }, []);

  const recordScore = useCallback(
    (levelId: string, stars: number, moves: number) => {
      const scenario = ALL_LEVELS.find((l) => l.id === levelId);
      dispatch({
        type: 'RECORD_SCORE',
        levelId,
        title: scenario?.title ?? levelId,
        stars,
        moves,
      });
    },
    [],
  );

  const trackCommand = useCallback((telemetry: CommandTelemetry) => {
    dispatch({ type: 'TRACK_COMMAND', telemetry });
  }, []);

  const trackConflictResolved = useCallback(() => {
    dispatch({ type: 'TRACK_CONFLICT_RESOLVED' });
  }, []);

  const showSelector = useCallback(() => {
    dispatch({ type: 'SET_PAGE', page: 'missions' });
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', patch });
  }, []);

  const resetAllProgress = useCallback(() => {
    dispatch({ type: 'RESET_ALL_PROGRESS' });
  }, []);

  const { xp, userLevel, xpIntoLevel, xpForNextLevel } = useMemo(() => {
    const entries = Object.values(state.persisted.progress);
    const totalXp = entries.reduce(
      (sum, entry) => sum + 100 + entry.stars * 25,
      0,
    );
    const perLevel = 300;
    const lvl = Math.floor(totalXp / perLevel) + 1;
    return {
      xp: totalXp,
      userLevel: lvl,
      xpIntoLevel: totalXp % perLevel,
      xpForNextLevel: perLevel,
    };
  }, [state.persisted.progress]);

  return (
    <GameContext.Provider
      value={{
        currentScenario: state.currentScenario,
        progress: state.persisted.progress,
        allLevels: ALL_LEVELS,
        activePage: state.activePage,
        setActivePage,
        switchLevel,
        goToNextLevel,
        retry,
        recordScore,
        trackCommand,
        trackConflictResolved,
        showSelector,
        sessionKey,
        xp,
        userLevel,
        xpIntoLevel,
        xpForNextLevel,
        stats: state.persisted.stats,
        unlockedAchievements: state.persisted.unlockedAchievements,
        recentActivity: state.persisted.recentActivity,
        preferences: state.persisted.preferences,
        updatePreferences,
        resetAllProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside a GameProvider');
  }
  return ctx;
}
