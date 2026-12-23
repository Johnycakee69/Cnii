import type { Lesson } from '../../types/curriculum';

export const FUNCTIONS_ADVANCED_LESSONS: Lesson[] = [
  // 29. C Math Functions
  {
    id: 'c-math-functions',
    section: 'c-functions',
    title: 'C Math Functions',
    subtitle: 'Use `<math.h>` for square roots (`sqrt`), powers (`pow`), rounding (`ceil`, `floor`, `round`), and absolute values (`fabs`).',
    kind: 'standard',
    keywords: ['math', 'math.h', 'sqrt', 'pow', 'ceil', 'floor', 'round', 'fabs', '-lm'],
    explanations: [
      {
        heading: 'What Is `<math.h>`?',
        paragraphs: [
          'C includes a built-in math library header **`#include <math.h>`** packed with ready-to-use functions for square roots, powers, rounding, and absolute values—so you never have to reinvent them from scratch!',
        ],
        syntax: {
          label: 'Using Math Functions',
          code: `#include <stdio.h>
#include <math.h>

double root = sqrt(25.0);  // 5.0
double p    = pow(2, 5);   // 32.0`,
          notes: [
            'On Linux/GCC, programs using `<math.h>` also link the math library with **`-lm`** (C-Bridge adds `-lm` automatically for you!).',
          ],
        },
      },
      {
        heading: 'Most Useful `<math.h>` Functions',
        table: {
          headers: ['Function', 'What It Computes', 'Example → Output'],
          rows: [
            ['`sqrt(x)`', 'Square root', '`sqrt(25)` → `5.0`'],
            ['`pow(a, b)`', '`a` raised to the power `b`', '`pow(2, 5)` → `32.0`'],
            ['`ceil(x)`', 'Rounds **UP** to nearest integer', '`ceil(2.1)` → `3.0`'],
            ['`floor(x)`', 'Rounds **DOWN** to nearest integer', '`floor(2.9)` → `2.0`'],
            ['`round(x)`', 'Rounds to nearest integer', '`round(2.5)` → `3.0`'],
            ['`fabs(x)`', 'Absolute value of a **`double`**', '`fabs(-4.2)` → `4.2`'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important — Return Type Is `double`!',
          text: 'Every function in the table above returns a **`double`**—always print them with **`%f`** (`%.0f` or `%.2f`), NEVER `%d`! Also use **`fabs()`** for decimals (`abs()` in `<stdlib.h>` is only for `int`).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode math helpers map cleanly to `<math.h>` functions.',
      pairs: [
        {
          label: 'Distance Formula',
          pseudocode: `SET dist TO SQRT((x2 - x1)^2 + (y2 - y1)^2)`,
          cCode: `#include <math.h>

double dist = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));`,
          note: 'Remember: never use `^` for squaring in C—use `pow(d, 2)` or `d * d`!',
        },
      ],
    },
    examples: [
      {
        id: 'math-ex-1',
        title: 'Hypotenuse With `sqrt()` and `pow()`',
        description: 'Compute `c = sqrt(a² + b²)` for a 3-4-5 right triangle.',
        code: `#include <stdio.h>
#include <math.h>

int main() {
    double a = 3.0, b = 4.0;
    double c = sqrt(pow(a, 2) + pow(b, 2));
    printf("Hypotenuse: %.2f\\n", c);
    return 0;
}`,
        expectedOutput: 'Hypotenuse: 5.00',
      },
      {
        id: 'math-ex-2',
        title: 'Rounding & Absolute Value',
        description: 'Compare `ceil`, `floor`, `round`, and `fabs`.',
        code: `#include <stdio.h>
#include <math.h>

int main() {
    printf("ceil(2.1)  = %.0f\\n", ceil(2.1));
    printf("floor(2.9) = %.0f\\n", floor(2.9));
    printf("fabs(-7.5) = %.1f\\n", fabs(-7.5));
    return 0;
}`,
        expectedOutput: 'ceil(2.1)  = 3\nfloor(2.9) = 2\nfabs(-7.5) = 7.5',
      },
    ],
    errorCallout: {
      title: 'Printing `sqrt()` or `pow()` With `%d` Instead of `%f`',
      buggyCode: `#include <stdio.h>
#include <math.h>

int main() {
    printf("%d\\n", sqrt(16));
    return 0;
}`,
      compilerError: `main.c:5:14: warning: format '%d' expects argument of type 'int', but argument 2 has type 'double' [-Wformat=]`,
      fixExplanation: '`sqrt()` returns a `double`—format it with `%.0f` or `%.2f` (or explicitly cast `(int)round(sqrt(16))`).',
      fixedCode: `#include <stdio.h>
#include <math.h>

int main() {
    printf("%.0f\\n", sqrt(16));
    return 0;
}`,
    },
    questions: [
      {
        id: 'math-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `printf("%.0f %.0f\\n", ceil(4.01), floor(4.99));` print?',
        options: ['`5 4`', '`4 5`', '`4 4`', '`5 5`'],
        correctIndex: 0,
        explanation: '`ceil(4.01)` rounds UP to `5.0`, while `floor(4.99)` rounds DOWN to `4.0`.',
      },
      {
        id: 'math-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What is the difference between `abs()` and `fabs()` in C?',
        options: [
          '`abs()` (in `<stdlib.h>`) is for `int`; `fabs()` (in `<math.h>`) is for `double`—using `abs(-3.7)` truncates to `3`!',
          'They are identical.',
          '`fabs()` only works on positive numbers.',
          '`abs()` returns a string.',
        ],
        correctIndex: 0,
        explanation: 'Use `fabs()` from `<math.h>` for decimals so fractional digits aren’t silently chopped off.',
      },
      {
        id: 'math-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which `<math.h>` function computes `base` raised to `exponent`? `____(base, exponent)`',
        placeholder: 'Function name...',
        acceptedAnswers: ['pow'],
        explanation: '`pow(base, exponent)` computes `base^exponent` as a `double`.',
      },
    ],
    problems: [
      {
        id: 'math-p1',
        title: 'Pseudocode to C: 2D Euclidean Distance',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read four `double` coordinates `x1 y1 x2 y2` and print the straight-line distance between `(x1, y1)` and `(x2, y2)` rounded to 2 decimal places.',
        pseudocode: `INPUT x1, y1, x2, y2
SET dx TO x2 - x1
SET dy TO y2 - y1
DISPLAY FORMAT_2_DECIMALS(SQRT(dx*dx + dy*dy))`,
        constraints: ['Include `<math.h>` and use `sqrt()`.'],
        sampleInput: '0 0 3 4',
        sampleOutput: '5.00',
        starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double x1, y1, x2, y2;
    scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);

    // Compute Euclidean distance and print with %.2f

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <math.h>

int main() {
    double x1, y1, x2, y2;
    scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);

    double dx = x2 - x1;
    double dy = y2 - y1;
    double dist = sqrt(dx * dx + dy * dy);
    printf("%.2f\\n", dist);
    return 0;
}`,
        hints: [
          'Compute `dx = x2 - x1` and `dy = y2 - y1`.',
          'Call `sqrt(dx * dx + dy * dy)` (or `sqrt(pow(dx, 2) + pow(dy, 2))`).',
          'Print with `printf("%.2f\\n", dist);`.',
        ],
        testCases: [
          { stdin: '0 0 3 4\n', expectedStdout: '5.00', description: '3-4-5 triangle' },
          { stdin: '1 2 4 6\n', expectedStdout: '5.00', description: 'Shifted 3-4-5' },
          { stdin: '-1 -1 1 1\n', expectedStdout: '2.83', hidden: true },
        ],
      },
      {
        id: 'math-p2',
        title: 'Fix the Packaging Boxes Calculator (`ceil`)',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Each box holds `capacity` items. Given `items` and `capacity`, compute the minimum number of boxes needed (rounding UP using `ceil()`!). Fix the integer division and format specifier bugs.',
        constraints: ['`1 <= items, capacity <= 10000`.', 'Use `ceil()`.'],
        sampleInput: '10 3',
        sampleOutput: '4',
        starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    int items, capacity;
    scanf("%d %d", &items, &capacity);

    double boxes = ceil(items / capacity);
    printf("%d\\n", boxes);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <math.h>

int main() {
    int items, capacity;
    scanf("%d %d", &items, &capacity);

    double boxes = ceil((double)items / capacity);
    printf("%.0f\\n", boxes);
    return 0;
}`,
        hints: [
          'Look at `items / capacity` inside `ceil(...)`: integer division turns `10 / 3` into `3` BEFORE `ceil` even sees it!',
          'Cast `(double)items / capacity` so `ceil(3.333...)` rounds up to `4.0`.',
          'Print the `double` cleanly using `%.0f` (instead of `%d`).',
        ],
        testCases: [
          { stdin: '10 3\n', expectedStdout: '4', description: '10 items in boxes of 3' },
          { stdin: '9 3\n', expectedStdout: '3', description: 'Exact fit' },
          { stdin: '1 5\n', expectedStdout: '1', hidden: true },
        ],
      },
      {
        id: 'math-p3',
        title: 'Compound Interest Growth (`pow`)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given principal `P` (`double`), annual rate `r` as a decimal (e.g., `0.05` for 5%), and whole years `t` (`int`), compute final balance `A = P * pow(1 + r, t)` and print it to 2 decimal places.',
        constraints: ['`0 <= P <= 1000000`, `0 <= r <= 1`, `0 <= t <= 50`.'],
        sampleInput: '1000 0.05 3',
        sampleOutput: '1157.63',
        starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double P, r;
    int t;
    scanf("%lf %lf %d", &P, &r, &t);

    // Compute compound balance using pow() and print %.2f

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <math.h>

int main() {
    double P, r;
    int t;
    scanf("%lf %lf %d", &P, &r, &t);

    double amount = P * pow(1.0 + r, t);
    printf("%.2f\\n", amount);
    return 0;
}`,
        hints: [
          'Use `pow(1.0 + r, t)` from `<math.h>`.',
          'Multiply by `P` and store in `double amount`.',
          'Print with `printf("%.2f\\n", amount);`.',
        ],
        testCases: [
          { stdin: '1000 0.05 3\n', expectedStdout: '1157.63', description: '$1000 at 5% for 3 yrs' },
          { stdin: '500 0.10 0\n', expectedStdout: '500.00', description: '0 years' },
          { stdin: '250 0.08 5\n', expectedStdout: '367.33', hidden: true },
        ],
      },
    ],
  },

  // 30. C Inline Functions
  {
    id: 'c-inline-functions',
    section: 'c-functions',
    title: 'C Inline Functions',
    subtitle: 'Optimize tiny, frequently-called helpers with `static inline`—and learn why inline functions beat `#define` macros.',
    kind: 'standard',
    keywords: ['inline', 'static inline', 'optimization', 'macro', 'performance', 'function call'],
    explanations: [
      {
        heading: 'What Is an Inline Function?',
        paragraphs: [
          'Every normal function call has a tiny overhead: jumping to the function’s code, creating a stack frame, and jumping back. Marking a **very small helper** (1–3 lines, like `square(x)` or `minInt(a, b)`) with **`static inline`** ==suggests that GCC paste the function’s body directly at the call site==, eliminating call overhead!',
        ],
        syntax: {
          label: 'Safe C11 Inline Function Syntax',
          code: `static inline int square(int x) {
    return x * x;
}`,
          notes: [
            'Always pair **`static inline`** in single-file C11 code—bare `inline` without `static` can fail to link (`undefined reference`) when compiling without optimization flags (`-O0`)!',
            '`inline` is a **hint** to the compiler, not a command; keep inline functions short and never mark large or recursive functions `inline`.',
          ],
        },
      },
      {
        heading: 'Why `static inline` Beats `#define` Macros',
        paragraphs: [
          'Old C code often used `#define SQ(x) ((x) * (x))` for speed, which blindly copy-pastes raw text and creates nasty bugs. `static inline` gives you the same speed **safely**:',
        ],
        table: {
          headers: ['Feature', '`#define SQ(x) ((x)*(x))`', '`static inline int sq(int x)`'],
          rows: [
            ['Type checking', 'None (blind text replacement)', '**Full C type checking!**'],
            ['Side-effect safety', 'Buggy! `SQ(i++)` runs `i++` **TWICE**!', '==Safe! Evaluates `i++` only **ONCE**=='],
            ['Parentheses bugs', '`#define CUBE(x) x*x*x` breaks on `a + 1`', 'Always evaluates argument `a + 1` first'],
          ],
        },
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'Whenever you want a tiny, super-fast helper function in C11, write **`static inline`** instead of `#define` macros!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'It works identically to a normal C function, just prefixed with `static inline`.',
      pairs: [
        {
          label: 'Tiny Helper Function',
          pseudocode: `INLINE FUNCTION square(x)
  RETURN x * x
END FUNCTION`,
          cCode: `static inline int square(int x) {
    return x * x;
}`,
          note: 'Writing `static inline` ensures clean compilation at both `-O0` (debug) and `-O2` (release)!',
        },
      ],
    },
    examples: [
      {
        id: 'inl-ex-1',
        title: '`static inline` Min & Max Helpers',
        description: 'Fast, type-safe, and evaluated only once per argument.',
        code: `#include <stdio.h>

static inline int minInt(int a, int b) {
    return (a < b) ? a : b;
}

static inline int maxInt(int a, int b) {
    return (a > b) ? a : b;
}

int main() {
    printf("min(8, 3) = %d\\n", minInt(8, 3));
    printf("max(8, 3) = %d\\n", maxInt(8, 3));
    return 0;
}`,
        expectedOutput: 'min(8, 3) = 3\nmax(8, 3) = 8',
      },
      {
        id: 'inl-ex-2',
        title: 'Safe With `i++` (Unlike a Macro!)',
        description: '`square(i++)` evaluates `i++` strictly once, so `square(3)` is `9` and `i` becomes `4`.',
        code: `#include <stdio.h>

static inline int square(int x) {
    return x * x;
}

int main() {
    int i = 3;
    int res = square(i++);
    printf("square(i++) = %d, i is now %d\\n", res, i);
    return 0;
}`,
        expectedOutput: 'square(i++) = 9, i is now 4',
      },
    ],
    errorCallout: {
      title: 'Using Bare `inline` Without `static` at `-O0` (Linker Error)',
      buggyCode: `#include <stdio.h>

inline int doubleIt(int x) {
    return x * 2;
}

int main() {
    printf("%d\\n", doubleIt(5));
    return 0;
}`,
      compilerError: `undefined reference to 'doubleIt'
collect2: error: ld returned 1 exit status`,
      fixExplanation: 'In C11, pair `inline` with `static` (`static inline int doubleIt(int x)`) so GCC always emits a local definition when inlining isn’t enabled.',
      fixedCode: `#include <stdio.h>

static inline int doubleIt(int x) {
    return x * 2;
}

int main() {
    printf("%d\\n", doubleIt(5));
    return 0;
}`,
    },
    questions: [
      {
        id: 'inl-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why should single-file C11 inline helpers use `static inline` instead of bare `inline`?',
        options: [
          'Bare `inline` in C11 requires a separate external definition when GCC compiles without optimization (`-O0`), causing a linker error.',
          '`inline` alone is a syntax error in C11.',
          '`static` makes the function run twice as fast.',
          'Bare `inline` only works for `void` functions.',
        ],
        correctIndex: 0,
        explanation: 'In C99/C11, `static inline` keeps the function internal to the file and links cleanly at every optimization level.',
      },
      {
        id: 'inl-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'With `static inline int sq(int x) { return x * x; }`, what does `int n = 4; int r = sq(n++); printf("%d %d", r, n);` print?',
        options: ['`16 5`', '`20 6`', '`25 5`', 'Undefined macro expansion'],
        correctIndex: 0,
        explanation: 'Unlike `#define SQ(x) ((x)*(x))` (which evaluates `n++` twice!), an inline function evaluates `n++` once (`4`) and returns `4 * 4 = 16`, leaving `n = 5`.',
      },
      {
        id: 'inl-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Complete the safe C11 inline keyword pair: `______ ______ int add1(int x) { return x + 1; }`',
        placeholder: 'Two words...',
        acceptedAnswers: ['static inline'],
        explanation: '`static inline` is the standard, portable C11 way to write inline helper functions.',
      },
    ],
    problems: [
      {
        id: 'inl-p1',
        title: 'Pseudocode to C: `static inline` Clamp Helper',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write `static inline int clamp(int x, int lo, int hi)` that returns `lo` if `x < lo`, `hi` if `x > hi`, else `x`. Read `x lo hi` in `main()` and print `clamp(x, lo, hi)`.',
        pseudocode: `INLINE FUNCTION clamp(x, lo, hi)
  IF x < lo THEN RETURN lo
  IF x > hi THEN RETURN hi
  RETURN x
END FUNCTION`,
        constraints: ['Must declare `clamp` using `static inline`.'],
        sampleInput: '150 0 100',
        sampleOutput: '100',
        starterCode: `#include <stdio.h>

// Write static inline int clamp(int x, int lo, int hi)

int main() {
    int x, lo, hi;
    scanf("%d %d %d", &x, &lo, &hi);
    printf("%d\\n", clamp(x, lo, hi));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

static inline int clamp(int x, int lo, int hi) {
    if (x < lo) return lo;
    if (x > hi) return hi;
    return x;
}

int main() {
    int x, lo, hi;
    scanf("%d %d %d", &x, &lo, &hi);
    printf("%d\\n", clamp(x, lo, hi));
    return 0;
}`,
        hints: [
          'Prefix the helper signature with `static inline int`.',
          'Check `if (x < lo) return lo;` and `if (x > hi) return hi;`, otherwise `return x;`.',
          '`main()` already reads `x, lo, hi` and prints `clamp(x, lo, hi)`.',
        ],
        testCases: [
          { stdin: '150 0 100\n', expectedStdout: '100', description: 'Above max' },
          { stdin: '-5 0 100\n', expectedStdout: '0', description: 'Below min' },
          { stdin: '42 10 50\n', expectedStdout: '42', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'static\\s+inline', message: 'Use `static inline` to define `clamp`.' },
        ],
      },
      {
        id: 'inl-p2',
        title: 'Replace a Buggy Macro With `static inline`',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This macro `CUBE(x)` breaks when called as `CUBE(a + 1)` because of missing parentheses and double-evaluation! Replace `#define CUBE(x)` with a clean `static inline int cube(int x)` function (keep `main()` printing `cube(a + 1)`).',
        constraints: ['Use `static inline int cube(int x)`.'],
        sampleInput: '2',
        sampleOutput: '27',
        starterCode: `#include <stdio.h>

#define cube(x) x * x * x

int main() {
    int a;
    scanf("%d", &a);
    printf("%d\\n", cube(a + 1));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

static inline int cube(int x) {
    return x * x * x;
}

int main() {
    int a;
    scanf("%d", &a);
    printf("%d\\n", cube(a + 1));
    return 0;
}`,
        hints: [
          'With the macro, `cube(2 + 1)` expanded to `2 + 1 * 2 + 1 * 2 + 1` = `7` instead of `27`!',
          'Delete `#define cube(x) ...` and write `static inline int cube(int x) { return x * x * x; }`.',
          'Now `a + 1` is evaluated first (`3`), and `3 * 3 * 3` cleanly returns `27`.',
        ],
        testCases: [
          { stdin: '2\n', expectedStdout: '27', description: '(2+1)^3 = 27' },
          { stdin: '0\n', expectedStdout: '1', description: '(0+1)^3 = 1' },
          { stdin: '4\n', expectedStdout: '125', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'static\\s+inline\\s+int\\s+cube', message: 'Replace the macro with `static inline int cube(int x)`.' },
        ],
      },
    ],
  },

  // 31. C Recursion
  {
    id: 'c-recursion',
    section: 'c-functions',
    title: 'C Recursion',
    subtitle: 'Solve self-similar problems with functions that call themselves—always pairing a **base case** with a **recursive step**.',
    kind: 'standard',
    keywords: ['recursion', 'base case', 'call stack', 'stack overflow', 'factorial', 'fibonacci', 'gcd'],
    visualizer: 'recursion',
    explanations: [
      {
        heading: 'What Is Recursion?',
        paragraphs: [
          '**Recursion** is a technique where ==a function solves a problem by calling **itself** on a smaller version of the same problem==—like opening nested Russian dolls until you reach the tiniest doll inside!',
          'Each self-call pushes a fresh **stack frame** onto the computer’s **call stack** (with its own copy of local parameters). Once the smallest problem returns an answer, the frames unwind one by one back up to the original call.',
        ],
      },
      {
        heading: 'The 2 Mandatory Parts of Every Recursive Function',
        syntax: {
          label: 'Recursive Blueprint (Factorial)',
          code: `int fact(int n) {
    if (n <= 1) return 1;        // 1. Base Case (stops recursion!)
    return n * fact(n - 1);      // 2. Recursive Step (shrinks toward base case)
}`,
          notes: [
            '**1. Base Case:** The stopping condition—a tiny input solved directly without recursing (`n <= 1` returns `1`).',
            '**2. Recursive Step:** Calls the function with an input that moves **closer to the base case** (`n - 1`, never `n` or `n + 1`!).',
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Stack Overflow!',
          text: 'If you forget the **base case**—or your recursive step moves away from it—the function calls itself endlessly until the call stack runs out of RAM and crashes with a **Stack Overflow** (Segmentation Fault)!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Recursive mathematical definitions translate almost line-for-line into C.',
      pairs: [
        {
          label: 'Recursive Factorial',
          pseudocode: `FUNCTION fact(n)
  IF n <= 1 THEN RETURN 1
  RETURN n * fact(n - 1)
END FUNCTION`,
          cCode: `int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`,
          note: 'Step through the interactive Call Stack Visualizer below to watch frames push and unwind!',
        },
      ],
    },
    examples: [
      {
        id: 'rec-ex-1',
        title: 'Recursive Sum of 1..N',
        description: '`sumTo(4)` becomes `4 + sumTo(3)` → `4 + 3 + 2 + 1 = 10`.',
        code: `#include <stdio.h>

int sumTo(int n) {
    if (n <= 0) return 0;
    return n + sumTo(n - 1);
}

int main() {
    printf("sumTo(5) = %d\\n", sumTo(5));
    return 0;
}`,
        expectedOutput: 'sumTo(5) = 15',
      },
      {
        id: 'rec-ex-2',
        title: 'Recursive Power (`base^exp`)',
        description: 'Base case `exp == 0` returns `1`.',
        code: `#include <stdio.h>

int intPow(int base, int exp) {
    if (exp == 0) return 1;
    return base * intPow(base, exp - 1);
}

int main() {
    printf("2^6 = %d\\n", intPow(2, 6));
    return 0;
}`,
        expectedOutput: '2^6 = 64',
      },
    ],
    errorCallout: {
      title: 'Missing Base Case (Stack Overflow Crash)',
      buggyCode: `#include <stdio.h>

int countdown(int n) {
    return countdown(n - 1); // Never stops!
}

int main() {
    printf("%d\\n", countdown(5));
    return 0;
}`,
      compilerError: `(Compiles, then crashes at runtime with Segmentation Fault / Stack Overflow!)`,
      fixExplanation: 'Add a base case `if (n <= 0) return 0;` before the recursive call so the stack unwinds cleanly.',
      fixedCode: `#include <stdio.h>

int countdown(int n) {
    if (n <= 0) return 0;
    return countdown(n - 1);
}

int main() {
    printf("%d\\n", countdown(5));
    return 0;
}`,
    },
    questions: [
      {
        id: 'rec-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `mystery(3)` print?',
        code: `void mystery(int n) {
    if (n == 0) return;
    mystery(n - 1);
    printf("%d ", n);
}`,
        options: ['`1 2 3 ` (prints while unwinding!)', '`3 2 1 `', '`0 1 2 3 `', 'Infinite loop'],
        correctIndex: 0,
        explanation: 'Because `printf` runs AFTER `mystery(n - 1)`, the deepest call `mystery(1)` prints first as the stack unwinds!',
      },
      {
        id: 'rec-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens when you call `badFact(3)`?',
        code: `int badFact(int n) {
    if (n == 1) return 1;
    return n * badFact(n + 1);
}`,
        options: [
          'Stack overflow! `n + 1` moves AWAY from the base case `n == 1` instead of toward it.',
          'Returns `6`.',
          'Returns `1`.',
          'Compiler error.',
        ],
        correctIndex: 0,
        explanation: 'Every recursive step must make progress TOWARD the base case (`n - 1`, not `n + 1`).',
      },
      {
        id: 'rec-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What is the stopping condition inside a recursive function called? (Two words)',
        placeholder: 'Two words...',
        acceptedAnswers: ['base case'],
        explanation: 'A **base case** stops recursion so the call stack can unwind without overflowing.',
      },
    ],
    problems: [
      {
        id: 'rec-p1',
        title: 'Pseudocode to C: Recursive Fibonacci',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write a recursive function `int fib(int n)` where `fib(0) = 0`, `fib(1) = 1`, and `fib(n) = fib(n - 1) + fib(n - 2)`. Read `n` and print `fib(n)`.',
        pseudocode: `FUNCTION fib(n)
  IF n <= 1 THEN RETURN n
  RETURN fib(n - 1) + fib(n - 2)
END FUNCTION`,
        constraints: ['`0 <= n <= 30`.', 'Must call `fib` recursively.'],
        sampleInput: '7',
        sampleOutput: '13',
        starterCode: `#include <stdio.h>

// Write recursive int fib(int n)

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\\n", fib(n));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\\n", fib(n));
    return 0;
}`,
        hints: [
          'Handle both base cases at once with `if (n <= 1) return n;`.',
          'For `n >= 2`, return the sum of the two previous Fibonacci numbers.',
          'Write `return fib(n - 1) + fib(n - 2);`.',
        ],
        testCases: [
          { stdin: '7\n', expectedStdout: '13', description: 'fib(7) = 13' },
          { stdin: '0\n', expectedStdout: '0', description: 'Base case 0' },
          { stdin: '1\n', expectedStdout: '1', description: 'Base case 1' },
          { stdin: '10\n', expectedStdout: '55', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'fib\\s*\\([^)]*-\\s*1\\s*\\)', message: 'Implement `fib(n)` using recursion (`fib(n - 1)`).' },
        ],
      },
      {
        id: 'rec-p2',
        title: 'Fix the Recursive Digit Sum',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This recursive `digitSum(int n)` is missing its base case and passes `n` unchanged instead of `n / 10`. Fix both bugs!',
        constraints: ['`0 <= n <= 1000000000`.', 'Keep `digitSum` recursive.'],
        sampleInput: '538',
        sampleOutput: '16',
        starterCode: `#include <stdio.h>

int digitSum(int n) {
    return (n % 10) + digitSum(n);
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\\n", digitSum(n));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int digitSum(int n) {
    if (n == 0) return 0;
    return (n % 10) + digitSum(n / 10);
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\\n", digitSum(n));
    return 0;
}`,
        hints: [
          'What should `digitSum(0)` return to stop the recursion? `0`!',
          'Each recursive step should strip off the last digit using `n / 10`.',
          'Add `if (n == 0) return 0;` and change `digitSum(n)` to `digitSum(n / 10)`.',
        ],
        testCases: [
          { stdin: '538\n', expectedStdout: '16', description: '5+3+8 = 16' },
          { stdin: '0\n', expectedStdout: '0', description: 'Base case 0' },
          { stdin: '9001\n', expectedStdout: '10', hidden: true },
        ],
      },
      {
        id: 'rec-p3',
        title: 'Euclid’s Recursive GCD',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write a recursive function `int gcd(int a, int b)` using Euclid’s algorithm: if `b == 0`, return `a`; otherwise return `gcd(b, a % b)`. Read two positive integers and print their greatest common divisor.',
        constraints: ['`1 <= a, b <= 1000000`.', 'Must use recursion.'],
        sampleInput: '48 18',
        sampleOutput: '6',
        starterCode: `#include <stdio.h>

// Implement recursive int gcd(int a, int b)

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\\n", gcd(a, b));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\\n", gcd(a, b));
    return 0;
}`,
        hints: [
          'Base case: when `b == 0`, the GCD is `a`.',
          'Recursive step: call `gcd(b, a % b)`.',
          'Just two lines inside `gcd`: `if (b == 0) return a; return gcd(b, a % b);`!',
        ],
        testCases: [
          { stdin: '48 18\n', expectedStdout: '6', description: 'gcd(48, 18) = 6' },
          { stdin: '17 13\n', expectedStdout: '1', description: 'Coprime numbers' },
          { stdin: '100 25\n', expectedStdout: '25', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'return\\s+gcd\\s*\\(', message: 'Implement `gcd` recursively.' },
        ],
      },
    ],
  },

  // 32. C Function Pointers
  {
    id: 'c-function-pointers',
    section: 'c-functions',
    title: 'C Function Pointers',
    subtitle: 'Store a function’s address in a pointer (`int (*op)(int, int)`), pass callbacks into functions, and dispatch operations dynamically.',
    kind: 'standard',
    keywords: ['function pointers', 'callback', 'dispatch', 'higher-order', 'pointer syntax', '(*fp)'],
    explanations: [
      {
        heading: 'What Is a Function Pointer?',
        paragraphs: [
          'Earlier you learned that variables live at memory addresses and can be pointed to with pointers. In C, ==functions also live in memory—so a **function pointer** stores the address of a function==, letting you switch which function runs at runtime or pass a function as an argument (**callback**)!',
        ],
        syntax: {
          label: 'Function Pointer Syntax',
          code: `returnType (*pointerName)(paramTypes) = targetFunction;

// Example: pointer to a function taking (int, int) and returning int
int (*op)(int, int) = add;
int result = op(4, 5); // Calls add(4, 5) -> 9`,
          notes: [
            'Notice **`(*op)` MUST be wrapped in parentheses**! Without them, `int *op(int, int)` declares a normal function returning an `int *` pointer.',
            'Assign using the function’s bare name (`op = add;`)—**NEVER add `()`** when assigning (`add()` tries to call it!).',
          ],
        },
      },
      {
        heading: 'Passing Functions as Callbacks',
        paragraphs: [
          'You can pass a function pointer into another function to customize what it does—for example, `void applyAll(int arr[], int n, int (*fn)(int))` can double, square, or negate every element depending on which function you pass in!',
        ],
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'The function pointer’s **return type and parameter types** must match the target function’s signature 100%.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Passing an operation or callback by name in pseudocode becomes a typed function pointer in C.',
      pairs: [
        {
          label: 'Callback Parameter',
          pseudocode: `FUNCTION compute(a, b, operation)
  RETURN operation(a, b)
END FUNCTION

DISPLAY compute(6, 7, multiply)`,
          cCode: `int compute(int a, int b, int (*op)(int, int)) {
    return op(a, b);
}

printf("%d\\n", compute(6, 7, multiply));`,
          note: 'A function’s name (`multiply`) automatically converts to its function address—no `&` needed (though `&multiply` works too).',
        },
      ],
    },
    examples: [
      {
        id: 'fp2-ex-1',
        title: 'Dynamic Operation Selector',
        description: 'Swap which function `op` points to at runtime.',
        code: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main() {
    int (*op)(int, int) = add;
    printf("add: %d\\n", op(6, 4));

    op = mul;
    printf("mul: %d\\n", op(6, 4));
    return 0;
}`,
        expectedOutput: 'add: 10\nmul: 24',
      },
      {
        id: 'fp2-ex-2',
        title: 'Callback Transformation on an Array',
        description: 'Pass `square` into `transform()` to update every element in place.',
        code: `#include <stdio.h>

int square(int x) { return x * x; }

void transform(int arr[], int n, int (*fn)(int)) {
    for (int i = 0; i < n; i++) {
        arr[i] = fn(arr[i]);
    }
}

int main() {
    int a[4] = {1, 2, 3, 4};
    transform(a, 4, square);
    for (int i = 0; i < 4; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        expectedOutput: '1 4 9 16',
      },
    ],
    errorCallout: {
      title: 'Missing Parentheses Around `(*fp)` or Calling With `()` When Assigning',
      buggyCode: `#include <stdio.h>

int add(int a, int b) { return a + b; }

int main() {
    int (*fp)(int, int) = add(); // Wrong: () tries to CALL add instead of storing it!
    printf("%d\\n", fp(2, 3));
    return 0;
}`,
      compilerError: `main.c:6:27: error: too few arguments to function 'add'`,
      fixExplanation: 'Omit `()` when assigning a function to a pointer: `int (*fp)(int, int) = add;`.',
      fixedCode: `#include <stdio.h>

int add(int a, int b) { return a + b; }

int main() {
    int (*fp)(int, int) = add;
    printf("%d\\n", fp(2, 3));
    return 0;
}`,
    },
    questions: [
      {
        id: 'fp2-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What is the difference between `int (*f)(int)` and `int *f(int)`?',
        options: [
          '`int (*f)(int)` is a **pointer to a function** returning `int`; `int *f(int)` declares a **function** returning an `int *` pointer.',
          'They mean the exact same thing.',
          'The parentheses are just for style.',
          'Neither is valid C.',
        ],
        correctIndex: 0,
        explanation: 'Parentheses around `(*f)` bind `*` to `f` first, making `f` a pointer to a function rather than a function returning a pointer.',
      },
      {
        id: 'fp2-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int inc(int x) { return x + 1; }
int twice(int (*fn)(int), int v) {
    return fn(fn(v));
}
int main() {
    printf("%d\\n", twice(inc, 5));
    return 0;
}`,
        options: ['`7`', '`6`', '`10`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`fn(5)` returns `6`, and `fn(6)` returns `7`.',
      },
      {
        id: 'fp2-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Declare a function pointer named `fp` pointing to a function taking one `int` and returning `int`: `int _____(int);`',
        placeholder: 'e.g. (*...)',
        acceptedAnswers: ['(*fp)'],
        explanation: 'Wrap `*fp` in parentheses: `int (*fp)(int);`.',
      },
    ],
    problems: [
      {
        id: 'fp2-p1',
        title: 'Pseudocode to C: Function-Pointer Calculator',
        category: 'pseudocode-to-c',
        difficulty: 'Medium',
        statement: 'Define `add`, `sub`, and `mul` functions. In `main()`, read `a`, `b`, and operator char `op` (`+`, `-`, `*`), assign a function pointer `int (*fn)(int, int)` to the matching function, and print `fn(a, b)`.',
        pseudocode: `INPUT a, b, op
MATCH op
  '+': SET fn TO add
  '-': SET fn TO sub
  '*': SET fn TO mul
END MATCH
DISPLAY fn(a, b)`,
        constraints: ['Use a function pointer variable `int (*fn)(int, int)`.', '`op` is always `+`, `-`, or `*`.'],
        sampleInput: '8 5 -',
        sampleOutput: '3',
        starterCode: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }

int main() {
    int a, b;
    char op;
    scanf("%d %d %c", &a, &b, &op);

    // Declare int (*fn)(int, int), assign based on op, and print fn(a, b)

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }

int main() {
    int a, b;
    char op;
    scanf("%d %d %c", &a, &b, &op);

    int (*fn)(int, int) = add;
    if (op == '-') fn = sub;
    else if (op == '*') fn = mul;

    printf("%d\\n", fn(a, b));
    return 0;
}`,
        hints: [
          'Declare `int (*fn)(int, int) = add;` (defaulting to `add`).',
          'Reassign `fn = sub;` when `op == \'-\'` and `fn = mul;` when `op == \'*\'` (notice: NO `()` on `sub`/`mul`!).',
          'Invoke it with `printf("%d\\n", fn(a, b));`.',
        ],
        testCases: [
          { stdin: '8 5 -\n', expectedStdout: '3', description: 'Subtraction via fn ptr' },
          { stdin: '6 7 *\n', expectedStdout: '42', description: 'Multiplication via fn ptr' },
          { stdin: '11 9 +\n', expectedStdout: '20', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\(\\*\\w+\\)\\s*\\(', message: 'Declare and invoke a function pointer `int (*fn)(int, int)`.' },
        ],
      },
      {
        id: 'fp2-p2',
        title: 'Fix the Broken Callback Signature',
        category: 'fix-or-complete',
        difficulty: 'Medium',
        statement: '`applyAll` should apply callback `fn` to every element in `arr`. Fix the missing parentheses in its function pointer parameter and the buggy `()` in `main()`!',
        constraints: ['`1 <= n <= 50`.'],
        sampleInput: '4\n1 2 3 4',
        sampleOutput: '2 4 6 8',
        starterCode: `#include <stdio.h>

int doubleVal(int x) { return x * 2; }

void applyAll(int arr[], int n, int *fn(int)) {
    for (int i = 0; i < n; i++) {
        arr[i] = fn(arr[i]);
    }
}

int main() {
    int n, arr[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    applyAll(arr, n, doubleVal());
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int doubleVal(int x) { return x * 2; }

void applyAll(int arr[], int n, int (*fn)(int)) {
    for (int i = 0; i < n; i++) {
        arr[i] = fn(arr[i]);
    }
}

int main() {
    int n, arr[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    applyAll(arr, n, doubleVal);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
        hints: [
          'In `applyAll`, `int *fn(int)` is missing parentheses around `(*fn)`.',
          'In `main()`, `doubleVal()` calls the function with 0 args instead of passing its address.',
          'Change parameter to `int (*fn)(int)` and pass `doubleVal` (no parentheses).',
        ],
        testCases: [
          { stdin: '4\n1 2 3 4\n', expectedStdout: '2 4 6 8', description: 'Doubles each element' },
          { stdin: '3\n-5 0 7\n', expectedStdout: '-10 0 14', hidden: true },
        ],
      },
      {
        id: 'fp2-p3',
        title: 'Custom Filter Counter Callback (`countMatching`)',
        category: 'from-scratch',
        difficulty: 'Challenge',
        statement: 'Write `int countMatching(int arr[], int n, bool (*pred)(int))` that counts how many elements in `arr` satisfy predicate `pred`. Read `mode` (`1` = count evens, `2` = count positives), then `n` and `n` integers, and print the count using `countMatching` with `isEven` or `isPositive`!',
        constraints: ['`1 <= n <= 100`.', 'Pass `isEven` or `isPositive` as a function pointer callback into `countMatching`.'],
        sampleInput: '1 5\n-2 3 4 5 6',
        sampleOutput: '3',
        starterCode: `#include <stdio.h>
#include <stdbool.h>

bool isEven(int x) { return x % 2 == 0; }
bool isPositive(int x) { return x > 0; }

// Implement int countMatching(int arr[], int n, bool (*pred)(int))

int main() {
    int mode, n, arr[100];
    scanf("%d %d", &mode, &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    // Pass isEven if mode == 1 else isPositive into countMatching

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

bool isEven(int x) { return x % 2 == 0; }
bool isPositive(int x) { return x > 0; }

int countMatching(int arr[], int n, bool (*pred)(int)) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (pred(arr[i])) {
            count++;
        }
    }
    return count;
}

int main() {
    int mode, n, arr[100];
    scanf("%d %d", &mode, &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    bool (*chosen)(int) = (mode == 1) ? isEven : isPositive;
    printf("%d\\n", countMatching(arr, n, chosen));
    return 0;
}`,
        hints: [
          'Inside `countMatching`, loop `i` from `0` to `n - 1` and increment `count` whenever `pred(arr[i])` is `true`.',
          'In `main()`, pick `isEven` if `mode == 1`, otherwise `isPositive`.',
          'Call `printf("%d\\n", countMatching(arr, n, (mode == 1) ? isEven : isPositive));`.',
        ],
        testCases: [
          { stdin: '1 5\n-2 3 4 5 6\n', expectedStdout: '3', description: 'Mode 1: count evens (-2, 4, 6)' },
          { stdin: '2 5\n-2 3 4 5 6\n', expectedStdout: '4', description: 'Mode 2: count positives (3, 4, 5, 6)' },
          { stdin: '2 3\n-5 0 -1\n', expectedStdout: '0', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'bool\\s*\\(\\*\\w+\\)\\s*\\(\\s*int', message: 'Use a `bool (*pred)(int)` function pointer parameter.' },
        ],
      },
    ],
  },
];
