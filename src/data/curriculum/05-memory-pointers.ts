import type { Lesson } from '../../types/curriculum';

export const MEMORY_POINTERS_LESSONS: Lesson[] = [
  // 21. C Memory Address
  {
    id: 'c-memory-address',
    section: 'c-tutorial',
    title: 'C Memory Address',
    subtitle: 'See where variables actually live in RAM using the address-of operator `&` and the `%p` format specifier.',
    kind: 'standard',
    keywords: ['memory address', '&', 'ram', 'hexadecimal', '%p', 'address-of', 'void*'],
    visualizer: 'memory-address',
    explanations: [
      {
        heading: 'What Is a Memory Address?',
        paragraphs: [
          'Every time you create a variable in C (like `int age = 21;`), your computer reserves a small room for it in **RAM** (memory). Just like every house on a street has a street address, ==every variable in RAM has a unique **memory address**== written in hexadecimal (like `0x7ffd1000`).',
          'You can ask C for a variable’s address at any time using the **reference (address-of) operator `&`**.',
        ],
        syntax: {
          label: 'Getting & Printing a Memory Address',
          code: `int age = 21;
printf("%p\\n", (void *)&age);`,
          notes: [
            '**`&age`** means *"the memory address where `age` lives"*.',
            '**`%p`** is the `printf` format specifier for printing pointer/memory addresses.',
            'Casting **`(void *)&age`** keeps strict C compilers (`-Wall -Wextra`) completely happy.',
          ],
        },
      },
      {
        heading: 'Why Memory Addresses Matter in C',
        bullets: [
          '**Mystery solved (`scanf`):** Now you know why `scanf("%d", &age)` needed `&`—`scanf` needs `age`’s exact address in RAM so it can write the user’s input directly into that room!',
          '**Unique locations:** Even if two variables hold the same value (`int a = 5; int b = 5;`), they live at **different** addresses (`&a != &b`).',
          '**Side-by-side arrays:** Elements of an `int` array sit back-to-back in RAM (`4` bytes apart), which is what makes C arrays blazingly fast!',
        ],
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'Addresses printed with `%p` will look different each time you run the program (an OS security feature), but **relative distances** between array elements always equal `sizeof(type)` bytes.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode hides memory addresses completely—this is your first real C superpower!',
      pairs: [
        {
          label: 'Value vs Location',
          pseudocode: `SET x TO 42
DISPLAY VALUE OF x
(Pseudocode has no concept of RAM address!)`,
          cCode: `int x = 42;
printf("Value: %d\\n", x);
printf("Address: %p\\n", (void *)&x);`,
          note: '`x` gives the contents inside the box (`42`); `&x` gives the street address of the box in RAM.',
        },
      ],
    },
    examples: [
      {
        id: 'mem-ex-1',
        title: 'Inspecting Variable Addresses',
        description: 'Run this twice in the playground—watch the hex addresses shift slightly each execution!',
        code: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 20;
    printf("a = %d at %p\\n", a, (void *)&a);
    printf("b = %d at %p\\n", b, (void *)&b);
    return 0;
}`,
        expectedOutput: 'a = 10 at 0x7ff... (hex address)\nb = 20 at 0x7ff... (hex address)',
      },
      {
        id: 'mem-ex-2',
        title: 'Array Elements Live Side-by-Side',
        description: 'Notice `&arr[0]` and `arr` are the exact same memory address, and adjacent elements are `sizeof(int)` bytes apart.',
        code: `#include <stdio.h>

int main() {
    int arr[3] = {5, 10, 15};
    printf("arr == &arr[0]? %d\\n", (arr == &arr[0]));
    printf("Byte gap: %td\\n", (char *)&arr[1] - (char *)&arr[0]);
    return 0;
}`,
        expectedOutput: 'arr == &arr[0]? 1\nByte gap: 4',
      },
    ],
    errorCallout: {
      title: 'Printing an Address With `%d` Instead of `%p`',
      buggyCode: `#include <stdio.h>

int main() {
    int x = 5;
    printf("%d\\n", &x);
    return 0;
}`,
      compilerError: `main.c:5:14: warning: format '%d' expects argument of type 'int', but argument 2 has type 'int *' [-Wformat=]`,
      fixExplanation: 'Memory addresses are 64-bit pointers, not `int`—print them with `%p` and `(void *)&x`.',
      fixedCode: `#include <stdio.h>

int main() {
    int x = 5;
    printf("%p\\n", (void *)&x);
    return 0;
}`,
    },
    questions: [
      {
        id: 'mem-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `(&x == &y)` evaluate to for two distinct variables `int x = 5; int y = 5;`?',
        options: [
          '`0` (false) — even with equal values, `x` and `y` live at different RAM addresses.',
          '`1` (true) — because both equal `5`.',
          '`5`',
          'Compiler error',
        ],
        correctIndex: 0,
        explanation: 'Every separate variable occupies its own unique slot in memory, so `&x` and `&y` are never equal.',
      },
      {
        id: 'mem-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why did `scanf("%d", &num)` require `&` when `printf("%d", num)` did not?',
        options: [
          '`scanf` needs the memory address of `num` so it can write into it; `printf` only needs a copy of `num`’s value.',
          '`&` converts `num` to a string.',
          '`scanf` always prints hex addresses.',
          '`&` is optional in `scanf`.',
        ],
        correctIndex: 0,
        explanation: 'To modify a caller’s variable, a function like `scanf` must receive its memory address (`&num`).',
      },
      {
        id: 'mem-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which `printf` format specifier displays a memory address?',
        placeholder: 'e.g. %...',
        acceptedAnswers: ['%p'],
        explanation: '`%p` formats a pointer / memory address in hexadecimal.',
      },
    ],
    problems: [
      {
        id: 'mem-p1',
        title: 'Verify Same vs Different Addresses',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read two integers `a` and `b` using `scanf()`. Print two lines: `1` or `0` for whether `a == b` (equal values), and `1` or `0` for whether `&a == &b` (same address).',
        pseudocode: `INPUT a, b
DISPLAY (value of a = value of b)
DISPLAY (address of a = address of b)`,
        constraints: ['Use `&a == &b` for the second line.'],
        sampleInput: '10 10',
        sampleOutput: '1\n0',
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    // Print (a == b) on line 1 and (&a == &b) on line 2

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    printf("%d\\n", a == b);
    printf("%d\\n", &a == &b);
    return 0;
}`,
        hints: [
          'Comparison operators like `==` evaluate to `1` or `0` in C.',
          'Line 1 prints `a == b`; line 2 prints `&a == &b`.',
          '`printf("%d\\n", a == b); printf("%d\\n", &a == &b);`',
        ],
        testCases: [
          { stdin: '10 10\n', expectedStdout: '1\n0', description: 'Same value, different RAM slots' },
          { stdin: '3 7\n', expectedStdout: '0\n0', description: 'Different values, different slots' },
          { stdin: '-5 -5\n', expectedStdout: '1\n0', hidden: true },
        ],
        sourceChecks: [
          { pattern: '&a\\s*==\\s*&b|&b\\s*==\\s*&a', message: 'Explicitly compare `&a == &b` in your code.' },
        ],
      },
      {
        id: 'mem-p2',
        title: 'Array Address Distance Calculator',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Given an index `k` (`0 <= k <= 9`), compute the exact byte distance between `&arr[0]` and `&arr[k]` for `int arr[10]` by casting both addresses to `(char *)` and subtracting. Print the byte distance.',
        constraints: ['`0 <= k <= 9`.', 'Complete the address subtraction expression.'],
        sampleInput: '3',
        sampleOutput: '12',
        starterCode: `#include <stdio.h>

int main() {
    int arr[10];
    int k;
    scanf("%d", &k);

    // Replace 0 with (char *)&arr[k] - (char *)&arr[0]
    long diff = 0;
    printf("%ld\\n", diff);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int arr[10];
    int k;
    scanf("%d", &k);

    long diff = (long)((char *)&arr[k] - (char *)&arr[0]);
    printf("%ld\\n", diff);
    return 0;
}`,
        hints: [
          'Casting an address to `(char *)` measures memory in 1-byte steps.',
          'Subtract `(char *)&arr[0]` from `(char *)&arr[k]`.',
          'Write `long diff = (long)((char *)&arr[k] - (char *)&arr[0]);`.',
        ],
        testCases: [
          { stdin: '3\n', expectedStdout: '12', description: '3 * 4 bytes = 12' },
          { stdin: '0\n', expectedStdout: '0', description: 'Same element = 0' },
          { stdin: '5\n', expectedStdout: '20', hidden: true },
        ],
        sourceChecks: [
          { pattern: '&arr\\[', message: 'Use `&arr[...]` address expressions to compute the byte distance.' },
        ],
      },
    ],
  },

  // 22. C Pointers
  {
    id: 'c-pointers',
    section: 'c-tutorial',
    title: 'C Pointers',
    subtitle: 'Store memory addresses in pointer variables (`int *p = &x`), read/write targets via dereferencing (`*p`), and walk arrays with pointers.',
    kind: 'standard',
    keywords: ['pointers', '*', '&', 'dereference', 'null', 'pointer arithmetic', 'arrays'],
    visualizer: 'pointers',
    explanations: [
      {
        heading: 'What Is a Pointer?',
        paragraphs: [
          'A **pointer** (pointer variable) is ==a special variable that stores the **memory address** of another variable== rather than an ordinary value like `5` or `\'A\'`.',
          'Think of it like a sticky note holding a friend’s home address: the sticky note (`pc`) isn’t the house (`c`)—it **points to** where `c` lives in RAM so you can read or change what is inside!',
        ],
        syntax: {
          label: 'Basic Pointer Example',
          code: `int c = 5;       // Normal variable storing value 5
int *pc = &c;    // Pointer variable storing the memory address of c`,
          notes: [
            '**`&c`** gets the memory address of `c`.',
            '**`pc`** holds that address (`0x7ffd...`), while **`*pc`** follows the address to reach the value (`5`).',
          ],
        },
      },
      {
        heading: 'How to Declare Pointers (and the Multi-Variable Trap)',
        paragraphs: [
          'To declare a pointer, place an asterisk **`*`** between the data type and variable name. All three spacing styles below are valid and mean the **exact same thing**:',
        ],
        codeSnippet: {
          label: 'All 3 Valid Pointer Declaration Styles',
          code: `int* p;    // Style 1: star next to type
int *p;    // Style 2: star next to name (recommended!)
int * p;   // Style 3: spaces on both sides`,
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Declaring Two Pointers on One Line',
          text: 'Writing **`int* p1, p2;`** does **NOT** create two pointers! Here `p1` is a pointer (`int *`), while `p2` is a **normal `int`**! That’s why C programmers put `*` next to each name: **`int *p1, *p2;`**.',
        },
      },
      {
        heading: 'Assigning Addresses & Getting Values (`&` vs `*`)',
        paragraphs: [
          'Notice that the **`*`** symbol has **two completely different meanings** depending on whether you are *declaring* a pointer or *using* it later:',
        ],
        syntax: {
          label: 'Assigning an Address & Dereferencing',
          code: `int *pc, c;
c = 5;
pc = &c;                  // pc now stores the address of c
printf("%d\\n", *pc);      // Dereference (*pc) -> prints 5`,
          notes: [
            'Inside **`int *pc;`**, `*` simply declares that `pc` is a pointer.',
            'Inside **`*pc`** later, `*` is the **dereference operator**—it means *"go to the address stored inside `pc` and grab the value there"*!',
          ],
        },
        table: {
          headers: ['Expression', 'Role of `*`', 'What It Produces'],
          rows: [
            ['`int *pc;`', '**Declaration**', 'Creates pointer variable `pc` that can point to an `int`.'],
            ['`pc`', '*(No `*`)*', 'The **memory address** stored inside `pc` (print with `%p`).'],
            ['`*pc` (read)', '**Dereference (Read)**', 'The **value** living at that address (`5`, print with `%d`).'],
            ['`*pc = 22;`', '**Dereference (Write)**', '**Overwrites** the target variable `c` directly to `22`!'],
          ],
        },
      },
      {
        heading: 'Changing Values & Re-Aiming Pointers Step-by-Step',
        paragraphs: [
          'Because `pc` and `c` refer to the **exact same location in memory**, ==changing `c` changes `*pc`, and changing `*pc` changes `c`==! You can also re-aim `pc` to a different variable anytime:',
        ],
        codeSnippet: {
          label: '4-Step Trace of Pointer Behavior',
          code: `int c = 5, d = -15;
int *pc = &c;   // Step 1: pc points to c  -> c = 5, *pc = 5
c = 1;          // Step 2: update c        -> c = 1, *pc = 1
*pc = 22;       // Step 3: update via *pc  -> c = 22, *pc = 22
pc = &d;        // Step 4: re-aim pc to d  -> *pc = -15 (c stays 22!)`,
        },
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'Changing **`*pc = ...`** modifies the **value inside the target variable**. Changing **`pc = &d`** moves the **pointer arrow** to a different variable without modifying `c`!',
        },
      },
      {
        heading: 'Common Pointer Mistakes (`pc = c;` vs `*pc = &c;`)',
        paragraphs: [
          'Almost every C beginner mixes up addresses and values at least once. Keep this quick valid-vs-error reference handy whenever GCC complains about pointer types:',
        ],
        table: {
          headers: ['Statement (given `int c = 5, *pc;`)', 'Status', 'Why?'],
          rows: [
            ['`pc = c;`', '**Error**', '`pc` expects an **address**, but `c` is a plain integer value (`5`).'],
            ['`*pc = &c;`', '**Error**', '`*pc` expects an **integer value**, but `&c` is a memory address.'],
            ['`pc = &c;`', '**Valid!**', 'Both `pc` and `&c` are memory addresses.'],
            ['`*pc = c;`', '**Valid!** *(once `pc` points somewhere)*', 'Both `*pc` and `c` are integer values.'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Why `int *pc = &c;` Is Valid (Not `*pc = &c;`!)',
          text: 'When you write **`int *pc = &c;`** on one declaration line, it is shorthand for **`int *pc; pc = &c;`**—the `*` belongs to the declaration, NOT a dereference!',
        },
      },
      {
        heading: 'Null Pointers (`NULL`) & Pointer Safety',
        paragraphs: [
          'An uninitialized pointer (`int *p;`) holds a random garbage address—dereferencing it (`*p = 10;`) is called a **wild pointer** bug and crashes your program with a **Segmentation Fault**.',
          'Whenever a pointer isn’t pointing at a variable yet, ==initialize it to `NULL` and always check `if (p != NULL)` before dereferencing==!',
        ],
        codeSnippet: {
          label: 'Safe NULL Pointer Pattern',
          code: `int *p = NULL;        // Safe: explicitly points to nothing
if (p != NULL) {
    printf("%d\\n", *p); // Only dereference when non-NULL!
}`,
        },
      },
      {
        heading: 'Relationship Between Arrays & Pointers',
        paragraphs: [
          'In C, an array’s name `arr` automatically acts as a pointer to its **first element (`&arr[0]`)**. Because elements sit side-by-side in RAM, adding `1` to an `int *` pointer automatically jumps forward by **`sizeof(int)` (`4` bytes)**—not `1` byte!',
        ],
        table: {
          headers: ['What You Want', 'Array Notation', 'Equivalent Pointer Notation'],
          rows: [
            ['Address of first element', '`&arr[0]`', '`arr`'],
            ['Address of element `i`', '`&arr[i]`', '`arr + i`'],
            ['Value of first element', '`arr[0]`', '`*arr`'],
            ['Value of element `i`', '`arr[i]`', '==`*(arr + i)`=='],
          ],
        },
        callout: {
          variant: 'note',
          title: 'Try the Visualizer Below!',
          text: 'Scroll down to the **Interactive Pointer Box-and-Arrow Model** to click `*ptr += 10` and re-aim `ptr = &y` live, watching both boxes and addresses update together.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Think of a pointer as a sticky note holding the exact address of a storage box.',
      pairs: [
        {
          label: 'Modify Through a Pointer',
          pseudocode: `SET x TO 10
SET p TO ADDRESS_OF(x)
SET VALUE_AT(p) TO 25
DISPLAY x   // Now 25!`,
          cCode: `int x = 10;
int *p = &x;
*p = 25;
printf("%d\\n", x); // Prints 25!`,
          note: 'Changing `*p` directly changes `x` because both refer to the exact same memory location.',
        },
      ],
    },
    examples: [
      {
        id: 'ptr-ex-1',
        title: 'Working of Pointers (Full Step-by-Step Trace)',
        description: 'Trace all 4 operations: pointing `pc = &c`, changing `c`, changing `*pc`, and re-aiming `pc = &d`.',
        code: `#include <stdio.h>

int main() {
    int *pc, c = 22, d = -15;

    pc = &c;
    printf("1. c = %d, *pc = %d\\n", c, *pc);

    c = 11;
    printf("2. After c = 11:   c = %d, *pc = %d\\n", c, *pc);

    *pc = 2;
    printf("3. After *pc = 2:  c = %d, *pc = %d\\n", c, *pc);

    pc = &d;
    printf("4. After pc = &d:  c = %d, *pc = %d\\n", c, *pc);
    return 0;
}`,
        expectedOutput:
          '1. c = 22, *pc = 22\n2. After c = 11:   c = 11, *pc = 11\n3. After *pc = 2:  c = 2, *pc = 2\n4. After pc = &d:  c = 2, *pc = -15',
      },
      {
        id: 'ptr-ex-2',
        title: 'Arrays & Pointer Arithmetic (`*(p + i)`)',
        description: 'Notice `*(p + i)` accesses the exact same elements as `nums[i]`.',
        code: `#include <stdio.h>

int main() {
    int nums[4] = {10, 20, 30, 40};
    int *p = nums;
    for (int i = 0; i < 4; i++) {
        printf("%d ", *(p + i));
    }
    printf("\\n");
    return 0;
}`,
        expectedOutput: '10 20 30 40',
      },
      {
        id: 'ptr-ex-3',
        title: 'Safe NULL Pointer Check',
        description: 'Initializing unused pointers to `NULL` prevents accidental wild-pointer crashes.',
        code: `#include <stdio.h>

int main() {
    int score = 95;
    int *p = NULL;

    if (p == NULL) {
        printf("Pointer is currently NULL (safe)\\n");
    }

    p = &score;
    if (p != NULL) {
        printf("Now pointing to: %d\\n", *p);
    }
    return 0;
}`,
        expectedOutput: 'Pointer is currently NULL (safe)\nNow pointing to: 95',
      },
    ],
    errorCallout: {
      title: 'Forgetting `*` When Updating the Pointed Value (`p = 20` vs `*p = 20`)',
      buggyCode: `#include <stdio.h>

int main() {
    int x = 5;
    int *p = &x;
    p = 20; // Wrong! Trying to set address p to 20 instead of *p!
    printf("%d\\n", x);
    return 0;
}`,
      compilerError: `main.c:6:7: error: assignment to 'int *' from 'int' makes pointer from integer without a cast`,
      fixExplanation: 'Use `*p = 20;` to change the integer stored at `p`’s address.',
      fixedCode: `#include <stdio.h>

int main() {
    int x = 5;
    int *p = &x;
    *p = 20;
    printf("%d\\n", x);
    return 0;
}`,
    },
    questions: [
      {
        id: 'ptr-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int a = 5, b = 12;
int *p = &a;
*p = 8;
p = &b;
*p += 3;
printf("%d %d\\n", a, b);`,
        options: ['`8 15`', '`8 12`', '`5 15`', '`11 12`'],
        correctIndex: 0,
        explanation: 'First `*p = 8` updates `a` to `8`. Then `p = &b` re-aims `p` to `b`, and `*p += 3` changes `b` from `12` to `15`.',
      },
      {
        id: 'ptr-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What are the types of `p1` and `p2` in `int* p1, p2;`?',
        options: [
          '`p1` is a pointer (`int *`), while `p2` is a normal `int`!',
          'Both `p1` and `p2` are `int *` pointers.',
          'Both `p1` and `p2` are normal `int`s.',
          'Compiler error — `*` cannot touch `int`.',
        ],
        correctIndex: 0,
        explanation: 'In C declarations, `*` attaches only to the variable right next to it. Write `int *p1, *p2;` to declare two pointers.',
      },
      {
        id: 'ptr-q3',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Given `int c = 5; int *pc = &c;`, which statement is INVALID?',
        options: [
          '`*pc = &c;` (assigns an address to an `int` value slot)',
          '`pc = &c;`',
          '`*pc = c;`',
          '`*pc = 10;`',
        ],
        correctIndex: 0,
        explanation: '`*pc` represents the `int` value at `pc`, whereas `&c` is a memory address (`int *`)—their types do not match!',
      },
      {
        id: 'ptr-q4',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What is dangerous about `int *p; *p = 10;`?',
        options: [
          '`p` is uninitialized (points to a random garbage address), so `*p = 10;` causes undefined behavior / crash.',
          '`*` cannot appear on the left side of `=`.',
          'Pointers cannot point to `int`.',
          'Nothing—C automatically allocates an `int` for `p`.',
        ],
        correctIndex: 0,
        explanation: 'Always aim a pointer at a real variable (`int x; int *p = &x;`) or initialize it to `NULL` before use.',
      },
      {
        id: 'ptr-q5',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Using pointer notation, what expression is equivalent to `arr[i]`? (Use `arr` and `i`)',
        placeholder: 'e.g. *(...)',
        acceptedAnswers: ['*(arr + i)', '*(arr+i)'],
        explanation: '`arr + i` points to the `i`-th element, and `*(arr + i)` dereferences it—identical to `arr[i]`.',
      },
    ],
    problems: [
      {
        id: 'ptr-p1',
        title: 'Pseudocode to C: Triple Through a Pointer',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read an integer `n`. Create a pointer `int *p = &n;`, triple the value of `n` **using `*p`**, and print `n`.',
        pseudocode: `INPUT n
SET p TO ADDRESS_OF(n)
SET VALUE_AT(p) TO VALUE_AT(p) * 3
DISPLAY n`,
        constraints: ['Must declare a pointer and modify `n` via `*p`.'],
        sampleInput: '14',
        sampleOutput: '42',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Declare int *p = &n; update *p, then print n

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int *p = &n;
    *p = (*p) * 3;
    printf("%d\\n", n);
    return 0;
}`,
        hints: [
          'Aim `p` at `n` with `int *p = &n;`.',
          'Update the value at `p` using `*p = (*p) * 3;` (or `*p *= 3;`).',
          'Print `n`—it now holds the tripled value!',
        ],
        testCases: [
          { stdin: '14\n', expectedStdout: '42', description: '14 * 3 = 42' },
          { stdin: '-5\n', expectedStdout: '-15', description: 'Negative number' },
          { stdin: '0\n', expectedStdout: '0', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\*\\s*p', message: 'Use a pointer `*p` to update `n`.' },
        ],
      },
      {
        id: 'ptr-p2',
        title: 'Fix the Pointer Swap',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This code tries to swap `a` and `b` using pointers `pa` and `pb`, but accidentally swaps the pointers instead of the values inside `a` and `b`! Fix it so `printf("%d %d\\n", a, b)` prints the swapped values.',
        constraints: ['Swap the contents of `a` and `b` using `*pa` and `*pb`.'],
        sampleInput: '4 9',
        sampleOutput: '9 4',
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int *pa = &a;
    int *pb = &b;

    int *temp = pa;
    pa = pb;
    pb = temp;

    printf("%d %d\\n", a, b);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int *pa = &a;
    int *pb = &b;

    int temp = *pa;
    *pa = *pb;
    *pb = temp;

    printf("%d %d\\n", a, b);
    return 0;
}`,
        hints: [
          'Swapping `pa` and `pb` only re-aims the pointers—`a` and `b` themselves never changed!',
          'Use an `int temp = *pa;` to hold the value, then `*pa = *pb;` and `*pb = temp;`.',
          'Now `a` and `b` hold each other’s original values.',
        ],
        testCases: [
          { stdin: '4 9\n', expectedStdout: '9 4', description: '4 and 9 swapped' },
          { stdin: '-1 8\n', expectedStdout: '8 -1', description: 'Negative swap' },
          { stdin: '5 5\n', expectedStdout: '5 5', hidden: true },
        ],
      },
      {
        id: 'ptr-p3',
        title: 'Sum an Array Using Only Pointer Traversal',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Read `n` (`1 <= n <= 100`) followed by `n` integers into `arr`. Sum all elements using a pointer `int *p = arr;` and dereferencing `*p` (without using `arr[i]` in the sum loop!), then print the sum.',
        constraints: ['Use pointer arithmetic (`*(p + i)` or `p++` with `*p`).'],
        sampleInput: '4\n5 10 15 20',
        sampleOutput: '50',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", arr + i);
    }

    // Sum using int *p = arr; and dereferencing *p

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", arr + i);
    }

    int sum = 0;
    int *p = arr;
    for (int i = 0; i < n; i++) {
        sum += *p;
        p++;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        hints: [
          'Point `int *p = arr;` at the first element of `arr`.',
          'Inside the loop, add `*p` to `sum`, then advance `p++` to the next element (or add `*(p + i)`).',
          'Print `sum` with `printf("%d\\n", sum);`.',
        ],
        testCases: [
          { stdin: '4\n5 10 15 20\n', expectedStdout: '50', description: 'Sum of 4 elements' },
          { stdin: '3\n-2 4 -2\n', expectedStdout: '0', description: 'Cancels to zero' },
          { stdin: '1\n77\n', expectedStdout: '77', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\*\\s*\\(?\\s*p', message: 'Dereference a pointer `p` (`*p` or `*(p + i)`) to sum the array.' },
        ],
      },
    ],
  },
];
