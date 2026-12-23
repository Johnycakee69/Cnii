import type { Lesson } from '../../types/curriculum';

export const POINTERS_DEEP_LESSONS: Lesson[] = [
  // Pointers Section — Lesson 2: Pointers & Arrays
  {
    id: 'c-pointers-arrays',
    section: 'c-pointers',
    title: 'Pointers & Arrays',
    subtitle: 'See how array names point to `&x[0]`, why adjacent `int` addresses jump by 4 bytes, and how `*(x + i)` equals `x[i]`.',
    kind: 'standard',
    keywords: ['pointers and arrays', 'pointer arithmetic', 'decay', 'sizeof', 'x + i', '*(x + i)', 'contiguous'],
    visualizer: 'pointers-arrays',
    explanations: [
      {
        heading: 'The Secret Relationship Between Arrays and Pointers',
        paragraphs: [
          'In C, arrays and pointers are deeply connected: ==an array’s name (like `x`) automatically evaluates to the **memory address of its very first element `&x[0]`**==.',
          'Because all elements of `int x[4]` are stored **back-to-back** in RAM and each `int` takes **4 bytes**, consecutive element addresses always differ by **4 bytes** (`0x1000` → `0x1004` → `0x1008` → `0x100c`)!',
        ],
        syntax: {
          label: 'Array Name Equals &x[0]',
          code: `int x[4] = {10, 20, 30, 40};
// x  and  &x[0]  are the EXACT SAME address!
// *x and   x[0]  are the EXACT SAME value (10)!`,
          notes: [
            'Adding `1` to an `int *` pointer (`x + 1`) does **NOT** add `1` byte—C automatically scales by `sizeof(int)` (`+4` bytes) to land cleanly on `&x[1]`!',
            'In general, **`&x[i]` is equivalent to `x + i`**, and **`x[i]` is equivalent to `*(x + i)`**.',
          ],
        },
      },
      {
        heading: 'Array Notation vs Pointer Notation',
        paragraphs: [
          'Every array indexing operation you already know has an exact pointer equivalent:',
        ],
        table: {
          headers: ['Goal', 'Array Notation', 'Pointer Notation'],
          rows: [
            ['Address of element `0`', '`&x[0]`', '`x`'],
            ['Address of element `i`', '`&x[i]`', '`x + i`'],
            ['Value of element `0`', '`x[0]`', '`*x`'],
            ['Value of element `i`', '`x[i]`', '==`*(x + i)`=='],
            ['Read element `i` via `scanf`', '`scanf("%d", &x[i]);`', '`scanf("%d", x + i);` *(no `&` needed!)*'],
          ],
        },
      },
      {
        heading: 'Pointer Arithmetic (`p++`, `p--`, `p2 - p1`)',
        paragraphs: [
          'When you store an array’s address inside a real pointer variable (`int *p = x;`), you can slide `p` smoothly across the array:',
        ],
        bullets: [
          '**`p++`** advances `p` to the **next element** (`+sizeof(type)` bytes).',
          '**`p--`** moves `p` back to the **previous element** (`-sizeof(type)` bytes).',
          '**`p2 - p1`** (two pointers into the same array) returns the **number of elements** between them—NOT raw bytes! (e.g., `&x[3] - &x[1] == 2`).',
        ],
        callout: {
          variant: 'warning',
          title: 'Watch Out — You Cannot Reassign an Array Name!',
          text: 'Writing **`x++`** or **`x = &y;`** on an array `int x[4]` causes a **compile error**! An array’s base address is permanently fixed. To walk with `++`, copy it into a pointer variable first: **`int *p = x; p++;`**.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Instead of keeping an index `i`, a pointer `p` can step directly from the first element to the last.',
      pairs: [
        {
          label: 'Index Loop vs Pointer Loop',
          pseudocode: `FOR i FROM 0 TO n - 1
  DISPLAY arr[i]
END FOR`,
          cCode: `for (int *p = arr; p < arr + n; p++) {
    printf("%d\\n", *p);
}`,
          note: '`arr + n` points one slot past the last element—a standard, safe stop boundary in C!',
        },
      ],
    },
    examples: [
      {
        id: 'pa-ex-1',
        title: 'Proof That `x == &x[0]` and Elements Are 4 Bytes Apart',
        description: 'Run Programiz’s classic address check to see contiguous 4-byte spacing live.',
        code: `#include <stdio.h>

int main() {
    int x[4] = {10, 20, 30, 40};
    printf("x == &x[0]? %d\\n", x == &x[0]);
    printf("Byte gap between x[0] and x[1]: %td\\n", (char *)&x[1] - (char *)&x[0]);
    printf("Element gap (&x[3] - &x[1]): %td\\n", &x[3] - &x[1]);
    return 0;
}`,
        expectedOutput:
          'x == &x[0]? 1\nByte gap between x[0] and x[1]: 4\nElement gap (&x[3] - &x[1]): 2',
      },
      {
        id: 'pa-ex-2',
        title: 'Input & Sum Using Pure Pointer Notation (`x + i` & `*(x + i)`)',
        description: 'Notice `scanf("%d", x + i)` needs NO `&` because `x + i` is already an address!',
        code: `#include <stdio.h>

int main() {
    int x[4], sum = 0;
    for (int i = 0; i < 4; i++) {
        scanf("%d", x + i);
        sum += *(x + i);
    }
    printf("Sum = %d\\n", sum);
    return 0;
}`,
        defaultStdin: '5 10 15 20\n',
        expectedOutput: 'Sum = 50',
      },
      {
        id: 'pa-ex-3',
        title: 'Two-Pointer Walk From Both Ends (`left` & `right`)',
        description: 'Point `left` at `arr` and `right` at `arr + n - 1`, moving them toward each other.',
        code: `#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int *left = arr;
    int *right = arr + 4;

    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }

    for (int *p = arr; p < arr + 5; p++) {
        printf("%d ", *p);
    }
    printf("\\n");
    return 0;
}`,
        expectedOutput: '5 4 3 2 1',
      },
    ],
    errorCallout: {
      title: 'Trying to Increment an Array Name Directly (`x++`)',
      buggyCode: `#include <stdio.h>

int main() {
    int x[3] = {10, 20, 30};
    x++; // Error: x is an array, not a modifiable pointer variable!
    printf("%d\\n", *x);
    return 0;
}`,
      compilerError: `main.c:5:6: error: lvalue required as increment operand`,
      fixExplanation: 'Store `x` in a pointer variable (`int *p = x;`) and increment `p++` instead.',
      fixedCode: `#include <stdio.h>

int main() {
    int x[3] = {10, 20, 30};
    int *p = x;
    p++;
    printf("%d\\n", *p);
    return 0;
}`,
    },
    questions: [
      {
        id: 'pa-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int x[5] = {10, 20, 30, 40, 50};
int *p = x + 2;
printf("%d %d\\n", *p, *(p - 1));`,
        options: ['`30 20`', '`20 10`', '`30 29`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`x + 2` points to `x[2]` (`30`), and `p - 1` steps back one element to `x[1]` (`20`).',
      },
      {
        id: 'pa-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'If `int x[4]` starts at address `1000` (4-byte `int`), what address is `x + 3`?',
        options: ['`1012` (`1000 + 3 * 4`)', '`1003` (`1000 + 3`)', '`1004`', '`1016`'],
        correctIndex: 0,
        explanation: 'Pointer arithmetic scales by `sizeof(int)` (`4` bytes), so `x + 3` advances `3 × 4 = 12` bytes to `1012`.',
      },
      {
        id: 'pa-q3',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does `int a[3] = {1, 2, 3}; a++;` fail to compile?',
        options: [
          'An array name `a` is a fixed address—you cannot increment it; copy it into `int *p = a;` and do `p++`.',
          'You cannot use `++` with pointers.',
          '`a` has only 3 elements.',
          'Missing `#include <stdlib.h>`.',
        ],
        correctIndex: 0,
        explanation: 'Arrays decay to pointer values in expressions, but the array identifier itself is not a reassignable pointer variable.',
      },
      {
        id: 'pa-q4',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Complete `scanf` using pointer notation (NO `&` and NO `[ ]`) to read into element `i` of `int x[10]`: `scanf("%d", _____);`',
        placeholder: 'e.g. x + ...',
        acceptedAnswers: ['x + i', 'x+i'],
        explanation: '`x + i` is already the memory address `&x[i]`, so `scanf("%d", x + i);` reads directly into element `i`.',
      },
    ],
    problems: [
      {
        id: 'pa-p1',
        title: 'Pseudocode to C: Pointer-Based Array Maximum',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read `n` (`1 <= n <= 100`) and `n` integers using `scanf("%d", arr + i)`. Find and print the maximum value using ONLY a pointer `int *p` walking from `arr` to `arr + n` (no `[ ]` inside the max loop!).',
        pseudocode: `SET best TO *arr
FOR p FROM arr + 1 TO arr + n - 1
  IF *p > best THEN SET best TO *p
END FOR
DISPLAY best`,
        constraints: ['`1 <= n <= 100`.', 'Walk the array using pointer arithmetic (`*p` and `p++` or `*(arr + i)`).'],
        sampleInput: '5\n12 -4 37 19 8',
        sampleOutput: '37',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", arr + i);
    }

    // Find max using int *p = arr; and dereferencing *p

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", arr + i);
    }

    int best = *arr;
    for (int *p = arr + 1; p < arr + n; p++) {
        if (*p > best) {
            best = *p;
        }
    }
    printf("%d\\n", best);
    return 0;
}`,
        hints: [
          'Start `int best = *arr;` (which is `arr[0]`).',
          'Loop `for (int *p = arr + 1; p < arr + n; p++)`.',
          'If `*p > best`, update `best = *p;`, then print `best`.',
        ],
        testCases: [
          { stdin: '5\n12 -4 37 19 8\n', expectedStdout: '37', description: 'Mixed integers' },
          { stdin: '3\n-9 -2 -15\n', expectedStdout: '-2', description: 'All negative' },
          { stdin: '1\n99\n', expectedStdout: '99', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\*\\s*p|\\*\\s*\\(\\s*arr\\s*\\+', message: 'Use pointer dereferencing (`*p` or `*(arr + i)`) to scan the array.' },
        ],
      },
      {
        id: 'pa-p2',
        title: 'Fix the Broken Array Increment & Dereference',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This code tries to double every element in `arr` using pointer traversal, but illegally tries `arr++` and forgets `*` when doubling! Fix both bugs.',
        constraints: ['`1 <= n <= 100`.', 'Use a pointer `int *p = arr;` to double elements in place.'],
        sampleInput: '4\n2 5 -3 10',
        sampleOutput: '4 10 -6 20',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    for (int i = 0; i < n; i++) {
        arr = arr * 2;
        arr++;
    }

    for (int i = 0; i < n; i++) printf("%d ", *(arr + i));
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *p = arr;
    for (int i = 0; i < n; i++) {
        *p = (*p) * 2;
        p++;
    }

    for (int i = 0; i < n; i++) printf("%d ", *(arr + i));
    printf("\\n");
    return 0;
}`,
        hints: [
          'Never write `arr++`—create a pointer `int *p = arr;` before the loop!',
          'Update the value stored at `p` using `*p = (*p) * 2;` (or `*p *= 2;`), then move `p++`.',
          'Because `arr` stayed untouched, the print loop `*(arr + i)` still starts at index `0`.',
        ],
        testCases: [
          { stdin: '4\n2 5 -3 10\n', expectedStdout: '4 10 -6 20', description: 'Doubles all elements' },
          { stdin: '2\n0 7\n', expectedStdout: '0 14', hidden: true },
        ],
      },
      {
        id: 'pa-p3',
        title: 'Two-Pointer In-Place Reverse',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Read `n` (`1 <= n <= 100`) and `n` integers into `arr`. Reverse the array in place using **two pointers** (`int *left = arr;` and `int *right = arr + n - 1;`), then print the reversed array.',
        constraints: ['`1 <= n <= 100`.', 'Use two pointers `left` and `right` moving inward (`while (left < right)`).'],
        sampleInput: '5\n10 20 30 40 50',
        sampleOutput: '50 40 30 20 10',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    // Reverse arr in place using int *left and int *right

    for (int *p = arr; p < arr + n; p++) printf("%d ", *p);
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *left = arr;
    int *right = arr + n - 1;
    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }

    for (int *p = arr; p < arr + n; p++) printf("%d ", *p);
    printf("\\n");
    return 0;
}`,
        hints: [
          'Aim `left` at the first element (`arr`) and `right` at the last element (`arr + n - 1`).',
          'Loop `while (left < right)`, swap `*left` and `*right`, then `left++; right--;`.',
          'When `left` meets or crosses `right`, the entire array is reversed!',
        ],
        testCases: [
          { stdin: '5\n10 20 30 40 50\n', expectedStdout: '50 40 30 20 10', description: 'Odd length' },
          { stdin: '4\n1 2 3 4\n', expectedStdout: '4 3 2 1', description: 'Even length' },
          { stdin: '1\n7\n', expectedStdout: '7', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'left\\s*<\\s*right', message: 'Use two pointers `left` and `right` with `while (left < right)`.' },
        ],
      },
    ],
  },

  // Pointers Section — Lesson 3: Pointers & Strings
  {
    id: 'c-pointers-strings',
    section: 'c-pointers',
    title: 'Pointers & Strings',
    subtitle: 'Walk strings 1 byte at a time with `char *p`, know `char s[]` vs `const char *s`, slice suffixes with `printf("%s", p)`, and build pointer-based string tools.',
    kind: 'standard',
    keywords: ['pointers and strings', 'char *', 'string literal', 'const char *', 'null terminator', 'suffix', 'array of strings'],
    visualizer: 'pointers-strings',
    explanations: [
      {
        heading: 'How `char *` Pointers Work With C Strings',
        paragraphs: [
          'Remember that a C string is a `char` array ending in **`\'\\0\'`**. That means a **`char *`** pointer pointing at the start of a string lets you walk every character cleanly—one **1-byte** step at a time (`sizeof(char) == 1`)—until `*p == \'\\0\'`!',
        ],
        syntax: {
          label: 'Classic `char *` String Traversal Loop',
          code: `char word[] = "Nita";
char *p = word;              // Points to 'N' (&word[0])

while (*p != '\\0') {
    printf("%c ", *p);       // Print current letter
    p++;                     // Advance +1 byte to next char
}`,
          notes: [
            '**`*p`** gives the **single character** at `p` (e.g., `\'N\'`), printed with **`%c`**.',
            '**`printf("%s", p)`** prints **every character from `p` up to `\'\\0\'`**! So if `p = word + 1`, `printf("%s", p)` prints **`"ita"`**!',
          ],
        },
      },
      {
        heading: 'CRITICAL Difference: `char s[]` vs `const char *s`',
        paragraphs: [
          'Both lines below let you print `"Hello"`, yet they behave completely differently in memory:',
        ],
        table: {
          headers: ['Declaration', 'Where Stored in RAM', 'Can Edit Characters (`s[0] = \'J\'`)?', 'Can Re-Aim (`s = "Bye"`)?'],
          rows: [
            ['`char s[] = "Hello";`', 'Writable **stack array** (copies letters into `s`)', '**YES** (`s[0] = \'J\'` → `"Jello"`)', '**NO** (`s` is a fixed array)'],
            ['`const char *s = "Hello";`', 'Pointer to **read-only string literal**', '==**NO — CRASHES!** (Segfault!)==', '**YES** (`s = "Bye"` moves the pointer!)'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important Rule for String Literals',
          text: 'Always write **`const char *s = "Hello";`** (with `const`!) when pointing directly at a string literal so GCC warns you at compile time if you accidentally try to modify `*s`!',
        },
      },
      {
        heading: 'Pointer Subtraction & Array of String Pointers',
        bullets: [
          '**Computing string length without `strlen()`:** Walk `const char *p = s;` until `*p == \'\\0\'`, then **`p - s`** equals the exact character count!',
          '**Array of strings (`const char *names[]`):** Storing an array of string pointers (`const char *colors[] = {"Rose", "Lilac", "Mint"};`) avoids wasting fixed 2D buffer space because each slot simply holds the starting address of its word!',
        ],
      },
    ],
    pseudocodeBridge: {
      intro: 'Walking a string with a `char *` pointer eliminates index `i` completely.',
      pairs: [
        {
          label: 'Pointer-Based String Length',
          pseudocode: `SET p TO START_OF(str)
WHILE CHAR_AT(p) != END_MARKER
  MOVE p TO NEXT_CHAR
END WHILE
DISPLAY (p - START_OF(str))`,
          cCode: `const char *p = str;
while (*p != '\\0') {
    p++;
}
printf("%td\\n", p - str);`,
          note: 'Because `sizeof(char) == 1`, `p - str` is the exact number of characters before `\\0`!',
        },
      ],
    },
    examples: [
      {
        id: 'ps-ex-1',
        title: 'Printing Every Suffix by Advancing `char *p`',
        description: 'Watch `printf("%s\\n", p)` shrink from `"C-Code"` down to `"e"` as `p++` advances 1 byte per step.',
        code: `#include <stdio.h>

int main() {
    const char *p = "Code";
    while (*p != '\\0') {
        printf("%s\\n", p);
        p++;
    }
    return 0;
}`,
        expectedOutput: 'Code\node\nde\ne',
      },
      {
        id: 'ps-ex-2',
        title: 'Modifying a Mutable String In-Place via `char *`',
        description: 'Because `text[]` is a writable array, `*p` can convert lowercase letters to uppercase in place.',
        code: `#include <stdio.h>

int main() {
    char text[] = "hello c!";
    for (char *p = text; *p != '\\0'; p++) {
        if (*p >= 'a' && *p <= 'z') {
            *p = *p - ('a' - 'A');
        }
    }
    printf("%s\\n", text);
    return 0;
}`,
        expectedOutput: 'HELLO C!',
      },
      {
        id: 'ps-ex-3',
        title: 'Array of String Pointers (`const char *[]`)',
        description: 'Each element holds the memory address of a string literal of any length.',
        code: `#include <stdio.h>

int main() {
    const char *topics[] = {"Arrays", "Strings", "Pointers"};
    for (int i = 0; i < 3; i++) {
        printf("%d. %s (starts with '%c')\\n", i + 1, topics[i], *topics[i]);
    }
    return 0;
}`,
        expectedOutput: "1. Arrays (starts with 'A')\n2. Strings (starts with 'S')\n3. Pointers (starts with 'P')",
      },
    ],
    errorCallout: {
      title: 'Trying to Modify a Read-Only String Literal (`char *s = "cat"; s[0] = \'b\';`)',
      buggyCode: `#include <stdio.h>

int main() {
    char *s = "cat";   // Points to read-only literal!
    s[0] = 'b';        // CRASH: Segmentation Fault!
    printf("%s\\n", s);
    return 0;
}`,
      compilerError: `(Compiles, then CRASHES at runtime with Segmentation Fault — writing to read-only memory!)`,
      fixExplanation: 'Declare a writable array `char s[] = "cat";` whenever you plan to modify characters in place.',
      fixedCode: `#include <stdio.h>

int main() {
    char s[] = "cat";
    s[0] = 'b';
    printf("%s\\n", s);
    return 0;
}`,
    },
    questions: [
      {
        id: 'ps-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this snippet print?',
        code: `const char *p = "Bridge";
printf("%s\\n", p + 2);`,
        options: ['`idge`', '`B`', '`i`', '`Br`'],
        correctIndex: 0,
        explanation: '`p + 2` points to `\'i\'`, and `%s` prints from `\'i\'` all the way to `\'\\0\'` → `idge`.',
      },
      {
        id: 'ps-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why is `char *s = "hi"; *s = \'H\';` dangerous, whereas `char s[] = "hi"; *s = \'H\';` is safe?',
        options: [
          '`char *s = "hi"` points into read-only literal memory (modifying causes a crash), while `char s[] = "hi"` copies `"hi"` into a writable stack array.',
          'Pointers cannot point to `char`.',
          '`*s` is only for reading.',
          '`char s[]` does not include `\\0`.',
        ],
        correctIndex: 0,
        explanation: 'String literals live in read-only memory; use `char s[]` when editing letters and `const char *s` when reading literals.',
      },
      {
        id: 'ps-q3',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `p - s` equal at the end of this loop?',
        code: `const char *s = "hello";
const char *p = s;
while (*p != '\\0') p++;
printf("%td\\n", p - s);`,
        options: ['`5` (the string length!)', '`6`', '`0`', '`4`'],
        correctIndex: 0,
        explanation: '`p` advances 5 times to land on `\'\\0\'` at index 5, so `p - s == 5`.',
      },
      {
        id: 'ps-q4',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Complete the loop condition to walk `char *p` until the end of a C string: `while (____ != \'\\0\')`',
        placeholder: 'e.g. *...',
        acceptedAnswers: ['*p'],
        explanation: 'Check `*p != \'\\0\'` (the character pointed to by `p`), NOT `p != \'\\0\'`!',
      },
    ],
    problems: [
      {
        id: 'ps-p1',
        title: 'Pseudocode to C: Pointer-Only `myStrlen`',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read a word `s` (no spaces) and compute its length **without calling `strlen()`**—walk a `const char *p = s;` pointer until `*p == \'\\0\'` and print `p - s`.',
        pseudocode: `INPUT s
SET p TO START_OF(s)
WHILE *p != '\\0'
  SET p TO p + 1
END WHILE
DISPLAY (p - s)`,
        constraints: ['`1 <= length <= 99`.', 'Do NOT use `strlen()`.'],
        sampleInput: 'pointers',
        sampleOutput: '8',
        starterCode: `#include <stdio.h>

int main() {
    char s[100];
    scanf("%99s", s);

    // Walk const char *p = s; until *p == '\\0' and print (p - s)

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    char s[100];
    scanf("%99s", s);

    const char *p = s;
    while (*p != '\\0') {
        p++;
    }
    printf("%td\\n", p - s);
    return 0;
}`,
        hints: [
          'Start with `const char *p = s;`.',
          'Advance `p++` inside `while (*p != \'\\0\')`.',
          'Print the difference using `printf("%td\\n", p - s);` (or `(int)(p - s)` with `%d`).',
        ],
        testCases: [
          { stdin: 'pointers\n', expectedStdout: '8', description: '8-letter word' },
          { stdin: 'C\n', expectedStdout: '1', description: 'Single letter' },
          { stdin: 'memoryaddress\n', expectedStdout: '13', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bstrlen\\b', mustMatch: false, message: 'Compute the length using a `char *` pointer instead of calling `strlen()`.' },
          { pattern: '\\*\\s*p', message: 'Dereference a `char *p` pointer in your loop.' },
        ],
      },
      {
        id: 'ps-p2',
        title: 'Fix the Uppercase Converter (`char *p`)',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program should convert every lowercase letter in `word` to UPPERCASE using a `char *p` pointer, but it checks `p != \'\\0\'` instead of `*p != \'\\0\'` and modifies `p` instead of `*p`! Fix it.',
        constraints: ['Convert only `\'a\'..\'z\'` to `\'A\'..\'Z\'`; leave other characters unchanged.'],
        sampleInput: 'hello123',
        sampleOutput: 'HELLO123',
        starterCode: `#include <stdio.h>

int main() {
    char word[100];
    scanf("%99s", word);

    char *p = word;
    while (p != '\\0') {
        if (*p >= 'a' && *p <= 'z') {
            p = *p - ('a' - 'A');
        }
        p++;
    }
    printf("%s\\n", word);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    char word[100];
    scanf("%99s", word);

    char *p = word;
    while (*p != '\\0') {
        if (*p >= 'a' && *p <= 'z') {
            *p = *p - ('a' - 'A');
        }
        p++;
    }
    printf("%s\\n", word);
    return 0;
}`,
        hints: [
          'Look at line 8: `p` is an address, while `*p` is the character at `p`!',
          'Look at line 10: you want to overwrite the character (`*p = ...`), NOT overwrite the pointer `p`!',
          'Change `while (p != \'\\0\')` to `while (*p != \'\\0\')` and `p = ...` to `*p = ...`.',
        ],
        testCases: [
          { stdin: 'hello123\n', expectedStdout: 'HELLO123', description: 'Letters + digits' },
          { stdin: 'cBridge\n', expectedStdout: 'CBRIDGE', description: 'Mixed case' },
          { stdin: 'z\n', expectedStdout: 'Z', hidden: true },
        ],
      },
      {
        id: 'ps-p3',
        title: 'Find Character & Print Suffix (`char *`)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Read a word `s` and a target character `ch`. Walk a `const char *p = s;` pointer to find the **first occurrence** of `ch`. If found, print the remaining substring starting at `p` (`printf("%s\\n", p)`); if not found, print `Not Found`.',
        constraints: ['`1 <= strlen(s) <= 99`.', 'Use `char *p` traversal and `printf("%s\\n", p)`.'],
        sampleInput: 'programming g',
        sampleOutput: 'gramming',
        starterCode: `#include <stdio.h>

int main() {
    char s[100];
    char ch;
    scanf("%99s %c", s, &ch);

    // Walk const char *p = s; stop if *p == ch, then print p or "Not Found"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    char s[100];
    char ch;
    scanf("%99s %c", s, &ch);

    const char *p = s;
    while (*p != '\\0' && *p != ch) {
        p++;
    }

    if (*p == ch) {
        printf("%s\\n", p);
    } else {
        printf("Not Found\\n");
    }
    return 0;
}`,
        hints: [
          'Keep advancing `p++` while `*p != \'\\0\' && *p != ch`.',
          'When the loop finishes, either `*p == ch` (found!) or `*p == \'\\0\'` (reached the end without finding `ch`).',
          'If `*p == ch`, `printf("%s\\n", p);` prints the entire suffix from `p` onward!',
        ],
        testCases: [
          { stdin: 'programming g\n', expectedStdout: 'gramming', description: 'Found in middle' },
          { stdin: 'hello z\n', expectedStdout: 'Not Found', description: 'Missing char' },
          { stdin: 'apple a\n', expectedStdout: 'apple', description: 'First character' },
          { stdin: 'banana a\n', expectedStdout: 'anana', hidden: true },
        ],
      },
    ],
  },

  // Pointers Section — Lesson 4: Pointers & Functions
  {
    id: 'c-pointers-functions',
    section: 'c-pointers',
    title: 'Pointers & Functions',
    subtitle: 'Pass addresses and arrays into functions via pointers, protect read-only data with `const`, and return pointers safely without creating dangling pointers.',
    kind: 'standard',
    keywords: ['pointers and functions', 'pass address', 'return pointer', 'dangling pointer', 'const pointer', 'findMax'],
    visualizer: 'pointers-functions',
    explanations: [
      {
        heading: 'Passing Addresses & Arrays as Pointers',
        paragraphs: [
          'In C, passing a variable’s **address (`&x`)** into a pointer parameter (`int *p`) lets a function edit the caller’s original variable directly—just like Programiz’s *Pass Addresses and Pointers* pattern.',
          'And when you pass an array to a function, **`int arr[]` and `int *arr` are 100% identical** in a function parameter list!',
        ],
        syntax: {
          label: 'Pointer Parameters & Read-Only `const`',
          code: `void addTen(int *p) {          // Modifies caller's int
    *p += 10;
}

int sumArray(const int *arr, int n) { // const = read-only safety!
    int total = 0;
    for (int i = 0; i < n; i++) total += *(arr + i);
    return total;
}`,
          notes: [
            'Prefix **`const`** (`const int *arr` or `const char *s`) whenever a function only **reads** data—GCC will block accidental writes!',
          ],
        },
      },
      {
        heading: 'Returning a Pointer From a Function (Safe vs Dangling!)',
        paragraphs: [
          'A function can also **return a pointer** (such as `int *findMax(int *arr, int n)` returning the address of the biggest item in an array!).',
          'However, there is **one golden safety rule**: ==NEVER return the address of a local variable created inside that function!==',
        ],
        table: {
          headers: ['Pattern', 'Safe?', 'Why?'],
          rows: [
            ['Returning a pointer into the **caller’s array/variable** (e.g., `return maxPtr;`)', '**SAFE!**', 'The caller’s array is still alive after the function returns!'],
            ['Returning `&localVar` created inside the function', '==**DANGEROUS!**==', 'Local variables are destroyed on `return`—leaving a **dangling pointer**!'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Dangling Pointers',
          text: 'GCC warns: `function returns address of local variable`. If you need to send back a freshly computed number, return it **by value** (`int`), or write into an output pointer passed in by the caller (`int *out`).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Returning a pointer to an element inside the caller’s array lets `main()` inspect OR modify that exact slot!',
      pairs: [
        {
          label: 'Return Pointer to Maximum Element',
          pseudocode: `FUNCTION findMaxRef(arr, n)
  SET bestRef TO ADDRESS_OF(arr[0])
  FOR i FROM 1 TO n - 1
    IF arr[i] > VALUE_AT(bestRef) THEN
      SET bestRef TO ADDRESS_OF(arr[i])
    END IF
  END FOR
  RETURN bestRef
END FUNCTION`,
          cCode: `int *findMax(int *arr, int n) {
    int *best = arr;
    for (int i = 1; i < n; i++) {
        if (*(arr + i) > *best) {
            best = arr + i;
        }
    }
    return best;
}`,
          note: 'Back in `main()`, writing `*findMax(arr, n) = 0;` zeroes out the largest element in one line!',
        },
      ],
    },
    examples: [
      {
        id: 'pf-ex-1',
        title: 'Passing Addresses to Swap Two Values',
        description: 'Classic Programiz `swap(&num1, &num2)` using pointer parameters.',
        code: `#include <stdio.h>

void swap(int *n1, int *n2) {
    int temp = *n1;
    *n1 = *n2;
    *n2 = temp;
}

int main() {
    int num1 = 5, num2 = 10;
    swap(&num1, &num2);
    printf("num1 = %d, num2 = %d\\n", num1, num2);
    return 0;
}`,
        expectedOutput: 'num1 = 10, num2 = 5',
      },
      {
        id: 'pf-ex-2',
        title: 'Returning a Pointer Into Caller’s Array (`findMax`)',
        description: '`findMax` returns `&arr[maxIdx]`, so `main()` can both read AND modify that element!',
        code: `#include <stdio.h>

int *findMax(int *arr, int n) {
    int *best = arr;
    for (int i = 1; i < n; i++) {
        if (*(arr + i) > *best) {
            best = arr + i;
        }
    }
    return best;
}

int main() {
    int arr[4] = {12, 48, 19, 31};
    int *pMax = findMax(arr, 4);
    printf("Max was: %d\\n", *pMax);
    *pMax = 0; // Directly zeroes arr[1]!
    printf("Array now: %d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);
    return 0;
}`,
        expectedOutput: 'Max was: 48\nArray now: 12 0 19 31',
      },
      {
        id: 'pf-ex-3',
        title: 'Passing `const char *` to a String Function',
        description: '`const char *s` promises the caller that `countChar` will never modify their string.',
        code: `#include <stdio.h>

int countChar(const char *s, char target) {
    int count = 0;
    while (*s != '\\0') {
        if (*s == target) count++;
        s++;
    }
    return count;
}

int main() {
    printf("Count of 'a' in banana: %d\\n", countChar("banana", 'a'));
    return 0;
}`,
        expectedOutput: "Count of 'a' in banana: 3",
      },
    ],
    errorCallout: {
      title: 'Returning the Address of a Local Variable (Dangling Pointer)',
      buggyCode: `#include <stdio.h>

int *makeTen() {
    int local = 10;
    return &local; // DANGER: local is destroyed when makeTen() exits!
}

int main() {
    int *p = makeTen();
    printf("%d\\n", *p);
    return 0;
}`,
      compilerError: `main.c:5:12: warning: function returns address of local variable [-Wreturn-local-addr]
(Undefined behavior / Segmentation Fault at runtime!)`,
      fixExplanation: 'Return simple values directly (`int makeTen() { return 10; }`), or write into a caller-owned pointer parameter (`void setTen(int *out)`).',
      fixedCode: `#include <stdio.h>

void setTen(int *out) {
    *out = 10;
}

int main() {
    int value = 0;
    setTen(&value);
    printf("%d\\n", value);
    return 0;
}`,
    },
    questions: [
      {
        id: 'pf-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why is returning `&x` from `int *bad() { int x = 5; return &x; }` broken?',
        options: [
          '`x` is destroyed as soon as `bad()` returns, so the returned address becomes a dangling pointer to invalid memory.',
          'Functions in C cannot return pointers.',
          '`&x` must be cast to `int`.',
          '`x` needs to be `0`.',
        ],
        correctIndex: 0,
        explanation: 'Never return the address of a non-static local variable; only return pointers to memory that outlives the function (like caller-passed arrays).',
      },
      {
        id: 'pf-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `const int *p` mean in a function parameter?',
        options: [
          'The function can read `*p`, but GCC prevents the function from modifying `*p`.',
          '`p` can only point to `0`.',
          'The function cannot even read `*p`.',
          '`const` makes the function run slower.',
        ],
        correctIndex: 0,
        explanation: '`const int *p` marks the pointed-to data as read-only inside the function.',
      },
      {
        id: 'pf-q3',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int *pickLarger(int *a, int *b) {
    return (*a > *b) ? a : b;
}
int main() {
    int x = 10, y = 25;
    *pickLarger(&x, &y) = 100;
    printf("%d %d\\n", x, y);
    return 0;
}`,
        options: ['`10 100`', '`100 25`', '`10 25`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`pickLarger(&x, &y)` returns `&y`, and dereferencing it sets `y = 100` while `x` stays `10`.',
      },
      {
        id: 'pf-q4',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What keyword should you add before `char *s` in `int countVowels(_____ char *s)` to promise the string won’t be modified?',
        placeholder: 'Keyword...',
        acceptedAnswers: ['const'],
        explanation: '`const char *s` tells both humans and GCC that the function only reads characters from `s`.',
      },
    ],
    problems: [
      {
        id: 'pf-p1',
        title: 'Pseudocode to C: Zero Out the Maximum Element (`findMax`)',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write `int *findMax(int *arr, int n)` returning a pointer to the **first** occurrence of the largest element in `arr`. In `main()`, set `*findMax(arr, n) = 0;` and print the updated array.',
        pseudocode: `FUNCTION findMax(arr, n)
  SET best TO arr
  FOR i FROM 1 TO n - 1
    IF *(arr + i) > *best THEN SET best TO arr + i
  END FOR
  RETURN best
END FUNCTION`,
        constraints: ['`1 <= n <= 100`.', 'Must return an `int *` pointer from `findMax`.'],
        sampleInput: '4\n5 22 9 14',
        sampleOutput: '5 0 9 14',
        starterCode: `#include <stdio.h>

// Implement int *findMax(int *arr, int n)

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *p = findMax(arr, n);
    *p = 0;

    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int *findMax(int *arr, int n) {
    int *best = arr;
    for (int i = 1; i < n; i++) {
        if (*(arr + i) > *best) {
            best = arr + i;
        }
    }
    return best;
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *p = findMax(arr, n);
    *p = 0;

    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
        hints: [
          'Initialize `int *best = arr;` (points to element 0).',
          'In the loop, compare `*(arr + i) > *best`; if true, move `best = arr + i;`.',
          'Return `best`—it safely points into `main()`’s array!',
        ],
        testCases: [
          { stdin: '4\n5 22 9 14\n', expectedStdout: '5 0 9 14', description: '22 becomes 0' },
          { stdin: '3\n-10 -2 -7\n', expectedStdout: '-10 0 -7', description: 'Negative max becomes 0' },
          { stdin: '1\n9\n', expectedStdout: '0', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'int\\s*\\*\\s*findMax\\s*\\(', message: 'Define `int *findMax(int *arr, int n)` returning an `int *` pointer.' },
        ],
      },
      {
        id: 'pf-p2',
        title: 'Fix the Dangling Local Pointer Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: '`computeSum` currently creates a local `int s` and tries to return `&s` (dangling pointer!). Fix it by changing `computeSum` to write the result into an output pointer `int *outSum` passed from `main()`.',
        constraints: ['`1 <= n <= 100`.', 'Do NOT return the address of a local variable.'],
        sampleInput: '4\n3 6 9 12',
        sampleOutput: '30',
        starterCode: `#include <stdio.h>

int *computeSum(const int *arr, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += arr[i];
    return &s; // BUG: dangling local pointer!
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *ans = computeSum(arr, n);
    printf("%d\\n", *ans);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void computeSum(const int *arr, int n, int *outSum) {
    int s = 0;
    for (int i = 0; i < n; i++) s += arr[i];
    *outSum = s;
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int ans = 0;
    computeSum(arr, n, &ans);
    printf("%d\\n", ans);
    return 0;
}`,
        hints: [
          'Change `computeSum` to `void computeSum(const int *arr, int n, int *outSum)`.',
          'Store `*outSum = s;` at the end of `computeSum`.',
          'In `main()`, declare `int ans = 0;`, call `computeSum(arr, n, &ans);`, and print `ans`.',
        ],
        testCases: [
          { stdin: '4\n3 6 9 12\n', expectedStdout: '30', description: 'Sum = 30' },
          { stdin: '3\n-5 5 10\n', expectedStdout: '10', hidden: true },
        ],
      },
      {
        id: 'pf-p3',
        title: 'Pointer String Character Counter (`countOccurrences`)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write `int countOccurrences(const char *s, char ch)` using pointer walking (`while (*s != \'\\0\')`) to return how many times `ch` appears in `s`. Read a word and character in `main()` and print the count.',
        constraints: ['Use `const char *s` as the parameter type.'],
        sampleInput: 'mississippi s',
        sampleOutput: '4',
        starterCode: `#include <stdio.h>

// Implement int countOccurrences(const char *s, char ch)

int main() {
    char word[100];
    char ch;
    scanf("%99s %c", word, &ch);
    printf("%d\\n", countOccurrences(word, ch));
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int countOccurrences(const char *s, char ch) {
    int count = 0;
    while (*s != '\\0') {
        if (*s == ch) {
            count++;
        }
        s++;
    }
    return count;
}

int main() {
    char word[100];
    char ch;
    scanf("%99s %c", word, &ch);
    printf("%d\\n", countOccurrences(word, ch));
    return 0;
}`,
        hints: [
          'Loop `while (*s != \'\\0\')` inside `countOccurrences`.',
          'Whenever `*s == ch`, increment `count++`. Then advance `s++`.',
          'Return `count` after the loop finishes.',
        ],
        testCases: [
          { stdin: 'mississippi s\n', expectedStdout: '4', description: '4 s in mississippi' },
          { stdin: 'bridge z\n', expectedStdout: '0', description: '0 occurrences' },
          { stdin: 'aaaa a\n', expectedStdout: '4', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'const\\s+char\\s*\\*', message: 'Use `const char *` for the read-only string parameter.' },
        ],
      },
    ],
  },

  // Pointers Section — Lesson 5: Pointers Challenge (Checkpoint Mini-Gauntlet)
  {
    id: 'c-pointers-challenge',
    section: 'c-pointers',
    title: 'Pointers Challenge',
    subtitle: 'Checkpoint mini-gauntlet testing Pointers, Pointers & Arrays, Pointers & Strings, and Pointers & Functions together!',
    kind: 'challenge',
    keywords: ['pointers challenge', 'checkpoint', 'gauntlet', 'char *', 'pointer arithmetic', 'arrays', 'strings'],
    explanations: [
      {
        heading: 'Checkpoint Scope: Complete C Pointers Section',
        paragraphs: [
          'You’ve mastered memory boxes, pointer arithmetic, `char *` strings, and safe pointer functions! Prove your mastery by completing all **5 checkpoint questions** and **3 pointer gauntlet challenges** below.',
        ],
        bullets: [
          'Declaration traps (`int *p1, *p2;`), `&` vs `*`, and `NULL` safety',
          'Array/pointer equivalence (`x + i == &x[i]`, `*(x + i) == x[i]`)',
          'Mutable `char s[]` vs read-only `const char *s` and `while (*p != \'\\0\')` string loops',
          'Returning pointers safely into caller memory vs avoiding dangling local pointers',
        ],
      },
    ],
    examples: [],
    questions: [
      {
        id: 'pch-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int a[4] = {4, 8, 12, 16};
int *p = a + 1;
*p += 2;
printf("%d %d\\n", a[1], *(p + 2));`,
        options: ['`10 16`', '`10 12`', '`8 16`', '`6 16`'],
        correctIndex: 0,
        explanation: '`p` points to `a[1]` (`8`), `*p += 2` turns `a[1]` into `10`, and `*(p + 2)` reads `a[3]` (`16`).',
      },
      {
        id: 'pch-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this string pointer snippet print?',
        code: `const char *s = "Pointer";
printf("%c %s\\n", *(s + 3), s + 4);`,
        options: ['`n ter`', '`i nter`', '`n nter`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`s[3]` is `\'n\'` (0:P, 1:o, 2:i, 3:n), and `s + 4` starts at `\'t\'` → `"ter"`.',
      },
      {
        id: 'pch-q3',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Which line causes undefined behavior / a crash at runtime?',
        options: [
          '`char *s = "abc"; s[0] = \'A\';`',
          '`char s[] = "abc"; s[0] = \'A\';`',
          '`const char *s = "abc"; s = "xyz";`',
          '`int *p = NULL; if (p != NULL) printf("%d", *p);`',
        ],
        correctIndex: 0,
        explanation: 'Modifying characters of a string literal through `char *s = "abc"` writes into read-only memory and crashes.',
      },
      {
        id: 'pch-q4',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'If `double d[5]` starts at address `2000` (8-byte `double`), what is the address `d + 2`?',
        options: ['`2016` (`2000 + 2 * 8`)', '`2002`', '`2008`', '`2004`'],
        correctIndex: 0,
        explanation: 'Pointer arithmetic scales by the pointed type’s byte size: `sizeof(double)` is `8`, so `d + 2` adds `16` bytes.',
      },
      {
        id: 'pch-q5',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fix the declaration so BOTH `a` and `b` are pointers to `int`: `int *a, ____;`',
        placeholder: 'Second variable...',
        acceptedAnswers: ['*b'],
        explanation: 'Every pointer variable in a comma-separated declaration needs its own `*` (`int *a, *b;`).',
      },
    ],
    problems: [
      {
        id: 'pch-p1',
        title: 'Gauntlet 1: Reverse a String In-Place With Two `char *` Pointers',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write `void reverseStr(char *s)` that reverses string `s` in place using two `char *` pointers (`left` starting at `s` and `right` walked to the last character before `\'\\0\'`). Do NOT use `strlen()`!',
        constraints: ['`1 <= length <= 99`.', 'Do not use `strlen()`; find the end by walking a pointer to `\'\\0\'`.'],
        sampleInput: 'pointer',
        sampleOutput: 'retniop',
        starterCode: `#include <stdio.h>

// Implement void reverseStr(char *s) using two char * pointers

int main() {
    char s[100];
    scanf("%99s", s);
    reverseStr(s);
    printf("%s\\n", s);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void reverseStr(char *s) {
    char *left = s;
    char *right = s;
    while (*right != '\\0') {
        right++;
    }
    if (right > left) {
        right--;
    }
    while (left < right) {
        char tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
}

int main() {
    char s[100];
    scanf("%99s", s);
    reverseStr(s);
    printf("%s\\n", s);
    return 0;
}`,
        hints: [
          'Walk `char *right = s;` forward until `*right == \'\\0\'`, then step back one (`right--`) so it points at the last real letter.',
          'Loop `while (left < right)` swapping `*left` and `*right`, then `left++; right--;`.',
          'Print `s` in `main()`—`\'\\0\'` stays safely at the end!',
        ],
        testCases: [
          { stdin: 'pointer\n', expectedStdout: 'retniop', description: '7-char word' },
          { stdin: 'abba\n', expectedStdout: 'abba', description: 'Palindrome' },
          { stdin: 'C\n', expectedStdout: 'C', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bstrlen\\b', mustMatch: false, message: 'Find the end of the string with a `char *` pointer instead of `strlen()`.' },
        ],
      },
      {
        id: 'pch-p2',
        title: 'Gauntlet 2: Pointer Array Copy (`copyArray`)',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Write `void copyArray(const int *src, int *dst, int n)` using pointer dereferencing (`*dst = *src; src++; dst++;`) to copy `n` integers from `src` into `dst`. Print `dst` in `main()`.',
        pseudocode: `PROCEDURE copyArray(src, dst, n)
  FOR i FROM 1 TO n
    SET *dst TO *src
    ADVANCE src, dst
  END FOR
END PROCEDURE`,
        constraints: ['`1 <= n <= 100`.', 'Use `const int *src` and `int *dst`.'],
        sampleInput: '4\n7 14 21 28',
        sampleOutput: '7 14 21 28',
        starterCode: `#include <stdio.h>

// Implement void copyArray(const int *src, int *dst, int n)

int main() {
    int n, a[100], b[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", a + i);

    copyArray(a, b, n);
    for (int i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

void copyArray(const int *src, int *dst, int n) {
    for (int i = 0; i < n; i++) {
        *dst = *src;
        src++;
        dst++;
    }
}

int main() {
    int n, a[100], b[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", a + i);

    copyArray(a, b, n);
    for (int i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\\n");
    return 0;
}`,
        hints: [
          'Loop `i` from `0` to `n - 1`.',
          'Inside the loop, write `*dst = *src;` then advance both pointers (`src++; dst++;`).',
          'Because `src` and `dst` are local pointer copies, advancing them does not affect `a` or `b` in `main()`.',
        ],
        testCases: [
          { stdin: '4\n7 14 21 28\n', expectedStdout: '7 14 21 28', description: '4 elements copied' },
          { stdin: '1\n-42\n', expectedStdout: '-42', hidden: true },
        ],
        sourceChecks: [
          { pattern: 'const\\s+int\\s*\\*', message: 'Mark `src` as `const int *`.' },
        ],
      },
      {
        id: 'pch-p3',
        title: 'Gauntlet 3: Return Pointer to First Matching Target (`findFirst`)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Write `int *findFirst(int *arr, int n, int target)` that walks `arr` and returns a pointer to the first element equal to `target`, or **`NULL`** if not found. In `main()`, if found, print its **0-based index** using pointer subtraction (`found - arr`); if `NULL`, print `-1`.',
        constraints: ['`1 <= n <= 100`.', 'Return `NULL` when `target` is absent, and check `if (found != NULL)` in `main()`.'],
        sampleInput: '5 30\n10 20 30 40 30',
        sampleOutput: '2',
        starterCode: `#include <stdio.h>

// Implement int *findFirst(int *arr, int n, int target)

int main() {
    int n, target, arr[100];
    scanf("%d %d", &n, &target);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *found = findFirst(arr, n, target);
    if (found != NULL) {
        printf("%td\\n", found - arr);
    } else {
        printf("-1\\n");
    }
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int *findFirst(int *arr, int n, int target) {
    for (int *p = arr; p < arr + n; p++) {
        if (*p == target) {
            return p;
        }
    }
    return NULL;
}

int main() {
    int n, target, arr[100];
    scanf("%d %d", &n, &target);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    int *found = findFirst(arr, n, target);
    if (found != NULL) {
        printf("%td\\n", found - arr);
    } else {
        printf("-1\\n");
    }
    return 0;
}`,
        hints: [
          'Walk `for (int *p = arr; p < arr + n; p++)`.',
          'As soon as `*p == target`, `return p;` immediately!',
          'If the loop finishes without finding `target`, `return NULL;`.',
        ],
        testCases: [
          { stdin: '5 30\n10 20 30 40 30\n', expectedStdout: '2', description: 'First match at index 2' },
          { stdin: '4 99\n1 2 3 4\n', expectedStdout: '-1', description: 'Not found -> NULL -> -1' },
          { stdin: '3 5\n5 5 5\n', expectedStdout: '0', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bNULL\\b', message: 'Return `NULL` when the target is not found.' },
        ],
      },
    ],
  },
];
