import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { CURRICULUM } from './data/curriculum';
import {
  computeLessonMastery,
  getDisplayStreak,
  ProgressProvider,
  useProgress,
} from './store/progressStore';
import { fetchHealth, type HealthResponse } from './utils/api';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { HomeDashboard } from './components/HomeDashboard';
import { LessonView } from './components/LessonView';
import { TryItDrawer, type TryItPayload } from './components/TryItDrawer';
import { CheatSheetModal } from './components/CheatSheetModal';
import { ProgressModal } from './components/ProgressModal';

const AppShell: React.FC = () => {
  const { state, setLastLessonId } = useProgress();
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && CURRICULUM.some((l) => l.id === hash)) return hash;
    if (CURRICULUM.some((l) => l.id === state.lastLessonId)) {
      return state.lastLessonId;
    }
    return 'c-home';
  });

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [progressModalOpen, setProgressModalOpen] = useState(false);
  const [tryItPayload, setTryItPayload] = useState<TryItPayload | null>(null);
  const [health, setHealth] = useState<HealthResponse>({
    ok: true,
    gccAvailable: true,
    gccVersion: null,
  });
  const [checkingHealth, setCheckingHealth] = useState(false);

  const checkCompiler = async () => {
    setCheckingHealth(true);
    const res = await fetchHealth();
    setHealth(res);
    setCheckingHealth(false);
  };

  useEffect(() => {
    void checkCompiler();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash && CURRICULUM.some((l) => l.id === hash)) {
        setActiveLessonId(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectLesson = (id: string) => {
    setActiveLessonId(id);
    setLastLessonId(id);
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeIndex = Math.max(
    0,
    CURRICULUM.findIndex((l) => l.id === activeLessonId)
  );
  const activeLesson = CURRICULUM[activeIndex] ?? CURRICULUM[0];
  const prevLesson = activeIndex > 0 ? CURRICULUM[activeIndex - 1] : null;
  const nextLesson =
    activeIndex < CURRICULUM.length - 1 ? CURRICULUM[activeIndex + 1] : null;

  const stats = useMemo(() => {
    let masteredCount = 0;
    let totalProblems = 0;
    let solvedProblems = 0;
    let totalQuestions = 0;
    let correctQuestions = 0;
    let totalUnits = 0;
    let doneUnits = 0;

    for (const lesson of CURRICULUM) {
      const m = computeLessonMastery(lesson, state);
      if (m.status === 'mastered') masteredCount++;
      totalProblems += m.problemsTotal;
      solvedProblems += m.problemsPassed;
      totalQuestions += m.questionsTotal;
      correctQuestions += m.questionsCorrect;

      if (lesson.kind === 'home') {
        totalUnits += 1;
        doneUnits += m.read ? 1 : 0;
      } else {
        const readUnit = lesson.kind === 'standard' ? 1 : 0;
        totalUnits += readUnit + m.questionsTotal + m.problemsTotal;
        doneUnits +=
          (m.read && readUnit ? 1 : 0) + m.questionsCorrect + m.problemsPassed;
      }
    }

    const overallPercent =
      totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

    return {
      overallPercent,
      masteredCount,
      totalLessons: CURRICULUM.length,
      solvedProblems,
      totalProblems,
      correctQuestions,
      totalQuestions,
      streak: getDisplayStreak(state.streak),
    };
  }, [state]);

  const resumeLesson = useMemo(() => {
    if (state.lastLessonId && state.lastLessonId !== 'c-home') {
      const found = CURRICULUM.find((l) => l.id === state.lastLessonId);
      if (found) return found;
    }
    const firstIncomplete = CURRICULUM.find(
      (l) => l.id !== 'c-home' && computeLessonMastery(l, state).status !== 'mastered'
    );
    return firstIncomplete ?? CURRICULUM[1] ?? CURRICULUM[0];
  }, [state]);

  return (
    <div className="min-h-screen bg-[#fdf9fb] text-rose-950 dark:bg-plum-950 dark:text-rose-50">
      <TopBar
        onToggleSidebar={() => setMobileSidebarOpen((v) => !v)}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        onOpenProgress={() => setProgressModalOpen(true)}
        onGoHome={() => handleSelectLesson('c-home')}
        stats={stats}
      />

      <div className="flex">
        <Sidebar
          lessons={CURRICULUM}
          activeLessonId={activeLesson.id}
          onSelectLesson={handleSelectLesson}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl">
            {/* GCC Health Warning Banner */}
            {!health.gccAvailable && (
              <div className="mb-6 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-100">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="space-y-1">
                    <div className="font-bold">
                      Local GCC C Compiler Not Detected — Graceful Study Mode Active
                    </div>
                    <p className="leading-relaxed opacity-90">
                      {health.message || 'Install GCC to compile and auto-grade C code locally.'}{' '}
                      Install with <code className="rounded bg-black/10 px-1 py-0.5 font-mono">sudo apt install build-essential</code> (Ubuntu/Debian),{' '}
                      <code className="rounded bg-black/10 px-1 py-0.5 font-mono">xcode-select --install</code> (macOS), or MSYS2 MinGW (Windows), then start via{' '}
                      <code className="rounded bg-black/10 px-1 py-0.5 font-mono">npm run dev</code>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={checkCompiler}
                  disabled={checkingHealth}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-400/60 bg-white px-3 py-1.5 font-semibold text-amber-900 hover:bg-amber-100 dark:bg-plum-900 dark:text-amber-200 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${checkingHealth ? 'animate-spin' : ''}`} />
                  <span>Recheck</span>
                </button>
              </div>
            )}

            {activeLesson.kind === 'home' ? (
              <HomeDashboard
                lessons={CURRICULUM}
                resumeLesson={resumeLesson}
                stats={stats}
                onSelectLesson={handleSelectLesson}
                onTryIt={setTryItPayload}
              />
            ) : (
              <LessonView
                lesson={activeLesson}
                prevLesson={prevLesson}
                nextLesson={nextLesson}
                onSelectLesson={handleSelectLesson}
                onTryIt={setTryItPayload}
                gccAvailable={health.gccAvailable}
              />
            )}
          </div>
        </main>
      </div>

      <TryItDrawer
        payload={tryItPayload}
        onClose={() => setTryItPayload(null)}
        gccAvailable={health.gccAvailable}
      />
      <CheatSheetModal
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />
      <ProgressModal
        open={progressModalOpen}
        onClose={() => setProgressModalOpen(false)}
        stats={stats}
      />
    </div>
  );
};

export function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}

export default App;
