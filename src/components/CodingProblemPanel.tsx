import React, { useCallback, useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { CodingProblem, ProblemCategory } from '../types/curriculum';
import { useProgress } from '../store/progressStore';
import {
  gradeCCode,
  runCCode,
  type GradeResponse,
  type RunResponse,
} from '../utils/api';
import { LiveCompilerFeedback } from './CompilerErrorBox';
import { RichText } from '../utils/richText';

interface CodingProblemPanelProps {
  lessonId: string;
  problems: CodingProblem[];
  gccAvailable: boolean;
}

const CATEGORY_LABELS: Record<ProblemCategory, string> = {
  'pseudocode-to-c': 'Pseudocode → C',
  'fix-or-complete': 'Fix / Complete',
  'from-scratch': 'From Scratch',
  warmup: 'Guided Warmup',
};

const HINT_TITLES = [
  'Hint 1 — Logic / Pseudocode Nudge',
  'Hint 2 — C Syntax Tip',
  'Hint 3 — Code Structure',
];

export const CodingProblemPanel: React.FC<CodingProblemPanelProps> = ({
  lessonId,
  problems,
  gccAvailable,
}) => {
  const {
    state,
    getLessonProgress,
    recordProblemAttempt,
    saveDraft,
    clearDraft,
  } = useProgress();
  const lp = getLessonProgress(lessonId);

  const [activeIdx, setActiveIdx] = useState(0);
  const [customStdin, setCustomStdin] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [running, setRunning] = useState(false);
  const [grading, setGrading] = useState(false);
  const [runResult, setRunResult] = useState<RunResponse | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResponse | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [unlockedHints, setUnlockedHints] = useState<Record<string, number>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveIdx(0);
  }, [lessonId]);

  const problem = problems[Math.min(activeIdx, Math.max(0, problems.length - 1))];

  useEffect(() => {
    if (!problem) return;
    setCustomStdin(problem.sampleInput === '(none)' ? '' : problem.sampleInput);
    setRunResult(null);
    setGradeResult(null);
    setServerError(null);
  }, [problem?.id]);

  const code = problem
    ? (state.drafts[problem.id] ?? problem.starterCode)
    : '';

  const handleCodeChange = useCallback(
    (next: string) => {
      if (!problem) return;
      saveDraft(problem.id, next);
    },
    [problem, saveDraft]
  );

  const handleGrade = useCallback(async () => {
    if (!problem || grading || running) return;
    setGrading(true);
    setServerError(null);
    setRunResult(null);
    try {
      const res = await gradeCCode(code, problem.testCases, problem.sourceChecks);
      setGradeResult(res);
      recordProblemAttempt(lessonId, problem.id, res.passed);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Could not reach the C compiler server.'
      );
    } finally {
      setGrading(false);
    }
  }, [problem, code, grading, running, lessonId, recordProblemAttempt]);

  const handleRunCustom = useCallback(async () => {
    if (!problem || grading || running) return;
    setRunning(true);
    setServerError(null);
    setGradeResult(null);
    try {
      const res = await runCCode(code, customStdin);
      setRunResult(res);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Could not reach the C compiler server.'
      );
    } finally {
      setRunning(false);
    }
  }, [problem, code, customStdin, grading, running]);

  if (!problem) return null;

  const solvedCount = problems.filter((p) => lp.solvedProblems[p.id]?.passed).length;
  const isSolved = Boolean(lp.solvedProblems[problem.id]?.passed);
  const hintLevel = unlockedHints[problem.id] ?? 0;
  const solutionVisible = Boolean(showSolution[problem.id]);

  const shortcutExt = Prec.highest(
    keymap.of([
      {
        key: 'Mod-Enter',
        run: () => {
          void handleGrade();
          return true;
        },
      },
    ])
  );

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <Code2 className="h-5 w-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Practice Part B
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-rose-950 dark:text-rose-50">
              Hands-On Problem Solving
            </h2>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            solvedCount === problems.length
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'bg-rose-100 text-rose-800 dark:bg-plum-800 dark:text-rose-200'
          }`}
        >
          Solved: {solvedCount} / {problems.length}
        </span>
      </div>

      {/* Problem Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {problems.map((p, idx) => {
          const done = Boolean(lp.solvedProblems[p.id]?.passed);
          const active = idx === activeIdx;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
                  : done
                    ? 'border-emerald-300 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100/80 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-rose-200 bg-white text-rose-900 hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-900 dark:text-rose-100 dark:hover:bg-plum-850'
              }`}
            >
              {done ? (
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${active ? 'text-emerald-200' : 'text-emerald-600 dark:text-emerald-400'}`}
                />
              ) : (
                <span className="font-mono text-[11px] opacity-80">#{idx + 1}</span>
              )}
              <span>{p.title}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-rose-100/80 text-rose-700 dark:bg-plum-800 dark:text-rose-200'
                }`}
              >
                {CATEGORY_LABELS[p.category]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Problem Card */}
      <div className="overflow-hidden rounded-3xl border border-rose-200/90 bg-white shadow-sm dark:border-plum-800 dark:bg-plum-900">
        {/* Problem Brief */}
        <div className="border-b border-rose-100 bg-gradient-to-br from-blush-50/80 via-white to-violet-50/50 p-5 dark:border-plum-800 dark:from-[#231929] dark:via-plum-900 dark:to-[#1f1727]">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-200">
              {CATEGORY_LABELS[problem.category]}
            </span>
            <span
              className={`rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${
                problem.difficulty === 'Easy'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : problem.difficulty === 'Medium'
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200'
              }`}
            >
              {problem.difficulty}
            </span>
            {isSolved && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                <Sparkles className="h-3 w-3" />
                <span>Passed</span>
              </span>
            )}
          </div>

          <h3 className="text-lg font-extrabold text-rose-950 dark:text-rose-50">
            {problem.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-rose-900/90 dark:text-rose-100/90">
            <RichText text={problem.statement} />
          </p>

          {problem.pseudocode && (
            <div className="mt-3.5 overflow-hidden rounded-2xl border border-violet-200 bg-violet-50/80 dark:border-violet-800/50 dark:bg-violet-950/30">
              <div className="border-b border-violet-200/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:border-violet-800/50 dark:text-violet-300">
                Pseudocode to Translate
              </div>
              <pre className="overflow-x-auto px-3.5 py-2.5 font-mono text-xs leading-relaxed text-violet-950 dark:text-violet-100">
                <code>{problem.pseudocode}</code>
              </pre>
            </div>
          )}

          {/* Constraints & Sample I/O */}
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-rose-200/80 bg-white/90 p-3 dark:border-plum-800 dark:bg-plum-950/60">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-rose-700/80 dark:text-rose-300/80">
                Constraints & Rules
              </div>
              <ul className="list-disc space-y-1 pl-4 text-xs text-rose-900/85 dark:text-rose-200/85">
                {problem.constraints.map((c, ci) => (
                  <li key={ci}>
                    <RichText text={c} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-white/90 p-3 dark:border-plum-800 dark:bg-plum-950/60">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-rose-700/80 dark:text-rose-300/80">
                Sample Input
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs text-rose-950 dark:text-rose-100">
                {problem.sampleInput || '(none)'}
              </pre>
            </div>

            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Sample Output
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs text-emerald-950 dark:text-emerald-100">
                {problem.sampleOutput}
              </pre>
            </div>
          </div>
        </div>

        {/* Editor Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/70 bg-rose-50/70 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-950/70">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-900 dark:text-rose-200">
            <span className="font-mono">solution.c</span>
            <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-rose-700 dark:bg-plum-800 dark:text-rose-300">
              Auto-saved
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => clearDraft(problem.id)}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-200 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Starter Code</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCustomInput((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-200 cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>{showCustomInput ? 'Hide Custom Input' : 'Custom Input'}</span>
            </button>

            <button
              type="button"
              onClick={handleRunCustom}
              disabled={running || grading || !gccAvailable}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/40 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:opacity-50 dark:bg-emerald-950/40 dark:text-emerald-200 cursor-pointer"
            >
              {running ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>Run</span>
            </button>

            <button
              type="button"
              onClick={handleGrade}
              disabled={running || grading || !gccAvailable}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-50 cursor-pointer"
            >
              {grading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              <span>{grading ? 'Testing...' : 'Submit & Test (Ctrl+Enter)'}</span>
            </button>
          </div>
        </div>

        {/* CodeMirror Editor */}
        <div className="bg-[#282c34]">
          <CodeMirror
            value={code}
            minHeight="240px"
            maxHeight="460px"
            theme={oneDark}
            extensions={[cpp(), shortcutExt]}
            onChange={handleCodeChange}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              foldGutter: true,
              autocompletion: true,
            }}
          />
        </div>

        {/* Optional Custom Stdin Box */}
        {showCustomInput && (
          <div className="border-t border-rose-200 bg-blush-50/70 p-4 dark:border-plum-800 dark:bg-plum-950/70">
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-rose-800/75 dark:text-rose-200/75">
              Custom Stdin (for the Run button)
            </label>
            <textarea
              value={customStdin}
              onChange={(e) => setCustomStdin(e.target.value)}
              rows={2}
              placeholder="Enter sample input..."
              className="w-full rounded-xl border border-rose-200 bg-white px-3 py-2 font-mono text-xs text-rose-950 focus:border-rose-400 focus:outline-none dark:border-plum-700 dark:bg-plum-900 dark:text-rose-50"
            />
          </div>
        )}

        {/* Output & Automated Grading Area */}
        <div className="space-y-4 border-t border-rose-100 p-5 dark:border-plum-800">
          {!gccAvailable && (
            <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                GCC compiler is offline. You can still write code (drafts auto-save!), read hints, and compare with the reference solution.
              </span>
            </div>
          )}

          {serverError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
              {serverError}
            </div>
          )}

          {/* Custom Run Output */}
          {runResult && (
            <div className="space-y-3">
              {!runResult.compiled ? (
                <LiveCompilerFeedback rawError={runResult.compileStderr} />
              ) : (
                <>
                  {runResult.timedOut && (
                    <div className="rounded-2xl border border-red-300 bg-red-50 p-3 text-xs text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
                      <strong>Time Limit Exceeded (3s):</strong> Execution stopped safely. Check for an infinite loop!
                    </div>
                  )}
                  <div className="overflow-hidden rounded-2xl border border-rose-200 bg-[#1c1522] dark:border-plum-800">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#271d2f] px-3.5 py-1.5 text-[11px] font-semibold text-emerald-300">
                      <span>Custom Run stdout</span>
                      <span className="font-mono text-rose-200/75">
                        {runResult.executionTimeMs} ms • exit {runResult.exitCode ?? 'killed'}
                      </span>
                    </div>
                    <pre className="max-h-48 overflow-auto whitespace-pre-wrap px-3.5 py-2.5 font-mono text-xs text-rose-50">
                      {runResult.stdout || '(no output)'}
                    </pre>
                  </div>
                  {runResult.compileWarnings && (
                    <LiveCompilerFeedback rawWarnings={runResult.compileWarnings} />
                  )}
                </>
              )}
            </div>
          )}

          {/* Grade Output */}
          {gradeResult && (
            <div className="space-y-3">
              {!gradeResult.compiled ? (
                <LiveCompilerFeedback rawError={gradeResult.compileStderr} />
              ) : (
                <>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 ${
                      gradeResult.passed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/80 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {gradeResult.passed ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          <span>All {gradeResult.totalCount} test cases passed! Beautiful work.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                          <span>
                            Passed {gradeResult.passedCount} of {gradeResult.totalCount} test cases
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {gradeResult.sourceCheckFailures.length > 0 && (
                    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
                      <div className="mb-1 font-bold">Requirement Check:</div>
                      <ul className="list-disc space-y-0.5 pl-4">
                        {gradeResult.sourceCheckFailures.map((msg, i) => (
                          <li key={i}>{msg}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {gradeResult.results.map((r) => (
                      <div
                        key={r.index}
                        className={`rounded-2xl border p-3.5 text-xs ${
                          r.passed
                            ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/15'
                            : 'border-red-200 bg-red-50/50 dark:border-red-900/50 dark:bg-red-950/15'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 font-bold">
                            {r.passed ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                            )}
                            <span className="text-rose-950 dark:text-rose-50">
                              {r.hidden ? `Hidden Test #${r.index}` : r.description || `Test #${r.index}`}
                            </span>
                            {r.hidden && <Lock className="h-3 w-3 opacity-60" />}
                          </div>
                          <span className="font-mono text-[11px] opacity-70">
                            {r.timedOut ? 'TIMEOUT' : `${r.executionTimeMs} ms`}
                          </span>
                        </div>

                        {r.hidden ? (
                          <p className="mt-1.5 text-[11px] text-rose-800/75 dark:text-rose-200/75">
                            {r.passed
                              ? 'Hidden edge case verified!'
                              : r.timedOut
                                ? 'Timed out (>3s) on hidden input.'
                                : 'Output did not match expected result on hidden input. Double-check edge cases and formatting.'}
                          </p>
                        ) : (
                          <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                            {r.stdin && (
                              <div>
                                <span className="font-sans font-semibold opacity-70">Input: </span>
                                <code className="rounded bg-black/5 px-1 py-0.5 dark:bg-white/10">
                                  {r.stdin.trim()}
                                </code>
                              </div>
                            )}
                            <div>
                              <span className="font-sans font-semibold opacity-70">Expected:</span>
                              <pre className="mt-0.5 overflow-x-auto rounded-lg bg-white/80 px-2 py-1 text-emerald-900 dark:bg-plum-950 dark:text-emerald-200">
                                {r.expectedStdout}
                              </pre>
                            </div>
                            {!r.passed && (
                              <div>
                                <span className="font-sans font-semibold text-red-700 dark:text-red-300">
                                  Your Output:
                                </span>
                                <pre className="mt-0.5 overflow-x-auto rounded-lg bg-white/80 px-2 py-1 text-red-800 dark:bg-plum-950 dark:text-red-200">
                                  {r.timedOut
                                    ? '(Timed out after 3s)'
                                    : r.actualStdout || '(empty output)'}
                                </pre>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {gradeResult.compileWarnings && (
                    <LiveCompilerFeedback rawWarnings={gradeResult.compileWarnings} />
                  )}
                </>
              )}
            </div>
          )}

          {/* 3-Step Progressive Hints & Reference Solution */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rose-100 pt-4 dark:border-plum-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={hintLevel >= 3}
                onClick={() =>
                  setUnlockedHints((prev) => ({
                    ...prev,
                    [problem.id]: Math.min(3, (prev[problem.id] ?? 0) + 1),
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 disabled:opacity-50 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>
                  {hintLevel === 0
                    ? 'Need a Hint? (0/3)'
                    : hintLevel < 3
                      ? `Reveal Next Hint (${hintLevel}/3)`
                      : 'All 3 Hints Revealed'}
                </span>
              </button>
              {hintLevel > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setUnlockedHints((prev) => ({ ...prev, [problem.id]: 0 }))
                  }
                  className="text-xs font-medium text-rose-700 hover:underline dark:text-rose-300 cursor-pointer"
                >
                  Hide hints
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setShowSolution((prev) => ({
                  ...prev,
                  [problem.id]: !prev[problem.id],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-900 transition hover:bg-violet-100 dark:border-violet-800/60 dark:bg-violet-950/40 dark:text-violet-200 cursor-pointer"
            >
              {solutionVisible ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide Reference Solution</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Reveal Reference Solution</span>
                </>
              )}
            </button>
          </div>

          {hintLevel > 0 && (
            <div className="space-y-2">
              {problem.hints.slice(0, hintLevel).map((hint, hi) => (
                <div
                  key={hi}
                  className="rounded-2xl border border-amber-200/90 bg-amber-50/75 px-4 py-2.5 text-xs dark:border-amber-800/40 dark:bg-amber-950/25"
                >
                  <div className="font-bold text-amber-900 dark:text-amber-300">
                    {HINT_TITLES[hi]}
                  </div>
                  <p className="mt-1 leading-relaxed text-amber-950/90 dark:text-amber-100/90">
                    <RichText text={hint} />
                  </p>
                </div>
              ))}
            </div>
          )}

          {solutionVisible && (
            <SolutionDiffView
              userCode={code}
              referenceCode={problem.referenceSolution}
            />
          )}
        </div>
      </div>
    </section>
  );
};

const SolutionDiffView: React.FC<{
  userCode: string;
  referenceCode: string;
}> = ({ userCode, referenceCode }) => {
  const userLines = userCode.replace(/\r\n/g, '\n').split('\n');
  const refLines = referenceCode.replace(/\r\n/g, '\n').split('\n');
  const maxLines = Math.max(userLines.length, refLines.length);

  return (
    <div className="overflow-hidden rounded-2xl border border-violet-200 dark:border-violet-800/50">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-900 dark:border-violet-800/50 dark:bg-violet-950/40 dark:text-violet-200">
        <span>Comparison View — Your Draft vs Reference Solution</span>
        <span className="font-normal opacity-75">Highlighted lines differ</span>
      </div>
      <div className="grid grid-cols-1 divide-y divide-white/10 bg-[#1d1624] font-mono text-xs text-rose-50 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* User Draft */}
        <div className="overflow-x-auto">
          <div className="border-b border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-rose-300">
            Your Code
          </div>
          <div className="py-2">
            {Array.from({ length: maxLines }, (_, i) => {
              const u = userLines[i] ?? '';
              const r = refLines[i] ?? '';
              const differs = u.trim() !== r.trim();
              return (
                <div
                  key={i}
                  className={`flex px-3 py-0.5 ${
                    differs ? 'bg-rose-500/15 text-rose-100' : 'text-rose-100/80'
                  }`}
                >
                  <span className="w-7 shrink-0 select-none text-right pr-2 text-white/30">
                    {i < userLines.length ? i + 1 : ''}
                  </span>
                  <span className="whitespace-pre">{u}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reference Solution */}
        <div className="overflow-x-auto">
          <div className="border-b border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-emerald-300">
            Reference Solution
          </div>
          <div className="py-2">
            {Array.from({ length: maxLines }, (_, i) => {
              const u = userLines[i] ?? '';
              const r = refLines[i] ?? '';
              const differs = u.trim() !== r.trim();
              return (
                <div
                  key={i}
                  className={`flex px-3 py-0.5 ${
                    differs ? 'bg-emerald-500/15 text-emerald-100' : 'text-rose-100/80'
                  }`}
                >
                  <span className="w-7 shrink-0 select-none text-right pr-2 text-white/30">
                    {i < refLines.length ? i + 1 : ''}
                  </span>
                  <span className="whitespace-pre">{r}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
