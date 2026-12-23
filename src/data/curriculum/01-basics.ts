import type { Lesson } from '../../types/curriculum';

export const BASICS_LESSONS: Lesson[] = [
  // 1. C HOME
  {
    id: 'c-home',
    section: 'c-tutorial',
    title: 'C HOME',
    subtitle: 'Overview, roadmap, and how C turns your pseudocode logic into compiled machine code.',
    kind: 'home',
    keywords: ['home', 'overview', 'roadmap', 'start', 'gcc', 'compiler'],
    explanations: [],
    examples: [],
    questions: [],
    problems: [],
  },

  // 2. C Intro
  {
    id: 'c-intro',
    section: 'c-tutorial',
    title: 'C Intro',
    subtitle: 'Why C is the best first real language after pseudocode—and how a compiler checks your code before it runs.',
    kind: 'standard',
    keywords: ['intro', 'introduction', 'compiler', 'compiled', 'dennis ritchie', 'history', 'why c'],
    explanations: [
      {
        heading: 'What is C?',
        paragraphs: [
          '**C** is a general-purpose programming language created in 1972 by Dennis Ritchie. It is one of the most popular and influential languages ever made—==operating systems (Windows, Linux, macOS), browsers, databases, and smart devices all run on C==.',
          'Because C sits close to the computer’s hardware, programs written in C are **extremely fast** and teach you how computers truly store data and execute instructions.',
        ],
        callout: {
          variant: 'note',
          title: 'Why Learn C First?',
          text: 'Once you learn C, picking up **C++, Java, C#, JavaScript, or Python** becomes dramatically easier because most modern languages borrowed their syntax directly from C!',
        },
      },
      {
        heading: 'Why C Is Different From Pseudocode',
        paragraphs: [
          'In pseudocode, a human reads your steps and understands what you meant even if the wording varies. In C, a computer program called a **compiler (`gcc`)** translates your text into machine code, so ==every word, symbol, and capital letter must follow exact grammar rules==.',
        ],
        table: {
          headers: ['Pseudocode', 'Real C'],
          rows: [
            ['Flexible English phrasing', '**Strict syntax**: exact spelling, ==case-sensitive== (`Main` ≠ `main`)'],
            ['No data type labels needed', '**Statically typed**: every variable has an explicit type (`int`, `float`, `char`)'],
            ['Line breaks end each step', '**Semicolons (`;`)** end statements; **curly braces (`{ }`)** group code blocks'],
            ['Traced by a human', '**Compiled by GCC** first—grammar errors are caught before running'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important Mindset',
          text: 'Do not feel discouraged when the compiler shows red errors! The compiler is your helper—it catches typos immediately before your program even starts.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Notice how your familiar START / DISPLAY / END structure maps cleanly onto a minimal C program.',
      pairs: [
        {
          label: 'Program Skeleton',
          pseudocode: `START
  DISPLAY "Hello, C!"
END`,
          cCode: `#include <stdio.h>

int main() {
    printf("Hello, C!\\n");
    return 0;
}`,
          note: '`#include <stdio.h>` unlocks `printf`. Execution always starts at `main()` and ends at `return 0;`.',
        },
      ],
    },
    examples: [
      {
        id: 'intro-ex-1',
        title: 'Your First C Program',
        description: 'Click **Try it Yourself »** to compile and run real C code with GCC right now.',
        code: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("From pseudocode to C!\\n");
    return 0;
}`,
        expectedOutput: 'Hello, World!\nFrom pseudocode to C!',
      },
      {
        id: 'intro-ex-2',
        title: 'Case Sensitivity Check',
        description: 'In C, `printf` and `main` must be lowercase. Try changing `printf` to `Printf` in the playground to see GCC catch it!',
        code: `#include <stdio.h>

int main() {
    printf("C is case-sensitive.\\n");
    return 0;
}`,
        expectedOutput: 'C is case-sensitive.',
      },
    ],
    errorCallout: {
      title: 'Writing `Printf` Instead of `printf` (Case Sensitivity)',
      buggyCode: `#include <stdio.h>

int main() {
    Printf("Hello!\\n");
    return 0;
}`,
      compilerError: `main.c:4:5: error: call to undeclared function 'Printf'; ISO C99 and later do not support implicit function declarations`,
      fixExplanation: 'C treats uppercase and lowercase letters as completely different names—change `Printf` to lowercase `printf`.',
      fixedCode: `#include <stdio.h>

int main() {
    printf("Hello!\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'intro-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why will GCC reject this C program?',
        code: `#include <stdio.h>

int Main() {
    printf("Hi!\\n");
    return 0;
}`,
        options: [
          '`Main` is capitalized; the entry point must be lowercase `main`.',
          '`printf` cannot print an exclamation mark.',
          '`return 0;` is not allowed in C.',
          'Missing `#include <math.h>`.',
        ],
        correctIndex: 0,
        explanation: 'C is case-sensitive, and the linker specifically looks for lowercase `main()` as the starting function.',
      },
      {
        id: 'intro-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this C program print?',
        code: `#include <stdio.h>

int main() {
    printf("Step 1\\n");
    printf("Step 2\\n");
    return 0;
}`,
        options: [
          '`Step 1` and `Step 2` on separate lines',
          '`Step 1Step 2` on one line',
          '`Step 1\\nStep 2\\n` literally with backslashes',
          'Nothing, because there are two `printf` calls',
        ],
        correctIndex: 0,
        explanation: 'Each `\\n` inserts a newline, so `Step 1` and `Step 2` appear on two separate lines.',
      },
      {
        id: 'intro-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fill in the missing header name needed to use `printf()`: `#include <______>`',
        placeholder: 'e.g. stdio.h',
        acceptedAnswers: ['stdio.h'],
        explanation: '`stdio.h` stands for Standard Input/Output header, which declares `printf` and `scanf`.',
      },
    ],
    problems: [
      {
        id: 'intro-p1',
        title: 'Warmup: Translate First Pseudocode',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Translate the pseudocode below into a working C program that prints the exact greeting.',
        pseudocode: `START
  DISPLAY "Welcome to C-Bridge!"
END`,
        constraints: ['Print `Welcome to C-Bridge!` followed by a newline.', 'Program must exit with `return 0;`.'],
        sampleInput: '(none)',
        sampleOutput: 'Welcome to C-Bridge!',
        starterCode: `#include <stdio.h>

int main() {
    // Write your printf statement here

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Welcome to C-Bridge!\\n");
    return 0;
}`,
        hints: [
          'Your pseudocode has a single DISPLAY step—map it to one output call inside `main()`.',
          'Use `printf("...");` with double quotes and end the statement with a semicolon `;`.',
          'Write `printf("Welcome to C-Bridge!\\n");` right before `return 0;`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Welcome to C-Bridge!', description: 'Prints exact welcome message' },
          { stdin: '\n', expectedStdout: 'Welcome to C-Bridge!', hidden: true, description: 'Consistent output check' },
        ],
      },
      {
        id: 'intro-p2',
        title: 'Warmup: Fix the Capitalization Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'The starter program fails to compile due to two C case-sensitivity mistakes. Fix them so it prints `C compiles fast!`',
        constraints: ['Do not change the message text.', 'Must compile cleanly with GCC.'],
        sampleInput: '(none)',
        sampleOutput: 'C compiles fast!',
        starterCode: `#include <stdio.h>

int Main() {
    Printf("C compiles fast!\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("C compiles fast!\\n");
    return 0;
}`,
        hints: [
          'Check every keyword and function name for accidental uppercase letters.',
          'Both `Main` and `Printf` must be all lowercase in C.',
          'Change `int Main()` to `int main()` and `Printf(...)` to `printf(...)`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'C compiles fast!', description: 'Compiles and prints target line' },
          { stdin: '', expectedStdout: 'C compiles fast!', hidden: true },
        ],
      },
    ],
  },

  // 3. C Get Started
  {
    id: 'c-get-started',
    section: 'c-tutorial',
    title: 'C Get Started',
    subtitle: 'Understand the 3-step compile-and-run workflow, `.c` source files, and why `return 0;` matters.',
    kind: 'standard',
    keywords: ['get started', 'gcc', 'compile', 'binary', 'return 0', 'setup', 'workflow'],
    explanations: [
      {
        heading: 'What You Need to Run C',
        paragraphs: [
          'To write and run C code on a computer, you need two things: a **text editor** (to write `.c` source files) and a **C compiler** like **GCC** (to translate your `.c` code into an executable program).',
          'Here in C-Bridge, ==both the code editor and real GCC compiler are already built in==—every time you click **Run Code** or **Submit**, your code compiles and executes live!',
        ],
      },
      {
        heading: 'Your First C Program — Line by Line',
        paragraphs: [
          'Every C program starts from the same compact template. Don’t worry if it looks unfamiliar at first—you’ll memorize these 6 lines naturally after writing them twice:',
        ],
        syntax: {
          label: 'Minimal C Program Template',
          code: `#include <stdio.h>

int main() {
    printf("Hello World!\\n");
    return 0;
}`,
          notes: [
            '**`#include <stdio.h>`** — Loads the **Standard Input/Output** library so you can use `printf()` to display text.',
            '**`int main()`** — The **starting point** of every C program. Anything inside its curly braces `{ ... }` runs automatically.',
            '**`printf("Hello World!\\n");`** — Prints text on the screen. Notice the double quotes `"..."` and ending semicolon `;`.',
            '**`return 0;`** — Ends `main()` and tells the operating system ==your program finished with zero errors==.',
          ],
        },
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'Always save C files with the **`.c`** extension (e.g., `main.c`), and always include **`#include <stdio.h>`** at the top whenever you print or read input.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Every algorithm has a starting point, body, and completion status.',
      pairs: [
        {
          label: 'Startup & Exit Status',
          pseudocode: `ALGORITHM Main
  DISPLAY "Ready"
  DISPLAY "Set"
  DISPLAY "Code!"
EXIT WITH SUCCESS`,
          cCode: `#include <stdio.h>

int main() {
    printf("Ready\\n");
    printf("Set\\n");
    printf("Code!\\n");
    return 0;
}`,
          note: 'Returning `0` means success; any non-zero exit code tells the OS something went wrong.',
        },
      ],
    },
    examples: [
      {
        id: 'getstarted-ex-1',
        title: 'Multi-Line Banner Output',
        description: 'Run this program to verify your local GCC pipeline is working smoothly.',
        code: `#include <stdio.h>

int main() {
    printf("=== C-Bridge ===\\n");
    printf("Compiler: GCC C11\\n");
    printf("Status: Ready!\\n");
    return 0;
}`,
        expectedOutput: '=== C-Bridge ===\nCompiler: GCC C11\nStatus: Ready!',
      },
      {
        id: 'getstarted-ex-2',
        title: 'Multiple Strings Without Newlines',
        description: 'Notice that `printf` does **not** automatically jump to a new line unless you write `\\n`.',
        code: `#include <stdio.h>

int main() {
    printf("Hello ");
    printf("World!\\n");
    return 0;
}`,
        expectedOutput: 'Hello World!',
      },
    ],
    errorCallout: {
      title: 'Forgetting `#include <stdio.h>`',
      buggyCode: `int main() {
    printf("Hello!\\n");
    return 0;
}`,
      compilerError: `main.c:2:5: error: call to undeclared library function 'printf' [-Wimplicit-function-declaration]
note: include the header <stdio.h>`,
      fixExplanation: 'Add `#include <stdio.h>` at line 1 so the compiler knows what `printf` is.',
      fixedCode: `#include <stdio.h>

int main() {
    printf("Hello!\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'gs-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens if you omit `#include <stdio.h>` when calling `printf()`?',
        options: [
          'GCC reports an error/warning that `printf` is undeclared.',
          'The program prints empty lines.',
          'C automatically guesses you wanted `<stdio.h>` without warnings.',
          '`return 0;` stops working.',
        ],
        correctIndex: 0,
        explanation: 'In modern C (C11), calling a library function without including its header causes an undeclared function error.',
      },
      {
        id: 'gs-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What is the exact output of this code?',
        code: `#include <stdio.h>

int main() {
    printf("Code");
    printf("Lab");
    return 0;
}`,
        options: [
          '`CodeLab` on one line',
          '`Code Lab` with a space',
          '`Code` and `Lab` on two lines',
          'Compiler error',
        ],
        correctIndex: 0,
        explanation: '`printf` prints characters exactly as given—without spaces or `\\n`, the two strings join into `CodeLab`.',
      },
      {
        id: 'gs-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What statement at the end of `main()` tells the OS the program succeeded? (Include the semicolon)',
        placeholder: 'e.g. return ...;',
        acceptedAnswers: ['return 0;'],
        explanation: '`return 0;` returns exit status 0, the universal convention for successful program termination.',
      },
    ],
    problems: [
      {
        id: 'gs-p1',
        title: 'Warmup: Three-Line Launch Checklist',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Translate the 3-step pseudocode checklist into a complete C program.',
        pseudocode: `START
  DISPLAY "1. Write C"
  DISPLAY "2. Compile with GCC"
  DISPLAY "3. Run Binary"
END`,
        constraints: ['Print each line on its own line.', 'Include `#include <stdio.h>` and `return 0;`.'],
        sampleInput: '(none)',
        sampleOutput: '1. Write C\n2. Compile with GCC\n3. Run Binary',
        starterCode: `#include <stdio.h>

int main() {
    // Print the three checklist lines

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("1. Write C\\n");
    printf("2. Compile with GCC\\n");
    printf("3. Run Binary\\n");
    return 0;
}`,
        hints: [
          'You need three output lines—each ending with `\\n`.',
          'Call `printf("...\\n");` three times inside `main()`.',
          'Check exact capitalization and spacing: `"1. Write C\\n"`, `"2. Compile with GCC\\n"`, `"3. Run Binary\\n"`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: '1. Write C\n2. Compile with GCC\n3. Run Binary', description: 'Exact 3-line checklist' },
          { stdin: '', expectedStdout: '1. Write C\n2. Compile with GCC\n3. Run Binary', hidden: true },
        ],
      },
      {
        id: 'gs-p2',
        title: 'Warmup: Repair the Missing Header & Exit Code',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This starter code is missing its standard I/O header and returns a non-zero error code (`1`). Fix both so it compiles and passes with exit status `0`, printing `Build Succeeded`.',
        constraints: ['Program must return `0`.', 'Output must be `Build Succeeded`.'],
        sampleInput: '(none)',
        sampleOutput: 'Build Succeeded',
        starterCode: `int main() {
    printf("Build Succeeded\\n");
    return 1;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Build Succeeded\\n");
    return 0;
}`,
        hints: [
          'Two things are broken: the compiler cannot see `printf`, and `main` exits with error status `1`.',
          'Add `#include <stdio.h>` at the top and change `return 1;` to `return 0;`.',
          'Line 1 should be `#include <stdio.h>` and the last line inside `main` should be `return 0;`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Build Succeeded', description: 'Compiles and exits cleanly with 0' },
          { stdin: '', expectedStdout: 'Build Succeeded', hidden: true },
        ],
      },
    ],
  },

  // 4a. C Syntax -> Syntax
  {
    id: 'c-syntax',
    section: 'c-tutorial',
    group: 'C Syntax',
    title: 'C Syntax',
    shortTitle: 'Syntax',
    subtitle: 'Master the structural rules of C: headers, braces `{ }`, whitespace freedom, and `main()`.',
    kind: 'standard',
    keywords: ['syntax', 'braces', 'curly braces', 'structure', 'whitespace', 'main', 'header'],
    explanations: [
      {
        heading: 'What Is Syntax?',
        paragraphs: [
          '**Syntax** is the set of grammar and punctuation rules that a C program must obey so the compiler can understand it—just like grammar rules in English.',
        ],
        syntax: {
          label: 'C Program Structure Explained',
          code: `#include <stdio.h>   // Line 1: Header file library

int main() {         // Line 2: Main function opens with {
    printf("Hi!\\n"); // Line 3: Statement ends with ;
    return 0;        // Line 4: Exit main cleanly
}                    // Line 5: Closing brace } ends main`,
          notes: [
            '**Header file (`#include <stdio.h>`)**: Gives your program access to input/output functions like `printf()`. ==Never put a semicolon after `#include`!==',
            '**Curly braces (`{` and `}`)**: Mark where a block of code begins and ends—just like `BEGIN` and `END` in pseudocode.',
            '**Parentheses (`()`)**: Required right after every function name, including `main()`.',
          ],
        },
      },
      {
        heading: 'Whitespace, Indentation & Case Sensitivity',
        bullets: [
          '**Blank lines & indentation are ignored by C:** GCC does not care about extra spaces or blank lines—we indent 4 spaces strictly to keep code clean for humans.',
          '**Braces control blocks, NOT indentation:** Always type `{` and `}` as a matching pair so you never leave a block unclosed.',
          '**C is strictly case-sensitive:** `main` ≠ `Main`, and `printf` ≠ `Printf`.',
        ],
        callout: {
          variant: 'important',
          title: 'Important Rule',
          text: 'Every opening **`{`**, **`(`**, or **`"`** must have a matching closing **`}`**, **`)`**, or **`"`**. Missing even one stops compilation!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode keywords `BEGIN` and `END` become `{` and `}` in C.',
      pairs: [
        {
          label: 'Block Delimiters',
          pseudocode: `BEGIN MAIN
  DISPLAY "Inside block"
END MAIN`,
          cCode: `#include <stdio.h>

int main() {
    printf("Inside block\\n");
    return 0;
}`,
          note: 'Opening `{` starts `main`, and closing `}` ends it.',
        },
      ],
    },
    examples: [
      {
        id: 'syntax-ex-1',
        title: 'Cleanly Formatted C Syntax',
        description: 'Notice the consistent 4-space indentation inside `{ ... }`.',
        code: `#include <stdio.h>

int main() {
    printf("Line A\\n");
    printf("Line B\\n");
    return 0;
}`,
        expectedOutput: 'Line A\nLine B',
      },
      {
        id: 'syntax-ex-2',
        title: 'C Ignores Blank Lines',
        description: 'Blank lines make code easier to scan without changing what GCC compiles.',
        code: `#include <stdio.h>

int main() {

    printf("Clean spacing!\\n");

    return 0;
}`,
        expectedOutput: 'Clean spacing!',
      },
    ],
    errorCallout: {
      title: 'Missing Closing Curly Brace `}`',
      buggyCode: `#include <stdio.h>

int main() {
    printf("Hello!\\n");
    return 0;`,
      compilerError: `main.c:5:5: error: expected declaration or statement at end of input`,
      fixExplanation: 'Every opening `{` must have a matching closing `}`—add `}` at the end of `main()`.',
      fixedCode: `#include <stdio.h>

int main() {
    printf("Hello!\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'syn-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What syntax error is in this program?',
        code: `#include <stdio.h>

int main {
    printf("Hello\\n");
    return 0;
}`,
        options: [
          'Missing parentheses `()` after `main`',
          'Missing semicolon after `#include <stdio.h>`',
          '`printf` should use single quotes',
          'Too many blank lines',
        ],
        correctIndex: 0,
        explanation: 'Functions in C must always have parentheses after their name: `int main()`.',
      },
      {
        id: 'syn-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'Will this compressed one-line `main` compile and run in C?',
        code: `#include <stdio.h>
int main(){printf("Valid!\\n");return 0;}`,
        options: [
          'Yes — it prints `Valid!` because C ignores whitespace between tokens.',
          'No — every statement must be on its own line.',
          'No — `{` must be on a new line.',
          'It compiles but prints nothing.',
        ],
        correctIndex: 0,
        explanation: 'C uses `;` and `{ }` instead of line breaks to separate statements, though multi-line formatting is much cleaner to read.',
      },
      {
        id: 'syn-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which two characters surround the body of `main()` in C? (Type both with no space, e.g. `[]`)',
        placeholder: 'Two symbols...',
        acceptedAnswers: ['{}'],
        explanation: 'Curly braces `{}` enclose every function body and code block in C.',
      },
    ],
    problems: [
      {
        id: 'syn-p1',
        title: 'Pseudocode to C: Greeting Card',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write a complete C program from scratch matching the pseudocode below.',
        pseudocode: `BEGIN
  DISPLAY "Hello, Coder!"
  DISPLAY "Syntax unlocked."
END`,
        constraints: ['Write the full C file including `#include <stdio.h>` and `int main()`.'],
        sampleInput: '(none)',
        sampleOutput: 'Hello, Coder!\nSyntax unlocked.',
        starterCode: `// Write the complete C program below
`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Hello, Coder!\\n");
    printf("Syntax unlocked.\\n");
    return 0;
}`,
        hints: [
          'Start with `#include <stdio.h>` and `int main() { ... }`.',
          'Use two `printf` statements, each ending with `\\n` inside the quotes and `;` at the end.',
          'Finish with `return 0;` before the closing `}`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Hello, Coder!\nSyntax unlocked.', description: 'Prints both lines' },
          { stdin: '', expectedStdout: 'Hello, Coder!\nSyntax unlocked.', hidden: true },
        ],
      },
      {
        id: 'syn-p2',
        title: 'Fix Three Syntax Mistakes',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Fix all syntax mistakes in the starter code so it compiles cleanly and outputs `Syntax Fixed!`.',
        constraints: ['Do not change the output text.'],
        sampleInput: '(none)',
        sampleOutput: 'Syntax Fixed!',
        starterCode: `#include <stdio.h>

int main {
    printf("Syntax Fixed!\\n")
    return 0;`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Syntax Fixed!\\n");
    return 0;
}`,
        hints: [
          'Check the `main` header, the end of `printf`, and the end of the file.',
          'Look for missing `()`, a missing `;`, and a missing `}`.',
          'Use `int main() {`, add `;` after `printf(...)`, and add `}` on the final line.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Syntax Fixed!', description: 'Compiles cleanly and prints message' },
          { stdin: '', expectedStdout: 'Syntax Fixed!', hidden: true },
        ],
      },
    ],
  },

  // 4b. C Syntax -> Statements
  {
    id: 'c-statements',
    section: 'c-tutorial',
    group: 'C Syntax',
    title: 'C Statements',
    shortTitle: 'Statements',
    subtitle: 'How C executes statements strictly top-to-bottom and why every statement ends with a semicolon `;`.',
    kind: 'standard',
    keywords: ['statements', 'semicolon', 'sequential', 'execution order', 'instruction'],
    explanations: [
      {
        heading: 'What Is a Statement?',
        paragraphs: [
          'A computer program is simply a list of instructions to be executed one by one. In C, ==each single instruction is called a **statement**==.',
          'For example, the line below is one statement instructing the computer to print `"Hello World!"`:',
        ],
        syntax: {
          label: 'The Semicolon Rule',
          code: `printf("Hello World!\\n");`,
          notes: [
            '**Every C statement MUST end with a semicolon (`;`)**—just like a period ends a sentence.',
            'If you forget `;`, GCC keeps reading into the next line and reports a syntax error.',
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important Exception',
          text: 'Lines starting with `#` (like `#include <stdio.h>`) and function headers (`int main() {`) are **NOT** statements—do NOT put a semicolon after them!',
        },
      },
      {
        heading: 'Many Statements Run Top-to-Bottom',
        paragraphs: [
          'Most C programs contain many statements. C always executes them ==in exact order, from top to bottom==, one after another.',
          'When execution reaches **`return 0;`** inside `main()`, the program **stops immediately**—any statements written after `return 0;` are completely skipped!',
        ],
        codeSnippet: {
          label: 'Execution Order',
          code: `printf("1. Runs first\\n");
printf("2. Runs second\\n");
return 0;
printf("3. NEVER runs!\\n");`,
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Each pseudocode action becomes a semicolon-terminated C statement.',
      pairs: [
        {
          label: 'Sequential Steps',
          pseudocode: `STEP 1: DISPLAY "First"
STEP 2: DISPLAY "Second"
STEP 3: DISPLAY "Third"`,
          cCode: `printf("First\\n");
printf("Second\\n");
printf("Third\\n");`,
          note: 'Each semicolon marks the exact boundary between instructions.',
        },
      ],
    },
    examples: [
      {
        id: 'stmt-ex-1',
        title: 'Three Sequential Statements',
        description: 'Run to observe strict top-to-bottom order.',
        code: `#include <stdio.h>

int main() {
    printf("Step 1: Plan\\n");
    printf("Step 2: Code\\n");
    printf("Step 3: Test\\n");
    return 0;
}`,
        expectedOutput: 'Step 1: Plan\nStep 2: Code\nStep 3: Test',
      },
      {
        id: 'stmt-ex-2',
        title: 'Statements After return Never Run',
        description: 'Try moving `return 0;` to the bottom in the playground to see `"Done!"` appear.',
        code: `#include <stdio.h>

int main() {
    printf("Running...\\n");
    return 0;
    printf("Done!\\n");
}`,
        expectedOutput: 'Running...',
      },
    ],
    errorCallout: {
      title: 'Forgetting a Semicolon `;` at the End of a Statement',
      buggyCode: `#include <stdio.h>

int main() {
    printf("Hello\\n")
    printf("World\\n");
    return 0;
}`,
      compilerError: `main.c:5:5: error: expected ';' before 'printf'`,
      fixExplanation: 'Notice GCC points to line 5 (`before printf`), because the missing `;` is actually at the end of line 4!',
      fixedCode: `#include <stdio.h>

int main() {
    printf("Hello\\n");
    printf("World\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'stmt-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'GCC says `main.c:6:5: error: expected \';\' before \'return\'`. Which line is missing the semicolon?',
        code: `1 | #include <stdio.h>
2 | int main() {
3 |     printf("A\\n");
4 |     printf("B\\n")
5 |
6 |     return 0;
7 | }`,
        options: [
          'Line 4 (`printf("B\\n")`)',
          'Line 6 (`return 0;`)',
          'Line 1 (`#include <stdio.h>`)',
          'Line 2 (`int main() {`)',
        ],
        correctIndex: 0,
        explanation: 'When GCC reports `expected \';\' before X`, the missing semicolon is almost always at the end of the previous statement (line 4).',
      },
      {
        id: 'stmt-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `#include <stdio.h>

int main() {
    printf("Start\\n");
    return 0;
    printf("End\\n");
}`,
        options: [
          '`Start` only',
          '`Start` and `End`',
          '`End` only',
          'Compiler error',
        ],
        correctIndex: 0,
        explanation: '`return 0;` ends `main()` immediately, so `printf("End\\n");` is never executed.',
      },
      {
        id: 'stmt-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What single character terminates every statement in C?',
        placeholder: 'One symbol...',
        acceptedAnswers: [';'],
        explanation: 'The semicolon `;` marks the end of every C statement.',
      },
    ],
    problems: [
      {
        id: 'stmt-p1',
        title: 'Pseudocode to C: Countdown Launch',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write four sequential `printf` statements to print a rocket countdown.',
        pseudocode: `DISPLAY "3"
DISPLAY "2"
DISPLAY "1"
DISPLAY "Lift off!"`,
        constraints: ['Use 4 separate `printf` statements.', 'Each line must end with a newline.'],
        sampleInput: '(none)',
        sampleOutput: '3\n2\n1\nLift off!',
        starterCode: `#include <stdio.h>

int main() {
    // Write 4 printf statements here

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("3\\n");
    printf("2\\n");
    printf("1\\n");
    printf("Lift off!\\n");
    return 0;
}`,
        hints: [
          'Each DISPLAY line becomes its own `printf` statement in order from top to bottom.',
          'Remember `\\n` inside each string and `;` after every `printf(...)`.',
          'Print `"3\\n"`, `"2\\n"`, `"1\\n"`, then `"Lift off!\\n"`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: '3\n2\n1\nLift off!', description: 'Exact 4-line countdown' },
          { stdin: '', expectedStdout: '3\n2\n1\nLift off!', hidden: true },
        ],
      },
      {
        id: 'stmt-p2',
        title: 'Fix Missing Semicolons & Early Return',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Repair the missing semicolons AND fix the statement ordering so the program prints `Morning`, `Afternoon`, and `Evening` on separate lines.',
        constraints: ['Must print all three lines in order.'],
        sampleInput: '(none)',
        sampleOutput: 'Morning\nAfternoon\nEvening',
        starterCode: `#include <stdio.h>

int main() {
    printf("Morning\\n")
    return 0;
    printf("Afternoon\\n");
    printf("Evening\\n")
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Morning\\n");
    printf("Afternoon\\n");
    printf("Evening\\n");
    return 0;
}`,
        hints: [
          'Why do `Afternoon` and `Evening` never print? Look where `return 0;` is placed!',
          'Move `return 0;` to the very end of `main()`, and check every `printf` for a trailing `;`.',
          'Place all three `printf(...);` statements first, then `return 0;` last.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Morning\nAfternoon\nEvening', description: 'Prints all 3 parts of the day' },
          { stdin: '', expectedStdout: 'Morning\nAfternoon\nEvening', hidden: true },
        ],
      },
    ],
  },

  // 4c. C Syntax -> Code Challenge (Checkpoint Mini-Gauntlet)
  {
    id: 'c-syntax-challenge',
    section: 'c-tutorial',
    group: 'C Syntax',
    title: 'Code Challenge: Syntax Checkpoint',
    shortTitle: 'Code Challenge',
    subtitle: 'Checkpoint mini-gauntlet testing C Intro, Get Started, Syntax, and Statements together!',
    kind: 'challenge',
    keywords: ['challenge', 'checkpoint', 'gauntlet', 'syntax', 'statements', 'review'],
    explanations: [
      {
        heading: 'Checkpoint Scope: Intro → Statements',
        paragraphs: [
          'Before moving on to formatting, comments, and variables, prove you can write valid C programs from memory without syntax errors!',
          'Complete all **4 checkpoint questions** and **3 mini-gauntlet coding problems** below to earn Mastery on this checkpoint.',
        ],
        bullets: [
          'Headers (`#include <stdio.h>`) and `int main()` entry point',
          'Case sensitivity, matching braces `{ }`, and semicolons `;`',
          'Sequential statement execution and `return 0;`',
        ],
      },
    ],
    examples: [],
    questions: [
      {
        id: 'synch-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Which line contains a syntax error?',
        code: `1 | #include <stdio.h>;
2 | int main() {
3 |     printf("Hi\\n");
4 |     return 0;
5 | }`,
        options: [
          'Line 1 — `#include` directives should NOT end with a semicolon.',
          'Line 2 — `int main()` needs a semicolon.',
          'Line 3 — `\\n` is invalid inside `printf`.',
          'Line 4 — `return 0;` should be `return 1;`.',
        ],
        correctIndex: 0,
        explanation: 'Preprocessor directives starting with `#` are not C statements and must not have a trailing semicolon.',
      },
      {
        id: 'synch-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What will this program output?',
        code: `#include <stdio.h>

int main() {
    printf("A");
    printf("B\\n");
    printf("C");
    return 0;
}`,
        options: [
          '`AB` on line 1, `C` on line 2',
          '`A`, `B`, `C` on three lines',
          '`ABC` on one line',
          '`A` on line 1, `BC` on line 2',
        ],
        correctIndex: 0,
        explanation: '`A` and `B` print on the same line, then `\\n` moves to line 2 where `C` prints.',
      },
      {
        id: 'synch-q3',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'A beginner gets `error: expected \';\' before \'}\' token`. What did they almost certainly forget?',
        options: [
          'A semicolon at the end of the last statement before `}`',
          'To add `#include <stdio.h>`',
          'A semicolon after `int main()`',
          'Quotes around `return 0`',
        ],
        correctIndex: 0,
        explanation: 'GCC reached `}` before seeing the `;` that terminates the preceding statement (often `return 0`).',
      },
      {
        id: 'synch-q4',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fill in the missing entry function signature: `___ ______() { return 0; }`',
        placeholder: 'Two words...',
        acceptedAnswers: ['int main'],
        explanation: 'Standard C programs begin executing at `int main()`.',
      },
    ],
    problems: [
      {
        id: 'synch-p1',
        title: 'Gauntlet 1: Business Card Box',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Write a complete C program from scratch that prints a neat 3-line ASCII box exactly matching the Sample Output.',
        constraints: ['No starter code is given—write the full `#include`, `main()`, and `return 0;`.'],
        sampleInput: '(none)',
        sampleOutput: '+--------+\n| C-CODE |\n+--------+',
        starterCode: ``,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("+--------+\\n");
    printf("| C-CODE |\\n");
    printf("+--------+\\n");
    return 0;
}`,
        hints: [
          'You need the standard header, `int main() { ... }`, and three `printf` statements.',
          'Count the dashes carefully: there are 8 `-` characters between the two `+` signs.',
          'Print `"+--------+\\n"`, `"| C-CODE |\\n"`, and `"+--------+\\n"`, then `return 0;`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: '+--------+\n| C-CODE |\n+--------+', description: 'Exact ASCII box' },
          { stdin: '', expectedStdout: '+--------+\n| C-CODE |\n+--------+', hidden: true },
        ],
      },
      {
        id: 'synch-p2',
        title: 'Gauntlet 2: Bug Hunt (5 Errors)',
        category: 'fix-or-complete',
        difficulty: 'Medium',
        statement: 'This program has 5 classic beginner syntax bugs (missing header, capitalization, missing `()`, missing `;`, and misplaced `return`). Fix all 5 so it prints `Alpha` then `Beta` on two lines.',
        constraints: ['Do not change the words `Alpha` or `Beta`.'],
        sampleInput: '(none)',
        sampleOutput: 'Alpha\nBeta',
        starterCode: `int Main {
    Printf("Alpha\\n")
    return 0;
    printf("Beta\\n");
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Alpha\\n");
    printf("Beta\\n");
    return 0;
}`,
        hints: [
          'Read top to bottom: is the header present? Is `main` spelled and punctuated properly?',
          'Fix `Main` → `main()`, `Printf` → `printf`, add the missing `;`, and move `return 0;` after `Beta`.',
          'Add `#include <stdio.h>` at line 1 and make sure both `printf` lines run before `return 0;`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Alpha\nBeta', description: 'All 5 bugs fixed' },
          { stdin: '', expectedStdout: 'Alpha\nBeta', hidden: true },
        ],
      },
      {
        id: 'synch-p3',
        title: 'Gauntlet 3: Pseudocode Recipe Printer',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Translate this pseudocode into valid C so that the first two words appear on the same line separated by a space, and the third appears on a new line.',
        pseudocode: `START
  PRINT_WITHOUT_NEWLINE "Code "
  DISPLAY "Smart"
  DISPLAY "Ship Clean"
END`,
        constraints: ['Output must be exactly two lines: `Code Smart` and `Ship Clean`.'],
        sampleInput: '(none)',
        sampleOutput: 'Code Smart\nShip Clean',
        starterCode: `#include <stdio.h>

int main() {
    // Translate the 3 output steps

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Code ");
    printf("Smart\\n");
    printf("Ship Clean\\n");
    return 0;
}`,
        hints: [
          'Notice the first step does NOT move to a new line—omit `\\n` there.',
          'Include a trailing space inside `"Code "` and end `"Smart\\n"` with a newline.',
          'Use `printf("Code ");`, `printf("Smart\\n");`, and `printf("Ship Clean\\n");`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Code Smart\nShip Clean', description: 'Exact 2-line output' },
          { stdin: '', expectedStdout: 'Code Smart\nShip Clean', hidden: true },
        ],
      },
    ],
  },

  // 5. C Output
  {
    id: 'c-output',
    section: 'c-tutorial',
    group: undefined,
    title: 'C Output',
    subtitle: 'Format clean console output with `printf()`, newlines (`\\n`), tabs (`\\t`), quotes (`\\"`), and backslashes (`\\\\`).',
    kind: 'standard',
    keywords: ['output', 'printf', 'newline', 'escape sequence', 'tab', 'backslash', 'quotes'],
    explanations: [
      {
        heading: 'Output (Print Text) With `printf()`',
        paragraphs: [
          'To display text on the screen in C, you use the **`printf()`** function (short for *"print formatted"*). Text you want to print must always be wrapped inside **double quotes `"..."`**.',
          'You can call `printf()` as many times as you like—however, ==`printf()` does **NOT** insert a new line at the end automatically==!',
        ],
        codeSnippet: {
          label: 'Without \\n, Text Joins Together',
          code: `printf("Hello ");
printf("World!");   // Output: Hello World! (same line!)`,
        },
      },
      {
        heading: 'Inserting New Lines (`\\n`)',
        paragraphs: [
          'To jump to a new line, put **`\\n`** (the **newline character**) inside the double quotes. Putting **`\\n\\n`** creates a blank empty line between two lines of text!',
        ],
        syntax: {
          label: 'Newline Syntax',
          code: `printf("Line 1\\n");
printf("Line 2\\n\\nLine 4\\n");`,
          notes: [
            '`\\n` is called an **escape sequence**—it tells the cursor to move down to the start of the next line.',
            'You can place multiple `\\n` characters inside a single `printf()` string.',
          ],
        },
      },
      {
        heading: 'Other Essential Escape Sequences',
        paragraphs: [
          'Because `"` ends a string and `\\` starts an escape code, use these handy backslash combinations whenever you need tabs, quotes, or backslashes in your output:',
        ],
        table: {
          headers: ['Escape Sequence', 'What It Prints / Does', 'Example'],
          rows: [
            ['`\\n`', 'New line', '`printf("A\\nB\\n");`'],
            ['`\\t`', 'Horizontal tab (column spacing)', '`printf("Name\\tAge\\n");`'],
            ['`\\\\`', 'A single literal backslash `\\`', '`printf("C:\\\\Users");`'],
            ['`\\"`', 'A literal double quote `"`', '`printf("She said \\"Hi!\\"");`'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out',
          text: 'Never use **single quotes** (`\'Hello\'`) for text in `printf()`! Single quotes are only for a single character; text strings must ALWAYS use **double quotes** (`"Hello"`).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `DISPLAY` adds a newline for you; in C you add `\\n` explicitly.',
      pairs: [
        {
          label: 'Newlines & Quotes',
          pseudocode: `DISPLAY "Item" + TAB + "Price"
DISPLAY "She said "Hello""`,
          cCode: `printf("Item\\tPrice\\n");
printf("She said \\"Hello\\"\\n");`,
          note: 'Escape inner double quotes as `\\"` so C does not think your string ended early.',
        },
      ],
    },
    examples: [
      {
        id: 'output-ex-1',
        title: 'Using Newlines and Blank Lines',
        description: 'A single `printf()` can print multiple lines using `\\n`.',
        code: `#include <stdio.h>

int main() {
    printf("Line 1\\nLine 2\\n\\nLine 4\\n");
    return 0;
}`,
        expectedOutput: 'Line 1\nLine 2\n\nLine 4',
      },
      {
        id: 'output-ex-2',
        title: 'Tabs, Quotes, and File Paths',
        description: 'Combine `\\t`, `\\"`, and `\\\\` cleanly.',
        code: `#include <stdio.h>

int main() {
    printf("Lang\\tYear\\n");
    printf("C\\t1972\\n");
    printf("Quote: \\"Keep it simple\\"\\n");
    printf("Path: C:\\\\projects\\\\c\\n");
    return 0;
}`,
        expectedOutput: 'Lang\tYear\nC\t1972\nQuote: "Keep it simple"\nPath: C:\\projects\\c',
      },
    ],
    errorCallout: {
      title: 'Unescaped Double Quotes Inside a String',
      buggyCode: `#include <stdio.h>

int main() {
    printf("She said "Hi"\\n");
    return 0;
}`,
      compilerError: `main.c:4:22: error: expected ')' before 'Hi'`,
      fixExplanation: 'Escape inner double quotes with `\\"` so GCC treats them as text instead of ending the string.',
      fixedCode: `#include <stdio.h>

int main() {
    printf("She said \\"Hi\\"\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'out-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'How many lines of text (including blank lines) does `printf("Hi\\n\\nThere\\n");` produce?',
        options: ['3 lines (`Hi`, blank line, `There`)', '2 lines (`Hi`, `There`)', '1 line', '4 lines'],
        correctIndex: 0,
        explanation: 'The first `\\n` ends line 1 (`Hi`), the second `\\n` creates an empty line 2, and `There` prints on line 3.',
      },
      {
        id: 'out-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'To print a single literal backslash `\\` in C, what must you write inside `"..."`?',
        options: ['`\\\\`', '`\\`', '`\\/`', '`\\b`'],
        correctIndex: 0,
        explanation: 'A single backslash starts an escape sequence, so you must write `\\\\` to print one literal `\\`.',
      },
      {
        id: 'out-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What escape sequence inserts a horizontal tab inside `printf()`?',
        placeholder: 'e.g. \\...',
        acceptedAnswers: ['\\t'],
        explanation: '`\\t` inserts a tab character, helpful for aligning simple columns.',
      },
    ],
    problems: [
      {
        id: 'out-p1',
        title: 'Pseudocode to C: Quoted Motto',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Print the famous quote WITH the surrounding double quotes and author line below it.',
        pseudocode: `DISPLAY '"Talk is cheap. Show me the code."'
DISPLAY "- Linus Torvalds"`,
        constraints: ['Include the literal `"` quotes on line 1.'],
        sampleInput: '(none)',
        sampleOutput: '"Talk is cheap. Show me the code."\n- Linus Torvalds',
        starterCode: `#include <stdio.h>

int main() {
    // Print the quote and author

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("\\"Talk is cheap. Show me the code.\\"\\n");
    printf("- Linus Torvalds\\n");
    return 0;
}`,
        hints: [
          'You need literal double quotes at the start and end of line 1.',
          'Write `\\"` wherever you want a visible `"` inside a C string.',
          'Use `printf("\\"Talk is cheap. Show me the code.\\"\\n");` followed by `printf("- Linus Torvalds\\n");`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: '"Talk is cheap. Show me the code."\n- Linus Torvalds', description: 'Exact quote and author' },
          { stdin: '', expectedStdout: '"Talk is cheap. Show me the code."\n- Linus Torvalds', hidden: true },
        ],
      },
      {
        id: 'out-p2',
        title: 'Fix the Broken File Path & Table',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Fix the escape sequences so line 1 prints `File\\tPath` (separated by a tab) and line 2 prints `app.c\\tC:\\code\\app.c`.',
        constraints: ['Use `\\t` for tabs and `\\\\` for literal backslashes.'],
        sampleInput: '(none)',
        sampleOutput: 'File\tPath\napp.c\tC:\\code\\app.c',
        starterCode: `#include <stdio.h>

int main() {
    printf("File\\tPath\\n");
    printf("app.c\\tC:\\code\\app.c\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("File\\tPath\\n");
    printf("app.c\\tC:\\\\code\\\\app.c\\n");
    return 0;
}`,
        hints: [
          'In the starter code, `\\c` and `\\a` are treated as escape sequences instead of backslashes!',
          'Double every backslash that you want to appear literally in the path.',
          'Replace `C:\\code\\app.c` with `C:\\\\code\\\\app.c`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'File\tPath\napp.c\tC:\\code\\app.c', description: 'Properly escaped Windows path' },
          { stdin: '', expectedStdout: 'File\tPath\napp.c\tC:\\code\\app.c', hidden: true },
        ],
      },
      {
        id: 'out-p3',
        title: 'Mini Receipt Layout',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Print a 3-line receipt with a blank line separating the header from the total, using a single `printf` or multiple `printf` statements.',
        constraints: ['Line 1: `Tea\\t$3`', 'Line 2: empty blank line', 'Line 3: `Total\\t$3`'],
        sampleInput: '(none)',
        sampleOutput: 'Tea\t$3\n\nTotal\t$3',
        starterCode: `#include <stdio.h>

int main() {
    // Print the mini receipt

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    printf("Tea\\t$3\\n\\nTotal\\t$3\\n");
    return 0;
}`,
        hints: [
          'You need a tab between the label and `$3`, and an empty line between the two rows.',
          'Use `\\t` for tabs and `\\n\\n` to create a blank line.',
          '`printf("Tea\\t$3\\n\\nTotal\\t$3\\n");` prints everything cleanly.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Tea\t$3\n\nTotal\t$3', description: 'Exact tabbed layout with blank line' },
          { stdin: '', expectedStdout: 'Tea\t$3\n\nTotal\t$3', hidden: true },
        ],
      },
    ],
  },

  // 6. C Comments
  {
    id: 'c-comments',
    section: 'c-tutorial',
    title: 'C Comments',
    subtitle: 'Document tricky logic or temporarily disable lines with single-line `//` and multi-line `/* ... */` comments.',
    kind: 'standard',
    keywords: ['comments', '//', '/* */', 'documentation', 'ignore', 'debug'],
    explanations: [
      {
        heading: 'What Are Comments in C?',
        paragraphs: [
          '**Comments** are human-readable notes written directly inside your code to explain *why* something works, or to **temporarily disable lines of code** while testing.',
          '==The compiler completely ignores comments==—they never show up in your program’s output and never slow your program down.',
        ],
      },
      {
        heading: 'Single-Line Comments (`//`)',
        paragraphs: [
          'Single-line comments start with **two forward slashes (`//`)**. Everything from `//` to the end of that line is ignored by C.',
        ],
        codeSnippet: {
          label: 'Whole Line or End-of-Line',
          code: `// This whole line is a comment
printf("Hello!\\n"); // This comment sits at the end of a line`,
        },
      },
      {
        heading: 'Multi-Line Comments (`/* ... */`)',
        paragraphs: [
          'Multi-line comments start with **`/*`** and end with **`*/`**. Every line between those markers is ignored, making them great for longer explanations or disabling a whole block of code.',
        ],
        codeSnippet: {
          label: 'Multi-Line Block Comment',
          code: `/* The code below prints a greeting
   and ignores any disabled debug lines. */
printf("Ready!\\n");`,
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Never Nest /* ... */',
          text: 'You **cannot** put one `/* ... */` comment inside another! GCC closes the outer comment at the **very first `*/`** it sees, breaking the rest of your code. Also never use `#` for comments in C.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode annotations like `NOTE:` or `#` become `//` or `/* ... */` in C.',
      pairs: [
        {
          label: 'Annotations',
          pseudocode: `# Print greeting to user
DISPLAY "Hello!"`,
          cCode: `// Print greeting to user
printf("Hello!\\n");`,
          note: 'Never use `#` for comments in C—`#` is reserved for preprocessor directives like `#include`!',
        },
      ],
    },
    examples: [
      {
        id: 'comm-ex-1',
        title: 'Single-Line and Multi-Line Comments',
        description: 'Notice that commented-out `printf` lines never run.',
        code: `#include <stdio.h>

int main() {
    /* Print a friendly greeting.
       The next debug line is silenced. */
    printf("Hello, C!\\n"); // Inline comment
    // printf("DEBUG: hidden line\\n");
    return 0;
}`,
        expectedOutput: 'Hello, C!',
      },
      {
        id: 'comm-ex-2',
        title: 'Commenting Out a Block',
        description: 'Wrap multiple lines in `/* ... */` to disable them temporarily.',
        code: `#include <stdio.h>

int main() {
    printf("Active line\\n");
    /*
    printf("Old code 1\\n");
    printf("Old code 2\\n");
    */
    printf("Finished!\\n");
    return 0;
}`,
        expectedOutput: 'Active line\nFinished!',
      },
    ],
    errorCallout: {
      title: 'Forgetting to Close a Multi-Line Comment `/*`',
      buggyCode: `#include <stdio.h>

int main() {
    /* Print welcome message
    printf("Welcome!\\n");
    return 0;
}`,
      compilerError: `main.c:4:5: error: unterminated comment`,
      fixExplanation: 'Add `*/` at the end of the comment so GCC knows where real C code resumes.',
      fixedCode: `#include <stdio.h>

int main() {
    /* Print welcome message */
    printf("Welcome!\\n");
    return 0;
}`,
    },
    questions: [
      {
        id: 'comm-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this snippet print?',
        code: `#include <stdio.h>

int main() {
    printf("One\\n");
    // printf("Two\\n");
    /* printf("Three\\n"); */
    printf("Four\\n");
    return 0;
}`,
        options: ['`One` and `Four`', '`One`, `Two`, `Three`, `Four`', '`One` only', 'Compiler error'],
        correctIndex: 0,
        explanation: 'Both `//` and `/* ... */` disable lines 5 and 6, so only `One` and `Four` run.',
      },
      {
        id: 'comm-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does this code fail to compile?',
        code: `/* outer comment
   /* inner comment */
   still commenting
*/
#include <stdio.h>
int main() { return 0; }`,
        options: [
          'C does not allow nested `/* ... */` comments; the first `*/` closes the comment early.',
          'Comments cannot appear above `#include`.',
          'Multi-line comments must be on a single line.',
          'Comments require semicolons.',
        ],
        correctIndex: 0,
        explanation: 'The first `*/` closes the outer comment, leaving `still commenting` as invalid C syntax.',
      },
      {
        id: 'comm-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which two characters start a single-line comment in C?',
        placeholder: 'Two symbols...',
        acceptedAnswers: ['//'],
        explanation: '`//` comments out everything from that point to the end of the line.',
      },
    ],
    problems: [
      {
        id: 'comm-p1',
        title: 'Silence the Debug Logs',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Use comments (do **not** delete the lines) to silence the two `DEBUG:` lines so only `Ready to launch!` prints.',
        constraints: ['Keep the debug lines in the code, commented out using `//` or `/* ... */`.'],
        sampleInput: '(none)',
        sampleOutput: 'Ready to launch!',
        starterCode: `#include <stdio.h>

int main() {
    printf("DEBUG: loading...\\n");
    printf("DEBUG: checking sensors...\\n");
    printf("Ready to launch!\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    // printf("DEBUG: loading...\\n");
    // printf("DEBUG: checking sensors...\\n");
    printf("Ready to launch!\\n");
    return 0;
}`,
        hints: [
          'You want to keep the debug lines in the file without letting them run.',
          'Put `//` in front of both debug `printf` lines (or wrap both in `/* ... */`).',
          'Leave only `printf("Ready to launch!\\n");` active.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Ready to launch!', description: 'Only final message prints' },
          { stdin: '', expectedStdout: 'Ready to launch!', hidden: true },
        ],
        sourceChecks: [
          { pattern: '(\\/\\/|\\/\\*)', message: 'Please use a C comment (`//` or `/* ... */`) instead of deleting the lines.' },
          { pattern: 'DEBUG:', message: 'Keep the DEBUG lines commented out rather than deleting them.' },
        ],
      },
      {
        id: 'comm-p2',
        title: 'Fix the Broken Multi-Line Comment',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'The author forgot to close a `/*` comment and accidentally used `#` for a comment. Fix both so the program compiles, keeps a valid multi-line comment `/* ... */`, and prints `Clean docs!`.',
        constraints: ['Must contain a properly closed `/* ... */` comment.', 'Output must be `Clean docs!`.'],
        sampleInput: '(none)',
        sampleOutput: 'Clean docs!',
        starterCode: `#include <stdio.h>

int main() {
    /* Header note for our program
    # Print final status
    printf("Clean docs!\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    /* Header note for our program */
    // Print final status
    printf("Clean docs!\\n");
    return 0;
}`,
        hints: [
          'Close the `/*` comment on line 4 with `*/`.',
          'Replace `#` on line 5 with `//` because `#` is not a comment in C.',
          'Make sure `printf("Clean docs!\\n");` is outside any comment.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Clean docs!', description: 'Compiles and prints Clean docs!' },
          { stdin: '', expectedStdout: 'Clean docs!', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\/\\*[\\s\\S]*?\\*\\/', message: 'Keep a valid multi-line comment (`/* ... */`) in your code.' },
        ],
      },
    ],
  },
];
