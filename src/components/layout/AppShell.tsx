// components/layout/AppShell.tsx — Responsive application shell with sidebar, header, and mobile navigation

import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  GitBranch,
  Terminal,
  FlaskConical,
  Award,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  Download,
} from 'lucide-react';

import { useGame, type AppPage } from '@/context/GameContext';
import { useTheme } from '@/hooks/useTheme';
import { usePwaInstall } from '@/hooks/usePwaInstall';

interface NavItem {
  id: AppPage;
  label: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'learning-path', label: 'Learning Path', icon: GitBranch },
  { id: 'missions', label: 'Missions', icon: Terminal },
  { id: 'playground', label: 'Git Playground', icon: FlaskConical },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const PAGE_TITLES: Record<AppPage, string> = {
  overview: 'Overview',
  'learning-path': 'Learning Path',
  missions: 'Missions',
  playground: 'Git Playground',
  achievements: 'Achievements',
  settings: 'Settings',
  workspace: 'Mission Workspace',
};

function GitSprintLogo() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className="flex-shrink-0"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        className="fill-accent-500/15 stroke-accent-500"
        strokeWidth="1.5"
      />
      <circle cx="8.5" cy="8.5" r="2" className="fill-accent-500" />
      <circle cx="8.5" cy="15.5" r="2" className="fill-panel-100" />
      <circle cx="15.5" cy="11.5" r="2" className="fill-accent-500" />
      <path
        d="M8.5 10.5v3M10.2 9.2l3.6 1.6"
        className="stroke-accent-500"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const {
    activePage,
    setActivePage,
    progress,
    allLevels,
    xp,
    userLevel,
    xpIntoLevel,
    xpForNextLevel,
  } = useGame();
  const { theme, toggleTheme } = useTheme();
  const { canInstall, installApp } = usePwaInstall();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const completedCount = Object.keys(progress).length;
  const totalCount = allLevels.length;

  const handleNavigate = (page: AppPage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-panel-950 text-panel-100 flex overflow-x-hidden">
      {/* Desktop Sidebar (1024px+) */}
      <aside className="hidden lg:flex lg:w-56 lg:flex-col lg:fixed lg:inset-y-0 bg-panel-900 border-r border-panel-700 z-30">
        {/* Brand */}
        <div className="h-14 px-4 flex items-center gap-2.5 border-b border-panel-700">
          <GitSprintLogo />
          <div className="min-w-0">
            <div className="text-sm font-semibold tracking-tight text-panel-100 leading-none">
              GitSprint
            </div>
            <div className="text-[11px] text-panel-500 mt-0.5 truncate">
              Commit to progress
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors text-left ${
                  isActive
                    ? 'bg-panel-800 text-panel-100 border border-panel-700'
                    : 'text-panel-400 hover:text-panel-100 hover:bg-panel-800/60 border border-transparent'
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-accent-500' : 'text-panel-500'
                  }`}
                  strokeWidth={1.75}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Compact Level / XP footer */}
        <div className="p-3 border-t border-panel-700">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-medium text-panel-100">Level {userLevel}</span>
            <span className="text-panel-500 font-mono">{xp} XP</span>
          </div>
          <div className="w-full h-1.5 bg-panel-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-500 rounded-full transition-all duration-300"
              style={{ width: `${Math.round((xpIntoLevel / xpForNextLevel) * 100)}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet slide-over drawer (<1024px) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-panel-900 border-r border-panel-700 flex flex-col z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-panel-700">
              <div className="flex items-center gap-2.5">
                <GitSprintLogo />
                <span className="text-sm font-semibold text-panel-100">GitSprint</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-md text-panel-400 hover:text-panel-100 hover:bg-panel-800"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 px-2.5 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-panel-800 text-panel-100 border border-panel-700'
                        : 'text-panel-400 hover:text-panel-100 hover:bg-panel-800/60'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-accent-500' : 'text-panel-500'
                      }`}
                      strokeWidth={1.75}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 lg:pl-56 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-14 bg-panel-900 border-b border-panel-700 px-3 sm:px-4 md:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md text-panel-400 hover:text-panel-100 hover:bg-panel-800 border border-panel-700"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="lg:hidden flex items-center gap-2">
              <GitSprintLogo />
            </div>
            <h1 className="text-sm font-semibold text-panel-100 truncate">
              {PAGE_TITLES[activePage]}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {canInstall && (
              <button
                onClick={installApp}
                className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-md text-xs font-medium bg-accent-500 hover:bg-accent-600 text-white transition-colors"
                title="Install GitSprint as an app"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}

            {/* Progress pill */}
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-panel-800 border border-panel-700 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
              <span className="text-panel-400">
                <span className="text-panel-100 font-medium">{completedCount}</span>
                /{totalCount} missions
              </span>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md text-panel-400 hover:text-panel-100 hover:bg-panel-800 border border-panel-700 transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            {/* Quick settings */}
            <button
              onClick={() => handleNavigate('settings')}
              className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md border transition-colors ${
                activePage === 'settings'
                  ? 'bg-panel-800 text-accent-500 border-panel-600'
                  : 'text-panel-400 hover:text-panel-100 hover:bg-panel-800 border-panel-700'
              }`}
              aria-label="Settings"
              title="Settings"
            >
              <Settings className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </header>

        {/* Page body */}
        <main className="flex-1 min-w-0 pb-16 md:pb-0">{children}</main>

        {/* Mobile bottom navigation bar (<768px) */}
        <nav
          className="md:hidden fixed bottom-0 inset-x-0 bg-panel-900 border-t border-panel-700 z-30 grid grid-cols-5"
          aria-label="Mobile navigation"
        >
          {(
            [
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'learning-path', label: 'Path', icon: GitBranch },
              { id: 'missions', label: 'Missions', icon: Terminal },
              { id: 'playground', label: 'Sandbox', icon: FlaskConical },
              { id: 'achievements', label: 'Awards', icon: Award },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`min-h-[52px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  isActive ? 'text-accent-500' : 'text-panel-400'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
