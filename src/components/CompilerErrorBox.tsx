import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, Lightbulb, Play, Terminal } from 'lucide-react';
import type { CompilerErrorCallout } from '../types/curriculum';
import { translateCompilerOutput } from '../utils/errorTranslator';
import { RichText } from '../utils/richText';

interface LessonErrorCalloutProps {
  callout: CompilerErrorCallout;
  onTryFix?: (buggyCode: string, title: string) => void;
}

export const LessonErrorCallout: React.FC<LessonErrorCalloutProps> = ({
  callout,
  onTryFix,
}) => {
  const [showFixed, setShowFixed] = useState(false);

  return (
    <section className="rounded-3xl border border-red-200/90 bg-gradient-to-br from-red-50/90 via-rose-50/60 to-white p-5 shadow-sm dark:border-red-900/50 dark:from-[#2b151d] dark:via-[#24161f] dark:to-[#1e151f] sm:p-6">
      <div className="mb-3.5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-600 dark:bg-red-500/20 dark:text-red-300">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
              Common Mistake & Compiler Error
            </span>
            <h3 className="text-base font-bold text-red-950 dark:text-rose-50">
              {callout.title}
            </h3>
          </div>
        </div>
        {onTryFix && (
          <button
            type="button"
            onClick={() => onTryFix(callout.buggyCode, `Fix Mistake: ${callout.title}`)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 shadow-xs transition hover:bg-red-50 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-200 dark:hover:bg-red-900/50 cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Test & Fix in Playground</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-red-200 bg-[#251721] dark:border-red-900/60">
          <div className="border-b border-white/10 bg-red-950/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-red-200">
            Buggy C Code
          </div>
          <pre className="overflow-x-auto px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-rose-50">
            <code>{callout.buggyCode}</code>
          </pre>
        </div>

        <div className="overflow-hidden rounded-2xl border border-red-200 bg-[#1a1118] dark:border-red-900/60">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-red-950/40 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            <Terminal className="h-3.5 w-3.5" />
            <span>GCC Compiler / Runtime Output</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap px-3.5 py-3 font-mono text-[12px] leading-relaxed text-red-200">
            <code>{callout.compilerError}</code>
          </pre>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-4 py-3 dark:border-emerald-800/40 dark:bg-emerald-950/25">
        <div className="flex items-start gap-2.5 text-sm text-emerald-950 dark:text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p className="leading-relaxed">
            <strong className="font-semibold">How to fix:</strong>{' '}
            <RichText text={callout.fixExplanation} />
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowFixed((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-600/20 dark:bg-emerald-500/20 dark:text-emerald-200 cursor-pointer"
        >
          <span>{showFixed ? 'Hide Fixed Code' : 'View Fixed Code'}</span>
          {showFixed ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {showFixed && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-emerald-300/80 bg-[#192421] dark:border-emerald-800/60">
          <div className="border-b border-white/10 bg-emerald-950/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
            Corrected C Code
          </div>
          <pre className="overflow-x-auto px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-emerald-50">
            <code>{callout.fixedCode}</code>
          </pre>
        </div>
      )}
    </section>
  );
};

interface LiveCompilerFeedbackProps {
  rawError?: string;
  rawWarnings?: string;
}

export const LiveCompilerFeedback: React.FC<LiveCompilerFeedbackProps> = ({
  rawError,
  rawWarnings,
}) => {
  const combined = [rawError, rawWarnings].filter(Boolean).join('\n');
  if (!combined.trim()) return null;

  const hints = translateCompilerOutput(combined);

  return (
    <div className="space-y-2.5">
      {hints.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 dark:border-amber-800/50 dark:bg-amber-950/30">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            <Lightbulb className="h-4 w-4" />
            <span>Beginner-Friendly Compiler Translator</span>
          </div>
          <div className="space-y-2">
            {hints.map((hint, i) => (
              <div
                key={i}
                className="rounded-xl border border-amber-200/80 bg-white/90 px-3 py-2 text-xs dark:border-amber-800/40 dark:bg-plum-900/80"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                      hint.severity === 'error'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-200'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200'
                    }`}
                  >
                    {hint.severity}
                  </span>
                  <span className="font-semibold text-rose-950 dark:text-rose-50">
                    <RichText text={hint.title} />
                  </span>
                  {hint.line && (
                    <span className="font-mono text-[11px] text-rose-700/80 dark:text-rose-300/80">
                      Line {hint.line}
                    </span>
                  )}
                </div>
                <p className="mt-1 leading-relaxed text-rose-900/85 dark:text-rose-200/85">
                  <RichText text={hint.explanation} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {rawError && (
        <div className="overflow-hidden rounded-2xl border border-red-300/80 bg-[#1d1218] dark:border-red-900/60">
          <div className="border-b border-white/10 bg-red-950/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-red-200">
            Raw GCC Error Output
          </div>
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap px-3 py-2.5 font-mono text-xs text-red-200">
            {rawError}
          </pre>
        </div>
      )}

      {rawWarnings && (
        <div className="overflow-hidden rounded-2xl border border-amber-300/70 bg-[#221b14] dark:border-amber-900/50">
          <div className="border-b border-white/10 bg-amber-950/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            GCC Warnings (-Wall -Wextra)
          </div>
          <pre className="max-h-40 overflow-auto whitespace-pre-wrap px-3 py-2.5 font-mono text-xs text-amber-200/90">
            {rawWarnings}
          </pre>
        </div>
      )}
    </div>
  );
};
