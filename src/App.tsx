// App.tsx — Root router connecting AppShell pages and the Mission Workspace

import { useEffect } from 'react';

import { GameProvider, useGame } from '@/context/GameContext';
import { useLevel } from '@/hooks/useLevel';
import { AppShell } from '@/components/layout/AppShell';
import { AppLayout } from '@/components/layout/AppLayout';
import { OverviewPage } from '@/pages/Overview/OverviewPage';
import { LearnPage } from '@/pages/Learn/LearnPage';
import { LearningPathPage } from '@/pages/LearningPath/LearningPathPage';
import { MissionsPage } from '@/pages/Missions/MissionsPage';
import { PlaygroundPage } from '@/pages/Playground/PlaygroundPage';
import { AchievementsPage } from '@/pages/Achievements/AchievementsPage';
import { SettingsPage } from '@/pages/Settings/SettingsPage';

function GameRouter() {
  const { activePage } = useGame();

  if (activePage === 'workspace') {
    return <GameSession />;
  }

  return (
    <AppShell>
      {activePage === 'overview' && <OverviewPage />}
      {activePage === 'learn' && <LearnPage />}
      {activePage === 'learning-path' && <LearningPathPage />}
      {activePage === 'missions' && <MissionsPage />}
      {activePage === 'playground' && <PlaygroundPage />}
      {activePage === 'achievements' && <AchievementsPage />}
      {activePage === 'settings' && <SettingsPage />}
    </AppShell>
  );
}

function GameSession() {
  const {
    currentScenario,
    goToNextLevel,
    retry,
    recordScore,
    showSelector,
    sessionKey,
  } = useGame();

  return (
    <GameSessionInner
      key={sessionKey}
      scenario={currentScenario}
      onNextLevel={goToNextLevel}
      onRetry={retry}
      onRecordScore={recordScore}
      onShowSelector={showSelector}
    />
  );
}

function GameSessionInner({
  scenario,
  onNextLevel,
  onRetry,
  onRecordScore,
  onShowSelector,
}: {
  scenario: ReturnType<typeof useGame>['currentScenario'];
  onNextLevel: () => boolean;
  onRetry: () => void;
  onRecordScore: (levelId: string, stars: number, moves: number) => void;
  onShowSelector: () => void;
}) {
  const { trackCommand } = useGame();
  const level = useLevel(scenario, trackCommand);

  useEffect(() => {
    if (level.isWon) {
      onRecordScore(scenario.id, level.score, level.engine.commandCount);
    }
  }, [level.isWon, level.score, level.engine.commandCount, scenario.id, onRecordScore]);

  return (
    <AppLayout
      level={level}
      onNextLevel={() => {
        onNextLevel();
      }}
      onRetry={onRetry}
      onShowSelector={onShowSelector}
    />
  );
}

export function App() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  );
}
