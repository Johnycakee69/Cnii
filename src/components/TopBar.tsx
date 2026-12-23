import React from 'react';
import {
  BookOpen,
  Flame,
  Menu,
  Moon,
  Settings,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useProgress } from '../store/progressStore';

interface TopBarProps {
  onToggleSidebar: () => void;
  onOpenCheatSheet: () => void;
  onOpenProgress: () => void;
  onGoHome: () => void;
  stats: {
    overallPercent: number;
    solvedProblems: number;
    totalProblems: number;
    streak: number;
  };
}

export const TopBar: React.FC<TopBarProps> = ({
  onToggleSidebar,
  onOpenCheatSheet,
  onOpenProgress,
  onGoHome,
  stats,
}) => {
  const { state, toggleTheme } = useProgress();

  return (
    <header className="sticky top-0 z-30 border-b border-rose-200/80 bg-white/90 backdrop-blur-md dark:border-plum-800 dark:bg-plum-950/90">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Menu + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200 text-rose-900 transition hover:bg-rose-50 dark:border-plum-800 dark:text-rose-100 dark:hover:bg-plum-800 lg:hidden cursor-pointer"
            aria-label="Toggle lesson menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="group flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-pink-600 to-fuchsia-600 font-mono text-sm font-extrabold text-white shadow-sm transition group-hover:scale-105">
              C
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl font-bold tracking-tight text-rose-950 dark:text-rose-50">
                C-Bridge
              </span>
              <Sparkles className="h-3.5 w-3.5 text-rose-500" />
            </div>
          </button>
        </div>

        {/* Center: Compact Progress & Streak */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenProgress}
            className="flex items-center gap-3 rounded-2xl border border-rose-200/80 bg-blush-50/90 px-3.5 py-1.5 transition hover:border-rose-300 dark:border-plum-800 dark:bg-plum-900 dark:hover:border-rose-700/60 cursor-pointer"
            title="View progress & backups"
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-24 overflow-hidden rounded-full bg-rose-200/80 dark:bg-plum-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${stats.overallPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-rose-900 dark:text-rose-100">
                {stats.overallPercent}%
              </span>
            </div>
            <span className="h-3.5 w-px bg-rose-200 dark:bg-plum-700" />
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {stats.solvedProblems}/{stats.totalProblems} solved
            </span>
          </button>

          <div
            className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-200/90 bg-amber-50/90 px-3 py-1.5 text-xs font-bold text-amber-800 dark:border-amber-800/50 dark:bg-amber-950/35 dark:text-amber-300"
            title="Daily practice streak"
          >
            <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            <span>
              {stats.streak} {stats.streak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCheatSheet}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-xs font-semibold text-rose-900 transition hover:bg-rose-100 dark:border-plum-800 dark:bg-plum-900 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
          >
            <BookOpen className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <span className="hidden sm:inline">Cheat Sheet</span>
          </button>

          <button
            type="button"
            onClick={onOpenProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/90 bg-white px-2.5 py-2 text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-900 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
            title="Progress & JSON Backup"
          >
            <Settings className="h-4 w-4 text-rose-700 dark:text-rose-300" />
            <span className="hidden lg:inline">Progress</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200/90 bg-white text-rose-800 transition hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-900 dark:text-amber-300 dark:hover:bg-plum-800 cursor-pointer"
            aria-label="Toggle dark or light theme"
            title={state.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {state.theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
