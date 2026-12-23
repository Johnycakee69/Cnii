import type { Lesson } from '../../types/curriculum';

export const FUNCTIONS_CORE_LESSONS: Lesson[] = [
  // 23. C Functions
  {
    id: 'c-functions',
    section: 'c-functions',
    title: 'C Functions',
    subtitle: 'Organize reusable logic into named C functions with explicit return types (`void`, `int`, `double`) and call them from `main()`.',
    kind: 'standard',
    keywords: ['functions', 'void', 'return', 'call', 'reusable', 'modular'],
    explanations: [
      {
        heading: 'What Is a Function?',
        paragraphs: [
          'A **function** is ==a reusable, named block of code that ONLY runs when you call it==. Instead of repeating the same 10 lines over and over, you write them once inside a function and call its name whenever needed!',
          'You have already been using two functions since Lesson 1: **`main()`** (runs automatically when your program starts) and **`printf()`** (a predefined library function). Now you can create your own custom functions!',
        ],
      },
      {
        heading: 'Creating & Calling Your Own Function',
        syntax: {
          label: 'Function Syntax',
          code: `returnType functionName() {
    // code to execute when called
}`,
          notes: [
            '**`returnType`** tells C what kind of value the function gives back: use **`void`** if it returns nothing, or `int`, `double`, `char` if it returns a value using `return`.',
            '**`functionName()`** is the name you choose, followed by parentheses `()` and `{ ... }`.',
            'To **call** the function inside `main()`, write its name with parentheses and a semicolon: **`greet();`** (you can call it as many times as you like!).',
          ],
        },
        codeSnippet: {
          label: 'void Action vs Value-Returning Function',
          code: `void greet() {
    printf("Hello from a function!\\n");
}

int getMagicNumber() {
    return 42;
}`,
        },
        callout: {
          variant: 'important',
          title: 'Two Must-Know Rules',
          text: '1) Always include parentheses when calling a function: **`greet();`** (writing `greet;` without `()` does nothing!). 2) Define helper functions **above `main()`** (or declare a prototype above `main()`, taught in Lesson 27).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `PROCEDURE` becomes `void`, and `FUNCTION` returning a number becomes `int` / `double`.',
      pairs: [
        {
          label: 'Procedure vs Function',
          pseudocode: `PROCEDURE printLine()
  DISPLAY "----------"
END PROCEDURE

CALL printLine()`,
          cCode: `void printLine() {
    printf("----------\\n");
}

int main() {
    printLine();
    return 0;
}`,
          note: 'Use `void` whenever a function performs an action (like printing) and doesn’t hand back a value.',
        },
      ],
    },
    examples: [
      {
        id: 'fn-ex-1',
        title: 'Calling a `void` Function Multiple Times',
        description: 'Write the logic once, invoke it as many times as you need.',
        code: `#include <stdio.h>

void printDivider() {
    printf("==========\\n");
}

int main() {
    printDivider();
    printf("C-Bridge\\n");
    printDivider();
    return 0;
}`,
        expectedOutput: '==========\nC-Bridge\n==========',
      },
      {
        id: 'fn-ex-2',
        title: 'Returning a Value From a Function',
        description: 'Capture the returned value in a variable or print it directly.',
        code: `#include <stdio.h>

int readAndDouble() {
    int x;
    scanf("%d", &x);
    return x * 2;
}

int main() {
    int ans = readAndDouble();
    printf("Doubled: %d\\n", ans);
    return 0;
}`,
        defaultStdin: '21\n',
        expectedOutput: 'Doubled: 42',
      },
    ],
    errorCallout: {
      title: 'Returning a Value From a `void` Function',
      buggyCode: `#include <stdio.h>

void getTen() {
    return 10;
}

int main() {
    printf("%d\\n", getTen());
    return 0;
}`,
      compilerError: `main.c:4:12: warning: 'return' with a value, in function returning void
main.c:8:5: error: invalid use of void expression`,
      fixExplanation: 'Change the return type from `void` to `int`: `int getTen() { return 10; }`.',
      fixedCode: `#include <stdio.h>

int getTen() {
    return 10;
}

int main() {
    printf("%d\\n", getTen());
    return 0;
}`,
    },
    questions: [
      {
        id: 'fn-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens if you define `void sayHi() { printf("Hi\\n"); }` and write `sayHi;` inside `main()`?',
        options: [
          'Nothing prints! You forgot the parentheses `sayHi();` needed to invoke the function.',
          'It prints `Hi` normally.',
          'Infinite loop.',
          '`sayHi` returns `0`.',
        ],
        correctIndex: 0,
        explanation: 'Writing a function’s name without `()` simply evaluates its address and does NOT execute it.',
      },
      {
        id: 'fn-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this program print?',
        code: `void ping() { printf("P"); }
int main() {
    ping();
    printf("-");
    ping();
    return 0;
}`,
        options: ['`P-P`', '`P`', '`-PP`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`ping()` prints `P`, then `main` prints `-`, then `ping()` prints `P` again.',
      },
      {
        id: 'fn-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What return type keyword indicates a function returns NO value?',
        placeholder: 'Keyword...',
        acceptedAnswers: ['void'],
        explanation: 'Use `void` as the return type when a function does not return a value.',
      },
    ],
    problems: [
      {
        id: 'fn-p1',
        title: 'Pseudocode to C: Reusable Star Banner',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write a `void printStars()` function that prints `*****` followed by a newline. In `main()`, read an integer `n` and call `printStars()` `n` times.',
        pseudocode: `PROCEDURE printStars()
  DISPLAY "*****"
END PROCEDURE

INPUT n
FOR i FROM 1 TO n
  CALL printStars()
END FOR`,
        constraints: ['`1 <= n <= 10`.', 'Must define and call `void printStars()`.'],
        sampleInput: '3',
        sampleOutput: '*****\n*****\n*****',
        starterCode: `#include <stdio.h>

// Define void printStars() here

int main() {
    int n;
    scanf("%d", &n);
    // Call printStars() n times

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void printStars() {
    printf("*****\\n");
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        printStars();
    }
    return 0;
}`,
        hints: [
          'Define `void printStars() { printf("*****\\n"); }` above `main()`.',
          'Use a `for` loop from `0` to `n - 1` inside `main()`.',
          'Call `printStars();` on each iteration.',
        ],
        testCases: [
          { stdin: '3\n', expectedStdout: '*****\n*****\n*****', description: '3 rows of stars' },
          { stdin: '1\n', expectedStdout: '*****', description: 'Single row' },
          { stdin: '4\n', expectedStdout: '*****\n*****\n*****\n*****', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'void\\s+printStars\\s*\\(', message: 'Define the `void printStars()` function.' },
        ],
      },
      {
        id: 'fn-p2',
        title: 'Fix the Wrong Return Type & Missing Call',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: '`readPositiveSum()` reads two integers and returns their sum, but has the wrong return type (`void`) and isn’t called with `()` in `main()`. Fix it!',
        constraints: ['Keep `readPositiveSum` as a separate function called from `main()`.'],
        sampleInput: '14 28',
        sampleOutput: '42',
        starterCode: `#include <stdio.h>

void readPositiveSum() {
    int a, b;
    scanf("%d %d", &a, &b);
    return a + b;
}

int main() {
    int total = readPositiveSum;
    printf("%d\\n", total);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int readPositiveSum() {
    int a, b;
    scanf("%d %d", &a, &b);
    return a + b;
}

int main() {
    int total = readPositiveSum();
    printf("%d\\n", total);
    return 0;
}`,
        hints: [
          'Because the function returns `a + b` (an integer), its return type cannot be `void`.',
          'Change `void readPositiveSum()` to `int readPositiveSum()`.',
          'Add `()` when calling it: `int total = readPositiveSum();`.',
        ],
        testCases: [
          { stdin: '14 28\n', expectedStdout: '42', description: '14 + 28 = 42' },
          { stdin: '100 5\n', expectedStdout: '105', hidden: true },
        ],
      },
    ],
  },

  // 24. C Function Parameters
  {
    id: 'c-function-parameters',
    section: 'c-functions',
    title: 'C Function Parameters',
    subtitle: 'Pass typed arguments (values and arrays) into functions and return computed results cleanly.',
    kind: 'standard',
    keywords: ['parameters', 'arguments', 'return value', 'array parameter', 'pass by value'],
    explanations: [
      {
        heading: 'What Are Parameters & Arguments?',
        paragraphs: [
          'Functions become truly powerful when you can feed different inputs into them. Variables listed inside a function’s parentheses are called **parameters**, and the actual values you send when calling the function are called **arguments**.',
        ],
        syntax: {
          label: 'Function Parameters & Return Value Syntax',
          code: `returnType functionName(type1 param1, type2 param2) {
    // compute using param1 and param2
    return result;
}`,
          notes: [
            '==Every single parameter MUST state its own type== (`int add(int a, int b)` — NEVER `int add(int a, b)`!).',
            'When you call `add(3, 5)`, `3` is copied into `a` and `5` is copied into `b` in exact left-to-right order.',
          ],
        },
      },
      {
        heading: 'Pass by Value (Functions Receive Copies)',
        paragraphs: [
          'By default in C, normal variables (`int`, `double`, `char`) are passed **by value**: ==the function receives a fresh copy==, so changing the parameter inside the function does **NOT** change the original variable in `main()`.',
        ],
        callout: {
          variant: 'note',
          title: 'Want to Modify the Original Variable?',
          text: 'You will learn how to modify the caller’s original variable directly in the very next lesson (**C Pass By Reference**)!',
        },
      },
      {
        heading: 'Passing Arrays to Functions',
        paragraphs: [
          'You can pass an entire array into a function with `int arr[]`. However, inside the function, `arr` turns into a pointer to its first element—meaning `sizeof(arr)` can NO LONGER tell how long the array is!',
        ],
        callout: {
          variant: 'important',
          title: 'Important Array Rule',
          text: 'Always pass the array’s length as a second parameter right beside it: **`int sumArray(int arr[], int n)`**.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Add an explicit C type before EVERY parameter and before the function name.',
      pairs: [
        {
          label: 'Multiple Parameters & Return',
          pseudocode: `FUNCTION maxOfTwo(a, b)
  IF a > b THEN RETURN a
  RETURN b
END FUNCTION`,
          cCode: `int maxOfTwo(int a, int b) {
    if (a > b) return a;
    return b;
}`,
          note: 'Every parameter needs its own type (`int a, int b`), and the return type (`int`) comes first.',
        },
      ],
    },
    examples: [
      {
        id: 'fp-ex-1',
        title: 'Pure Function With Parameters',
        description: 'Compute rectangle perimeter cleanly with a reusable helper.',
        code: `#include <stdio.h>

int perimeter(int w, int h) {
    return 2 * (w + h);
}

int main() {
    printf("3x5 -> %d\\n", perimeter(3, 5));
    printf("10x4 -> %d\\n", perimeter(10, 4));
    return 0;
}`,
        expectedOutput: '3x5 -> 16\n10x4 -> 28',
      },
      {
        id: 'fp-ex-2',
        title: 'Passing an Array + Size Parameter',
        description: 'Always pass `int n` alongside `int arr[]`.',
        code: `#include <stdio.h>

int arraySum(int arr[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    return sum;
}

int main() {
    int nums[4] = {3, 6, 9, 12};
    printf("Sum = %d\\n", arraySum(nums, 4));
    return 0;
}`,
        expectedOutput: 'Sum = 30',
      },
    ],
    errorCallout: {
      title: 'Sharing One Type Across Two Parameters (`int a, b`)',
      buggyCode: `#include <stdio.h>

int add(int a, b) {
    return a + b;
}

int main() {
    printf("%d\\n", add(3, 4));
    return 0;
}`,
      compilerError: `main.c:3:16: error: unknown type name 'b'`,
      fixExplanation: 'Every parameter must declare its own type explicitly: `int add(int a, int b)`.',
      fixedCode: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d\\n", add(3, 4));
    return 0;
}`,
    },
    questions: [
      {
        id: 'fp-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `void bump(int x) {
    x = x + 10;
}
int main() {
    int n = 5;
    bump(n);
    printf("%d\\n", n);
    return 0;
}`,
        options: ['`5` (pass-by-value only changed the copy `x`)', '`15`', '`10`', 'Compiler error'],
        correctIndex: 0,
        explanation: 'Normal parameters are passed by value, so modifying `x` inside `bump` does not change `n` in `main()`.',
      },
      {
        id: 'fp-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why should you pass `int n` alongside `int arr[]` into a function?',
        options: [
          'Inside the function, `arr` decays to a pointer, so `sizeof(arr) / sizeof(arr[0])` cannot find the true array length.',
          'C requires every function to have at least 2 parameters.',
          'Arrays cannot be indexed without `n`.',
          'Otherwise `arr` becomes read-only.',
        ],
        correctIndex: 0,
        explanation: 'When an array is passed to a function, it decays into a pointer to element 0, losing its original size information.',
      },
      {
        id: 'fp-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fix this parameter list so both parameters are `double`: `double avg(double a, _________)`',
        placeholder: 'Second parameter...',
        acceptedAnswers: ['double b'],
        explanation: 'In C, every parameter in a function signature requires its own data type (`double b`).',
      },
    ],
    problems: [
      {
        id: 'fp-p1',
        title: 'Pseudocode to C: `isEven(int n)` Function',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write a function `bool isEven(int n)` returning `true` if `n` is even and `false` otherwise. In `main()`, read `x` and print `Even` or `Odd` using `isEven(x)`.',
        pseudocode: `FUNCTION isEven(n)
  RETURN (n MOD 2 = 0)
END FUNCTION`,
        constraints: ['Define `bool isEven(int n)` and call it from `main()`.'],
        sampleInput: '14',
        sampleOutput: 'Even',
        starterCode: `#include <stdio.h>
#include <stdbool.h>

// Define bool isEven(int n) here

int main() {
    int x;
    scanf("%d", &x);
    // Call isEven(x) and print "Even" or "Odd"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

bool isEven(int n) {
    return n % 2 == 0;
}

int main() {
    int x;
    scanf("%d", &x);
    if (isEven(x)) {
        printf("Even\\n");
    } else {
        printf("Odd\\n");
    }
    return 0;
}`,
        hints: [
          'Write `bool isEven(int n) { return n % 2 == 0; }` above `main()`.',
          'Call `if (isEven(x))` inside `main()`.',
          'Print `"Even\\n"` when true and `"Odd\\n"` when false.',
        ],
        testCases: [
          { stdin: '14\n', expectedStdout: 'Even', description: 'Positive even' },
          { stdin: '-7\n', expectedStdout: 'Odd', description: 'Negative odd' },
          { stdin: '0\n', expectedStdout: 'Even', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'bool\\s+isEven\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define the function `bool isEven(int n)`.' },
        ],
      },
      {
        id: 'fp-p2',
        title: 'Fix the Function Signature & Array Parameter',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: '`countPositive` should count how many elements in `arr` (length `n`) are `> 0`, but has a parameter syntax error and wrong loop limit. Fix it!',
        constraints: ['`1 <= n <= 100`.'],
        sampleInput: '5\n-2 4 0 9 -1',
        sampleOutput: '2',
        starterCode: `#include <stdio.h>

int countPositive(int arr[], n) {
    int c = 0;
    for (int i = 0; i <= n; i++) {
        if (arr[i] > 0) c++;
    }
    return c;
}

int main() {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\\n", countPositive(a, n));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int countPositive(int arr[], int n) {
    int c = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] > 0) c++;
    }
    return c;
}

int main() {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\\n", countPositive(a, n));
    return 0;
}`,
        hints: [
          'Check parameter `n` in `countPositive(int arr[], n)`—it is missing its type!',
          'Also check the loop condition `i <= n`—that goes one past the end of the array!',
          'Change the header to `int countPositive(int arr[], int n)` and the loop to `i < n`.',
        ],
        testCases: [
          { stdin: '5\n-2 4 0 9 -1\n', expectedStdout: '2', description: '4 and 9 are positive' },
          { stdin: '3\n-5 -1 0\n', expectedStdout: '0', description: 'Zero positives' },
          { stdin: '4\n1 2 3 4\n', expectedStdout: '4', hidden: true },
        ],
      },
      {
        id: 'fp-p3',
        title: 'Power-of-Two Function `max3(a, b, c)`',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write a function `int max3(int a, int b, int c)` that returns the largest of three integers. In `main()`, read three integers and print `max3(a, b, c)`.',
        constraints: ['Define and call `int max3(int a, int b, int c)`.'],
        sampleInput: '12 45 29',
        sampleOutput: '45',
        starterCode: `#include <stdio.h>

// Define int max3(int a, int b, int c)

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // Print max3(a, b, c)

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int max3(int a, int b, int c) {
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%d\\n", max3(a, b, c));
    return 0;
}`,
        hints: [
          'Start with `int m = a;`, update `m` if `b > m`, and update `m` if `c > m`.',
          'Return `m` at the end of `max3`.',
          'In `main()`, call `printf("%d\\n", max3(a, b, c));`.',
        ],
        testCases: [
          { stdin: '12 45 29\n', expectedStdout: '45', description: 'Middle is max' },
          { stdin: '-9 -3 -15\n', expectedStdout: '-3', description: 'All negative' },
          { stdin: '7 7 7\n', expectedStdout: '7', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'int\\s+max3\\s*\\(', message: 'Define and use the `max3` function.' },
        ],
      },
    ],
  },

  // 25. C Pass By Reference
  {
    id: 'c-pass-by-reference',
    section: 'c-functions',
    title: 'C Pass By Reference',
    subtitle: 'Pass pointer parameters (`int *p`) with `&var` so a function can directly modify the caller’s variables or return multiple outputs.',
    kind: 'standard',
    keywords: ['pass by reference', 'pointers', 'swap', 'in-place', 'out parameter', '&', '*'],
    visualizer: 'pass-by-reference',
    explanations: [
      {
        heading: 'What Is Pass by Reference in C?',
        paragraphs: [
          'With normal pass-by-value, `void swap(int a, int b)` only swaps two temporary copies and leaves `main()`’s variables completely unchanged!',
          '**Pass by reference** solves this by passing a variable’s **memory address (`&x`)** into a **pointer parameter (`int *p`)** so ==the function can reach back into `main()` and update the original variable directly==.',
        ],
        syntax: {
          label: 'The 3-Step Pass-by-Reference Pattern',
          code: `void addBonus(int *score) {  // 1. Pointer parameter (*)
    *score += 10;            // 2. Dereference (*) to edit caller's variable
}

int main() {
    int myScore = 80;
    addBonus(&myScore);      // 3. Pass address (&) — myScore becomes 90!
}`,
          notes: [
            '**Step 1:** Accept a pointer (`int *score`).',
            '**Step 2:** Read/write the original value with `*score`.',
            '**Step 3:** Pass the address `&myScore` at the call site.',
          ],
        },
      },
      {
        heading: 'Returning Multiple Results From One Function',
        paragraphs: [
          'A C function can only `return` **one** value—so pass-by-reference output pointers let a single function compute and hand back **two or more results** at once (like `divMod(17, 5, &quot, &rem)` or `findMinMax(arr, n, &lo, &hi)`).',
        ],
        callout: {
          variant: 'warning',
          title: 'Watch Out — `(*p)++` Needs Parentheses!',
          text: 'Never write `*p++` to add 1 to the pointed integer! Because `++` binds tighter than `*`, `*p++` moves the pointer address instead. Always write **`(*p)++`** or **`*p += 1;`**. (Use `const int *p` when you only want to read through a pointer.)',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `BY REFERENCE` (or `INOUT`) parameters become pointer parameters `type *p` in C.',
      pairs: [
        {
          label: 'Swapping Caller Variables',
          pseudocode: `PROCEDURE swap(BY REF a, BY REF b)
  SET t TO a
  SET a TO b
  SET b TO t
END PROCEDURE

CALL swap(x, y)`,
          cCode: `void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

swap(&x, &y);`,
          note: 'The caller passes `&x, &y`, and `swap` edits `*a` and `*b` in place!',
        },
      ],
    },
    examples: [
      {
        id: 'pbr-ex-1',
        title: 'Classic `swap(&x, &y)` Function',
        description: 'Modifies `x` and `y` directly inside `main()`’s stack frame.',
        code: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 99;
    swap(&x, &y);
    printf("x = %d, y = %d\\n", x, y);
    return 0;
}`,
        expectedOutput: 'x = 99, y = 10',
      },
      {
        id: 'pbr-ex-2',
        title: 'Returning Two Results via Output Pointers',
        description: 'C functions only have one `return` value, so pointers let you return quotient AND remainder together!',
        code: `#include <stdio.h>

void divMod(int a, int b, int *quot, int *rem) {
    *quot = a / b;
    *rem = a % b;
}

int main() {
    int q, r;
    divMod(17, 5, &q, &r);
    printf("17 / 5 = %d remainder %d\\n", q, r);
    return 0;
}`,
        expectedOutput: '17 / 5 = 3 remainder 2',
      },
    ],
    errorCallout: {
      title: 'Forgetting `&` When Calling a Pointer-Parameter Function',
      buggyCode: `#include <stdio.h>

void doubleIt(int *p) {
    *p *= 2;
}

int main() {
    int n = 7;
    doubleIt(n); // Forgot & !
    printf("%d\\n", n);
    return 0;
}`,
      compilerError: `main.c:9:14: error: passing argument 1 of 'doubleIt' makes pointer from integer without a cast`,
      fixExplanation: 'Pass the address of `n` using `&`: `doubleIt(&n);`.',
      fixedCode: `#include <stdio.h>

void doubleIt(int *p) {
    *p *= 2;
}

int main() {
    int n = 7;
    doubleIt(&n);
    printf("%d\\n", n);
    return 0;
}`,
    },
    questions: [
      {
        id: 'pbr-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `void scale(int *x, int factor) {
    *x = (*x) * factor;
}
int main() {
    int val = 6;
    scale(&val, 4);
    printf("%d\\n", val);
    return 0;
}`,
        options: ['`24`', '`6`', '`4`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`&val` passes `val`’s address to `x`, so `*x = (*x) * 4` updates `val` directly to `24`.',
      },
      {
        id: 'pbr-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does `void inc(int *p) { *p++; }` NOT increment the caller’s integer?',
        options: [
          'Postfix `++` binds tighter than `*`! `*p++` advances the pointer `p`, NOT the value `*p`—write `(*p)++` or `*p += 1`!',
          'You cannot use `++` inside `void` functions.',
          '`int *p` is read-only.',
          'Missing `return`.',
        ],
        correctIndex: 0,
        explanation: 'Operator precedence trap! Always use parentheses `(*p)++` (or `*p += 1;`) when incrementing a dereferenced pointer.',
      },
      {
        id: 'pbr-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Given `void reset(int *p) { *p = 0; }`, how do you call it to zero out `int score = 99;`? `reset(______);`',
        placeholder: 'Argument...',
        acceptedAnswers: ['&score'],
        explanation: 'Pass `&score` to supply the memory address of `score` to pointer parameter `int *p`.',
      },
    ],
    problems: [
      {
        id: 'pbr-p1',
        title: 'Pseudocode to C: Order Two Numbers (`sortTwo`)',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write `void sortTwo(int *a, int *b)` so that after calling `sortTwo(&x, &y)`, `x <= y` (swap them if `*a > *b`). Read `x` and `y` in `main()`, call `sortTwo(&x, &y)`, and print `<x> <y>`.',
        pseudocode: `PROCEDURE sortTwo(BY REF a, BY REF b)
  IF a > b THEN
    SWAP a AND b
  END IF
END PROCEDURE`,
        constraints: ['Define `void sortTwo(int *a, int *b)` and call it with `&x, &y`.'],
        sampleInput: '19 4',
        sampleOutput: '4 19',
        starterCode: `#include <stdio.h>

// Define void sortTwo(int *a, int *b)

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    // Call sortTwo(&x, &y) and print x y

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void sortTwo(int *a, int *b) {
    if (*a > *b) {
        int temp = *a;
        *a = *b;
        *b = temp;
    }
}

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    sortTwo(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}`,
        hints: [
          'Compare the dereferenced values: `if (*a > *b)`.',
          'Inside the `if`, swap `*a` and `*b` using `int temp = *a;`.',
          'In `main()`, call `sortTwo(&x, &y);` then `printf("%d %d\\n", x, y);`.',
        ],
        testCases: [
          { stdin: '19 4\n', expectedStdout: '4 19', description: 'Out of order' },
          { stdin: '3 8\n', expectedStdout: '3 8', description: 'Already sorted' },
          { stdin: '-2 -10\n', expectedStdout: '-10 -2', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'void\\s+sortTwo\\s*\\(\\s*int\\s*\\*', message: 'Define `void sortTwo(int *a, int *b)` using pointer parameters.' },
        ],
      },
      {
        id: 'pbr-p2',
        title: 'Fix the Pass-by-Value Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: '`clampTo100` is supposed to cap `score` at `100` (if `score > 100`, set it to `100`), and floor it at `0` (if `score < 0`, set it to `0`). Right now it passes by value so `score` never changes! Convert it to pass by reference.',
        constraints: ['Modify `score` in place via pointer parameter.'],
        sampleInput: '135',
        sampleOutput: '100',
        starterCode: `#include <stdio.h>

void clampTo100(int s) {
    if (s > 100) s = 100;
    if (s < 0) s = 0;
}

int main() {
    int score;
    scanf("%d", &score);
    clampTo100(score);
    printf("%d\\n", score);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void clampTo100(int *s) {
    if (*s > 100) *s = 100;
    if (*s < 0) *s = 0;
}

int main() {
    int score;
    scanf("%d", &score);
    clampTo100(&score);
    printf("%d\\n", score);
    return 0;
}`,
        hints: [
          'Change the parameter to `int *s`.',
          'Dereference `*s` inside both `if` checks and assignments.',
          'Call `clampTo100(&score);` in `main()`.',
        ],
        testCases: [
          { stdin: '135\n', expectedStdout: '100', description: 'Clamped down to 100' },
          { stdin: '-12\n', expectedStdout: '0', description: 'Clamped up to 0' },
          { stdin: '78\n', expectedStdout: '78', hidden: true },
        ],
      },
      {
        id: 'pbr-p3',
        title: 'Min & Max in One Function Call',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write `void findMinMax(int arr[], int n, int *outMin, int *outMax)` that finds both the smallest and largest values in `arr` and stores them into `*outMin` and `*outMax`. Print `<min> <max>`.',
        constraints: ['`1 <= n <= 100`.', 'Use output pointer parameters `*outMin` and `*outMax`.'],
        sampleInput: '5\n8 -3 14 2 9',
        sampleOutput: '-3 14',
        starterCode: `#include <stdio.h>

// Define void findMinMax(int arr[], int n, int *outMin, int *outMax)

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int lo, hi;
    // Call findMinMax(arr, n, &lo, &hi) and print lo hi

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void findMinMax(int arr[], int n, int *outMin, int *outMax) {
    *outMin = arr[0];
    *outMax = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *outMin) *outMin = arr[i];
        if (arr[i] > *outMax) *outMax = arr[i];
    }
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int lo, hi;
    findMinMax(arr, n, &lo, &hi);
    printf("%d %d\\n", lo, hi);
    return 0;
}`,
        hints: [
          'Initialize `*outMin = arr[0];` and `*outMax = arr[0];`.',
          'Loop `i` from `1` to `n - 1`, updating `*outMin` and `*outMax` whenever a smaller/larger element is found.',
          'Call `findMinMax(arr, n, &lo, &hi);` and print `printf("%d %d\\n", lo, hi);`.',
        ],
        testCases: [
          { stdin: '5\n8 -3 14 2 9\n', expectedStdout: '-3 14', description: 'Mixed values' },
          { stdin: '1\n42\n', expectedStdout: '42 42', description: 'Single element' },
          { stdin: '4\n-10 -20 -5 -1\n', expectedStdout: '-20 -1', hidden: true },
        ],
      },
    ],
  },

  // 26. C Scope
  {
    id: 'c-scope',
    section: 'c-functions',
    title: 'C Scope',
    subtitle: 'Know where variables live and die: local scope, block scope, global variables, shadowing, and `static` locals.',
    kind: 'standard',
    keywords: ['scope', 'local', 'global', 'shadowing', 'static', 'lifetime', 'block scope'],
    explanations: [
      {
        heading: 'What Is Variable Scope?',
        paragraphs: [
          '**Scope** is ==the region of your program where a variable exists and can be accessed==. In C, curly braces `{ ... }` act like walls: variables created inside a block belong strictly to that block!',
        ],
        table: {
          headers: ['Scope Type', 'Where It Is Declared', 'Who Can Use It', 'Lifetime'],
          rows: [
            ['**Local / Block**', 'Inside a function, `if`, or `for` `{ ... }`', 'ONLY inside that `{ ... }` block', 'Destroyed as soon as `}` ends'],
            ['**Global**', 'Outside all functions (top of file)', 'Every function below it', 'Lives until program exits'],
            ['**`static` Local**', '`static int count = 0;` inside a function', 'ONLY inside that function', '==Remembers its value between calls!=='],
          ],
        },
        callout: {
          variant: 'note',
          title: 'Best Practice',
          text: 'Prefer **local variables + parameters** over globals! Global variables can be changed secretly by any function, making larger programs much harder to debug.',
        },
      },
      {
        heading: 'Variable Shadowing (Same Name Trap)',
        paragraphs: [
          'If you declare a new variable inside `{ ... }` with the **exact same name** as an outer or global variable, the inner variable temporarily **hides (shadows)** the outer one—changes to the inner one vanish at `}`!',
        ],
        callout: {
          variant: 'warning',
          title: 'Watch Out for Accidental Re-Declaration',
          text: 'Writing `double finalPrice = ...;` inside an `if` block creates a brand-new local variable instead of updating the outer `finalPrice`! Omit the type when you mean to update an existing variable.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Every `{ ... }` block in C creates its own private scope boundary.',
      pairs: [
        {
          label: 'Persistent Counter (`static`)',
          pseudocode: `FUNCTION nextId()
  PERSISTENT count = 0
  SET count TO count + 1
  RETURN count
END FUNCTION`,
          cCode: `int nextId() {
    static int count = 0;
    count++;
    return count;
}`,
          note: 'A normal `int count = 0;` would reset to `0` every call; `static` initializes only ONCE!',
        },
      ],
    },
    examples: [
      {
        id: 'sc-ex-1',
        title: 'Local Shadowing vs Global Variable',
        description: 'Notice `x` inside `showLocal()` does not change the global `x`.',
        code: `#include <stdio.h>

int x = 100; // Global

void showLocal() {
    int x = 5; // Shadows global x!
    printf("Inside showLocal: %d\\n", x);
}

int main() {
    showLocal();
    printf("In main (global): %d\\n", x);
    return 0;
}`,
        expectedOutput: 'Inside showLocal: 5\nIn main (global): 100',
      },
      {
        id: 'sc-ex-2',
        title: '`static` Local Remembers Across Calls',
        description: 'Each call increments the same private counter without needing a global.',
        code: `#include <stdio.h>

int nextTicket() {
    static int num = 0;
    num++;
    return num;
}

int main() {
    int a = nextTicket();
    int b = nextTicket();
    int c = nextTicket();
    printf("%d %d %d\\n", a, b, c);
    return 0;
}`,
        expectedOutput: '1 2 3',
      },
    ],
    errorCallout: {
      title: 'Using a Local Variable Outside Its `{ }` Block',
      buggyCode: `#include <stdio.h>

int main() {
    if (1) {
        int secret = 7;
    }
    printf("%d\\n", secret); // Out of scope!
    return 0;
}`,
      compilerError: `main.c:7:20: error: 'secret' undeclared (first use in this function)`,
      fixExplanation: 'Declare `int secret = 0;` BEFORE the `if` block if you need to read it afterward.',
      fixedCode: `#include <stdio.h>

int main() {
    int secret = 0;
    if (1) {
        secret = 7;
    }
    printf("%d\\n", secret);
    return 0;
}`,
    },
    questions: [
      {
        id: 'sc-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this program print?',
        code: `int count() {
    static int c = 10;
    c += 5;
    return c;
}
int main() {
    printf("%d ", count());
    printf("%d\\n", count());
    return 0;
}`,
        options: ['`15 20`', '`15 15`', '`10 15`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`static int c = 10;` runs only on the first call, so call 1 returns `15` and call 2 adds 5 to `15`, returning `20`.',
      },
      {
        id: 'sc-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens if you declare `int x = 10;` inside `foo()` and try to print `x` inside `main()`?',
        options: [
          'Compile error: `x` is local to `foo()` and invisible in `main()`.',
          'It prints `10`.',
          'It prints `0`.',
          'Runtime crash.',
        ],
        correctIndex: 0,
        explanation: 'Local variables exist only inside the function where they are declared.',
      },
      {
        id: 'sc-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which keyword makes a local variable keep its value between calls to the same function?',
        placeholder: 'Keyword...',
        acceptedAnswers: ['static'],
        explanation: '`static` gives a local variable program-long lifetime while keeping its visibility private to that function.',
      },
    ],
    problems: [
      {
        id: 'sc-p1',
        title: 'Pseudocode to C: Running Total With `static`',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write `int addToRunningTotal(int delta)` using a **`static int total = 0;`** local variable (NO globals!). Read `n`, then read `n` integers, calling `addToRunningTotal(val)` and printing the updated running total after each input.',
        pseudocode: `FUNCTION addToRunningTotal(delta)
  PERSISTENT total = 0
  SET total TO total + delta
  RETURN total
END FUNCTION`,
        constraints: ['`1 <= n <= 50`.', 'Use `static` inside `addToRunningTotal` (no global variables).'],
        sampleInput: '4\n5 10 -3 8',
        sampleOutput: '5 15 12 20',
        starterCode: `#include <stdio.h>

// Define int addToRunningTotal(int delta) using static

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int val;
        scanf("%d", &val);
        printf("%d ", addToRunningTotal(val));
    }
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int addToRunningTotal(int delta) {
    static int total = 0;
    total += delta;
    return total;
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int val;
        scanf("%d", &val);
        printf("%d ", addToRunningTotal(val));
    }
    printf("\\n");
    return 0;
}`,
        hints: [
          'Declare `static int total = 0;` as the first line inside `addToRunningTotal`.',
          'Add `delta` (`total += delta;`) and `return total;`.',
          'Because `total` is `static`, it remembers the previous sum on every call!',
        ],
        testCases: [
          { stdin: '4\n5 10 -3 8\n', expectedStdout: '5 15 12 20', description: 'Running prefix sums' },
          { stdin: '1\n42\n', expectedStdout: '42', description: 'Single value' },
          { stdin: '3\n1 1 1\n', expectedStdout: '1 2 3', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bstatic\\s+int\\b', message: 'Use a `static int` local variable inside `addToRunningTotal`.' },
        ],
      },
      {
        id: 'sc-p2',
        title: 'Fix the Shadowing Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program tries to compute a discounted price inside an `if` block, but accidentally declares a SECOND `double finalPrice` inside the `if` block (shadowing the outer one!). Fix it so the discount actually takes effect when `price >= 50.0` (20% off).',
        constraints: ['Print final price to 2 decimal places.'],
        sampleInput: '100.0',
        sampleOutput: '80.00',
        starterCode: `#include <stdio.h>

int main() {
    double price;
    scanf("%lf", &price);

    double finalPrice = price;
    if (price >= 50.0) {
        double finalPrice = price * 0.8;
    }
    printf("%.2f\\n", finalPrice);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double price;
    scanf("%lf", &price);

    double finalPrice = price;
    if (price >= 50.0) {
        finalPrice = price * 0.8;
    }
    printf("%.2f\\n", finalPrice);
    return 0;
}`,
        hints: [
          'Look closely at line 9: writing `double finalPrice = ...` creates a brand-new variable that vanishes at `}`!',
          'Remove the word `double` on line 9 so it updates the outer `finalPrice`.',
          'Line 9 should simply be `finalPrice = price * 0.8;`.',
        ],
        testCases: [
          { stdin: '100.0\n', expectedStdout: '80.00', description: '20% discount applied' },
          { stdin: '40.0\n', expectedStdout: '40.00', description: 'No discount below $50' },
          { stdin: '50.0\n', expectedStdout: '40.00', hidden: true },
        ],
      },
    ],
  },

  // 27. C Function Declaration
  {
    id: 'c-function-declaration',
    section: 'c-functions',
    title: 'C Function Declaration',
    subtitle: 'Separate function prototypes (declarations) above `main()` from implementations (definitions) below `main()`.',
    kind: 'standard',
    keywords: ['function declaration', 'prototype', 'definition', 'header', 'order', 'mutual recursion'],
    explanations: [
      {
        heading: 'Declaration (Prototype) vs Definition',
        paragraphs: [
          'Every C function has two separate parts: its **declaration (prototype)**—which tells GCC the function’s name, return type, and parameters—and its **definition**—the actual `{ ... }` body containing the code.',
          'Because GCC reads `.c` files ==strictly from top to bottom==, calling a function inside `main()` before GCC has seen either its prototype or definition causes a compile error!',
        ],
      },
      {
        heading: 'Recommended Clean C File Layout',
        paragraphs: [
          'To keep real C programs easy to read, put **prototypes at the top** (like a table of contents), keep **`main()` near the top**, and write the full **function definitions below `main()`**:',
        ],
        syntax: {
          label: 'Prototype Above, Definition Below',
          code: `// 1. Declaration (Prototype) — ends with a semicolon ;
int square(int n);

// 2. main() calls it cleanly
int main() {
    printf("%d\\n", square(6));
    return 0;
}

// 3. Definition (Full body) — NO semicolon after header!
int square(int n) {
    return n * n;
}`,
          notes: [
            'Notice the **semicolon `;`** at the end of the prototype (`int square(int n);`), and **no semicolon** on the definition.',
            'Parameter names are optional in prototypes (`int square(int);` works), though keeping names makes them easier to read.',
          ],
        },
        callout: {
          variant: 'important',
          title: 'Exact Match Rule',
          text: 'The prototype’s **return type and parameter types** must match the definition 100%—otherwise GCC rejects the file with a conflicting-types error!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Prototypes work like an index at the front of a book so `main()` can call functions defined further down.',
      pairs: [
        {
          label: 'Prototype Above, Body Below',
          pseudocode: `DECLARE FUNCTION cube(n)
START MAIN
  DISPLAY cube(3)
END MAIN
DEFINE FUNCTION cube(n) -> n * n * n`,
          cCode: `int cube(int n); // Prototype

int main() {
    printf("%d\\n", cube(3));
    return 0;
}

int cube(int n) { // Definition
    return n * n * n;
}`,
          note: 'Notice the semicolon `;` at the end of the prototype, and NO semicolon after `int cube(int n)` in the definition!',
        },
      ],
    },
    examples: [
      {
        id: 'fd-ex-1',
        title: 'Multiple Prototypes Above `main()`',
        description: 'Keep `main()` clean and readable by placing helper bodies underneath.',
        code: `#include <stdio.h>

double toCelsius(double f);
void printReport(double f);

int main() {
    printReport(68.0);
    printReport(212.0);
    return 0;
}

double toCelsius(double f) {
    return (f - 32.0) * 5.0 / 9.0;
}

void printReport(double f) {
    printf("%.1f F = %.1f C\\n", f, toCelsius(f));
}`,
        expectedOutput: '68.0 F = 20.0 C\n212.0 F = 100.0 C',
      },
      {
        id: 'fd-ex-2',
        title: 'Functions Calling Each Other',
        description: 'Prototypes let helper functions call one another in any order.',
        code: `#include <stdio.h>

int doubleVal(int x);
int quadVal(int x);

int main() {
    printf("Quad 5 = %d\\n", quadVal(5));
    return 0;
}

int quadVal(int x) {
    return doubleVal(doubleVal(x));
}

int doubleVal(int x) {
    return x * 2;
}`,
        expectedOutput: 'Quad 5 = 20',
      },
    ],
    errorCallout: {
      title: 'Defining a Function Below `main()` Without a Prototype Above',
      buggyCode: `#include <stdio.h>

int main() {
    printf("%d\\n", triple(4));
    return 0;
}

int triple(int x) {
    return x * 3;
}`,
      compilerError: `main.c:4:20: error: call to undeclared function 'triple'`,
      fixExplanation: 'Add the prototype `int triple(int x);` above `main()` so GCC knows its signature upfront.',
      fixedCode: `#include <stdio.h>

int triple(int x);

int main() {
    printf("%d\\n", triple(4));
    return 0;
}

int triple(int x) {
    return x * 3;
}`,
    },
    questions: [
      {
        id: 'fd-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What is wrong with this prototype and definition pair?',
        code: `double calc(int a, int b);

int main() { return 0; }

int calc(int a, int b) {
    return a + b;
}`,
        options: [
          'Conflicting return types: prototype says `double` while definition says `int`.',
          'Prototypes cannot have parameter names `a` and `b`.',
          '`calc` must be called inside `main()`.',
          'Definitions cannot appear after `main()`.',
        ],
        correctIndex: 0,
        explanation: 'The prototype and the definition must agree on the exact return type and parameter types.',
      },
      {
        id: 'fd-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'Are parameter names required in a prototype like `int add(int, int);`?',
        options: [
          'No — parameter names are optional in prototypes (types are required), though including names improves readability.',
          'Yes — GCC fails without parameter names.',
          'Only the first parameter needs a name.',
          'Types are optional, names are required.',
        ],
        correctIndex: 0,
        explanation: 'Both `int add(int, int);` and `int add(int a, int b);` are valid C prototypes.',
      },
      {
        id: 'fd-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Write the function prototype for a function named `area` taking two `double`s (`w` and `h`) and returning `double`.',
        placeholder: 'e.g. double ...;',
        acceptedAnswers: [
          'double area(double w, double h);',
          'double area(double, double);',
        ],
        explanation: 'A function prototype matches the header signature and ends with a semicolon `;`.',
      },
    ],
    problems: [
      {
        id: 'fd-p1',
        title: 'Add Missing Prototypes Above `main()`',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Both `square` and `sumOfSquares` are defined below `main()` without prototypes above `main()`. Add the two prototypes so it compiles cleanly and prints `a² + b²`.',
        constraints: ['Keep both function definitions BELOW `main()`.', 'Add valid prototypes ABOVE `main()`.'],
        sampleInput: '3 4',
        sampleOutput: '25',
        starterCode: `#include <stdio.h>

// Add prototypes for square and sumOfSquares here

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\\n", sumOfSquares(a, b));
    return 0;
}

int sumOfSquares(int x, int y) {
    return square(x) + square(y);
}

int square(int n) {
    return n * n;
}`,
        referenceSolution: `#include <stdio.h>

int square(int n);
int sumOfSquares(int x, int y);

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\\n", sumOfSquares(a, b));
    return 0;
}

int sumOfSquares(int x, int y) {
    return square(x) + square(y);
}

int square(int n) {
    return n * n;
}`,
        hints: [
          'Look at the two functions defined below `main()`: `int sumOfSquares(int x, int y)` and `int square(int n)`.',
          'Copy their header signatures above `main()` and end each with `;`.',
          'Add `int square(int n);` and `int sumOfSquares(int x, int y);` before `int main()`.',
        ],
        testCases: [
          { stdin: '3 4\n', expectedStdout: '25', description: '3^2 + 4^2 = 25' },
          { stdin: '5 12\n', expectedStdout: '169', description: '5^2 + 12^2 = 169' },
          { stdin: '0 -7\n', expectedStdout: '49', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'int\\s+square\\s*\\([^)]*\\)\\s*;', message: 'Declare the prototype `int square(int n);` above `main()`.' },
        ],
      },
      {
        id: 'fd-p2',
        title: 'Clean Top-Down Grade Utility',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Declare a prototype `char letterGrade(int score);` ABOVE `main()`, call it in `main()`, and implement `letterGrade` BELOW `main()` (`>=90 -> A`, `>=80 -> B`, `>=70 -> C`, `>=60 -> D`, else `F`).',
        constraints: ['Prototype above `main()`, implementation below `main()`.'],
        sampleInput: '76',
        sampleOutput: 'C',
        starterCode: `#include <stdio.h>

// Prototype above main()

int main() {
    int score;
    scanf("%d", &score);
    printf("%c\\n", letterGrade(score));
    return 0;
}

// Definition below main()
`,
        referenceSolution: `#include <stdio.h>

char letterGrade(int score);

int main() {
    int score;
    scanf("%d", &score);
    printf("%c\\n", letterGrade(score));
    return 0;
}

char letterGrade(int score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
}`,
        hints: [
          'Put `char letterGrade(int score);` above `int main()`.',
          'Below `main()`, write `char letterGrade(int score) { ... }` returning single-quoted characters.',
          'Each `if` can `return` immediately (`if (score >= 90) return \'A\'; ...`).',
        ],
        testCases: [
          { stdin: '76\n', expectedStdout: 'C', description: '76 -> C' },
          { stdin: '95\n', expectedStdout: 'A', description: '95 -> A' },
          { stdin: '45\n', expectedStdout: 'F', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'char\\s+letterGrade\\s*\\([^)]*\\)\\s*;', message: 'Add the prototype `char letterGrade(int score);` above `main()`.' },
        ],
      },
    ],
  },

  // 28. C Functions Challenge (Checkpoint Mini-Gauntlet)
  {
    id: 'c-functions-challenge',
    section: 'c-functions',
    title: 'C Functions Challenge',
    subtitle: 'Checkpoint mini-gauntlet combining Functions, Parameters, Pass by Reference, Scope, and Prototypes!',
    kind: 'challenge',
    keywords: ['functions challenge', 'checkpoint', 'gauntlet', 'parameters', 'pointers', 'scope', 'prototypes'],
    explanations: [
      {
        heading: 'Checkpoint Scope: C Functions → Function Declaration',
        paragraphs: [
          'Put your modular C skills to the test! Pass all **4 checkpoint questions** and **3 gauntlet problems** covering return types, typed parameters, pointer pass-by-reference, scope/`static`, and prototypes.',
        ],
        bullets: [
          'Designing clean prototypes above `main()` and definitions below',
          'Passing arrays with explicit length `int n`',
          'Modifying caller state safely via pointer parameters (`int *p`)',
        ],
      },
    ],
    examples: [],
    questions: [
      {
        id: 'fch-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `void work(int a, int *b) {
    a += 5;
    *b += 5;
}
int main() {
    int x = 10, y = 10;
    work(x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}`,
        options: ['`10 15`', '`15 15`', '`15 10`', '`10 10`'],
        correctIndex: 0,
        explanation: '`x` is passed by value (stays `10`), while `y` is passed by pointer reference (`*b += 5` changes `y` to `15`).',
      },
      {
        id: 'fch-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why is this array function buggy?',
        code: `int getLength(int arr[]) {
    return sizeof(arr) / sizeof(arr[0]);
}`,
        options: [
          '`arr` decays into an `int *` pointer parameter, so `sizeof(arr)` is the size of a pointer (8 bytes), NOT the whole array!',
          '`sizeof` cannot divide.',
          'Arrays must be returned as `void`.',
          'Missing `&arr`.',
        ],
        correctIndex: 0,
        explanation: 'Always pass the array’s element count as a separate `int n` parameter.',
      },
      {
        id: 'fch-q3',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does calling `step()` three times print?',
        code: `int step() {
    static int s = 1;
    s *= 2;
    return s;
}`,
        options: ['`2`, `4`, `8`', '`2`, `2`, `2`', '`1`, `2`, `4`', '`0`, `0`, `0`'],
        correctIndex: 0,
        explanation: '`static int s = 1;` keeps its value between calls, doubling from 1 → 2 → 4 → 8.',
      },
      {
        id: 'fch-q4',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Write the missing expression to increment the integer pointed to by `int *p`: `____++;` (include parentheses!)',
        placeholder: 'e.g. (*p)',
        acceptedAnswers: ['(*p)'],
        explanation: '`(*p)++` dereferences `p` first, then increments the value it points to.',
      },
    ],
    problems: [
      {
        id: 'fch-p1',
        title: 'Gauntlet 1: In-Place Array Reverser',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Declare prototypes above `main()` for `void swap(int *a, int *b);` and `void reverseArray(int arr[], int n);`. Implement both below `main()` to reverse `arr` in place, then print the reversed array.',
        constraints: ['`1 <= n <= 100`.', 'Reverse in place using `swap(&arr[i], &arr[n - 1 - i])`.'],
        sampleInput: '5\n1 2 3 4 5',
        sampleOutput: '5 4 3 2 1',
        starterCode: `#include <stdio.h>

// Prototypes here

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    reverseArray(arr, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}

// Implement swap and reverseArray below
`,
        referenceSolution: `#include <stdio.h>

void swap(int *a, int *b);
void reverseArray(int arr[], int n);

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    reverseArray(arr, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

void reverseArray(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        swap(&arr[i], &arr[n - 1 - i]);
    }
}`,
        hints: [
          'Only loop `i` up to `n / 2 - 1` (if you loop to `n`, you’ll swap everything back!).',
          'Call `swap(&arr[i], &arr[n - 1 - i]);` inside `reverseArray`.',
          'Add prototypes for both `swap` and `reverseArray` above `main()`.',
        ],
        testCases: [
          { stdin: '5\n1 2 3 4 5\n', expectedStdout: '5 4 3 2 1', description: 'Odd length' },
          { stdin: '4\n10 20 30 40\n', expectedStdout: '40 30 20 10', description: 'Even length' },
          { stdin: '1\n9\n', expectedStdout: '9', hidden: true },
        ],
      },
      {
        id: 'fch-p2',
        title: 'Gauntlet 2: Normalize & Stats via Reference',
        category: 'pseudocode-to-c',
        difficulty: 'Medium',
        statement: 'Write `void analyze(int arr[], int n, int *sumOut, int *evenCountOut)` that computes BOTH the sum of all elements and the count of even numbers in `arr`, storing them via pointer parameters. Print `<sum> <evenCount>`.',
        pseudocode: `PROCEDURE analyze(arr, n, BY REF sumOut, BY REF evenCountOut)
  SET sumOut TO 0, evenCountOut TO 0
  FOR i FROM 0 TO n - 1
    SET sumOut TO sumOut + arr[i]
    IF arr[i] MOD 2 = 0 THEN INCREMENT evenCountOut
  END FOR
END PROCEDURE`,
        constraints: ['`1 <= n <= 100`.'],
        sampleInput: '5\n2 3 4 5 6',
        sampleOutput: '20 3',
        starterCode: `#include <stdio.h>

void analyze(int arr[], int n, int *sumOut, int *evenCountOut);

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int total, evens;
    analyze(arr, n, &total, &evens);
    printf("%d %d\\n", total, evens);
    return 0;
}

// Implement analyze below
`,
        referenceSolution: `#include <stdio.h>

void analyze(int arr[], int n, int *sumOut, int *evenCountOut);

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int total, evens;
    analyze(arr, n, &total, &evens);
    printf("%d %d\\n", total, evens);
    return 0;
}

void analyze(int arr[], int n, int *sumOut, int *evenCountOut) {
    *sumOut = 0;
    *evenCountOut = 0;
    for (int i = 0; i < n; i++) {
        *sumOut += arr[i];
        if (arr[i] % 2 == 0) {
            (*evenCountOut)++;
        }
    }
}`,
        hints: [
          'Initialize `*sumOut = 0;` and `*evenCountOut = 0;` first because `total` and `evens` were uninitialized in `main()`!',
          'Use `(*evenCountOut)++` (with parentheses!) when `arr[i] % 2 == 0`.',
          'Add each `arr[i]` to `*sumOut` inside the `for` loop.',
        ],
        testCases: [
          { stdin: '5\n2 3 4 5 6\n', expectedStdout: '20 3', description: 'Sum 20, 3 evens' },
          { stdin: '3\n1 3 5\n', expectedStdout: '9 0', description: 'All odd' },
          { stdin: '4\n-2 0 4 -6\n', expectedStdout: '-4 4', hidden: true },
        ],
      },
      {
        id: 'fch-p3',
        title: 'Gauntlet 3: Unique ID Generator + Formatter',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Write `int nextId(void)` using a `static` counter starting at `100` (so the first call returns `101`, second `102`, etc.). Read `k` in `main()` and print `k` lines: `ID-101`, `ID-102`, ...',
        constraints: ['`1 <= k <= 20`.', 'Use a `static` local inside `nextId()` (no global variables).'],
        sampleInput: '3',
        sampleOutput: 'ID-101\nID-102\nID-103',
        starterCode: `#include <stdio.h>

int nextId(void);

int main() {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        printf("ID-%d\\n", nextId());
    }
    return 0;
}

// Implement nextId below
`,
        referenceSolution: `#include <stdio.h>

int nextId(void);

int main() {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        printf("ID-%d\\n", nextId());
    }
    return 0;
}

int nextId(void) {
    static int current = 100;
    current++;
    return current;
}`,
        hints: [
          'Declare `static int current = 100;` inside `nextId()`.',
          'Increment `current++` and `return current;`.',
          'Each iteration of the loop in `main()` receives the next sequential ID.',
        ],
        testCases: [
          { stdin: '3\n', expectedStdout: 'ID-101\nID-102\nID-103', description: '3 IDs' },
          { stdin: '1\n', expectedStdout: 'ID-101', description: 'Single ID' },
          { stdin: '5\n', expectedStdout: 'ID-101\nID-102\nID-103\nID-104\nID-105', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bstatic\\s+int\\b', message: 'Use a `static int` inside `nextId()`.' },
        ],
      },
    ],
  },
];
