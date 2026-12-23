import React, { useState } from 'react';
import {
  Bug,
  CheckCircle2,
  Eye,
  HelpCircle,
  PenLine,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { QuestionKind, QuizQuestion } from '../types/curriculum';
import { useProgress } from '../store/progressStore';
import { RichText } from '../utils/richText';

interface QuizSectionProps {
  lessonId: string;
  questions: QuizQuestion[];
}

const KIND_META: Record<
  QuestionKind,
  { label: string; icon: React.ReactNode; badgeClass: string }
> = {
  'trace-output': {
    label: 'Trace the Output',
    icon: <Eye className="h-3.5 w-3.5" />,
    badgeClass:
      'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200',
  },
  'spot-bug': {
    label: 'Spot the Bug',
    icon: <Bug className="h-3.5 w-3.5" />,
    badgeClass:
      'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
  },
  'fill-blank': {
    label: 'Fill in the Blank',
    icon: <PenLine className="h-3.5 w-3.5" />,
    badgeClass:
      'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200',
  },
};

function normalizeAnswer(val: string): string {
  return val.trim().replace(/\s+/g, ' ');
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  lessonId,
  questions,
}) => {
  const { getLessonProgress, recordQuizAnswer, resetLessonQuiz } = useProgress();
  const lp = getLessonProgress(lessonId);
  const [textInputs, setTextInputs] = useState<Record<string, string>>({});

  if (questions.length === 0) return null;

  const correctCount = questions.filter((q) => lp.quizAnswers[q.id]?.correct).length;
  const answeredCount = questions.filter((q) => q.id in lp.quizAnswers).length;

  const handleMcqSelect = (q: QuizQuestion, optIdx: number) => {
    const isCorrect = optIdx === q.correctIndex;
    recordQuizAnswer(lessonId, q.id, optIdx, isCorrect);
  };

  const handleTextSubmit = (q: QuizQuestion) => {
    const typed = textInputs[q.id] ?? '';
    if (!typed.trim()) return;
    const norm = normalizeAnswer(typed);
    const accepted = (q.acceptedAnswers ?? []).map(normalizeAnswer);
    const isCorrect = accepted.includes(norm);
    recordQuizAnswer(lessonId, q.id, typed.trim(), isCorrect);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-sm">
            <HelpCircle className="h-5 w-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Practice Part A
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-rose-950 dark:text-rose-50">
              Problem Questions
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              correctCount === questions.length
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'bg-rose-100 text-rose-800 dark:bg-plum-800 dark:text-rose-200'
            }`}
          >
            Score: {correctCount} / {questions.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                resetLessonQuiz(lessonId);
                setTextInputs({});
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-200 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const meta = KIND_META[q.kind];
          const saved = lp.quizAnswers[q.id];
          const textVal =
            textInputs[q.id] ?? (typeof saved?.answer === 'string' ? saved.answer : '');

          return (
            <div
              key={q.id}
              className={`rounded-3xl border bg-white p-5 shadow-xs transition dark:bg-plum-900 ${
                saved?.correct
                  ? 'border-emerald-300/90 dark:border-emerald-800/60'
                  : saved
                    ? 'border-red-300/80 dark:border-red-900/60'
                    : 'border-rose-200/80 dark:border-plum-800'
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-800 dark:bg-plum-800 dark:text-rose-200">
                    {idx + 1}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                  >
                    {meta.icon}
                    <span>{meta.label}</span>
                  </span>
                </div>
                {saved && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      saved.correct
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {saved.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        <span>Not quite — try again</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium leading-relaxed text-rose-950 dark:text-rose-50">
                <RichText text={q.prompt} />
              </p>

              {q.code && (
                <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#221927] px-4 py-3 font-mono text-xs leading-relaxed text-rose-50">
                  <code>{q.code}</code>
                </pre>
              )}

              {q.inputMode === 'mcq' && q.options && (
                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = saved?.answer === optIdx;
                    const isRightPick = isPicked && saved.correct;
                    const isWrongPick = isPicked && !saved.correct;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleMcqSelect(q, optIdx)}
                        className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                          isRightPick
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100'
                            : isWrongPick
                              ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-500 dark:bg-red-950/40 dark:text-red-100'
                              : 'border-rose-200/80 bg-blush-50/60 text-rose-950 hover:border-rose-400 hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-850 dark:text-rose-100 dark:hover:border-rose-500/60'
                        }`}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current/25 font-mono text-[10px] font-bold">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-relaxed">
                          <RichText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.inputMode === 'text' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleTextSubmit(q);
                  }}
                  className="mt-3.5 flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={textVal}
                    onChange={(e) =>
                      setTextInputs((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    placeholder={q.placeholder || 'Type exact C syntax...'}
                    className="min-w-[200px] flex-1 rounded-xl border border-rose-300 bg-blush-50 px-3.5 py-2 font-mono text-sm text-rose-950 focus:border-rose-500 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-rose-50"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 cursor-pointer"
                  >
                    Check Answer
                  </button>
                </form>
              )}

              {saved && (
                <div
                  className={`mt-3.5 rounded-2xl border px-4 py-2.5 text-xs leading-relaxed ${
                    saved.correct
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-100'
                      : 'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-100'
                  }`}
                >
                  <RichText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
