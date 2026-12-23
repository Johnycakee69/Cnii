import type { Lesson } from '../../types/curriculum';

export const ARRAYS_STRINGS_IO_LESSONS: Lesson[] = [
  // 18. C Arrays
  {
    id: 'c-arrays',
    section: 'c-tutorial',
    title: 'C Arrays',
    subtitle: 'Store fixed-size lists of same-type values in contiguous memory, index from `0`, and compute length with `sizeof`.',
    kind: 'standard',
    keywords: ['arrays', 'index', 'zero-based', 'sizeof', 'loop', '2d array', 'out of bounds'],
    visualizer: 'arrays',
    explanations: [
      {
        heading: 'What Is an Array?',
        paragraphs: [
          'An **array** lets you store ==multiple values of the exact same data type inside a single variable==—instead of creating separate variables like `score1`, `score2`, `score3`, `score4`, `score5`.',
          'Think of an array like a row of numbered lockers placed right next to each other in memory.',
        ],
        syntax: {
          label: 'Creating an Array',
          code: `type arrayName[size] = {val0, val1, val2, ...};`,
          notes: [
            '**`int scores[4] = {85, 90, 78, 95};`** creates an array holding 4 integers.',
            'Values are placed inside **curly braces `{ }`** separated by commas (NOT square brackets `[ ]`!).',
          ],
        },
      },
      {
        heading: 'Accessing & Changing Elements (Zero-Based Indexing)',
        paragraphs: [
          'To read or change an item, put its **index number** inside square brackets `[ ]`. ==In C, array indexes ALWAYS start at `0`==—so the first element is `[0]`, the second is `[1]`, and the last element of a 4-item array is `[3]`.',
        ],
        codeSnippet: {
          label: 'Read, Change, and Loop',
          code: `int nums[4] = {10, 20, 30, 40};
printf("%d\\n", nums[0]); // Prints 10 (first item)
nums[0] = 99;            // Changes first item to 99

for (int i = 0; i < 4; i++) {
    printf("%d ", nums[i]);
}`,
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Out-of-Bounds Indexes',
          text: 'For `int nums[4]`, valid indexes are `0, 1, 2, 3`. C does **NOT** stop you from accessing `nums[4]`—it will silently read garbage memory or crash! Always loop with strict **`i < size`**.',
        },
      },
      {
        heading: 'Getting Array Size (`sizeof`) & 2D Arrays',
        bullets: [
          '**Array length formula:** C arrays do not have a `.length` property. Divide total bytes by one element’s bytes: **`int len = sizeof(nums) / sizeof(nums[0]);`**.',
          '**2D Arrays (Grids/Tables):** Add a second bracket for rows and columns: `int grid[2][3] = { {1, 2, 3}, {4, 5, 6} };` (access row `r`, column `c` with `grid[r][c]`).',
        ],
        callout: {
          variant: 'important',
          title: 'Important',
          text: '`sizeof(nums)` returns **bytes** (e.g., `5 ints × 4 bytes = 20`), NOT the element count (`5`)! Always divide by `sizeof(nums[0])`.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Watch the index shift! Many pseudocode lists start at `1`, while C arrays ALWAYS start at `0`.',
      pairs: [
        {
          label: 'Array Loop',
          pseudocode: `SET scores TO [80, 90, 85]
FOR i FROM 0 TO 2
  DISPLAY scores[i]
END FOR`,
          cCode: `int scores[3] = {80, 90, 85};
for (int i = 0; i < 3; i++) {
    printf("%d\\n", scores[i]);
}`,
          note: 'Notice curly braces `{ }` for array initialization in C (not `[ ]`), and `i < 3` stops cleanly at index `2`!',
        },
      ],
    },
    examples: [
      {
        id: 'arr-ex-1',
        title: 'Computing Length With `sizeof` & Summing',
        description: 'Let GCC count elements automatically so you never hardcode the wrong size.',
        code: `#include <stdio.h>

int main() {
    int nums[] = {12, 7, 25, 16, 10};
    int len = sizeof(nums) / sizeof(nums[0]);
    int sum = 0;

    for (int i = 0; i < len; i++) {
        sum += nums[i];
    }
    printf("Count: %d, Sum: %d\\n", len, sum);
    return 0;
}`,
        expectedOutput: 'Count: 5, Sum: 70',
      },
      {
        id: 'arr-ex-2',
        title: '2D Grid Traversal',
        description: 'Nested loops visit every row and column of a 2x3 matrix.',
        code: `#include <stdio.h>

int main() {
    int grid[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%d ", grid[r][c]);
        }
        printf("\\n");
    }
    return 0;
}`,
        expectedOutput: '1 2 3\n4 5 6',
      },
    ],
    errorCallout: {
      title: 'Off-by-One Out-of-Bounds Array Access (`i <= 4`)',
      buggyCode: `#include <stdio.h>

int main() {
    int a[4] = {10, 20, 30, 40};
    for (int i = 0; i <= 4; i++) {
        printf("%d ", a[i]); // a[4] is OUT OF BOUNDS!
    }
    return 0;
}`,
      compilerError: `(May compile with no error, then print random garbage at a[4] or crash!)`,
      fixExplanation: 'Valid indices for `int a[4]` are `0..3`—use strict `<` (`i < 4`), never `<= 4`.',
      fixedCode: `#include <stdio.h>

int main() {
    int a[4] = {10, 20, 30, 40};
    for (int i = 0; i < 4; i++) {
        printf("%d ", a[i]);
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'arr-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int a[4] = {5, 10, 15, 20};
a[2] = a[0] + a[3];
printf("%d\\n", a[2]);`,
        options: ['`25`', '`15`', '`30`', '`10`'],
        correctIndex: 0,
        explanation: '`a[0]` is `5` and `a[3]` is `20`, so `a[2]` becomes `25`.',
      },
      {
        id: 'arr-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'If `int data[6]` has 4-byte integers, what does `sizeof(data)` return?',
        options: [
          '`24` (total bytes: `6 * 4`), NOT `6`!',
          '`6` (the number of elements)',
          '`4`',
          '`1`',
        ],
        correctIndex: 0,
        explanation: '`sizeof(data)` returns total bytes (`24`). Divide by `sizeof(data[0])` (`4`) to get the element count (`6`).',
      },
      {
        id: 'arr-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What is the index of the LAST element in `int arr[10];`?',
        placeholder: 'Number...',
        acceptedAnswers: ['9'],
        explanation: 'Zero-based indexing runs from `0` to `size - 1`, so the last index is `9`.',
      },
    ],
    problems: [
      {
        id: 'arr-p1',
        title: 'Pseudocode to C: Find Maximum Element',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given an array `arr` of `n` integers (read for you), find and print the largest element.',
        pseudocode: `SET best TO arr[0]
FOR i FROM 1 TO n - 1
  IF arr[i] > best THEN
    SET best TO arr[i]
  END IF
END FOR
DISPLAY best`,
        constraints: ['`1 <= n <= 100`', 'Elements can be negative!'],
        sampleInput: '5\n-4 12 7 29 3',
        sampleOutput: '29',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]); // Provided input

    // Find and print the maximum value in arr[0..n-1]

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int best = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > best) {
            best = arr[i];
        }
    }
    printf("%d\\n", best);
    return 0;
}`,
        hints: [
          'Initialize `best` to `arr[0]` (NOT `0`, in case every element is negative!).',
          'Loop `i` from `1` while `i < n` and update `best` whenever `arr[i] > best`.',
          'Print `best` with `printf("%d\\n", best);`.',
        ],
        testCases: [
          { stdin: '5\n-4 12 7 29 3\n', expectedStdout: '29', description: 'Mixed values' },
          { stdin: '4\n-10 -3 -25 -8\n', expectedStdout: '-3', description: 'All negative numbers' },
          { stdin: '1\n42\n', expectedStdout: '42', hidden: true },
        ],
      },
      {
        id: 'arr-p2',
        title: 'Fix the Reverse Array Printer',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This loop tries to print the array backwards, but starts out of bounds at `arr[n]` and stops before `arr[0]`. Fix the bounds!',
        constraints: ['`1 <= n <= 100`.'],
        sampleInput: '4\n10 20 30 40',
        sampleOutput: '40 30 20 10',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]); // Provided input

    for (int i = n; i > 0; i--) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    for (int i = n - 1; i >= 0; i--) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}`,
        hints: [
          'What is the index of the last valid element? `n - 1`, not `n`!',
          'And what is the first valid index? `0`—so the condition needs `>= 0`.',
          'Change the loop header to `for (int i = n - 1; i >= 0; i--)`.',
        ],
        testCases: [
          { stdin: '4\n10 20 30 40\n', expectedStdout: '40 30 20 10', description: '4 elements reversed' },
          { stdin: '1\n99\n', expectedStdout: '99', description: 'Single element' },
          { stdin: '5\n1 2 3 4 5\n', expectedStdout: '5 4 3 2 1', hidden: true },
        ],
      },
      {
        id: 'arr-p3',
        title: 'Count Above Average',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given `n` integer scores in `arr`, compute their exact floating-point average, then count and print how many scores are **strictly greater** than the average.',
        constraints: ['`1 <= n <= 100`.'],
        sampleInput: '4\n70 80 90 100',
        sampleOutput: '2',
        starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]); // Provided input

    // 1. Sum all elements and compute double avg
    // 2. Count how many elements are > avg and print count

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    double avg = (double)sum / n;

    int count = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] > avg) {
            count++;
        }
    }
    printf("%d\\n", count);
    return 0;
}`,
        hints: [
          'Do two passes: Pass 1 sums all elements to calculate `avg`, Pass 2 counts elements with `arr[i] > avg`.',
          'Remember to cast `(double)sum / n` so integer division doesn’t distort the average!',
          'Print `count` using `printf("%d\\n", count);`.',
        ],
        testCases: [
          { stdin: '4\n70 80 90 100\n', expectedStdout: '2', description: 'Avg 85.0 -> 90 and 100' },
          { stdin: '3\n5 5 5\n', expectedStdout: '0', description: 'None strictly above avg' },
          { stdin: '5\n1 2 3 4 10\n', expectedStdout: '1', hidden: true },
        ],
      },
    ],
  },

  // 19. C Strings
  {
    id: 'c-strings',
    section: 'c-tutorial',
    title: 'C Strings',
    subtitle: 'Understand C strings as `char` arrays ending in `\\0`, and use `<string.h>` (`strlen`, `strcpy`, `strcat`, `strcmp`).',
    kind: 'standard',
    keywords: ['strings', 'char array', 'null terminator', '\\0', 'string.h', 'strlen', 'strcmp', 'strcpy'],
    visualizer: 'strings',
    explanations: [
      {
        heading: 'What Is a String in C?',
        paragraphs: [
          '**Strings** are used for storing text (words and sentences like `"Hello World"`). Unlike modern languages, ==C does NOT have a built-in `string` type==—instead, a string in C is simply an **array of `char`s**!',
        ],
        syntax: {
          label: 'Creating & Printing a String',
          code: `char greeting[] = "Hello";
printf("%s\\n", greeting);`,
          notes: [
            'Use **double quotes `"..."`** to initialize a `char` array as a string.',
            'Use the **`%s`** format specifier inside `printf()` to display a string.',
            'Just like any array, you can read or edit individual letters: `greeting[0] = \'J\';` turns `"Hello"` into `"Jello"`.',
          ],
        },
      },
      {
        heading: 'The Hidden Null Terminator (`\'\\0\'`)',
        paragraphs: [
          'How does `printf("%s", ...)` know where your word ends in RAM? C automatically puts an invisible **null character `\'\\0\'`** (ASCII `0`) right after the last letter!',
          'That means `"Nita"` (4 letters) actually takes **5 bytes** in memory: `{\'N\', \'i\', \'t\', \'a\', \'\\0\'}`.',
        ],
        callout: {
          variant: 'important',
          title: 'Important: strlen() vs sizeof()',
          text: '**`strlen("Nita")`** returns **`4`** (visible letters only), while **`sizeof("Nita")`** returns **`5`** (includes the hidden `\\0`). Always leave **+1 extra slot** when declaring a fixed `char` buffer!',
        },
      },
      {
        heading: 'Essential `<string.h>` Functions',
        paragraphs: [
          'Because strings are arrays, ==you CANNOT copy them with `=` (`s = "Hi"`) or compare them with `==` (`s1 == s2`)==! Include **`#include <string.h>`** and use these 4 standard helpers:',
        ],
        table: {
          headers: ['Function', 'What It Does', 'Watch Out'],
          rows: [
            ['`strlen(s)`', 'Counts characters before `\\0`', 'Print with `%zu` (or cast to `(int)`)'],
            ['`strcpy(dest, src)`', 'Copies `src` into `dest`', '`dest` must be large enough to hold `src` + `\\0`'],
            ['`strcat(dest, src)`', 'Joins `src` onto the end of `dest`', '`dest` must have room for both strings'],
            ['`strcmp(a, b)`', 'Compares two strings letter-by-letter', 'Returns **`0` when BOTH strings are equal!**'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — strcmp() Returns 0 for Equal!',
          text: 'Beginners often write `if (strcmp(a, b))` expecting true when equal—that is backwards! Always write **`if (strcmp(a, b) == 0)`** to check string equality.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Operators like `=`, `+`, and `==` on strings in pseudocode become `<string.h>` function calls in C.',
      pairs: [
        {
          label: 'String Length & Equality',
          pseudocode: `SET word TO "hello"
IF word = "hello" THEN
  DISPLAY LENGTH(word)
END IF`,
          cCode: `#include <string.h>

char word[] = "hello";
if (strcmp(word, "hello") == 0) {
    printf("%zu\\n", strlen(word));
}`,
          note: 'Always check `strcmp(a, b) == 0` instead of `a == b` (which only compares memory addresses!).',
        },
      ],
    },
    examples: [
      {
        id: 'str-ex-1',
        title: 'Modifying Characters & `strlen` vs `sizeof`',
        description: 'Because strings are `char` arrays, you can index and edit individual letters.',
        code: `#include <stdio.h>
#include <string.h>

int main() {
    char word[] = "cat";
    word[0] = 'b';
    printf("Word: %s\\n", word);
    printf("strlen: %zu, sizeof: %zu\\n", strlen(word), sizeof(word));
    return 0;
}`,
        expectedOutput: 'Word: bat\nstrlen: 3, sizeof: 4',
      },
      {
        id: 'str-ex-2',
        title: 'Copy, Concatenate, and Compare',
        description: 'See `strcpy`, `strcat`, and `strcmp` in action.',
        code: `#include <stdio.h>
#include <string.h>

int main() {
    char full[30] = "Hello, ";
    char name[] = "C!";
    strcat(full, name);
    printf("%s\\n", full);
    if (strcmp(name, "C!") == 0) {
        printf("Exact match!\\n");
    }
    return 0;
}`,
        expectedOutput: 'Hello, C!\nExact match!',
      },
    ],
    errorCallout: {
      title: 'Comparing Two Strings With `==` Instead of `strcmp()`',
      buggyCode: `#include <stdio.h>

int main() {
    char a[] = "yes";
    char b[] = "yes";
    if (a == b) {
        printf("Same!\\n");
    }
    return 0;
}`,
      compilerError: `(Compiles, but prints NOTHING because a == b compares memory addresses, not text!)`,
      fixExplanation: 'Include `<string.h>` and compare string contents using `strcmp(a, b) == 0`.',
      fixedCode: `#include <stdio.h>
#include <string.h>

int main() {
    char a[] = "yes";
    char b[] = "yes";
    if (strcmp(a, b) == 0) {
        printf("Same!\\n");
    }
    return 0;
}`,
    },
    questions: [
      {
        id: 'str-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `sizeof("Hi")` evaluate to in C?',
        options: ['`3` (`\'H\'`, `\'i\'`, and `\'\\0\'`)', '`2`', '`1`', '`4`'],
        correctIndex: 0,
        explanation: 'Every string literal includes the hidden `\'\\0\'` null terminator byte, so `"Hi"` takes `3` bytes.',
      },
      {
        id: 'str-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does `char s[10]; s = "Ada";` fail to compile?',
        options: [
          'You cannot assign a string to a `char` array with `=` after declaration; use `strcpy(s, "Ada");`.',
          '`"Ada"` needs single quotes.',
          '`10` is too small for `"Ada"`.',
          'Strings must use `int`.',
        ],
        correctIndex: 0,
        explanation: 'Arrays cannot be directly assigned with `=` in C—copy characters into `s` using `strcpy()` from `<string.h>`.',
      },
      {
        id: 'str-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What integer does `strcmp("cat", "cat")` return?',
        placeholder: 'Number...',
        acceptedAnswers: ['0'],
        explanation: '`strcmp` returns `0` when both strings are identical.',
      },
    ],
    problems: [
      {
        id: 'str-p1',
        title: 'Pseudocode to C: Count Vowels',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given a lowercase word `s`, count how many vowels (`a`, `e`, `i`, `o`, `u`) appear in it and print the count.',
        pseudocode: `SET count TO 0
FOR i FROM 0 TO LENGTH(s) - 1
  IF s[i] IS IN {a, e, i, o, u} THEN
    SET count TO count + 1
  END IF
END FOR
DISPLAY count`,
        constraints: ['`s` contains 1 to 99 lowercase English letters.'],
        sampleInput: 'programming',
        sampleOutput: '3',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char s[100];
    scanf("%99s", s); // Provided input

    // Loop over s[i] until s[i] == '\\0' (or i < strlen(s)) and count vowels

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char s[100];
    scanf("%99s", s);

    int count = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = s[i];
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }
    printf("%d\\n", count);
    return 0;
}`,
        hints: [
          'You can loop with `for (int i = 0; s[i] != \'\\0\'; i++)`—stopping cleanly at the null terminator!',
          'Compare `s[i]` against single-quoted chars: `\'a\'`, `\'e\'`, `\'i\'`, `\'o\'`, `\'u\'`.',
          'Increment `count++` on matches and print `printf("%d\\n", count);`.',
        ],
        testCases: [
          { stdin: 'programming\n', expectedStdout: '3', description: 'o, a, i' },
          { stdin: 'rhythm\n', expectedStdout: '0', description: 'Zero vowels' },
          { stdin: 'aeiou\n', expectedStdout: '5', hidden: true },
        ],
      },
      {
        id: 'str-p2',
        title: 'Fix the Password Check (`strcmp`)',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This login check compares strings with `==` instead of `strcmp()`. Fix it so entering `cbridge` prints `Access Granted`, and anything else prints `Denied`.',
        constraints: ['Must use `strcmp()` from `<string.h>`.'],
        sampleInput: 'cbridge',
        sampleOutput: 'Access Granted',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char pass[50];
    scanf("%49s", pass); // Provided input

    if (pass == "cbridge") {
        printf("Access Granted\\n");
    } else {
        printf("Denied\\n");
    }
    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char pass[50];
    scanf("%49s", pass);

    if (strcmp(pass, "cbridge") == 0) {
        printf("Access Granted\\n");
    } else {
        printf("Denied\\n");
    }
    return 0;
}`,
        hints: [
          '`pass == "cbridge"` compares two memory addresses, never the letters inside.',
          'Call `strcmp(pass, "cbridge")` and check whether it equals `0`.',
          'Replace `if (pass == "cbridge")` with `if (strcmp(pass, "cbridge") == 0)`.',
        ],
        testCases: [
          { stdin: 'cbridge\n', expectedStdout: 'Access Granted', description: 'Exact password' },
          { stdin: 'wrong\n', expectedStdout: 'Denied', description: 'Wrong password' },
          { stdin: 'CBRIDGE\n', expectedStdout: 'Denied', hidden: true },
        ],
      },
      {
        id: 'str-p3',
        title: 'Palindrome Word Detector',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given a lowercase word `s`, print `Yes` if it reads the same forwards and backwards (e.g., `radar`, `level`), otherwise print `No`.',
        constraints: ['`1 <= strlen(s) <= 99`.'],
        sampleInput: 'radar',
        sampleOutput: 'Yes',
        starterCode: `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

int main() {
    char s[100];
    scanf("%99s", s); // Provided input

    // Check if s is a palindrome and print "Yes" or "No"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

int main() {
    char s[100];
    scanf("%99s", s);

    int len = (int)strlen(s);
    bool isPal = true;
    for (int i = 0; i < len / 2; i++) {
        if (s[i] != s[len - 1 - i]) {
            isPal = false;
            break;
        }
    }
    printf("%s\\n", isPal ? "Yes" : "No");
    return 0;
}`,
        hints: [
          'Compare characters from both ends moving inward: `s[i]` vs `s[len - 1 - i]`.',
          'Get length with `int len = (int)strlen(s);` and loop `i` from `0` to `len / 2 - 1`.',
          'If any pair mismatches, set `isPal = false; break;`. Print `"Yes"` or `"No"`.',
        ],
        testCases: [
          { stdin: 'radar\n', expectedStdout: 'Yes', description: 'Odd-length palindrome' },
          { stdin: 'hello\n', expectedStdout: 'No', description: 'Not palindrome' },
          { stdin: 'noon\n', expectedStdout: 'Yes', description: 'Even-length palindrome' },
          { stdin: 'a\n', expectedStdout: 'Yes', hidden: true },
        ],
      },
    ],
  },

  // 20. C User Input
  {
    id: 'c-user-input',
    section: 'c-tutorial',
    title: 'C User Input',
    subtitle: 'Read numbers, characters, words, and full lines safely with `scanf()` (and why `&` is required) and `fgets()`.',
    kind: 'standard',
    keywords: ['user input', 'scanf', 'fgets', 'ampersand', '&', 'stdin', 'whitespace', 'buffer'],
    explanations: [
      {
        heading: 'What Is User Input (`scanf`)?',
        paragraphs: [
          'So far, `printf()` printed output *out* to the screen. To read values typed **in** by the user while your program runs, C provides **`scanf()`** (also inside `<stdio.h>`).',
        ],
        syntax: {
          label: 'Reading Input With scanf()',
          code: `int age;
scanf("%d", &age);`,
          notes: [
            'The first argument is a **format specifier** (`%d` for `int`, `%lf` for `double`, `%c` for `char`, `%s` for a word).',
            'The second argument is the **memory address** of the variable—written with **`&`** (`&age`) so `scanf()` knows where to store the typed value!',
          ],
        },
      },
      {
        heading: 'Four Golden Rules of `scanf()`',
        table: {
          headers: ['Type to Read', 'Exact `scanf()` Call', 'Why?'],
          rows: [
            ['`int`', '`scanf("%d", &age);`', 'Must include **`&`**'],
            ['`double`', '`scanf("%lf", &price);`', 'Must use **`%lf`** (NOT `%f`!) + `&`'],
            ['`char`', '`scanf(" %c", &ch);`', 'The **leading space** in `" %c"` skips leftover Enter/newlines!'],
            ['Single word (`char[]`)', '`scanf("%29s", name);`', '**NO `&`** for string arrays! `29` prevents overflow on `char name[30]`.'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important — Don’t Forget `&`!',
          text: 'Forgetting `&` on `int`, `double`, or `char` (`scanf("%d", age)`) crashes your program! Only **`char[]` strings** skip `&` because an array name already acts as its address.',
        },
      },
      {
        heading: 'Reading a Full Line With Spaces (`fgets`)',
        paragraphs: [
          'Because `scanf("%s", ...)` ==stops reading at the very first space==, typing `"Ada Lovelace"` only captures `"Ada"`. Whenever input may include spaces, use **`fgets()`** instead:',
        ],
        codeSnippet: {
          label: 'Safe Full-Line Input + Removing Newline',
          code: `char fullName[60];
fgets(fullName, sizeof(fullName), stdin);
fullName[strcspn(fullName, "\\n")] = '\\0'; // Strips trailing Enter key`,
        },
        callout: {
          variant: 'note',
          title: 'Good to Know',
          text: '`fgets()` keeps the Enter key (`\\n`) at the end of the string. Including `<string.h>` and calling `strcspn(fullName, "\\n")` trims it off cleanly in one line!',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Every `INPUT var` becomes `scanf` with the exact specifier and `&` (or `fgets` for full sentences).',
      pairs: [
        {
          label: 'Numbers vs Full Line',
          pseudocode: `INPUT age
INPUT price
INPUT fullName`,
          cCode: `int age;
double price;
char fullName[50];

scanf("%d", &age);
scanf("%lf", &price);
// For a full line with spaces:
fgets(fullName, sizeof(fullName), stdin);`,
          note: 'Always check `&` on `int`, `double`, and `char`, and omit `&` on `char[]` strings.',
        },
      ],
    },
    examples: [
      {
        id: 'io-ex-1',
        title: 'Reading Multiple Inputs With `scanf`',
        description: 'Open in playground and change the Custom Input (`stdin`) to test different numbers!',
        code: `#include <stdio.h>

int main() {
    int age;
    char name[30];
    scanf("%29s %d", name, &age);
    printf("Hi %s, next year you will be %d!\\n", name, age + 1);
    return 0;
}`,
        defaultStdin: 'Maya 20\n',
        expectedOutput: 'Hi Maya, next year you will be 21!',
      },
      {
        id: 'io-ex-2',
        title: 'Reading a Full Line With Spaces via `fgets`',
        description: 'Strip the trailing newline with `strcspn` so formatting stays crisp.',
        code: `#include <stdio.h>
#include <string.h>

int main() {
    char fullName[60];
    fgets(fullName, sizeof(fullName), stdin);
    fullName[strcspn(fullName, "\\n")] = '\\0';
    printf("Welcome, %s!\\n", fullName);
    return 0;
}`,
        defaultStdin: 'Ada Lovelace\n',
        expectedOutput: 'Welcome, Ada Lovelace!',
      },
    ],
    errorCallout: {
      title: 'Forgetting `&` Inside `scanf()`',
      buggyCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", n); // Missing & !
    printf("%d\\n", n);
    return 0;
}`,
      compilerError: `main.c:5:13: warning: format '%d' expects argument of type 'int *', but argument 2 has type 'int' [-Wformat=]
(Crashes with Segmentation Fault at runtime!)`,
      fixExplanation: 'Add `&` before `n` (`scanf("%d", &n);`) so `scanf` knows where in memory to store the input.',
      fixedCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\\n", n);
    return 0;
}`,
    },
    questions: [
      {
        id: 'io-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why is `scanf("%f", &d);` wrong when `d` is declared as `double d;`?',
        options: [
          '`scanf` requires `%lf` for `double` (`%f` is only for 4-byte `float`).',
          '`&` should be removed for `double`.',
          '`scanf` cannot read decimals.',
          'You must use `%d` for `double`.',
        ],
        correctIndex: 0,
        explanation: 'In `printf`, `%f` works for both `float` and `double`, but in `scanf`, `double` strictly requires `%lf`!',
      },
      {
        id: 'io-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'If the user types `Grace Hopper` and the code runs `scanf("%29s", word);`, what is stored in `word`?',
        options: ['`"Grace"` only (stops at the space)', '`"Grace Hopper"`', '`"Hopper"`', 'Empty string'],
        correctIndex: 0,
        explanation: '`%s` in `scanf` stops reading at the first whitespace character. Use `fgets()` to capture spaces.',
      },
      {
        id: 'io-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fill in the missing operator to read into `int x;`: `scanf("%d", ___x);`',
        placeholder: 'One symbol...',
        acceptedAnswers: ['&'],
        explanation: 'The address-of operator `&` hands `x`’s memory address to `scanf()`.',
      },
    ],
    problems: [
      {
        id: 'io-p1',
        title: 'Pseudocode to C: Bill Splitter',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Read a `double` bill total and an `int` number of friends from `stdin` using `scanf()`, then print each person’s share formatted as `$<amount>` (2 decimal places).',
        pseudocode: `INPUT totalBill
INPUT people
DISPLAY "$" + FORMAT_2_DECIMALS(totalBill / people)`,
        constraints: ['Write the `scanf` yourself—no pre-wired input!', '`people >= 1`.'],
        sampleInput: '85.50 3',
        sampleOutput: '$28.50',
        starterCode: `#include <stdio.h>

int main() {
    // Declare variables, read with scanf(), and print each share

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double totalBill;
    int people;
    scanf("%lf %d", &totalBill, &people);
    printf("$%.2f\\n", totalBill / people);
    return 0;
}`,
        hints: [
          'Remember: use `%lf` (not `%f`) to read a `double` with `scanf`!',
          'Include `&` before both `&totalBill` and `&people`.',
          '`scanf("%lf %d", &totalBill, &people); printf("$%.2f\\n", totalBill / people);`',
        ],
        testCases: [
          { stdin: '85.50 3\n', expectedStdout: '$28.50', description: '$85.50 split 3 ways' },
          { stdin: '100.00 4\n', expectedStdout: '$25.00', description: 'Even split' },
          { stdin: '50.00 3\n', expectedStdout: '$16.67', hidden: true },
        ],
      },
      {
        id: 'io-p2',
        title: 'Fix the Broken `scanf` Calls',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program reads an integer `age`, a character `initial`, and a one-word `city`, then prints `<initial>. from <city>, age <age>`. Fix all three `scanf` mistakes!',
        constraints: ['Input order: integer, then char, then single-word string.'],
        sampleInput: '22\nN\nTokyo',
        sampleOutput: 'N. from Tokyo, age 22',
        starterCode: `#include <stdio.h>

int main() {
    int age;
    char initial;
    char city[40];

    scanf("%d", age);
    scanf("%c", &initial);
    scanf("%39s", &city);

    printf("%c. from %s, age %d\\n", initial, city, age);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int age;
    char initial;
    char city[40];

    scanf("%d", &age);
    scanf(" %c", &initial);
    scanf("%39s", city);

    printf("%c. from %s, age %d\\n", initial, city, age);
    return 0;
}`,
        hints: [
          'Bug 1: `age` is missing `&`. Bug 2: `"%c"` reads the leftover `\\n` after `age` unless you add a leading space `" %c"`!',
          'Bug 3: `city` is already a `char` array—pass `city` without `&`.',
          'Use `scanf("%d", &age);`, `scanf(" %c", &initial);`, and `scanf("%39s", city);`.',
        ],
        testCases: [
          { stdin: '22\nN\nTokyo\n', expectedStdout: 'N. from Tokyo, age 22', description: 'Multi-line input' },
          { stdin: '19\nA\nParis\n', expectedStdout: 'A. from Paris, age 19', hidden: true },
        ],
      },
      {
        id: 'io-p3',
        title: 'Full-Line Greeting Card (`fgets`)',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Read a full line of text (which may contain multiple words separated by spaces!) using `fgets()`, strip any trailing newline, and print `Hello, <line>!`.',
        constraints: ['Line has at most 99 characters.', 'Must work when input contains spaces.'],
        sampleInput: 'Marie Curie',
        sampleOutput: 'Hello, Marie Curie!',
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    // Read a full line with fgets, remove '\\n', and print greeting

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char line[100];
    if (fgets(line, sizeof(line), stdin) != NULL) {
        line[strcspn(line, "\\r\\n")] = '\\0';
        printf("Hello, %s!\\n", line);
    }
    return 0;
}`,
        hints: [
          'Declare `char line[100];` and read with `fgets(line, sizeof(line), stdin);`.',
          'Remove the trailing newline using `line[strcspn(line, "\\r\\n")] = \'\\0\';`.',
          'Print with `printf("Hello, %s!\\n", line);`.',
        ],
        testCases: [
          { stdin: 'Marie Curie\n', expectedStdout: 'Hello, Marie Curie!', description: 'Two-word name' },
          { stdin: 'Grace Murray Hopper\n', expectedStdout: 'Hello, Grace Murray Hopper!', description: 'Three-word name' },
          { stdin: 'Ada\n', expectedStdout: 'Hello, Ada!', hidden: true },
        ],
      },
    ],
  },
];
