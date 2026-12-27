// pages/Settings/SettingsPage.tsx — Theme, learning preferences, progress info, and reset

import { useState } from 'react';
import { Sun, Moon, Trash2, AlertTriangle } from 'lucide-react';

import { useGame } from '@/context/GameContext';
import { useTheme } from '@/hooks/useTheme';

export function SettingsPage() {
  const {
    progress,
    allLevels,
    xp,
    userLevel,
    preferences,
    updatePreferences,
    resetAllProgress,
  } = useGame();
  const { theme, toggleTheme } = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = Object.keys(progress).length;

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirmReset(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-panel-100">Settings</h2>
        <p className="text-xs text-panel-400 mt-1">
          Appearance, preferences, and local storage.
        </p>
      </div>

      {/* Appearance */}
      <section className="bg-panel-900 border border-panel-700 rounded-lg p-5 space-y-4">
        <h3 className="text-sm font-semibold text-panel-100">Appearance</h3>
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-panel-100">Theme</div>
            <div className="text-xs text-panel-400 mt-0.5">
              Switch between Dark and Light mode.
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-100 transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-accent-500" />
                Dark
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-accent-500" />
                Light
              </>
            )}
          </button>
        </div>
      </section>

      {/* Learning Preferences */}
      <section className="bg-panel-900 border border-panel-700 rounded-lg p-5 space-y-4">
        <h3 className="text-sm font-semibold text-panel-100">
          Learning Preferences
        </h3>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <div>
            <div className="text-xs font-medium text-panel-100">
              Show hints automatically
            </div>
            <div className="text-xs text-panel-400 mt-0.5">
              Expand hints by default in missions.
            </div>
          </div>
          <input
            type="checkbox"
            checked={preferences.showHintsByDefault}
            onChange={(e) =>
              updatePreferences({ showHintsByDefault: e.target.checked })
            }
            className="h-4 w-4 accent-emerald-500 rounded"
          />
        </label>
      </section>

      {/* Local Progress & Reset */}
      <section className="bg-panel-900 border border-panel-700 rounded-lg p-5 space-y-4">
        <h3 className="text-sm font-semibold text-panel-100">
          Progress &amp; Storage
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-panel-800 border border-panel-700 rounded-md p-3">
            <div className="text-panel-500">Missions Solved</div>
            <div className="font-mono text-sm font-semibold text-panel-100 mt-1">
              {completedCount}/{allLevels.length}
            </div>
          </div>
          <div className="bg-panel-800 border border-panel-700 rounded-md p-3">
            <div className="text-panel-500">Total XP</div>
            <div className="font-mono text-sm font-semibold text-panel-100 mt-1">
              {xp}
            </div>
          </div>
          <div className="bg-panel-800 border border-panel-700 rounded-md p-3">
            <div className="text-panel-500">Current Level</div>
            <div className="font-mono text-sm font-semibold text-panel-100 mt-1">
              {userLevel}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-panel-700 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-panel-100">
              Reset progress
            </div>
            <div className="text-xs text-panel-400 mt-0.5">
              Clear missions, XP, and achievements.
            </div>
          </div>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-yellow-500">
                <AlertTriangle className="w-3.5 h-3.5" />
                Confirm?
              </span>
              <button
                onClick={handleConfirmReset}
                className="px-3 py-1.5 rounded-md text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                Yes, Reset
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Application Info */}
      <section className="bg-panel-900 border border-panel-700 rounded-lg p-5">
        <h3 className="text-sm font-semibold text-panel-100">About GitSprint</h3>
        <p className="text-xs text-panel-400 mt-1.5 leading-relaxed">
          Runs 100% in your browser. Progress is stored locally.
        </p>
      </section>
    </div>
  );
}
