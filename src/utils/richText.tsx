import React from 'react';

/**
 * Finds the next occurrence of `delim` starting at `from` while skipping
 * any backtick-enclosed inline code spans (so C operators like `==` or `*`
 * inside `code` never collide with highlight/bold delimiters).
 */
function findClosingOutsideCode(
  text: string,
  delim: string,
  from: number
): number {
  let i = from;
  while (i < text.length) {
    if (text[i] === '`') {
      const codeEnd = text.indexOf('`', i + 1);
      if (codeEnd !== -1) {
        i = codeEnd + 1;
        continue;
      }
    }
    if (text.startsWith(delim, i)) {
      return i;
    }
    i++;
  }
  return -1;
}

function parseRichNodes(text: string, keyPrefix = ''): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let plain = '';
  let i = 0;
  let k = 0;

  const flushPlain = () => {
    if (plain.length > 0) {
      nodes.push(<React.Fragment key={`${keyPrefix}t${k++}`}>{plain}</React.Fragment>);
      plain = '';
    }
  };

  while (i < text.length) {
    if (text[i] === '`') {
      const end = text.indexOf('`', i + 1);
      if (end !== -1) {
        flushPlain();
        nodes.push(
          <code
            key={`${keyPrefix}c${k++}`}
            className="rounded-md border border-rose-200/80 bg-rose-50 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-rose-700 dark:border-rose-800/40 dark:bg-rose-950/60 dark:text-rose-200"
          >
            {text.slice(i + 1, end)}
          </code>
        );
        i = end + 1;
        continue;
      }
    }

    if (text.startsWith('==', i)) {
      const end = findClosingOutsideCode(text, '==', i + 2);
      if (end !== -1 && end > i + 2) {
        flushPlain();
        const inner = text.slice(i + 2, end);
        nodes.push(
          <mark
            key={`${keyPrefix}m${k++}`}
            className="rounded-md bg-rose-100 px-1.5 py-0.5 font-semibold text-rose-950 ring-1 ring-inset ring-rose-300/60 [box-decoration-break:clone] dark:bg-violet-400/20 dark:text-violet-100 dark:ring-violet-300/35"
          >
            {parseRichNodes(inner, `${keyPrefix}m${k}_`)}
          </mark>
        );
        i = end + 2;
        continue;
      }
    }

    if (text.startsWith('**', i)) {
      const end = findClosingOutsideCode(text, '**', i + 2);
      if (end !== -1 && end > i + 2) {
        flushPlain();
        const inner = text.slice(i + 2, end);
        nodes.push(
          <strong
            key={`${keyPrefix}b${k++}`}
            className="font-semibold text-rose-950 dark:text-rose-50"
          >
            {parseRichNodes(inner, `${keyPrefix}b${k}_`)}
          </strong>
        );
        i = end + 2;
        continue;
      }
    }

    plain += text[i];
    i++;
  }

  flushPlain();
  return nodes;
}

/**
 * Lightweight inline formatter supporting nested:
 * - `inline code`         (protected from bold/highlight parsing)
 * - ==highlighted note==  (soft marker highlight)
 * - **bold text**         (strong emphasis)
 */
export const RichText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  return <span className={className}>{parseRichNodes(text)}</span>;
};
