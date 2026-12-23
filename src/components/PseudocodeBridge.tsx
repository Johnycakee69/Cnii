import React from 'react';
import { ArrowRight, ChevronDown, ChevronUp, GitCompareArrows } from 'lucide-react';
import type { PseudocodeBridge as PseudocodeBridgeType } from '../types/curriculum';
import { RichText } from '../utils/richText';

interface PseudocodeBridgeProps {
  bridge: PseudocodeBridgeType;
  open: boolean;
  onToggle: () => void;
}

export const PseudocodeBridge: React.FC<PseudocodeBridgeProps> = ({
  bridge,
  open,
  onToggle,
}) => {
  return (
    <section
      id="pseudocode-bridge"
      className="rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50/75 via-white to-rose-50/60 shadow-2xs transition dark:border-violet-800/40 dark:from-[#22192d] dark:via-[#1e1726] dark:to-[#271825]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-violet-50/60 dark:hover:bg-white/[0.02] rounded-3xl cursor-pointer sm:px-6"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-rose-500 text-white shadow-xs">
            <GitCompareArrows className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold tracking-tight text-rose-950 dark:text-rose-50">
              Pseudocode → C Comparison
            </h2>
            <p className="text-xs text-rose-900/70 dark:text-rose-200/70">
              {open
                ? bridge.intro
                  ? <RichText text={bridge.intro} />
                  : 'Side-by-side mapping from familiar pseudocode to C syntax.'
                : 'Optional — click to compare this concept with pseudocode.'}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-violet-800 shadow-2xs dark:border-violet-700/60 dark:bg-plum-900 dark:text-violet-200">
          <span>{open ? 'Hide Comparison' : 'Show Pseudocode'}</span>
          {open ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </span>
      </button>

      {open && (
        <div className="space-y-3.5 border-t border-violet-200/70 px-5 pb-5 pt-4 dark:border-violet-800/40 sm:px-6 sm:pb-6">
          {bridge.pairs.map((pair, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-rose-200/70 bg-white/90 p-3.5 shadow-2xs dark:border-plum-800 dark:bg-plum-900/80"
            >
              {pair.label && (
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  {pair.label}
                </div>
              )}
              <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
                {/* Pseudocode Side */}
                <div className="flex flex-col rounded-xl border border-violet-200/80 bg-violet-50/70 dark:border-violet-800/40 dark:bg-violet-950/30">
                  <div className="border-b border-violet-200/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet-700 dark:border-violet-800/40 dark:text-violet-300">
                    Pseudocode
                  </div>
                  <pre className="flex-1 overflow-x-auto px-3 py-2.5 font-mono text-[12.5px] leading-relaxed text-violet-950 dark:text-violet-100">
                    <code>{pair.pseudocode}</code>
                  </pre>
                </div>

                {/* Bridge Arrow */}
                <div className="flex items-center justify-center py-0.5 md:py-0">
                  <span className="flex h-7 w-7 rotate-90 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300 md:rotate-0">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>

                {/* C Side */}
                <div className="flex flex-col rounded-xl border border-rose-200/90 bg-[#231928] text-rose-50 dark:border-rose-800/40">
                  <div className="border-b border-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                    Real C Syntax
                  </div>
                  <pre className="flex-1 overflow-x-auto px-3 py-2.5 font-mono text-[12.5px] leading-relaxed text-rose-50">
                    <code>{pair.cCode}</code>
                  </pre>
                </div>
              </div>

              {pair.note && (
                <p className="mt-2.5 text-xs leading-relaxed text-rose-900/80 dark:text-rose-200/80">
                  <RichText text={pair.note} />
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
