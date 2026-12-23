import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileCode2,
  Flame,
  Play,
  Sparkles,
  Terminal,
  Trophy,
} from 'lucide-react';
import type { Lesson } from '../types/curriculum';
import { computeLessonMastery, useProgress } from '../store/progressStore';
import { RichText } from '../utils/richText';
import { CodeBlock } from './CodeBlock';
import type { TryItPayload } from './TryItDrawer';

interface HomeDashboardProps {
  lessons: Lesson[];
  resumeLesson: Lesson;
  stats: {
    overallPercent: number;
    masteredCount: number;
    totalLessons: number;
    solvedProblems: number;
    totalProblems: number;
    correctQuestions: number;
    totalQuestions: number;
    streak: number;
  };
  onSelectLesson: (id: string) => void;
  onTryIt: (payload: TryItPayload) => void;
}

const FIRST_C_SNIPPET = `#include <stdio.h>

int main() {
    int score = 95;
    printf("Welcome to C-Bridge!\\n");
    printf("Your first C variable score = %d\\n", score);
    return 0;
}`;

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  lessons,
  resumeLesson,
  stats,
  onSelectLesson,
  onTryIt,
}) => {
  const { state, setLessonRead } = useProgress();
  const tutorialLessons = lessons.filter((l) => l.section === 'c-tutorial');
  const pointerLessons = lessons.filter((l) => l.section === 'c-pointers');
  const functionLessons = lessons.filter((l) => l.section === 'c-functions');

  return (
    <div className="space-y-8">
      {/* Hero + Continue Learning Card */}
      <section className="relative overflow-hidden rounded-3xl border border-rose-200/90 bg-gradient-to-br from-rose-50 via-white to-violet-50/90 p-6 shadow-sm dark:border-plum-800 dark:from-[#281a2c] dark:via-[#1e1726] dark:to-[#241930] sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/90 px-3 py-1 text-xs font-bold text-rose-700 shadow-2xs dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lessons.length} Guided Lessons • Built for Pseudocode Thinkers</span>
            </span>
            <h1 className="font-display text-3xl font-bold tracking-tight text-rose-950 dark:text-rose-50 sm:text-4xl">
              Turn Your Pseudocode Logic Into Real C Code.
            </h1>
            <p className="text-sm leading-relaxed text-rose-900/80 dark:text-rose-200/80 sm:text-base">
              You already understand loops, conditions, and step-by-step problem solving.
              C-Bridge skips textbook fluff and focuses on what’s new in C: strict types,
              semicolons, format specifiers, pointers, and hands-on practice after every single lesson.
            </p>
          </div>

          {/* Resume Card */}
          <div className="w-full max-w-sm shrink-0 rounded-3xl border border-rose-200/90 bg-white/95 p-5 shadow-md dark:border-plum-700 dark:bg-plum-900/95">
            <div className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Continue Where You Left Off
            </div>
            <div className="mt-1.5 text-lg font-extrabold text-rose-950 dark:text-rose-50">
              {resumeLesson.title}
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-rose-900/75 dark:text-rose-200/75">
              <RichText text={resumeLesson.subtitle} />
            </p>
            <button
              type="button"
              onClick={() => {
                setLessonRead('c-home', true);
                onSelectLesson(resumeLesson.id);
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:from-rose-700 hover:to-pink-700 cursor-pointer"
            >
              <span>
                {resumeLesson.id === 'c-intro'
                  ? 'Start Learning C'
                  : 'Resume Lesson'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Stat Cards */}
      <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard
          label="Overall Progress"
          value={`${stats.overallPercent}%`}
          sub={`${stats.correctQuestions}/${stats.totalQuestions} quiz questions`}
          accent="rose"
          icon={<Sparkles className="h-4.5 w-4.5" />}
        />
        <StatCard
          label="Lessons Mastered"
          value={`${stats.masteredCount}/${stats.totalLessons}`}
          sub="Read + Quiz + Problems"
          accent="violet"
          icon={<Trophy className="h-4.5 w-4.5" />}
        />
        <StatCard
          label="Coding Problems"
          value={`${stats.solvedProblems}/${stats.totalProblems}`}
          sub="Verified by local GCC"
          accent="emerald"
          icon={<Code2 className="h-4.5 w-4.5" />}
        />
        <StatCard
          label="Practice Streak"
          value={`${stats.streak} ${stats.streak === 1 ? 'Day' : 'Days'}`}
          sub="Keep practicing daily!"
          accent="amber"
          icon={<Flame className="h-4.5 w-4.5" />}
        />
      </section>

      {/* How C Runs Pipeline */}
      <section className="rounded-3xl border border-rose-200/80 bg-white p-6 shadow-xs dark:border-plum-800 dark:bg-plum-900">
        <h2 className="text-lg font-extrabold text-rose-950 dark:text-rose-50">
          How a C Program Actually Runs (In 10 Seconds)
        </h2>
        <p className="mt-1 text-sm text-rose-900/75 dark:text-rose-200/75">
          Unlike pseudocode on paper, C is a <strong>compiled</strong> language. A program called <strong>GCC</strong> translates your text into super-fast machine code before it runs.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
          {[
            {
              step: '1. Write Source',
              icon: <FileCode2 className="h-4.5 w-4.5" />,
              desc: 'Save clean C code in a `.c` file (like `main.c`).',
            },
            {
              step: '2. Compile (GCC)',
              icon: <Cpu className="h-4.5 w-4.5" />,
              desc: 'GCC checks syntax & types. Any typo stops right here with an error!',
            },
            {
              step: '3. Executable Binary',
              icon: <Play className="h-4.5 w-4.5" />,
              desc: 'If zero errors, GCC builds a native binary your CPU runs directly.',
            },
            {
              step: '4. Live Output',
              icon: <Terminal className="h-4.5 w-4.5" />,
              desc: 'Your program reads `stdin`, computes, and prints `stdout`.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-rose-100 bg-blush-50/80 p-4 dark:border-plum-800 dark:bg-plum-850"
            >
              <div className="mb-2 flex items-center gap-2 text-rose-600 dark:text-rose-400">
                {item.icon}
                <span className="text-xs font-bold uppercase tracking-wider">
                  {item.step}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-rose-950/85 dark:text-rose-100/85">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <CodeBlock
            title="Quick Taste — Your First Runnable C Program"
            code={FIRST_C_SNIPPET}
            onTryIt={() =>
              onTryIt({
                title: 'Quick Taste — First C Program',
                code: FIRST_C_SNIPPET,
              })
            }
          />
        </div>
      </section>

      {/* Complete 34-Lesson Interactive Roadmap */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-extrabold text-rose-950 dark:text-rose-50">
            Your Complete C-Bridge Roadmap ({lessons.length} Lessons)
          </h2>
          <p className="mt-1 text-sm text-rose-900/75 dark:text-rose-200/75">
            Master every lesson by reading the concise notes, acing the Problem Questions, and passing the hands-on GCC Coding Problems.
          </p>
        </div>

        <RoadmapSection
          title="Section 1: C Tutorial"
          subtitle={`${tutorialLessons.length} pages — From first printf() through loops, arrays, strings, input, and memory addresses`}
          lessons={tutorialLessons}
          state={state}
          onSelectLesson={onSelectLesson}
        />

        <RoadmapSection
          title="Section 2: C Pointers"
          subtitle={`${pointerLessons.length} pages — Deep pointer mastery with interactive visualizers: arrays, strings, functions, and challenge`}
          lessons={pointerLessons}
          state={state}
          onSelectLesson={onSelectLesson}
        />

        <RoadmapSection
          title="Section 3: C Functions"
          subtitle={`${functionLessons.length} pages — Reusable functions, pass by reference, scope, recursion, and function pointers`}
          lessons={functionLessons}
          state={state}
          onSelectLesson={onSelectLesson}
        />
      </section>
    </div>
  );
};

const StatCard: React.FC<{
  label: string;
  value: string;
  sub: string;
  accent: 'rose' | 'violet' | 'emerald' | 'amber';
  icon: React.ReactNode;
}> = ({ label, value, sub, accent, icon }) => {
  const styles = {
    rose: 'border-rose-200/80 bg-rose-50/70 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-300',
    violet:
      'border-violet-200/80 bg-violet-50/70 text-violet-700 dark:border-violet-900/50 dark:bg-violet-950/25 dark:text-violet-300',
    emerald:
      'border-emerald-200/80 bg-emerald-50/70 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-300',
    amber:
      'border-amber-200/80 bg-amber-50/70 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-300',
  }[accent];

  return (
    <div className={`rounded-3xl border p-4 shadow-2xs ${styles}`}>
      <div className="flex items-center justify-between text-xs font-semibold opacity-85">
        <span>{label}</span>
        {icon}
      </div>
      <div className="mt-2 text-2xl font-extrabold tracking-tight">{value}</div>
      <div className="mt-0.5 text-[11px] opacity-75">{sub}</div>
    </div>
  );
};

const RoadmapSection: React.FC<{
  title: string;
  subtitle: string;
  lessons: Lesson[];
  state: ReturnType<typeof useProgress>['state'];
  onSelectLesson: (id: string) => void;
}> = ({ title, subtitle, lessons, state, onSelectLesson }) => (
  <div className="rounded-3xl border border-rose-200/80 bg-white p-5 shadow-xs dark:border-plum-800 dark:bg-plum-900 sm:p-6">
    <div className="mb-4">
      <h3 className="text-base font-extrabold text-rose-950 dark:text-rose-50">
        {title}
      </h3>
      <p className="text-xs text-rose-800/70 dark:text-rose-200/70">{subtitle}</p>
    </div>

    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
      {lessons.map((lesson, idx) => {
        const m = computeLessonMastery(lesson, state);
        return (
          <button
            key={lesson.id}
            type="button"
            onClick={() => onSelectLesson(lesson.id)}
            className={`group flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition cursor-pointer ${
              m.status === 'mastered'
                ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-300 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                : m.status === 'in-progress'
                  ? 'border-rose-300/80 bg-rose-50/50 hover:border-rose-400 dark:border-rose-800/60 dark:bg-rose-950/20'
                  : 'border-rose-100 bg-blush-50/40 hover:border-rose-300 hover:bg-rose-50/60 dark:border-plum-800 dark:bg-plum-850/60 dark:hover:border-rose-700/60'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold text-rose-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {lesson.group && (
                  <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                    {lesson.group}
                  </span>
                )}
              </div>
              <div className="truncate text-sm font-bold text-rose-950 group-hover:text-rose-700 dark:text-rose-50 dark:group-hover:text-rose-300">
                {lesson.title}
              </div>
              {lesson.kind !== 'home' && (
                <div className="mt-0.5 text-[11px] text-rose-800/70 dark:text-rose-200/70">
                  {m.questionsCorrect}/{m.questionsTotal} Qs • {m.problemsPassed}/
                  {m.problemsTotal} Code
                </div>
              )}
            </div>
            {m.status === 'mastered' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : m.status === 'in-progress' ? (
              <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                {m.percent}%
              </span>
            ) : (
              <ArrowRight className="h-4 w-4 shrink-0 text-rose-300 transition group-hover:translate-x-0.5 group-hover:text-rose-500 dark:text-plum-700" />
            )}
          </button>
        );
      })}
    </div>
  </div>
);
