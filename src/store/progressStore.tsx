import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  Lesson,
  LessonProgress,
  MasteryStatus,
  ProgressState,
} from '../types/curriculum';

const STORAGE_KEY = 'c-bridge-progress-v1';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createEmptyLessonProgress(): LessonProgress {
  return {
    read: false,
    bookmarked: false,
    note: '',
    quizAnswers: {},
    solvedProblems: {},
  };
}

function createDefaultState(): ProgressState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return {
    version: 1,
    lastLessonId: 'c-home',
    theme: prefersDark ? 'dark' : 'light',
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null,
    },
    lessons: {},
    drafts: {},
  };
}

function loadInitialState(): ProgressState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const defaults = createDefaultState();
    return {
      version: 1,
      lastLessonId:
        typeof parsed.lastLessonId === 'string'
          ? parsed.lastLessonId
          : defaults.lastLessonId,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaults.theme,
      streak: {
        current:
          typeof parsed.streak?.current === 'number' ? parsed.streak.current : 0,
        longest:
          typeof parsed.streak?.longest === 'number' ? parsed.streak.longest : 0,
        lastActiveDate:
          typeof parsed.streak?.lastActiveDate === 'string'
            ? parsed.streak.lastActiveDate
            : null,
      },
      lessons:
        parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {},
      drafts:
        parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
    };
  } catch {
    return createDefaultState();
  }
}

function bumpStreak(prev: ProgressState['streak']): ProgressState['streak'] {
  const today = getTodayDateString();
  if (prev.lastActiveDate === today) {
    return prev;
  }
  const yesterday = getYesterdayDateString();
  const nextCurrent = prev.lastActiveDate === yesterday ? prev.current + 1 : 1;
  return {
    current: nextCurrent,
    longest: Math.max(prev.longest, nextCurrent),
    lastActiveDate: today,
  };
}

export interface LessonMasterySummary {
  status: MasteryStatus;
  read: boolean;
  bookmarked: boolean;
  questionsCorrect: number;
  questionsTotal: number;
  problemsPassed: number;
  problemsTotal: number;
  percent: number;
}

export function computeLessonMastery(
  lesson: Lesson,
  state: ProgressState
): LessonMasterySummary {
  const lp = state.lessons[lesson.id];
  const read = Boolean(lp?.read);
  const bookmarked = Boolean(lp?.bookmarked);
  const questionsTotal = lesson.questions.length;
  const problemsTotal = lesson.problems.length;

  let questionsCorrect = 0;
  let questionsAttempted = 0;
  for (const q of lesson.questions) {
    const ans = lp?.quizAnswers?.[q.id];
    if (ans) {
      questionsAttempted++;
      if (ans.correct) questionsCorrect++;
    }
  }

  let problemsPassed = 0;
  let problemsAttempted = 0;
  for (const p of lesson.problems) {
    const prob = lp?.solvedProblems?.[p.id];
    if (prob) {
      if (prob.attempts > 0) problemsAttempted++;
      if (prob.passed) problemsPassed++;
    }
  }

  if (lesson.kind === 'home') {
    return {
      status: read ? 'mastered' : 'not-started',
      read,
      bookmarked,
      questionsCorrect: 0,
      questionsTotal: 0,
      problemsPassed: 0,
      problemsTotal: 0,
      percent: read ? 100 : 0,
    };
  }

  const readUnit = lesson.kind === 'standard' ? 1 : 0;
  const totalUnits = readUnit + questionsTotal + problemsTotal;
  const doneUnits = (read && readUnit ? 1 : 0) + questionsCorrect + problemsPassed;
  const percent = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

  const isMastered =
    (lesson.kind === 'challenge' || read) &&
    questionsCorrect === questionsTotal &&
    problemsPassed === problemsTotal;

  const hasActivity =
    read ||
    questionsAttempted > 0 ||
    problemsAttempted > 0 ||
    questionsCorrect > 0 ||
    problemsPassed > 0;

  const status: MasteryStatus = isMastered
    ? 'mastered'
    : hasActivity
      ? 'in-progress'
      : 'not-started';

  return {
    status,
    read,
    bookmarked,
    questionsCorrect,
    questionsTotal,
    problemsPassed,
    problemsTotal,
    percent,
  };
}

export function getDisplayStreak(streak: ProgressState['streak']): number {
  if (!streak.lastActiveDate) return 0;
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();
  if (streak.lastActiveDate === today || streak.lastActiveDate === yesterday) {
    return streak.current;
  }
  return 0;
}

interface ProgressContextValue {
  state: ProgressState;
  setLastLessonId: (lessonId: string) => void;
  toggleTheme: () => void;
  setLessonRead: (lessonId: string, read: boolean) => void;
  toggleBookmark: (lessonId: string) => void;
  setLessonNote: (lessonId: string, note: string) => void;
  recordQuizAnswer: (
    lessonId: string,
    questionId: string,
    answer: string | number,
    correct: boolean
  ) => void;
  resetLessonQuiz: (lessonId: string) => void;
  recordProblemAttempt: (
    lessonId: string,
    problemId: string,
    passed: boolean
  ) => void;
  saveDraft: (problemId: string, code: string) => void;
  clearDraft: (problemId: string) => void;
  getLessonProgress: (lessonId: string) => LessonProgress;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<ProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const setLastLessonId = useCallback((lessonId: string) => {
    setState((prev) =>
      prev.lastLessonId === lessonId ? prev : { ...prev, lastLessonId: lessonId }
    );
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setLessonRead = useCallback((lessonId: string, read: boolean) => {
    setState((prev) => {
      const current = prev.lessons[lessonId] ?? createEmptyLessonProgress();
      return {
        ...prev,
        streak: read ? bumpStreak(prev.streak) : prev.streak,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...current,
            read,
          },
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setState((prev) => {
      const current = prev.lessons[lessonId] ?? createEmptyLessonProgress();
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...current,
            bookmarked: !current.bookmarked,
          },
        },
      };
    });
  }, []);

  const setLessonNote = useCallback((lessonId: string, note: string) => {
    setState((prev) => {
      const current = prev.lessons[lessonId] ?? createEmptyLessonProgress();
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...current,
            note,
          },
        },
      };
    });
  }, []);

  const recordQuizAnswer = useCallback(
    (
      lessonId: string,
      questionId: string,
      answer: string | number,
      correct: boolean
    ) => {
      setState((prev) => {
        const current = prev.lessons[lessonId] ?? createEmptyLessonProgress();
        return {
          ...prev,
          streak: correct ? bumpStreak(prev.streak) : prev.streak,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...current,
              read: true,
              quizAnswers: {
                ...current.quizAnswers,
                [questionId]: { answer, correct },
              },
            },
          },
        };
      });
    },
    []
  );

  const resetLessonQuiz = useCallback((lessonId: string) => {
    setState((prev) => {
      const current = prev.lessons[lessonId];
      if (!current) return prev;
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...current,
            quizAnswers: {},
          },
        },
      };
    });
  }, []);

  const recordProblemAttempt = useCallback(
    (lessonId: string, problemId: string, passed: boolean) => {
      setState((prev) => {
        const current = prev.lessons[lessonId] ?? createEmptyLessonProgress();
        const prevProb = current.solvedProblems[problemId] ?? {
          passed: false,
          attempts: 0,
        };
        const nowPassed = prevProb.passed || passed;
        return {
          ...prev,
          streak: passed ? bumpStreak(prev.streak) : prev.streak,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...current,
              read: true,
              solvedProblems: {
                ...current.solvedProblems,
                [problemId]: {
                  passed: nowPassed,
                  passedAt:
                    passed && !prevProb.passedAt
                      ? new Date().toISOString()
                      : prevProb.passedAt,
                  attempts: prevProb.attempts + 1,
                },
              },
            },
          },
        };
      });
    },
    []
  );

  const saveDraft = useCallback((problemId: string, code: string) => {
    setState((prev) => {
      if (prev.drafts[problemId] === code) return prev;
      return {
        ...prev,
        drafts: {
          ...prev.drafts,
          [problemId]: code,
        },
      };
    });
  }, []);

  const clearDraft = useCallback((problemId: string) => {
    setState((prev) => {
      if (!(problemId in prev.drafts)) return prev;
      const nextDrafts = { ...prev.drafts };
      delete nextDrafts[problemId];
      return {
        ...prev,
        drafts: nextDrafts,
      };
    });
  }, []);

  const getLessonProgress = useCallback(
    (lessonId: string): LessonProgress => {
      return state.lessons[lessonId] ?? createEmptyLessonProgress();
    },
    [state.lessons]
  );

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'c-bridge',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  }, [state]);

  const importProgressJson = useCallback((raw: string) => {
    try {
      const parsed = JSON.parse(raw) as {
        app?: string;
        data?: Partial<ProgressState>;
      } & Partial<ProgressState>;
      const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (
        !payload ||
        typeof payload !== 'object' ||
        (!payload.lessons && !payload.drafts && !payload.lastLessonId)
      ) {
        return {
          ok: false,
          error: 'This file does not look like a valid C-Bridge progress backup.',
        };
      }

      setState((prev) => ({
        version: 1,
        lastLessonId:
          typeof payload.lastLessonId === 'string'
            ? payload.lastLessonId
            : prev.lastLessonId,
        theme:
          payload.theme === 'dark' || payload.theme === 'light'
            ? payload.theme
            : prev.theme,
        streak: {
          current:
            typeof payload.streak?.current === 'number'
              ? payload.streak.current
              : 0,
          longest:
            typeof payload.streak?.longest === 'number'
              ? payload.streak.longest
              : 0,
          lastActiveDate:
            typeof payload.streak?.lastActiveDate === 'string'
              ? payload.streak.lastActiveDate
              : null,
        },
        lessons:
          payload.lessons && typeof payload.lessons === 'object'
            ? payload.lessons
            : {},
        drafts:
          payload.drafts && typeof payload.drafts === 'object'
            ? payload.drafts
            : {},
      }));
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Could not parse JSON file. Please select a valid backup `.json` file.',
      };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultState(),
      theme: prev.theme,
    }));
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      setLastLessonId,
      toggleTheme,
      setLessonRead,
      toggleBookmark,
      setLessonNote,
      recordQuizAnswer,
      resetLessonQuiz,
      recordProblemAttempt,
      saveDraft,
      clearDraft,
      getLessonProgress,
      exportProgressJson,
      importProgressJson,
      resetAllProgress,
    }),
    [
      state,
      setLastLessonId,
      toggleTheme,
      setLessonRead,
      toggleBookmark,
      setLessonNote,
      recordQuizAnswer,
      resetLessonQuiz,
      recordProblemAttempt,
      saveDraft,
      clearDraft,
      getLessonProgress,
      exportProgressJson,
      importProgressJson,
      resetAllProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
