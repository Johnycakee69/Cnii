export interface FriendlyCompilerHint {
  title: string;
  explanation: string;
  line?: number;
  severity: 'error' | 'warning';
}

interface ErrorPattern {
  regex: RegExp;
  severity: 'error' | 'warning';
  build: (match: RegExpMatchArray, raw: string) => Omit<FriendlyCompilerHint, 'line' | 'severity'>;
}

const ERROR_PATTERNS: ErrorPattern[] = [
  {
    regex: /expected\s+['"`‘];['"`’]\s+before/i,
    severity: 'error',
    build: () => ({
      title: 'Missing Semicolon (;)',
      explanation:
        'Every C statement must end with a semicolon. Check the end of the highlighted line—or the line right above it!',
    }),
  },
  {
    regex: /expected\s+['"`‘]\s*[\)\}\]]['"`’]\s+before|expected declaration or statement at end of input/i,
    severity: 'error',
    build: () => ({
      title: 'Unclosed Brace or Parenthesis',
      explanation:
        'You opened a `{`, `(`, or `[` without closing it. Count your matching opening and closing symbols carefully.',
    }),
  },
  {
    regex: /missing terminating\s+["']/i,
    severity: 'error',
    build: () => ({
      title: 'Unclosed String or Character Quote',
      explanation:
        'A double quote `"` or single quote `\'` was opened and never closed on that line.',
    }),
  },
  {
    regex: /['"`‘]([a-zA-Z_]\w*)['"`’]\s+undeclared/i,
    severity: 'error',
    build: (match) => ({
      title: `Undeclared Identifier \`${match[1]}\``,
      explanation: `C doesn't recognize \`${match[1]}\`. Make sure you declared it with a data type (like \`int ${match[1]};\`), spelled it with the exact same uppercase/lowercase letters, and declared it inside the current scope.`,
    }),
  },
  {
    regex: /implicit declaration of function\s+['"`‘]([a-zA-Z_]\w*)['"`’]|call to undeclared (?:library )?function\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'error',
    build: (match) => {
      const fn = match[1] || match[2] || 'function';
      let headerHint = 'Declare the function prototype above `main()` or include the right header.';
      if (['printf', 'scanf', 'fgets', 'puts'].includes(fn)) {
        headerHint = 'Add `#include <stdio.h>` at the very top of your file.';
      } else if (['strlen', 'strcpy', 'strcat', 'strcmp'].includes(fn)) {
        headerHint = 'Add `#include <string.h>` at the very top of your file.';
      } else if (['sqrt', 'pow', 'ceil', 'floor', 'fabs'].includes(fn)) {
        headerHint = 'Add `#include <math.h>` at the very top of your file.';
      } else if (['bool', 'true', 'false'].includes(fn)) {
        headerHint = 'Add `#include <stdbool.h>` at the very top of your file.';
      }
      return {
        title: `Unknown Function \`${fn}()\``,
        explanation: `GCC hasn't seen \`${fn}\` yet. ${headerHint}`,
      };
    },
  },
  {
    regex: /format\s+['"`‘](%[a-zA-Z0-9.*#+-]+)['"`’]\s+expects argument of type\s+['"`‘]([^'"`’]+)['"`’],?\s+but argument \d+ has type\s+['"`‘]([^'"`’]+)['"`’]/i,
    severity: 'warning',
    build: (match, raw) => {
      const spec = match[1];
      const expected = match[2];
      const actual = match[3];
      const looksLikeMissingAmpersand =
        /scanf/i.test(raw) && expected.includes('*') && !actual.includes('*');
      if (looksLikeMissingAmpersand) {
        return {
          title: 'Missing `&` Address Operator in `scanf()`',
          explanation: `\`scanf("${spec}", ...)\` needs a memory address (${expected}), not a plain ${actual}. Add \`&\` before the variable name (e.g., \`&num\`).`,
        };
      }
      return {
        title: `Format Specifier Mismatch (${spec})`,
        explanation: `\`${spec}\` expects \`${expected}\`, but you passed \`${actual}\`. Match \`%d\` for \`int\`, \`%f\` for \`float\`, \`%lf\` for \`double\` in \`scanf\`, \`%c\` for \`char\`, and \`%s\` for strings.`,
      };
    },
  },
  {
    regex: /suggest parentheses around assignment used as truth value/i,
    severity: 'warning',
    build: () => ({
      title: 'Used `=` (Assignment) Inside a Condition Instead of `==`',
      explanation:
        'Single `=` assigns a value rather than comparing! Use `==` inside `if` or `while` to check equality.',
    }),
  },
  {
    regex: /assignment of read-only variable\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'error',
    build: (match) => ({
      title: `Cannot Modify Constant \`${match[1]}\``,
      explanation: `\`${match[1]}\` was declared with \`const\`, so its value is locked and cannot be reassigned.`,
    }),
  },
  {
    regex: /function returns address of local variable/i,
    severity: 'warning',
    build: () => ({
      title: 'Returning Address of a Local Variable',
      explanation:
        'Local variables are destroyed when a function ends, leaving a dangling pointer. Return by value or pass an output pointer parameter instead.',
    }),
  },
  {
    regex: /undefined reference to\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'error',
    build: (match) => ({
      title: `Linker Couldn't Find \`${match[1]}\``,
      explanation:
        match[1] === 'main'
          ? 'Every C program must have an `int main()` function as its starting point.'
          : `You declared or called \`${match[1]}\`, but its body/definition is missing or misspelled.`,
    }),
  },
  {
    regex: /redefinition of\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'error',
    build: (match) => ({
      title: `Duplicate Name \`${match[1]}\``,
      explanation: `\`${match[1]}\` was already declared in this scope. To change its value, assign without repeating the type (e.g., \`${match[1]} = 5;\`).`,
    }),
  },
  {
    regex: /too (few|many) arguments to function\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'error',
    build: (match) => ({
      title: `Wrong Number of Arguments for \`${match[2]}()\``,
      explanation: `You passed too ${match[1]} arguments when calling \`${match[2]}()\`. Check its parameter list and match the exact count.`,
    }),
  },
  {
    regex: /void value not ignored as it ought to be|return-statement with a value, in function returning ['"`‘]void['"`’]|['"`‘]return['"`’] with a value, in function returning void/i,
    severity: 'error',
    build: () => ({
      title: '`void` Function Cannot Return a Value',
      explanation:
        'A `void` function performs an action without giving back a value. Either change its return type (e.g. `int`) or stop using its result in an expression.',
    }),
  },
  {
    regex: /control reaches end of non-void function/i,
    severity: 'warning',
    build: () => ({
      title: 'Missing `return` Statement',
      explanation:
        'This function promises to return a value (not `void`), but some path reaches the closing `}` without a `return`.',
    }),
  },
  {
    regex: /assignment to expression with array type/i,
    severity: 'error',
    build: () => ({
      title: 'Cannot Assign Directly to an Array or String',
      explanation:
        'In C, you cannot copy an array or string with `=` after declaration (e.g., `name = "Ada";`). Use `strcpy(name, "Ada");` from `<string.h>` or assign individual elements.',
    }),
  },
  {
    regex: /invalid type argument of unary\s+['"`‘]\*['"`’]/i,
    severity: 'error',
    build: () => ({
      title: 'Cannot Dereference a Non-Pointer',
      explanation:
        'The `*` dereference operator only works on pointer variables (like `int *p`), not ordinary values.',
    }),
  },
  {
    regex: /division by zero/i,
    severity: 'warning',
    build: () => ({
      title: 'Division by Zero',
      explanation:
        'Dividing or taking modulo by `0` causes undefined behavior or a crash at runtime.',
    }),
  },
  {
    regex: /unused variable\s+['"`‘]([a-zA-Z_]\w*)['"`’]/i,
    severity: 'warning',
    build: (match) => ({
      title: `Unused Variable \`${match[1]}\``,
      explanation: `You declared \`${match[1]}\` but never used it. Remove it or double-check if you meant to print/calculate with it.`,
    }),
  },
  {
    regex: /is used uninitialized/i,
    severity: 'warning',
    build: () => ({
      title: 'Variable Used Before Setting a Value',
      explanation:
        'Uninitialized local variables in C hold random garbage memory. Always give variables an initial value (e.g., `int sum = 0;`) before reading them.',
    }),
  },
];

function extractLineNumber(text: string): number | undefined {
  const match = text.match(/main\.c:(\d+):/);
  return match ? Number(match[1]) : undefined;
}

export function translateCompilerOutput(rawOutput: string): FriendlyCompilerHint[] {
  if (!rawOutput.trim()) return [];

  const hints: FriendlyCompilerHint[] = [];
  const seenTitles = new Set<string>();
  const lines = rawOutput.split('\n');

  for (const line of lines) {
    for (const pattern of ERROR_PATTERNS) {
      const match = line.match(pattern.regex);
      if (match) {
        const built = pattern.build(match, rawOutput);
        if (!seenTitles.has(built.title)) {
          seenTitles.add(built.title);
          hints.push({
            ...built,
            severity: pattern.severity,
            line: extractLineNumber(line),
          });
        }
      }
    }
  }

  // Fallback check across full output if line-by-line missed multi-line messages
  if (hints.length === 0) {
    for (const pattern of ERROR_PATTERNS) {
      const match = rawOutput.match(pattern.regex);
      if (match) {
        const built = pattern.build(match, rawOutput);
        if (!seenTitles.has(built.title)) {
          seenTitles.add(built.title);
          hints.push({
            ...built,
            severity: pattern.severity,
            line: extractLineNumber(rawOutput),
          });
        }
      }
    }
  }

  return hints;
}
