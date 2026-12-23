import type { Lesson } from '../../types/curriculum';

export const CONTROL_FLOW_LESSONS: Lesson[] = [
  // 13. C If...Else
  {
    id: 'c-if-else',
    section: 'c-tutorial',
    title: 'C If...Else',
    subtitle: 'Translate pseudocode decisions into C `if`, `else if`, `else`, and the compact ternary operator `? :`.',
    kind: 'standard',
    keywords: ['if', 'else', 'else if', 'conditions', 'branching', 'ternary', 'comparison'],
    explanations: [
      {
        heading: 'What Are Conditions & `if` Statements?',
        paragraphs: [
          'Programs make decisions by testing **conditions** (such as `score >= 60` or `age >= 18`). In C, an **`if` statement** runs a block of code ==ONLY if its condition is true (`1` or non-zero)==.',
        ],
        syntax: {
          label: 'if / else if / else Syntax',
          code: `if (condition1) {
    // runs if condition1 is true
} else if (condition2) {
    // runs if condition1 is false AND condition2 is true
} else {
    // runs if ALL above conditions are false
}`,
          notes: [
            'Always wrap the condition in **parentheses `( )`**.',
            'There is **NO `THEN` keyword** in C—jump straight into curly braces `{ }`!',
            'Notice `else if` is written as **two separate words**.',
          ],
        },
      },
      {
        heading: 'How `else if` Chains Execute',
        paragraphs: [
          'In an `if / else if / else` ladder, C checks each condition from top to bottom and ==executes ONLY the **first** matching branch==—all remaining branches are skipped!',
        ],
        callout: {
          variant: 'warning',
          title: 'Two Classic Beginner Mistakes',
          text: '1) Always use **`==`** to test equality (writing `if (x = 5)` assigns `5` instead of comparing!). 2) Never put a semicolon `;` right after `if (condition)`—that breaks the `if` immediately!',
        },
      },
      {
        heading: 'Short-Hand `if...else` (Ternary Operator `? :`)',
        paragraphs: [
          'When you simply want to pick one of two values in a single line, C provides the **ternary operator**:',
        ],
        syntax: {
          label: 'Ternary Operator Syntax',
          code: `variable = (condition) ? valueIfTrue : valueIfFalse;`,
          notes: [
            'Example: `int max = (a > b) ? a : b;` picks `a` if `a > b`, otherwise `b`.',
          ],
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Drop `THEN` and `END IF`, wrap the condition in `( )`, and wrap each branch in `{ }`.',
      pairs: [
        {
          label: 'Multi-Way Decision',
          pseudocode: `IF temp > 30 THEN
  DISPLAY "Hot"
ELSE IF temp >= 18 THEN
  DISPLAY "Warm"
ELSE
  DISPLAY "Cool"
END IF`,
          cCode: `if (temp > 30) {
    printf("Hot\\n");
} else if (temp >= 18) {
    printf("Warm\\n");
} else {
    printf("Cool\\n");
}`,
          note: 'Notice C uses two words `else if` (not `elif` or `elseif`).',
        },
      ],
    },
    examples: [
      {
        id: 'if-ex-1',
        title: 'Positive, Negative, or Zero',
        description: 'Only the first matching branch executes.',
        code: `#include <stdio.h>

int main() {
    int n = -7;
    if (n > 0) {
        printf("Positive\\n");
    } else if (n < 0) {
        printf("Negative\\n");
    } else {
        printf("Zero\\n");
    }
    return 0;
}`,
        expectedOutput: 'Negative',
      },
      {
        id: 'if-ex-2',
        title: 'Ternary Operator Shorthand',
        description: 'Pick the larger of two numbers in one concise line.',
        code: `#include <stdio.h>

int main() {
    int a = 14, b = 29;
    int bigger = (a > b) ? a : b;
    printf("Max: %d\\n", bigger);
    return 0;
}`,
        expectedOutput: 'Max: 29',
      },
    ],
    errorCallout: {
      title: 'Using `=` Instead of `==` Inside `if` (or Putting `;` Right After `if (...)`)',
      buggyCode: `#include <stdio.h>

int main() {
    int x = 3;
    if (x = 5) {
        printf("x is five!\\n");
    }
    return 0;
}`,
      compilerError: `main.c:5:9: warning: suggest parentheses around assignment used as truth value [-Wparentheses]
(Runs and wrongly prints "x is five!" because x=5 evaluates to 5, which is truthy!)`,
      fixExplanation: 'Use double equals `==` for comparisons: `if (x == 5)`.',
      fixedCode: `#include <stdio.h>

int main() {
    int x = 3;
    if (x == 5) {
        printf("x is five!\\n");
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'if-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What does this sneaky bug print?',
        code: `int x = 2;
if (x > 10);
{
    printf("Big\\n");
}`,
        options: [
          'It prints `Big`! The stray `;` ends the `if` immediately, so `{ printf("Big"); }` always runs.',
          'Nothing, because `2 > 10` is false.',
          'Compiler error because `;` is forbidden.',
          'Prints `2`.',
        ],
        correctIndex: 0,
        explanation: 'Never put a semicolon right after `if (condition)`—it creates an empty `if` body and detaches the `{ ... }` block.',
      },
      {
        id: 'if-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this print when `score = 85`?',
        code: `int score = 85;
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80) {
    printf("B\\n");
} else if (score >= 70) {
    printf("C\\n");
}`,
        options: ['`B` only', '`B` and `C`', '`A`, `B`, `C`', 'Nothing'],
        correctIndex: 0,
        explanation: 'In an `if / else if` chain, once `score >= 80` matches, all remaining `else if` branches are skipped.',
      },
      {
        id: 'if-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Complete the ternary expression to pick the smaller of `a` and `b`: `int min = (a < b) ___ a : b;`',
        placeholder: 'One symbol...',
        acceptedAnswers: ['?'],
        explanation: 'The ternary operator uses `?` after the condition and `:` between the true and false values.',
      },
    ],
    problems: [
      {
        id: 'if-p1',
        title: 'Pseudocode to C: Grade Classifier',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Translate the grading ladder below into C for an integer `score` (`0..100`).',
        pseudocode: `IF score >= 90 THEN
  DISPLAY "A"
ELSE IF score >= 80 THEN
  DISPLAY "B"
ELSE IF score >= 70 THEN
  DISPLAY "C"
ELSE IF score >= 60 THEN
  DISPLAY "D"
ELSE
  DISPLAY "F"
END IF`,
        constraints: ['`0 <= score <= 100`.'],
        sampleInput: '83',
        sampleOutput: 'B',
        starterCode: `#include <stdio.h>

int main() {
    int score;
    scanf("%d", &score); // Provided input

    // Write your if / else if / else ladder

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int score;
    scanf("%d", &score);

    if (score >= 90) {
        printf("A\\n");
    } else if (score >= 80) {
        printf("B\\n");
    } else if (score >= 70) {
        printf("C\\n");
    } else if (score >= 60) {
        printf("D\\n");
    } else {
        printf("F\\n");
    }
    return 0;
}`,
        hints: [
          'Check from highest threshold (`>= 90`) down to `>= 60`, with `else` catching everything below 60.',
          'Wrap every condition in `( )` and use `else if` between branches.',
          'Each branch runs a single `printf("X\\n");`.',
        ],
        testCases: [
          { stdin: '83\n', expectedStdout: 'B', description: 'Score 83 -> B' },
          { stdin: '90\n', expectedStdout: 'A', description: 'Boundary 90 -> A' },
          { stdin: '59\n', expectedStdout: 'F', description: 'Below 60 -> F' },
          { stdin: '70\n', expectedStdout: 'C', hidden: true },
        ],
      },
      {
        id: 'if-p2',
        title: 'Fix the Equality & Semicolon Bugs',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program should print `Even` when `n` is divisible by 2 and `Odd` otherwise, plus `Zero` specifically when `n == 0`. Fix the bugs!',
        constraints: ['Print `Zero` if `n == 0`, else `Even` or `Odd`.'],
        sampleInput: '0',
        sampleOutput: 'Zero',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    if (n = 0); {
        printf("Zero\\n");
    } else if (n % 2 == 0) {
        printf("Even\\n");
    } else {
        printf("Odd\\n");
    }
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    if (n == 0) {
        printf("Zero\\n");
    } else if (n % 2 == 0) {
        printf("Even\\n");
    } else {
        printf("Odd\\n");
    }
    return 0;
}`,
        hints: [
          'Inspect line 7 carefully: there are TWO classic C mistakes on that single line!',
          'Replace `=` with `==` and remove the stray `;` right before `{`.',
          'Line 7 should be `if (n == 0) {`.',
        ],
        testCases: [
          { stdin: '0\n', expectedStdout: 'Zero', description: 'Zero case' },
          { stdin: '8\n', expectedStdout: 'Even', description: 'Positive even' },
          { stdin: '-3\n', expectedStdout: 'Odd', hidden: true },
        ],
      },
      {
        id: 'if-p3',
        title: 'Leap Year Checker',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given a `year`, print `Leap` if it is a leap year, otherwise `Common`. A year is a leap year if it is divisible by 400, OR divisible by 4 and NOT divisible by 100.',
        constraints: ['`1 <= year <= 9999`.'],
        sampleInput: '2024',
        sampleOutput: 'Leap',
        starterCode: `#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year); // Provided input

    // Check leap year rules and print "Leap" or "Common"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year);

    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("Leap\\n");
    } else {
        printf("Common\\n");
    }
    return 0;
}`,
        hints: [
          'Translate the two leap rules directly using `%`, `==`, `!=`, `&&`, and `||`.',
          'Condition: `(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)`.',
          'Print `"Leap\\n"` in the `if` branch and `"Common\\n"` in the `else` branch.',
        ],
        testCases: [
          { stdin: '2024\n', expectedStdout: 'Leap', description: 'Divisible by 4' },
          { stdin: '1900\n', expectedStdout: 'Common', description: 'Century non-leap year' },
          { stdin: '2000\n', expectedStdout: 'Leap', description: 'Divisible by 400' },
          { stdin: '2023\n', expectedStdout: 'Common', hidden: true },
        ],
      },
    ],
  },

  // 14. C Switch
  {
    id: 'c-switch',
    section: 'c-tutorial',
    title: 'C Switch',
    subtitle: 'Match exact integer or `char` cases cleanly with `switch`, `case`, `break`, and `default`.',
    kind: 'standard',
    keywords: ['switch', 'case', 'break', 'default', 'fallthrough', 'menu'],
    explanations: [
      {
        heading: 'What Is a `switch` Statement?',
        paragraphs: [
          'Instead of writing many repetitive `else if (day == 1) ... else if (day == 2) ...` statements, C’s **`switch`** lets you test ==one integer or `char` variable against multiple exact constant values== cleanly.',
        ],
        syntax: {
          label: 'switch Syntax',
          code: `switch (expression) {
    case value1:
        // code for value1
        break;
    case value2:
        // code for value2
        break;
    default:
        // fallback code if no case matched
}`,
          notes: [
            'The `switch` expression is evaluated **once** and matched against each `case` label.',
            'Each `case` ends with a **colon `:`** (not a semicolon!).',
            '**`default:`** is optional, and runs when none of the `case` values match.',
          ],
        },
      },
      {
        heading: 'Why `break;` Matters (Fall-Through)',
        paragraphs: [
          'When C matches a `case`, it keeps running every line below it—including later cases—until it hits **`break;`** or the closing `}`! Putting `break;` at the end of every case stops this automatically.',
          'Sometimes you *want* fall-through: stacking empty cases (`case 6: case 7:`) lets Saturday and Sunday share one `"Weekend!"` block cleanly.',
        ],
        callout: {
          variant: 'important',
          title: 'Important C Rule',
          text: '`switch` ONLY works on **integer types (`int` and `char`)**—you CANNOT switch on `float`, `double`, or strings (`char[]`) in C!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `MATCH / CASE` maps to `switch`, with an explicit `break;` at the end of every branch.',
      pairs: [
        {
          label: 'Day Number Lookup',
          pseudocode: `MATCH day
  CASE 1: DISPLAY "Mon"
  CASE 2: DISPLAY "Tue"
  OTHERWISE: DISPLAY "Other"
END MATCH`,
          cCode: `switch (day) {
    case 1:
        printf("Mon\\n");
        break;
    case 2:
        printf("Tue\\n");
        break;
    default:
        printf("Other\\n");
}`,
          note: 'Forgetting `break;` in `case 1` would print both `Mon` AND `Tue`!',
        },
      ],
    },
    examples: [
      {
        id: 'sw-ex-1',
        title: 'Grouped Cases (Weekday vs Weekend)',
        description: 'Empty cases intentionally share the same action.',
        code: `#include <stdio.h>

int main() {
    int day = 6;
    switch (day) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            printf("Weekday\\n");
            break;
        case 6:
        case 7:
            printf("Weekend!\\n");
            break;
        default:
            printf("Invalid day\\n");
    }
    return 0;
}`,
        expectedOutput: 'Weekend!',
      },
      {
        id: 'sw-ex-2',
        title: 'Switching on a `char` Grade',
        description: 'Single characters work seamlessly in `switch` because `char` is an integer type.',
        code: `#include <stdio.h>

int main() {
    char grade = 'A';
    switch (grade) {
        case 'A':
            printf("Excellent!\\n");
            break;
        case 'B':
            printf("Great job!\\n");
            break;
        default:
            printf("Keep going!\\n");
    }
    return 0;
}`,
        expectedOutput: 'Excellent!',
      },
    ],
    errorCallout: {
      title: 'Forgetting `break;` (Unintentional Fall-Through)',
      buggyCode: `#include <stdio.h>

int main() {
    int choice = 1;
    switch (choice) {
        case 1:
            printf("Tea\\n");
        case 2:
            printf("Coffee\\n");
            break;
    }
    return 0;
}`,
      compilerError: `(Compiles, but prints BOTH "Tea" and "Coffee" because case 1 has no break!)`,
      fixExplanation: 'Add `break;` at the end of `case 1:` so execution exits the `switch` block.',
      fixedCode: `#include <stdio.h>

int main() {
    int choice = 1;
    switch (choice) {
        case 1:
            printf("Tea\\n");
            break;
        case 2:
            printf("Coffee\\n");
            break;
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'sw-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this `switch` print when `x = 2`?',
        code: `int x = 2;
switch (x) {
    case 1: printf("One "); break;
    case 2: printf("Two ");
    case 3: printf("Three "); break;
    default: printf("Other");
}`,
        options: ['`Two Three `', '`Two `', '`Two Three Other`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`case 2` has no `break;`, so it falls through into `case 3`, prints `Three `, and then stops at `case 3`’s `break;`.',
      },
      {
        id: 'sw-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Which variable type CANNOT be used inside `switch (var)` in C?',
        options: ['`double`', '`int`', '`char`', '`short`'],
        correctIndex: 0,
        explanation: 'C `switch` expressions must be integer types (`int`, `char`, `long`, `enum`), never floating-point (`float`/`double`).',
      },
      {
        id: 'sw-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What keyword defines the fallback branch in a `switch` when no `case` matches?',
        placeholder: 'Keyword...',
        acceptedAnswers: ['default', 'default:'],
        explanation: '`default:` runs when none of the `case` labels match the switch value.',
      },
    ],
    problems: [
      {
        id: 'sw-p1',
        title: 'Pseudocode to C: Mini Calculator',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given integers `a`, `b`, and operator `op` (`+`, `-`, `*`, `/`), use a `switch` on `op` to compute and print the integer result. For any unknown operator, print `Invalid`.',
        pseudocode: `MATCH op
  CASE '+': DISPLAY a + b
  CASE '-': DISPLAY a - b
  CASE '*': DISPLAY a * b
  CASE '/': DISPLAY a DIV b
  OTHERWISE: DISPLAY "Invalid"
END MATCH`,
        constraints: ['Use a `switch` statement.', 'Assume `b != 0` when `op == \'/\'`.'],
        sampleInput: '12 4 *',
        sampleOutput: '48',
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    char op;
    scanf("%d %d %c", &a, &b, &op); // Provided input

    // Switch on op

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int a, b;
    char op;
    scanf("%d %d %c", &a, &b, &op);

    switch (op) {
        case '+':
            printf("%d\\n", a + b);
            break;
        case '-':
            printf("%d\\n", a - b);
            break;
        case '*':
            printf("%d\\n", a * b);
            break;
        case '/':
            printf("%d\\n", a / b);
            break;
        default:
            printf("Invalid\\n");
    }
    return 0;
}`,
        hints: [
          'Use character literals in single quotes like `case \'+\':`.',
          'Put `break;` at the end of every case and include `default:` for invalid operators.',
          'Each case prints `%d\\n` for `a + b`, `a - b`, `a * b`, or `a / b`.',
        ],
        testCases: [
          { stdin: '12 4 *\n', expectedStdout: '48', description: 'Multiplication' },
          { stdin: '15 6 -\n', expectedStdout: '9', description: 'Subtraction' },
          { stdin: '10 3 /\n', expectedStdout: '3', description: 'Integer division' },
          { stdin: '5 2 ?\n', expectedStdout: 'Invalid', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bswitch\\s*\\(', message: 'Use a `switch` statement for this problem.' },
        ],
      },
      {
        id: 'sw-p2',
        title: 'Fix Fall-Through & Missing Default',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This menu switcher falls through between cases and prints nothing for unknown numbers. Fix it so `1 -> Start`, `2 -> Load`, `3 -> Quit`, and anything else -> `Unknown`.',
        constraints: ['Print only one line per input.'],
        sampleInput: '1',
        sampleOutput: 'Start',
        starterCode: `#include <stdio.h>

int main() {
    int item;
    scanf("%d", &item); // Provided input

    switch (item) {
        case 1:
            printf("Start\\n");
        case 2:
            printf("Load\\n");
        case 3:
            printf("Quit\\n");
    }
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int item;
    scanf("%d", &item);

    switch (item) {
        case 1:
            printf("Start\\n");
            break;
        case 2:
            printf("Load\\n");
            break;
        case 3:
            printf("Quit\\n");
            break;
        default:
            printf("Unknown\\n");
    }
    return 0;
}`,
        hints: [
          'Why does `1` print `Start`, `Load`, and `Quit` all at once? Missing `break;`!',
          'Add `break;` after each `printf` and add a `default:` case at the bottom.',
          '`default: printf("Unknown\\n");` handles any value outside 1..3.',
        ],
        testCases: [
          { stdin: '1\n', expectedStdout: 'Start', description: 'Option 1' },
          { stdin: '3\n', expectedStdout: 'Quit', description: 'Option 3' },
          { stdin: '9\n', expectedStdout: 'Unknown', hidden: true },
        ],
      },
      {
        id: 'sw-p3',
        title: 'Days in a Month (Grouped Cases)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given month number `m` (`1..12`), use grouped `switch` cases to print the number of days (`31`, `30`, or `28` for February). Print `Invalid` if `m` is outside `1..12`.',
        constraints: ['Use `switch (m)`. Assume non-leap year (`2 -> 28`).'],
        sampleInput: '4',
        sampleOutput: '30',
        starterCode: `#include <stdio.h>

int main() {
    int m;
    scanf("%d", &m); // Provided input

    // Group cases for 31-day, 30-day, and 28-day months

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int m;
    scanf("%d", &m);

    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            printf("31\\n");
            break;
        case 4: case 6: case 9: case 11:
            printf("30\\n");
            break;
        case 2:
            printf("28\\n");
            break;
        default:
            printf("Invalid\\n");
    }
    return 0;
}`,
        hints: [
          'Months 4, 6, 9, 11 have 30 days; month 2 has 28; the remaining months 1, 3, 5, 7, 8, 10, 12 have 31.',
          'Stack `case` labels before a single `printf` and `break;` to group them cleanly.',
          'Add `default: printf("Invalid\\n");` for values outside `1..12`.',
        ],
        testCases: [
          { stdin: '4\n', expectedStdout: '30', description: 'April' },
          { stdin: '2\n', expectedStdout: '28', description: 'February' },
          { stdin: '12\n', expectedStdout: '31', description: 'December' },
          { stdin: '13\n', expectedStdout: 'Invalid', hidden: true },
        ],
      },
    ],
  },

  // 15. C While Loop
  {
    id: 'c-while-loop',
    section: 'c-tutorial',
    title: 'C While Loop',
    subtitle: 'Repeat blocks with `while` and `do...while`, update loop variables cleanly, and prevent infinite loops.',
    kind: 'standard',
    keywords: ['while', 'do while', 'loop', 'iteration', 'infinite loop', 'condition'],
    explanations: [
      {
        heading: 'What Is a `while` Loop?',
        paragraphs: [
          'A **loop** executes a block of code repeatedly without having to copy-paste it. A **`while` loop** ==keeps repeating as long as its condition remains true==—making it ideal when you don’t know in advance how many steps it will take (like stripping digits off a number).',
        ],
        syntax: {
          label: 'while Loop Syntax',
          code: `while (condition) {
    // runs repeatedly while condition is true
}`,
          notes: [
            'The condition is checked **BEFORE** every iteration—if it starts false, the body runs `0` times.',
            'Always update a variable inside the loop so the condition eventually becomes false!',
          ],
        },
      },
      {
        heading: 'The `do...while` Loop',
        paragraphs: [
          'A **`do...while` loop** flips the order: it ==runs the loop body **at least once** first==, and checks the condition **afterward**.',
        ],
        syntax: {
          label: 'do...while Syntax (Notice the Semicolon!)',
          code: `do {
    // always runs at least once
} while (condition);`,
          notes: [
            'Do not forget the **required semicolon `;`** right after `while (condition);`!',
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Infinite Loops',
          text: 'If your loop forgets to update the counter (e.g., forgetting `i++`, or writing `i++` when counting down toward `0`), the loop runs forever! (C-Bridge safely stops infinite loops after 3 seconds.)',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Drop `DO` / `END WHILE` and wrap the condition in `( )`.',
      pairs: [
        {
          label: 'While Loop',
          pseudocode: `SET i TO 1
WHILE i <= 4 DO
  DISPLAY i
  SET i TO i + 1
END WHILE`,
          cCode: `int i = 1;
while (i <= 4) {
    printf("%d\\n", i);
    i++;
}`,
          note: 'Forgetting `i++` makes `i <= 4` stay true forever!',
        },
      ],
    },
    examples: [
      {
        id: 'wh-ex-1',
        title: 'Counting Digits of an Integer',
        description: 'Repeatedly dividing by 10 strips one digit at a time until `n` reaches 0.',
        code: `#include <stdio.h>

int main() {
    int n = 4829;
    int digits = 0;
    while (n > 0) {
        n /= 10;
        digits++;
    }
    printf("Digits: %d\\n", digits);
    return 0;
}`,
        expectedOutput: 'Digits: 4',
      },
      {
        id: 'wh-ex-2',
        title: '`do...while` Runs At Least Once',
        description: 'Even when `x` starts at `10`, the body runs once before checking `x < 5`.',
        code: `#include <stdio.h>

int main() {
    int x = 10;
    do {
        printf("x is %d\\n", x);
        x++;
    } while (x < 5);
    return 0;
}`,
        expectedOutput: 'x is 10',
      },
    ],
    errorCallout: {
      title: 'Forgetting the Semicolon After `do { ... } while (...);`',
      buggyCode: `#include <stdio.h>

int main() {
    int i = 1;
    do {
        printf("%d\\n", i);
        i++;
    } while (i <= 3)
    return 0;
}`,
      compilerError: `main.c:9:5: error: expected ';' before 'return'`,
      fixExplanation: 'Unlike a normal `while`, a `do...while` loop MUST end with a semicolon after `while (i <= 3);`.',
      fixedCode: `#include <stdio.h>

int main() {
    int i = 1;
    do {
        printf("%d\\n", i);
        i++;
    } while (i <= 3);
    return 0;
}`,
    },
    questions: [
      {
        id: 'wh-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this loop print?',
        code: `int n = 1;
while (n < 10) {
    printf("%d ", n);
    n *= 2;
}`,
        options: ['`1 2 4 8 `', '`1 2 4 8 16 `', '`2 4 8 `', 'Infinite loop'],
        correctIndex: 0,
        explanation: '`n` takes values `1, 2, 4, 8`, then becomes `16` which fails `n < 10`.',
      },
      {
        id: 'wh-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens when this code runs?',
        code: `int i = 5;
while (i > 0) {
    printf("%d\\n", i);
    i++;
}`,
        options: [
          'Infinite loop (until overflow/timeout) because `i++` moves away from `0` instead of toward `0`.',
          'Prints `5 4 3 2 1`.',
          'Prints nothing.',
          'Compiler error.',
        ],
        correctIndex: 0,
        explanation: 'To count down toward `0`, you must decrement (`i--`), not increment (`i++`).',
      },
      {
        id: 'wh-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'How many times does `do { printf("Hi"); } while (0);` print `Hi`?',
        placeholder: 'Number...',
        acceptedAnswers: ['1'],
        explanation: 'A `do...while` checks the condition AFTER the body, so it always executes at least `1` time.',
      },
    ],
    problems: [
      {
        id: 'wh-p1',
        title: 'Pseudocode to C: Sum of Digits',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given a non-negative integer `n`, use a `while` loop to sum all of its digits and print the sum.',
        pseudocode: `SET sum TO 0
WHILE n > 0 DO
  SET sum TO sum + (n MOD 10)
  SET n TO n DIV 10
END WHILE
DISPLAY sum`,
        constraints: ['`0 <= n <= 1000000000`.'],
        sampleInput: '472',
        sampleOutput: '13',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Compute sum of digits using a while loop

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        hints: [
          'Grab the rightmost digit with `n % 10`, add it to `sum`, then drop it with `n /= 10`.',
          'Initialize `int sum = 0;` BEFORE the `while (n > 0)` loop so it doesn’t contain garbage memory!',
          '`while (n > 0) { sum += n % 10; n /= 10; } printf("%d\\n", sum);`',
        ],
        testCases: [
          { stdin: '472\n', expectedStdout: '13', description: '4+7+2 = 13' },
          { stdin: '0\n', expectedStdout: '0', description: 'Zero edge case' },
          { stdin: '9999\n', expectedStdout: '36', hidden: true },
        ],
      },
      {
        id: 'wh-p2',
        title: 'Fix the Infinite Countdown',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This loop is supposed to print a countdown from `n` down to `1` separated by spaces, followed by `Go!`, but it loops forever! Fix it.',
        constraints: ['`1 <= n <= 20`.', 'Sample output for `3` is `3 2 1 Go!`.'],
        sampleInput: '3',
        sampleOutput: '3 2 1 Go!',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    while (n >= 1) {
        printf("%d ", n);
        n++;
    }
    printf("Go!\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    while (n >= 1) {
        printf("%d ", n);
        n--;
    }
    printf("Go!\\n");
    return 0;
}`,
        hints: [
          'Check which direction `n` is moving inside the `while` loop.',
          'Change `n++` to `n--` so `n` counts down toward `1`.',
          'After printing `1 `, `n` becomes `0`, the loop ends, and `Go!` prints.',
        ],
        testCases: [
          { stdin: '3\n', expectedStdout: '3 2 1 Go!', description: 'Countdown from 3' },
          { stdin: '1\n', expectedStdout: '1 Go!', description: 'Countdown from 1' },
          { stdin: '5\n', expectedStdout: '5 4 3 2 1 Go!', hidden: true },
        ],
      },
      {
        id: 'wh-p3',
        title: 'Reverse an Integer',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given a positive integer `n`, reverse its digits using a `while` loop and print the reversed integer (e.g., `1234 -> 4321`, `120 -> 21`).',
        constraints: ['`1 <= n <= 1000000`.'],
        sampleInput: '1234',
        sampleOutput: '4321',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Reverse digits of n using a while loop

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("%d\\n", rev);
    return 0;
}`,
        hints: [
          'Build `rev` one digit at a time: multiply `rev` by `10` to make room, then add `n % 10`.',
          'Start with `int rev = 0;` and loop `while (n > 0)`.',
          'Inside the loop: `rev = rev * 10 + (n % 10); n /= 10;`.',
        ],
        testCases: [
          { stdin: '1234\n', expectedStdout: '4321', description: 'Standard reverse' },
          { stdin: '120\n', expectedStdout: '21', description: 'Trailing zero drops naturally' },
          { stdin: '7\n', expectedStdout: '7', hidden: true },
        ],
      },
    ],
  },

  // 16. C For Loop
  {
    id: 'c-for-loop',
    section: 'c-tutorial',
    title: 'C For Loop',
    subtitle: 'Write clean counting loops and nested loops with C’s 3-part `for (init; condition; update)` header.',
    kind: 'standard',
    keywords: ['for', 'for loop', 'nested loops', 'counter', 'iteration', 'pattern'],
    explanations: [
      {
        heading: 'What Is a `for` Loop?',
        paragraphs: [
          'When you know **exactly how many times** you want to repeat a block of code (like counting from `1` to `10` or looping over an array), use a **`for` loop** instead of a `while` loop.',
          'A `for` loop neatly packs setup, stop condition, and counter step into ==one single header line separated by two semicolons==:',
        ],
        syntax: {
          label: 'for Loop 3-Part Syntax',
          code: `for (statement 1; statement 2; statement 3) {
    // code block to repeat
}`,
          notes: [
            '**Statement 1 (Init, e.g. `int i = 1`)**: Runs **once** right before the loop starts.',
            '**Statement 2 (Condition, e.g. `i <= 5`)**: Checked **before every round**; loop stops as soon as it becomes false.',
            '**Statement 3 (Update, e.g. `i++`)**: Runs **after every round** (can also step by `i += 2` or count down with `i--`).',
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important — Semicolons & Scope',
          text: '1) Separate the 3 parts with **semicolons `;`**, NEVER commas! 2) A counter declared inside `for (int i = 0; ...)` **only exists inside that loop**—trying to print `i` after `}` won’t compile.',
        },
      },
      {
        heading: 'Nested `for` Loops (Loops Inside Loops)',
        paragraphs: [
          'You can place one `for` loop inside another! The **inner loop completes all of its iterations** for every single step of the outer loop—perfect for printing rows & columns or scanning 2D grids.',
        ],
        callout: {
          variant: 'note',
          title: 'Avoid Off-by-One Bugs',
          text: 'Starting at `0` with `i < n` runs exactly `n` times (`0..n-1`). Starting at `1` with `i <= n` also runs exactly `n` times (`1..n`).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `FOR i FROM start TO end STEP k` translates directly into C’s 3-part header.',
      pairs: [
        {
          label: 'Counting Up & Stepping',
          pseudocode: `FOR i FROM 1 TO 5
  DISPLAY i
END FOR

FOR j FROM 0 TO 10 STEP 2
  DISPLAY j
END FOR`,
          cCode: `for (int i = 1; i <= 5; i++) {
    printf("%d\\n", i);
}

for (int j = 0; j <= 10; j += 2) {
    printf("%d\\n", j);
}`,
          note: 'Separate the 3 parts with semicolons `;`—never commas!',
        },
      ],
    },
    examples: [
      {
        id: 'for-ex-1',
        title: 'Sum of 1 to N',
        description: 'Accumulate a running total cleanly.',
        code: `#include <stdio.h>

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
    }
    printf("Sum 1..5 = %d\\n", sum);
    return 0;
}`,
        expectedOutput: 'Sum 1..5 = 15',
      },
      {
        id: 'for-ex-2',
        title: 'Nested Loops: Right Triangle Pattern',
        description: 'Outer loop controls rows; inner loop prints stars in each row.',
        code: `#include <stdio.h>

int main() {
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= row; col++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
        expectedOutput: '*\n**\n***\n****',
      },
    ],
    errorCallout: {
      title: 'Using Commas Instead of Semicolons Inside `for (...)`',
      buggyCode: `#include <stdio.h>

int main() {
    for (int i = 0, i < 5, i++) {
        printf("%d\\n", i);
    }
    return 0;
}`,
      compilerError: `main.c:4:21: error: expected '=', ',', ';', 'asm' or '__attribute__' before '<' token`,
      fixExplanation: 'Separate the three `for` clauses with semicolons `;`, not commas: `for (int i = 0; i < 5; i++)`.',
      fixedCode: `#include <stdio.h>

int main() {
    for (int i = 0; i < 5; i++) {
        printf("%d\\n", i);
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'for-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this loop print?',
        code: `for (int i = 2; i <= 8; i += 2) {
    printf("%d ", i);
}`,
        options: ['`2 4 6 8 `', '`2 4 6 `', '`0 2 4 6 8 `', '`2 3 4 5 6 7 8 `'],
        correctIndex: 0,
        explanation: 'Starting at 2 and stepping by `+= 2` while `i <= 8` visits `2, 4, 6, 8`.',
      },
      {
        id: 'for-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does line 4 fail to compile?',
        code: `for (int i = 0; i < 3; i++) {
    printf("%d ", i);
}
printf("Final i = %d\\n", i);`,
        options: [
          '`i` was declared inside the `for` header, so it does not exist outside the loop!',
          '`i` cannot be printed twice.',
          'Missing `i <= 3`.',
          '`for` loops cannot declare `int i`.',
        ],
        correctIndex: 0,
        explanation: 'A loop counter declared inside `for (int i = 0; ...)` is scoped strictly to that loop.',
      },
      {
        id: 'for-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fill in the missing update to count down by 1: `for (int i = 5; i >= 1; ____)`',
        placeholder: 'e.g. i...',
        acceptedAnswers: ['i--', '--i', 'i -= 1', 'i = i - 1'],
        explanation: 'Decrement `i` with `i--` (or `--i` / `i -= 1`) to step downward from 5 to 1.',
      },
    ],
    problems: [
      {
        id: 'for-p1',
        title: 'Pseudocode to C: Factorial Calculator',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given an integer `n` (`0 <= n <= 12`), compute `n!` (`1 * 2 * ... * n`, with `0! = 1`) using a `for` loop and print the result.',
        pseudocode: `SET fact TO 1
FOR i FROM 1 TO n
  SET fact TO fact * i
END FOR
DISPLAY fact`,
        constraints: ['`0 <= n <= 12` (fits cleanly in `int`).'],
        sampleInput: '5',
        sampleOutput: '120',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Compute n! with a for loop

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    printf("%d\\n", fact);
    return 0;
}`,
        hints: [
          'Start `fact` at `1` (not `0`, or multiplying will stay `0`!).',
          'Loop `for (int i = 1; i <= n; i++)`—notice when `n == 0`, the loop runs 0 times and `fact` stays `1`!',
          'Multiply `fact *= i;` each step, then `printf("%d\\n", fact);`.',
        ],
        testCases: [
          { stdin: '5\n', expectedStdout: '120', description: '5! = 120' },
          { stdin: '0\n', expectedStdout: '1', description: 'Base case 0! = 1' },
          { stdin: '10\n', expectedStdout: '3628800', hidden: true },
        ],
      },
      {
        id: 'for-p2',
        title: 'Fix the Off-by-One Even Sum',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This code should sum all even numbers from `2` up to and INCLUDING `n`, but it misses `n` when `n` is even and forgets to initialize `sum`. Fix both bugs!',
        constraints: ['`0 <= n <= 1000`.'],
        sampleInput: '6',
        sampleOutput: '12',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    int sum;
    for (int i = 2; i < n; i += 2) {
        sum += i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int sum = 0;
    for (int i = 2; i <= n; i += 2) {
        sum += i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        hints: [
          'Uninitialized `int sum;` starts with random garbage in C!',
          'Check `<` vs `<=` in the loop condition when `n` itself is even (like `6`).',
          'Initialize `int sum = 0;` and change `i < n` to `i <= n`.',
        ],
        testCases: [
          { stdin: '6\n', expectedStdout: '12', description: '2 + 4 + 6 = 12' },
          { stdin: '7\n', expectedStdout: '12', description: '2 + 4 + 6 = 12' },
          { stdin: '0\n', expectedStdout: '0', hidden: true },
        ],
      },
      {
        id: 'for-p3',
        title: 'Number Pyramid Rows',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given `n` (`1 <= n <= 9`), use nested `for` loops to print `n` rows where row `r` prints the numbers `1` through `r` with no spaces between them (e.g., for `n = 3`: `1`, `12`, `123`).',
        constraints: ['`1 <= n <= 9`.'],
        sampleInput: '3',
        sampleOutput: '1\n12\n123',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Use nested for loops to print the pyramid

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    for (int r = 1; r <= n; r++) {
        for (int c = 1; c <= r; c++) {
            printf("%d", c);
        }
        printf("\\n");
    }
    return 0;
}`,
        hints: [
          'Use an outer loop for row `r` from `1` to `n`.',
          'Inside, loop column `c` from `1` to `r` printing `c` without a newline, then print `\\n` after the inner loop.',
          '`for (int r = 1; r <= n; r++) { for (int c = 1; c <= r; c++) printf("%d", c); printf("\\n"); }`',
        ],
        testCases: [
          { stdin: '3\n', expectedStdout: '1\n12\n123', description: '3-row triangle' },
          { stdin: '1\n', expectedStdout: '1', description: 'Single row' },
          { stdin: '5\n', expectedStdout: '1\n12\n123\n1234\n12345', hidden: true },
        ],
      },
    ],
  },

  // 17. C Break/Continue
  {
    id: 'c-break-continue',
    section: 'c-tutorial',
    title: 'C Break/Continue',
    subtitle: 'Exit a loop early with `break;` or skip to the next iteration with `continue;`.',
    kind: 'standard',
    keywords: ['break', 'continue', 'early exit', 'skip', 'loops', 'prime'],
    explanations: [
      {
        heading: 'What Do `break` and `continue` Do?',
        paragraphs: [
          'Sometimes you don’t want a loop to finish all its planned rounds—or you want to skip one specific item inside the loop. C gives you two flow-control keywords for this:',
        ],
        table: {
          headers: ['Keyword', 'Exact Behavior', 'Loop `1..5` When `i == 3`'],
          rows: [
            ['**`break;`**', '==Immediately exits the entire loop== and continues after `}`', 'Prints `1 2` and **STOPS**'],
            ['**`continue;`**', '==Skips ONLY the rest of this round== and jumps to the next iteration', 'Prints `1 2 4 5` (skips `3`)'],
          ],
        },
      },
      {
        heading: 'Nested Loops & `while` Loop Caution',
        bullets: [
          '**Innermost loop only:** Inside nested loops, `break;` only exits the **inner** loop—the outer loop keeps running.',
          '**`for` vs `while` with `continue`:** In a `for` loop, `continue;` safely runs the `i++` step automatically. In a `while` loop, make sure you update `i++` **before** `continue;` so you don’t freeze in an infinite loop!',
        ],
        callout: {
          variant: 'warning',
          title: 'Watch Out in `while` Loops',
          text: 'If `continue;` jumps back to `while (i < 5)` **above** your `i++;` line, `i` never increases and the loop hangs forever!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `EXIT LOOP` is `break;` and `SKIP TO NEXT` is `continue;`.',
      pairs: [
        {
          label: 'Skip Multiples & Early Exit',
          pseudocode: `FOR i FROM 1 TO 10
  IF i MOD 2 = 0 THEN SKIP TO NEXT
  IF i > 7 THEN EXIT LOOP
  DISPLAY i
END FOR`,
          cCode: `for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;
    if (i > 7) break;
    printf("%d\\n", i);
}`,
          note: 'Prints `1`, `3`, `5`, `7` and exits as soon as `i` reaches `9`.',
        },
      ],
    },
    examples: [
      {
        id: 'bc-ex-1',
        title: 'Early Exit With `break` (First Divisor)',
        description: 'Find the smallest divisor of `n` greater than 1 and stop immediately.',
        code: `#include <stdio.h>

int main() {
    int n = 35;
    for (int d = 2; d <= n; d++) {
        if (n % d == 0) {
            printf("Smallest divisor: %d\\n", d);
            break;
        }
    }
    return 0;
}`,
        expectedOutput: 'Smallest divisor: 5',
      },
      {
        id: 'bc-ex-2',
        title: 'Skipping Values With `continue`',
        description: 'Skip `3` without ending the loop.',
        code: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) {
            continue;
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
        expectedOutput: '1 2 4 5',
      },
    ],
    errorCallout: {
      title: '`continue` Skipping the Increment in a `while` Loop',
      buggyCode: `#include <stdio.h>

int main() {
    int i = 0;
    while (i < 5) {
        if (i == 2) {
            continue; // Jumps back BEFORE i++ runs -> infinite loop!
        }
        printf("%d\\n", i);
        i++;
    }
    return 0;
}`,
      compilerError: `(Compiles, but hangs forever when i == 2 and hits the 3-second timeout!)`,
      fixExplanation: 'Increment `i++` before `continue;` (or switch to a `for` loop where `i++` always executes).',
      fixedCode: `#include <stdio.h>

int main() {
    for (int i = 0; i < 5; i++) {
        if (i == 2) {
            continue;
        }
        printf("%d\\n", i);
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'bc-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this loop print?',
        code: `for (int i = 1; i <= 6; i++) {
    if (i == 2) continue;
    if (i == 5) break;
    printf("%d ", i);
}`,
        options: ['`1 3 4 `', '`1 3 4 5 `', '`1 2 3 4 `', '`1 3 4 6 `'],
        correctIndex: 0,
        explanation: '`i == 2` is skipped by `continue`, and `i == 5` exits the loop before printing `5`.',
      },
      {
        id: 'bc-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Inside nested loops, what does a `break;` inside the INNER loop exit?',
        options: [
          'Only the inner loop; the outer loop keeps going.',
          'Both loops immediately.',
          'The entire `main()` function.',
          'Nothing—`break` is not allowed in nested loops.',
        ],
        correctIndex: 0,
        explanation: '`break;` always exits ONLY the innermost enclosing loop (or `switch`).',
      },
      {
        id: 'bc-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which keyword skips the remaining body of the current loop iteration and jumps to the next iteration?',
        placeholder: 'Keyword...',
        acceptedAnswers: ['continue', 'continue;'],
        explanation: '`continue;` skips the rest of the current iteration without exiting the loop.',
      },
    ],
    problems: [
      {
        id: 'bc-p1',
        title: 'Pseudocode to C: Skip Multiples of 3',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given `n`, print all numbers from `1` to `n` EXCEPT multiples of `3`, separated by spaces, using `continue`.',
        pseudocode: `FOR i FROM 1 TO n
  IF i MOD 3 = 0 THEN SKIP TO NEXT
  PRINT i + " "
END FOR`,
        constraints: ['`1 <= n <= 50`.', 'Use `continue;` in your loop.'],
        sampleInput: '7',
        sampleOutput: '1 2 4 5 7',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Print 1..n skipping multiples of 3 using continue

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0) {
            continue;
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
        hints: [
          'Check `if (i % 3 == 0)` at the start of the `for` loop body.',
          'Use `continue;` inside that `if` to skip printing multiples of 3.',
          'Print non-multiples with `printf("%d ", i);` and end with `printf("\\n");`.',
        ],
        testCases: [
          { stdin: '7\n', expectedStdout: '1 2 4 5 7', description: 'n = 7' },
          { stdin: '3\n', expectedStdout: '1 2', description: 'n = 3' },
          { stdin: '10\n', expectedStdout: '1 2 4 5 7 8 10', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bcontinue\\b', message: 'Use the `continue` statement as requested.' },
        ],
      },
      {
        id: 'bc-p2',
        title: 'Fix the Infinite `while` + `continue` Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program sums odd numbers from `1` to `n`, but gets stuck in an infinite loop on the first even number! Fix it without deleting `continue;`.',
        constraints: ['`1 <= n <= 100`.', 'Keep `continue;` in the code.'],
        sampleInput: '5',
        sampleOutput: '9',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    int i = 1, sum = 0;
    while (i <= n) {
        if (i % 2 == 0) {
            continue;
        }
        sum += i;
        i++;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int sum = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            continue;
        }
        sum += i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        hints: [
          'When `i` becomes `2`, `continue;` jumps back to `while (i <= n)` BEFORE `i++` ever runs!',
          'Either add `i++;` right before `continue;`, or rewrite it cleanly as a `for (int i = 1; i <= n; i++)` loop.',
          'With a `for` loop, `i++` automatically runs even after `continue;`.',
        ],
        testCases: [
          { stdin: '5\n', expectedStdout: '9', description: '1 + 3 + 5 = 9' },
          { stdin: '10\n', expectedStdout: '25', description: '1+3+5+7+9 = 25' },
          { stdin: '1\n', expectedStdout: '1', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bcontinue\\b', message: 'Keep using `continue` to skip even numbers.' },
        ],
      },
      {
        id: 'bc-p3',
        title: 'Prime Number Checker With `break`',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given an integer `n` (`n >= 1`), print `Prime` if `n` is a prime number, otherwise `Not Prime`. Use `break;` as soon as you discover a divisor!',
        constraints: ['`1 <= n <= 100000`.', 'Remember `1` is NOT prime.'],
        sampleInput: '17',
        sampleOutput: 'Prime',
        starterCode: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Check primality using a loop and break

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int n;
    scanf("%d", &n);

    bool isPrime = (n >= 2);
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        printf("Prime\\n");
    } else {
        printf("Not Prime\\n");
    }
    return 0;
}`,
        hints: [
          'Start with `bool isPrime = (n >= 2);` so `1` is automatically handled as not prime.',
          'Test divisors `d` from `2` while `d * d <= n`. If `n % d == 0`, set `isPrime = false;` and `break;`.',
          'After the loop, print `"Prime\\n"` if `isPrime`, else `"Not Prime\\n"`.',
        ],
        testCases: [
          { stdin: '17\n', expectedStdout: 'Prime', description: 'Prime 17' },
          { stdin: '15\n', expectedStdout: 'Not Prime', description: 'Composite 15' },
          { stdin: '1\n', expectedStdout: 'Not Prime', description: 'Edge case 1' },
          { stdin: '2\n', expectedStdout: 'Prime', hidden: true },
          { stdin: '97\n', expectedStdout: 'Prime', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bbreak\\b', message: 'Use `break` to exit the loop once a divisor is found.' },
        ],
      },
    ],
  },
];
