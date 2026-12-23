import React, { useCallback, useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import {
  AlertTriangle,
  Clock,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import { runCCode, type RunResponse } from '../utils/api';
import { LiveCompilerFeedback } from './CompilerErrorBox';

export interface TryItPayload {
  title: string;
  code: string;
  defaultStdin?: string;
}

interface TryItDrawerProps {
  payload: TryItPayload | null;
  onClose: () => void;
  gccAvailable: boolean;
}

export const TryItDrawer: React.FC<TryItDrawerProps> = ({
  payload,
  onClose,
  gccAvailable,
}) => {
  const [code, setCode] = useState('');
  const [stdin, setStdin] = useState('');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResponse | null>(null);
  const [networkError, setNetworkError] = useState<string | null>(null);

  useEffect(() => {
    if (payload) {
      setCode(payload.code);
      setStdin(payload.defaultStdin ?? '');
      setResult(null);
      setNetworkError(null);
    }
  }, [payload]);

  const handleRun = useCallback(async () => {
    if (!code.trim() || running) return;
    setRunning(true);
    setNetworkError(null);
    try {
      const res = await runCCode(code, stdin);
      setResult(res);
    } catch (err) {
      setNetworkError(
        err instanceof Error
          ? err.message
          : 'Could not reach the local C compiler server.'
      );
    } finally {
      setRunning(false);
    }
  }, [code, stdin, running]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const runShortcut = Prec.highest(
    keymap.of([
      {
        key: 'Mod-Enter',
        run: () => {
          void handleRun();
          return true;
        },
      },
    ])
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-plum-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-5xl flex-col bg-[#fdf9fb] shadow-2xl dark:bg-plum-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-200 bg-white px-5 py-3.5 dark:border-plum-800 dark:bg-plum-900">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <Terminal className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-rose-950 dark:text-rose-50 sm:text-base">
                {payload.title}
              </h2>
              <p className="text-[11px] text-rose-800/70 dark:text-rose-200/70">
                Live C11 Playground • Press <kbd className="rounded bg-rose-100 px-1 py-0.5 font-mono text-[10px] dark:bg-plum-800">Ctrl + Enter</kbd> to compile & run
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCode(payload.code);
                setStdin(payload.defaultStdin ?? '');
                setResult(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-850 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleRun}
              disabled={running || !gccAvailable}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {running ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
              <span>{running ? 'Running...' : 'Run Code'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-1.5 text-rose-800 transition hover:bg-rose-100 dark:text-rose-200 dark:hover:bg-plum-800 cursor-pointer"
              aria-label="Close playground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {!gccAvailable && (
          <div className="flex items-center gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              Local GCC compiler is unavailable. Install <code className="font-mono font-semibold">gcc</code> and launch with <code className="font-mono font-semibold">npm run dev</code> to execute code live.
            </span>
          </div>
        )}

        {/* Split Pane */}
        <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-2">
          {/* Left: Editor + Stdin */}
          <div className="flex flex-col overflow-hidden border-b border-rose-200 dark:border-plum-800 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-rose-200/70 bg-rose-50/70 px-4 py-2 text-xs font-semibold text-rose-900 dark:border-plum-800 dark:bg-plum-900/70 dark:text-rose-200">
              <span>main.c</span>
              <span className="font-mono text-[11px] opacity-70">gcc -std=c11 -Wall -Wextra -lm</span>
            </div>
            <div className="flex-1 overflow-auto bg-[#282c34]">
              <CodeMirror
                value={code}
                height="100%"
                theme={oneDark}
                extensions={[cpp(), runShortcut]}
                onChange={(val) => setCode(val)}
                basicSetup={{
                  lineNumbers: true,
                  highlightActiveLineGutter: true,
                  foldGutter: true,
                  autocompletion: true,
                }}
              />
            </div>
            <div className="border-t border-rose-200 bg-white p-3.5 dark:border-plum-800 dark:bg-plum-900">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-rose-800/75 dark:text-rose-200/75">
                Custom Standard Input (stdin)
              </label>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={3}
                placeholder="Optional input passed to scanf() / fgets()..."
                className="w-full resize-none rounded-xl border border-rose-200 bg-blush-50 px-3 py-2 font-mono text-xs text-rose-950 focus:border-rose-400 focus:outline-none dark:border-plum-800 dark:bg-plum-950 dark:text-rose-50"
              />
            </div>
          </div>

          {/* Right: Output & Compiler Feedback */}
          <div className="flex flex-col overflow-y-auto bg-blush-50/60 p-4 dark:bg-plum-950/80">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-800/80 dark:text-rose-200/80">
                Execution Output
              </span>
              {result && result.compiled && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <Clock className="h-3 w-3" />
                  <span>{result.executionTimeMs} ms</span>
                </span>
              )}
            </div>

            {networkError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
                {networkError}
              </div>
            )}

            {!result && !networkError && (
              <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-rose-200 bg-white/70 p-8 text-center dark:border-plum-800 dark:bg-plum-900/40">
                <Terminal className="mb-2 h-8 w-8 text-rose-400" />
                <p className="text-sm font-semibold text-rose-950 dark:text-rose-100">
                  Ready to compile and run
                </p>
                <p className="mt-1 max-w-xs text-xs text-rose-800/70 dark:text-rose-200/70">
                  Edit the C code on the left, enter any optional stdin, and click{' '}
                  <strong>Run Code</strong> (or press Ctrl + Enter).
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-3">
                {!result.compiled ? (
                  <LiveCompilerFeedback rawError={result.compileStderr} />
                ) : (
                  <>
                    {result.timedOut && (
                      <div className="rounded-2xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
                        <strong>Time Limit Exceeded (3s):</strong> Your program ran longer than 3 seconds and was safely stopped. Check for an accidental infinite loop (like a `while` condition that never becomes false).
                      </div>
                    )}

                    <div className="overflow-hidden rounded-2xl border border-rose-200 bg-[#1c1522] shadow-xs dark:border-plum-800">
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#271d2f] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        <span>stdout</span>
                        <span className="font-mono text-rose-200/70">
                          exit code: {result.exitCode ?? 'killed'}
                        </span>
                      </div>
                      <pre className="min-h-28 max-h-72 overflow-auto whitespace-pre-wrap px-3.5 py-3 font-mono text-xs leading-relaxed text-rose-50">
                        {result.stdout.length > 0 ? result.stdout : '(no output)'}
                      </pre>
                    </div>

                    {result.stderr && (
                      <div className="overflow-hidden rounded-2xl border border-red-200 bg-[#23141b]">
                        <div className="border-b border-white/10 bg-red-950/50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-red-200">
                          Runtime stderr
                        </div>
                        <pre className="max-h-40 overflow-auto whitespace-pre-wrap px-3.5 py-2.5 font-mono text-xs text-red-200">
                          {result.stderr}
                        </pre>
                      </div>
                    )}

                    {result.compileWarnings && (
                      <LiveCompilerFeedback rawWarnings={result.compileWarnings} />
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
