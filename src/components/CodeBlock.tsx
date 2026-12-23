import React, { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
  language?: string;
  onTryIt?: () => void;
  tryItLabel?: string;
  compact?: boolean;
  accent?: 'default' | 'rose' | 'lilac' | 'coral' | 'sage';
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  title,
  language = 'C',
  onTryIt,
  tryItLabel = 'Try it Yourself »',
  compact = false,
  accent = 'default',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const borderClasses: Record<NonNullable<CodeBlockProps['accent']>, string> = {
    default: 'border-rose-200/80 dark:border-plum-800',
    rose: 'border-rose-300/80 dark:border-rose-800/50',
    lilac: 'border-violet-200 dark:border-violet-800/50',
    coral: 'border-red-200 dark:border-red-900/60',
    sage: 'border-emerald-200 dark:border-emerald-900/60',
  };

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-[#221927] text-rose-50 shadow-sm ${borderClasses[accent]}`}
    >
      {(title || onTryIt) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#2b2032] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </span>
            {title && (
              <span className="ml-1 text-xs font-semibold tracking-wide text-rose-100/90">
                {title}
              </span>
            )}
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-rose-200/80">
              {language}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-rose-100 transition hover:bg-white/20 cursor-pointer"
              title="Copy code"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            {onTryIt && (
              <button
                type="button"
                onClick={onTryIt}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500 cursor-pointer"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{tryItLabel}</span>
              </button>
            )}
          </div>
        </div>
      )}
      <div className="relative">
        {!title && !onTryIt && (
          <button
            type="button"
            onClick={handleCopy}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[11px] font-medium text-rose-100/80 transition hover:bg-white/20 cursor-pointer"
            title="Copy code"
          >
            {copied ? (
              <Check className="h-3 w-3 text-emerald-300" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        )}
        <pre
          className={`overflow-x-auto font-mono text-[13px] leading-relaxed text-[#f8eef4] ${
            compact ? 'px-3.5 py-3' : 'px-4 py-3.5'
          }`}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};
