import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GitCompareArrows,
  Lightbulb,
  NotebookPen,
  Pin,
  Play,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { CalloutVariant, Lesson } from '../types/curriculum';
import { computeLessonMastery, useProgress } from '../store/progressStore';
import { RichText } from '../utils/richText';
import { PseudocodeBridge } from './PseudocodeBridge';
import { CodeBlock } from './CodeBlock';
import { LessonErrorCallout } from './CompilerErrorBox';
import { MemoryVisualizer } from './MemoryVisualizer';
import { QuizSection } from './QuizSection';
import { CodingProblemPanel } from './CodingProblemPanel';
import type { TryItPayload } from './TryItDrawer';

interface LessonViewProps {
  lesson: Lesson;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
  onSelectLesson: (id: string) => void;
  onTryIt: (payload: TryItPayload) => void;
  gccAvailable: boolean;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  prevLesson,
  nextLesson,
  onSelectLesson,
  onTryIt,
  gccAvailable,
}) => {
  const {
    state,
    getLessonProgress,
    setLessonRead,
    toggleBookmark,
    setLessonNote,
  } = useProgress();
  const lp = getLessonProgress(lesson.id);
  const mastery = computeLessonMastery(lesson, state);
  const [notesOpen, setNotesOpen] = useState(false);
  const [pseudoOpen, setPseudoOpen] = useState(false);

  useEffect(() => {
    setNotesOpen(Boolean(lp.note.trim()));
    setPseudoOpen(false);
  }, [lesson.id]);

  const masteryBadge =
    mastery.status === 'mastered'
      ? {
          label: 'Mastered',
          className:
            'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200',
        }
      : mastery.status === 'in-progress'
        ? {
            label: `In Progress (${mastery.percent}%)`,
            className:
              'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200',
          }
        : {
            label: 'Not Started',
            className:
              'border-rose-200 bg-white text-rose-700/80 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-200/70',
          };

  const handleGoNext = () => {
    if (!nextLesson) return;
    if (!lp.read) {
      setLessonRead(lesson.id, true);
    }
    onSelectLesson(nextLesson.id);
  };

  return (
    <article className="space-y-7 pb-12">
      {/* 1. HEADER & NAVIGATION */}
      <header className="rounded-3xl border border-rose-200/90 bg-gradient-to-br from-rose-50/90 via-white to-violet-50/70 p-5 shadow-xs dark:border-plum-800 dark:from-[#261a2b] dark:via-plum-900 dark:to-[#21182c] sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 uppercase tracking-wider text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              {lesson.section === 'c-tutorial'
                ? 'C Tutorial'
                : lesson.section === 'c-pointers'
                  ? 'C Pointers'
                  : 'C Functions'}
            </span>
            {lesson.group && (
              <span className="rounded-lg bg-violet-100 px-2.5 py-0.5 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
                {lesson.group}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${masteryBadge.className}`}
            >
              {mastery.status === 'mastered' && (
                <Sparkles className="h-3 w-3" />
              )}
              <span>{masteryBadge.label}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {lesson.pseudocodeBridge && (
              <button
                type="button"
                onClick={() => {
                  const next = !pseudoOpen;
                  setPseudoOpen(next);
                  if (next) {
                    requestAnimationFrame(() => {
                      document
                        .getElementById('pseudocode-bridge')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    });
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  pseudoOpen
                    ? 'border-violet-400 bg-violet-100 text-violet-900 dark:border-violet-600 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-violet-200 bg-white text-violet-800 hover:bg-violet-50 dark:border-plum-700 dark:bg-plum-850 dark:text-violet-200'
                }`}
              >
                <GitCompareArrows className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                <span>{pseudoOpen ? 'Hide Pseudocode' : 'Pseudocode'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleBookmark(lesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                lp.bookmarked
                  ? 'border-rose-400 bg-rose-100 text-rose-900 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-200'
                  : 'border-rose-200 bg-white text-rose-800 hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-850 dark:text-rose-200'
              }`}
            >
              {lp.bookmarked ? (
                <BookMarked className="h-3.5 w-3.5 fill-current text-rose-600 dark:text-rose-400" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" />
              )}
              <span>{lp.bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-800 transition hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-850 dark:text-rose-200 cursor-pointer"
            >
              <NotebookPen className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
              <span>Notes</span>
              {notesOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3">
          {lesson.kind === 'challenge' && (
            <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-white shadow-sm">
              <Trophy className="h-5 w-5" />
            </span>
          )}
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-rose-950 dark:text-rose-50 sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-rose-900/80 dark:text-rose-200/80">
              <RichText text={lesson.subtitle} />
            </p>
          </div>
        </div>

        {/* Collapsible Personal Notes Scratchpad */}
        {notesOpen && (
          <div className="mt-4 rounded-2xl border border-violet-200/80 bg-white/90 p-3.5 dark:border-violet-800/50 dark:bg-plum-950/70">
            <label className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <span>Personal Study Notes (auto-saved)</span>
              <span className="font-normal opacity-75">Included in JSON backup</span>
            </label>
            <textarea
              value={lp.note}
              onChange={(e) => setLessonNote(lesson.id, e.target.value)}
              rows={3}
              placeholder="Jot down takeaways, reminders, or syntax tricks for this lesson..."
              className="w-full rounded-xl border border-violet-200/80 bg-violet-50/40 px-3 py-2 text-xs leading-relaxed text-rose-950 focus:border-violet-400 focus:outline-none dark:border-plum-700 dark:bg-plum-900 dark:text-rose-50"
            />
          </div>
        )}

        {/* Top Prev / Next Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rose-200/70 pt-4 dark:border-plum-800">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-850 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous: {prevLesson.shortTitle ?? prevLesson.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextLesson && (
            <button
              type="button"
              onClick={handleGoNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 cursor-pointer"
            >
              <span>Next: {nextLesson.shortTitle ?? nextLesson.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* 2. W3SCHOOLS-INSPIRED EXPLANATION SECTIONS */}
      {lesson.explanations.length > 0 && (
        <div className="divide-y divide-rose-100/90 overflow-hidden rounded-3xl border border-rose-200/85 bg-white shadow-2xs dark:divide-plum-800 dark:border-plum-800 dark:bg-plum-900">
          {lesson.explanations.map((block, idx) => (
            <section key={idx} className="p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-5 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-rose-500 to-pink-500"
                  aria-hidden="true"
                />
                <h2 className="font-display text-xl font-bold tracking-tight text-rose-950 dark:text-rose-50">
                  {block.heading}
                </h2>
              </div>

              {block.paragraphs && (
                <div className="mt-3 space-y-2.5 text-[15px] leading-7 text-rose-950/85 dark:text-rose-100/85">
                  {block.paragraphs.map((p, pi) => (
                    <p key={pi}>
                      <RichText text={p} />
                    </p>
                  ))}
                </div>
              )}

              {/* W3Schools-Style Syntax Blueprint Box */}
              {block.syntax && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-rose-200/90 border-l-4 border-l-rose-500 bg-gradient-to-r from-blush-50/95 via-white to-rose-50/40 dark:border-plum-700 dark:border-l-rose-400 dark:from-[#261a2b] dark:via-plum-900 dark:to-plum-900">
                  <div className="flex items-center justify-between border-b border-rose-100 px-4 py-2 dark:border-plum-800">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                      {block.syntax.label || 'Syntax'}
                    </span>
                  </div>
                  <pre className="overflow-x-auto bg-[#231928] px-4 py-3 font-mono text-[13.5px] leading-relaxed text-rose-50">
                    <code>{block.syntax.code}</code>
                  </pre>
                  {block.syntax.notes && block.syntax.notes.length > 0 && (
                    <ul className="space-y-1.5 px-4 py-3 text-[13.5px] leading-relaxed text-rose-950/85 dark:text-rose-100/85">
                      {block.syntax.notes.map((n, ni) => (
                        <li key={ni} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                          <span>
                            <RichText text={n} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {block.bullets && block.bullets.length > 0 && (
                <ul className="mt-3.5 space-y-2 pl-5 text-[14.5px] leading-relaxed text-rose-950/85 dark:text-rose-100/85 list-disc marker:text-rose-500">
                  {block.bullets.map((b, bi) => (
                    <li key={bi}>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              )}

              {block.table && (
                <div className="mt-4 overflow-x-auto rounded-2xl border border-rose-200/80 dark:border-plum-800">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-rose-50/90 text-[11px] font-bold uppercase tracking-wider text-rose-800 dark:bg-plum-800/80 dark:text-rose-200">
                      <tr>
                        {block.table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rose-100 dark:divide-plum-800">
                      {block.table.rows.map((row, ri) => (
                        <tr
                          key={ri}
                          className="bg-white transition hover:bg-blush-50/70 dark:bg-plum-900 dark:hover:bg-plum-850"
                        >
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className="px-4 py-2.5 text-rose-950/85 dark:text-rose-100/85"
                            >
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {block.codeSnippet && (
                <div className="mt-4">
                  <CodeBlock
                    title={block.codeSnippet.label}
                    code={block.codeSnippet.code}
                    compact
                  />
                </div>
              )}

              {block.callout && (
                <StyledCallout
                  variant={block.callout.variant}
                  title={block.callout.title}
                  text={block.callout.text}
                />
              )}

              {block.tip && !block.callout && (
                <StyledCallout variant="note" text={block.tip} />
              )}
            </section>
          ))}
        </div>
      )}

      {/* 3. PSEUDOCODE → C BRIDGE CARD (ON-DEMAND TOGGLE) */}
      {lesson.pseudocodeBridge && (
        <PseudocodeBridge
          bridge={lesson.pseudocodeBridge}
          open={pseudoOpen}
          onToggle={() => setPseudoOpen((v) => !v)}
        />
      )}

      {/* 4. INTERACTIVE "TRY IT YOURSELF" EXAMPLES */}
      {lesson.examples.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Play className="h-5 w-5 fill-emerald-600 text-emerald-600 dark:fill-emerald-400 dark:text-emerald-400" />
            <h2 className="text-xl font-extrabold tracking-tight text-rose-950 dark:text-rose-50">
              Try it Yourself Examples
            </h2>
          </div>

          <div className="space-y-4">
            {lesson.examples.map((ex) => (
              <div
                key={ex.id}
                className="rounded-3xl border border-rose-200/80 bg-white p-4 shadow-2xs dark:border-plum-800 dark:bg-plum-900 sm:p-5"
              >
                {ex.description && (
                  <p className="mb-3 text-sm text-rose-900/85 dark:text-rose-200/85">
                    <RichText text={ex.description} />
                  </p>
                )}
                <CodeBlock
                  title={ex.title}
                  code={ex.code}
                  onTryIt={() =>
                    onTryIt({
                      title: ex.title,
                      code: ex.code,
                      defaultStdin: ex.defaultStdin,
                    })
                  }
                />
                {ex.expectedOutput && (
                  <div className="mt-3 rounded-2xl border border-rose-100 bg-blush-50/70 px-3.5 py-2.5 dark:border-plum-800 dark:bg-plum-950/70">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700/75 dark:text-rose-300/75">
                      Expected Output
                    </div>
                    <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-rose-950 dark:text-rose-100">
                      {ex.expectedOutput}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. COMMON MISTAKE / COMPILER ERROR CALLOUT */}
      {lesson.errorCallout && (
        <LessonErrorCallout
          callout={lesson.errorCallout}
          onTryFix={(buggyCode, title) => onTryIt({ title, code: buggyCode })}
        />
      )}

      {/* 6. VISUAL AID (FOR MEMORY / FLOW-HEAVY TOPICS) */}
      {lesson.visualizer && <MemoryVisualizer type={lesson.visualizer} />}

      {/* Mark Reading Completed Bar */}
      {lesson.kind === 'standard' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/80 bg-rose-50/60 px-4 py-3 dark:border-plum-800 dark:bg-plum-900/70">
          <div className="text-xs text-rose-900/85 dark:text-rose-200/85">
            {lp.read ? (
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                Reading complete! Now lock it in with Practice Part A & Part B below.
              </span>
            ) : (
              <span>
                Finished reading the lesson notes? Mark it read (or start practicing below to auto-mark it).
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setLessonRead(lesson.id, !lp.read)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              lp.read
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-rose-300 bg-white text-rose-900 hover:bg-rose-100 dark:border-plum-700 dark:bg-plum-850 dark:text-rose-100'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{lp.read ? 'Marked as Read' : 'Mark Lesson Read'}</span>
          </button>
        </div>
      )}

      {/* 7. PRACTICE PART A — PROBLEM QUESTIONS */}
      <QuizSection lessonId={lesson.id} questions={lesson.questions} />

      {/* 8. PRACTICE PART B — PROBLEM SOLVING */}
      <CodingProblemPanel
        lessonId={lesson.id}
        problems={lesson.problems}
        gccAvailable={gccAvailable}
      />

      {/* Bottom Prev / Next Navigation */}
      <footer className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-rose-200/80 bg-white p-5 shadow-xs dark:border-plum-800 dark:bg-plum-900">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-blush-50 px-4 py-2.5 text-sm font-semibold text-rose-900 transition hover:bg-rose-100 dark:border-plum-700 dark:bg-plum-850 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevLesson.shortTitle ?? prevLesson.title}</span>
          </button>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <button
            type="button"
            onClick={handleGoNext}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:from-rose-700 hover:to-pink-700 cursor-pointer"
          >
            <span>Next: {nextLesson.shortTitle ?? nextLesson.title}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
            <Trophy className="h-4 w-4" />
            <span>You reached the final C-Bridge lesson!</span>
          </div>
        )}
      </footer>
    </article>
  );
};

const CALLOUT_STYLES: Record<
  CalloutVariant,
  {
    wrapper: string;
    badge: string;
    defaultTitle: string;
    icon: React.ReactNode;
  }
> = {
  important: {
    wrapper:
      'border-rose-200 border-l-rose-500 bg-gradient-to-r from-rose-50/95 via-pink-50/60 to-white text-rose-950 dark:border-rose-900/50 dark:border-l-rose-400 dark:from-rose-950/45 dark:via-[#281725] dark:to-plum-900 dark:text-rose-100',
    badge:
      'bg-rose-600 text-white dark:bg-rose-500',
    defaultTitle: 'Important',
    icon: <Pin className="h-3.5 w-3.5" />,
  },
  remember: {
    wrapper:
      'border-violet-200 border-l-violet-500 bg-gradient-to-r from-violet-50/95 via-fuchsia-50/45 to-white text-violet-950 dark:border-violet-900/50 dark:border-l-violet-400 dark:from-violet-950/45 dark:via-[#23192f] dark:to-plum-900 dark:text-violet-100',
    badge:
      'bg-violet-600 text-white dark:bg-violet-500',
    defaultTitle: 'Key Rule',
    icon: <Star className="h-3.5 w-3.5" />,
  },
  warning: {
    wrapper:
      'border-amber-200 border-l-amber-500 bg-gradient-to-r from-amber-50/95 via-orange-50/45 to-white text-amber-950 dark:border-amber-900/50 dark:border-l-amber-400 dark:from-amber-950/40 dark:via-[#291f17] dark:to-plum-900 dark:text-amber-100',
    badge:
      'bg-amber-600 text-white dark:bg-amber-500',
    defaultTitle: 'Watch Out',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  note: {
    wrapper:
      'border-emerald-200 border-l-emerald-500 bg-gradient-to-r from-emerald-50/95 via-teal-50/40 to-white text-emerald-950 dark:border-emerald-900/50 dark:border-l-emerald-400 dark:from-emerald-950/35 dark:via-[#162523] dark:to-plum-900 dark:text-emerald-100',
    badge:
      'bg-emerald-600 text-white dark:bg-emerald-500',
    defaultTitle: 'Good to Know',
    icon: <Lightbulb className="h-3.5 w-3.5" />,
  },
};

const StyledCallout: React.FC<{
  variant: CalloutVariant;
  title?: string;
  text: string;
}> = ({ variant, title, text }) => {
  const s = CALLOUT_STYLES[variant];
  return (
    <div
      className={`mt-4 rounded-2xl border border-l-4 px-4 py-3.5 shadow-2xs ${s.wrapper}`}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider shadow-2xs ${s.badge}`}
        >
          {s.icon}
          <span>{title || s.defaultTitle}</span>
        </span>
      </div>
      <p className="text-[13.5px] leading-relaxed">
        <RichText text={text} />
      </p>
    </div>
  );
};
