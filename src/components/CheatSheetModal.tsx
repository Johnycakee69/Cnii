import React, { useState } from 'react';
import { BookOpen, X } from 'lucide-react';

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

type SheetTab = 'format' | 'escapes' | 'operators' | 'math' | 'pointers' | 'bridge';

const TABS: { id: SheetTab; label: string }[] = [
  { id: 'format', label: 'Format Specifiers' },
  { id: 'escapes', label: 'Escape Sequences' },
  { id: 'operators', label: 'Operators' },
  { id: 'math', label: '<math.h>' },
  { id: 'pointers', label: 'Pointers (& vs *)' },
  { id: 'bridge', label: 'Pseudocode → C' },
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({
  open,
  onClose,
}) => {
  const [tab, setTab] = useState<SheetTab>('format');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-rose-200 bg-white shadow-2xl dark:border-plum-800 dark:bg-plum-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose-100 bg-gradient-to-r from-rose-50 via-blush-50 to-violet-50 px-6 py-4 dark:border-plum-800 dark:from-[#261a29] dark:to-[#1f1727]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
              <BookOpen className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-rose-950 dark:text-rose-50">
                C Quick-Reference Cheat Sheet
              </h2>
              <p className="text-xs text-rose-800/70 dark:text-rose-200/70">
                Keep this open anytime while practicing — no memorization stress.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-rose-800 transition hover:bg-rose-100 dark:text-rose-200 dark:hover:bg-plum-800 cursor-pointer"
            aria-label="Close cheat sheet"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-rose-100 bg-rose-50/40 px-5 py-3 dark:border-plum-800 dark:bg-plum-950/40">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-rose-900 hover:bg-rose-100/80 dark:bg-plum-800/80 dark:text-rose-100 dark:hover:bg-plum-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'format' && (
            <div className="space-y-3">
              <p className="text-sm text-rose-900/80 dark:text-rose-200/80">
                Used inside <code className="font-mono font-semibold text-rose-700 dark:text-rose-300">printf()</code> and{' '}
                <code className="font-mono font-semibold text-rose-700 dark:text-rose-300">scanf()</code> to tell C what data type to print or read.
              </p>
              <SheetTable
                headers={['Specifier', 'Data Type', 'printf Example', 'scanf Note']}
                rows={[
                  ['%d or %i', 'int', 'printf("%d", age);', 'scanf("%d", &age);'],
                  ['%ld', 'long', 'printf("%ld", pop);', 'scanf("%ld", &pop);'],
                  ['%f', 'float', 'printf("%.2f", price);', 'scanf("%f", &price);'],
                  ['%lf', 'double', 'printf("%.2lf", pi);', 'MUST use %lf in scanf!'],
                  ['%c', 'char', 'printf("%c", grade);', 'Use " %c" to skip whitespace'],
                  ['%s', 'char[] (string)', 'printf("%s", name);', 'No & needed: scanf("%s", name)'],
                  ['%p', 'pointer / address', 'printf("%p", (void*)&x);', 'Print-only (hex address)'],
                  ['%zu', 'size_t (sizeof)', 'printf("%zu", sizeof(x));', 'Used for sizeof() & strlen()'],
                ]}
              />
            </div>
          )}

          {tab === 'escapes' && (
            <SheetTable
              headers={['Escape Sequence', 'Meaning', 'Example Output']}
              rows={[
                ['\\n', 'New line', 'Moves cursor to the next line'],
                ['\\t', 'Horizontal tab', 'Adds tab spacing between columns'],
                ['\\\\', 'Literal backslash', 'Prints a single \\'],
                ['\\"', 'Double quote', 'Prints " inside a string'],
                ["\\'", 'Single quote', "Prints ' inside a char literal"],
                ['\\0', 'Null terminator', 'Marks the end of every C string'],
                ['%%', 'Literal percent (in printf)', 'Prints % inside printf()'],
              ]}
            />
          )}

          {tab === 'operators' && (
            <div className="space-y-4">
              <SheetTable
                headers={['Category', 'Operators', 'Watch Out']}
                rows={[
                  ['Arithmetic', '+  -  *  /  %', '5 / 2 is 2 (integer division)! Use 5.0 / 2 for 2.5.'],
                  ['Assignment', '=  +=  -=  *=  /=  %=', 'Single = assigns; never use it to compare!'],
                  ['Comparison', '==  !=  <  >  <=  >=', 'Returns 1 (true) or 0 (false).'],
                  ['Logical', '&& (AND)  || (OR)  ! (NOT)', 'Short-circuits: stops once result is known.'],
                  ['Increment/Decrement', '++x  x++  --x  x--', '++x increments first; x++ uses value first.'],
                  ['Ternary', 'cond ? exprA : exprB', 'Compact one-line if/else expression.'],
                ]}
              />
            </div>
          )}

          {tab === 'math' && (
            <div className="space-y-3">
              <p className="text-sm text-rose-900/80 dark:text-rose-200/80">
                Always add <code className="font-mono font-semibold text-rose-700 dark:text-rose-300">#include &lt;math.h&gt;</code> at the top of your file (and link with <code className="font-mono">-lm</code> on GCC).
              </p>
              <SheetTable
                headers={['Function', 'Purpose', 'Example → Result']}
                rows={[
                  ['sqrt(x)', 'Square root (double)', 'sqrt(16) → 4.0'],
                  ['pow(a, b)', 'a raised to power b', 'pow(2, 3) → 8.0'],
                  ['ceil(x)', 'Round UP to integer (as double)', 'ceil(2.1) → 3.0'],
                  ['floor(x)', 'Round DOWN to integer (as double)', 'floor(2.9) → 2.0'],
                  ['round(x)', 'Round to nearest integer (double)', 'round(2.5) → 3.0'],
                  ['fabs(x)', 'Absolute value of double', 'fabs(-4.5) → 4.5'],
                  ['abs(n)', 'Absolute value of int (<stdlib.h>)', 'abs(-7) → 7'],
                ]}
              />
            </div>
          )}

          {tab === 'pointers' && (
            <div className="space-y-3">
              <SheetTable
                headers={['Syntax', 'Role', 'Meaning in Plain English']}
                rows={[
                  ['int x = 10;', 'Normal variable', 'Stores the value 10 at some RAM address.'],
                  ['&x', 'Address-of operator', '"Where does x live in memory?"'],
                  ['int *p = &x;', 'Pointer declaration', 'p stores the memory address of int x.'],
                  ['*p', 'Dereference (read)', '"Go to the address inside p and read its value" (10).'],
                  ['*p = 25;', 'Dereference (write)', '"Go to the address inside p and change x to 25!"'],
                  ['void fn(int *p)', 'Pass by reference', 'Lets fn() modify the caller’s original variable.'],
                  ['int (*fp)(int, int)', 'Function pointer', 'Stores the address of a function taking (int, int) and returning int.'],
                ]}
              />
            </div>
          )}

          {tab === 'bridge' && (
            <SheetTable
              headers={['Pseudocode', 'C Equivalent']}
              rows={[
                ['DISPLAY x', 'printf("%d\\n", x);'],
                ['INPUT x', 'scanf("%d", &x);'],
                ['SET x TO 10', 'int x = 10;'],
                ['IF x = 5 THEN', 'if (x == 5) { ... }'],
                ['WHILE x > 0 DO', 'while (x > 0) { ... }'],
                ['FOR i FROM 1 TO n', 'for (int i = 1; i <= n; i++) { ... }'],
                ['FUNCTION add(a, b)', 'int add(int a, int b) { return a + b; }'],
                ['EXIT LOOP / SKIP', 'break;  /  continue;'],
              ]}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const SheetTable: React.FC<{ headers: string[]; rows: string[][] }> = ({
  headers,
  rows,
}) => (
  <div className="overflow-x-auto rounded-2xl border border-rose-200/80 dark:border-plum-800">
    <table className="w-full text-left text-sm">
      <thead className="bg-rose-50/90 text-xs font-bold uppercase tracking-wider text-rose-800 dark:bg-plum-800/80 dark:text-rose-200">
        <tr>
          {headers.map((h) => (
            <th key={h} className="px-4 py-2.5">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-rose-100 dark:divide-plum-800">
        {rows.map((row, idx) => (
          <tr
            key={idx}
            className="bg-white transition hover:bg-rose-50/40 dark:bg-plum-900 dark:hover:bg-plum-850"
          >
            {row.map((cell, ci) => (
              <td
                key={ci}
                className={`px-4 py-2.5 ${
                  ci === 0
                    ? 'font-mono font-semibold text-rose-700 dark:text-rose-300'
                    : 'text-rose-950/85 dark:text-rose-100/85'
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
