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
          'A **pointer** is ==a special variable that stores the **memory address** of another variable== as its value.',
          'Think of it like a sticky note with a friend’s home address written on it: the sticky note (`ptr`) isn’t the house (`x`)—it **points to** the house so you can visit it and even redecorate what’s inside!',
        ],
        syntax: {
          label: 'Creating a Pointer',
          code: `int myAge = 21;      // Normal int variable
int *ptr = &myAge;   // Pointer storing myAge's memory address`,
          notes: [
            'The type of the pointer (`int *`) must match the variable it points to (`int`).',
            '`ptr` holds the **address** (`0x7ffd...`), while **`*ptr`** follows the arrow to reach the **value** (`21`).',
          ],
        },
      },
      {
        heading: 'The Two Jobs of `*` (Declaration vs Dereferencing)',
        paragraphs: [
          'Beginners often get confused because `*` appears in two places with two distinct meanings. Memorize this tiny table and pointers click forever:',
        ],
        table: {
          headers: ['Code', 'What `*` Means Here', 'Plain English'],
          rows: [
            ['`int *p = &x;`', '**Declaration**', '"Create a pointer variable `p` that points to an `int`."'],
            ['`printf("%d", *p);`', '**Dereference (Read)**', '"Follow `p`’s address and **read** the value stored in `x`."'],
            ['`*p = 99;`', '**Dereference (Write)**', '"Follow `p`’s address and **overwrite `x` with 99**!"'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Pointer Safety',
          text: 'Never dereference an **uninitialized pointer** (`int *p; *p = 5;`) or a **`NULL` pointer**! Always aim `p` at a valid variable (`&x`) first, or initialize it to `NULL` until ready.',
        },
      },
      {
        heading: 'How Pointers Connect to Arrays',
        paragraphs: [
          'In C, an array’s name `arr` automatically acts as a pointer to its first element (`&arr[0]`). Adding `1` to a pointer (`p + 1`) automatically jumps forward by `sizeof(int)` bytes to the next element, meaning ==`*(arr + i)` is 100% identical to `arr[i]`==!',
        ],
        callout: {
          variant: 'note',
          title: 'Try the Visualizer Below!',
          text: 'Scroll down to the **Interactive Pointer Box-and-Arrow Model** to click `*ptr += 10` and re-aim `ptr` between two variables live.',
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
        title: 'Reading & Updating via Dereference (`*p`)',
        description: 'Watch `x` change when we write to `*p`.',
        code: `#include <stdio.h>

int main() {
    int x = 15;
    int *p = &x;

    printf("Before: x = %d, *p = %d\\n", x, *p);
    *p = 40;
    printf("After:  x = %d, *p = %d\\n", x, *p);
    return 0;
}`,
        expectedOutput: 'Before: x = 15, *p = 15\nAfter:  x = 40, *p = 40',
      },
      {
        id: 'ptr-ex-2',
        title: 'Walking an Array With Pointer Arithmetic',
        description: 'Moving `p++` steps neatly from one `int` element to the next.',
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
        prompt: 'What is dangerous about `int *p; *p = 10;`?',
        options: [
          '`p` is uninitialized (points to a random garbage address), so `*p = 10;` causes undefined behavior / crash.',
          '`*` cannot appear on the left side of `=`.',
          'Pointers cannot point to `int`.',
          'Nothing—C automatically allocates an `int` for `p`.',
        ],
        correctIndex: 0,
        explanation: 'Always aim a pointer at a real variable (`int x; int *p = &x;`) before dereferencing it.',
      },
      {
        id: 'ptr-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Given `int x = 7; int *p = &x;`, write the expression that doubles `x` through `p`: `___ = ___ * 2;` (just write the dereferenced expression for `x`)',
        placeholder: 'e.g. *...',
        acceptedAnswers: ['*p'],
        explanation: '`*p` dereferences `p` to read or modify the value stored in `x`.',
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
