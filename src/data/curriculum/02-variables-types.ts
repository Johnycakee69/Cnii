import type { Lesson } from '../../types/curriculum';

export const VARIABLES_TYPES_LESSONS: Lesson[] = [
  // 7. C Variables
  {
    id: 'c-variables',
    section: 'c-tutorial',
    title: 'C Variables',
    subtitle: 'Declare typed variables (`int`, `float`, `char`), update values, and print them with format specifiers (`%d`, `%f`, `%c`).',
    kind: 'standard',
    keywords: ['variables', 'int', 'float', 'char', 'format specifiers', '%d', '%f', '%c', 'identifier'],
    explanations: [
      {
        heading: 'What Is a Variable?',
        paragraphs: [
          '**Variables** are ==named containers in memory for storing data values==, like numbers and characters. Imagine labeled storage boxes: each box has a **name** (label), a **type** (what kind of item fits inside), and a **value** (what is currently inside).',
          'In C, the three starter variable types you will use first are:',
        ],
        bullets: [
          '**`int`** — stores **whole numbers** without decimals, like `123` or `-45`.',
          '**`float`** — stores **decimal (floating-point) numbers**, like `19.99` or `-3.5`.',
          '**`char`** — stores a **single character**, like `\'A\'` or `\'$\'` (always surrounded by **single quotes**!).',
        ],
      },
      {
        heading: 'Declaring (Creating) Variables',
        paragraphs: [
          'To create a variable in C, specify its **data type**, choose a **name**, and assign a **value** using `=`:',
        ],
        syntax: {
          label: 'Variable Syntax',
          code: `type variableName = value;`,
          notes: [
            '**`type`** is a C data type like `int`, `float`, or `char`.',
            '**`variableName`** is the label you choose (like `age` or `score`).',
            '**`=`** assigns the value on the right into the variable on the left.',
          ],
        },
        codeSnippet: {
          label: 'Creating Variables (One Step or Two Steps)',
          code: `// Create and assign immediately:
int myAge = 19;
float price = 4.99;
char grade = 'A';

// Or declare first, and assign a value later:
int score;
score = 100;`,
        },
        callout: {
          variant: 'warning',
          title: 'Watch Out — Uninitialized Variables',
          text: 'If you declare `int score;` and print it **before** giving it a value, C does NOT automatically set it to `0`—it holds random garbage from memory! Always assign a value before reading.',
        },
      },
      {
        heading: 'Printing Variables With Format Specifiers',
        paragraphs: [
          'Unlike some languages, ==you cannot simply write `printf(myAge);` in C!== You must put a **format specifier** placeholder (starting with `%`) inside the string so `printf()` knows what type of variable to insert:',
        ],
        table: {
          headers: ['Data Type', 'Format Specifier', 'Example', 'Output'],
          rows: [
            ['`int`', '`%d` (or `%i`)', '`printf("%d", myAge);`', '`19`'],
            ['`float`', '`%f` (use `%.2f` for 2 decimals)', '`printf("%.2f", price);`', '`4.99`'],
            ['`char`', '`%c`', '`printf("%c", grade);`', '`A`'],
          ],
        },
        codeSnippet: {
          label: 'Combining Text and Multiple Variables',
          code: `printf("My age is %d and my grade is %c\\n", myAge, grade);
// Output: My age is 19 and my grade is A`,
        },
        callout: {
          variant: 'important',
          title: 'Important',
          text: 'Format specifiers match variables **from left to right**: the 1st `%` receives the 1st variable after the comma, the 2nd `%` receives the 2nd variable, and their types must match!',
        },
      },
      {
        heading: 'Changing Values & Declaring Multiple Variables',
        paragraphs: [
          'Assigning a new value to an existing variable **overwrites** the old value. You can also copy one variable’s value into another, or declare several variables of the **same type** on one line separated by commas:',
        ],
        codeSnippet: {
          label: 'Updating, Copying & Multi-Declaration',
          code: `int num = 15;
num = 25;             // Overwrites 15 -> num is now 25 (do NOT write 'int' again!)

int other = num;      // Copies 25 into 'other'
int x = 5, y = 6, z = 50; // Declare multiple ints on one line`,
        },
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'Only write the data type (`int`, `float`, `char`) the **first time** you create a variable. Writing `int num = 25;` a second time causes a "redefinition" compiler error!',
        },
      },
      {
        heading: 'Variable Naming Rules (Identifiers)',
        paragraphs: [
          'Every variable needs a clear, unique name (called an **identifier**). Short names like `x` work for quick math, while descriptive names like `minutesPerHour` make real code easy to understand.',
        ],
        table: {
          headers: ['Rule', 'Valid Examples', 'Invalid Examples'],
          rows: [
            ['Letters, digits, and `_` only', '`score1`, `total_sum`', '`my-score`, `total$`'],
            ['Must begin with a letter or `_`', '`age`, `_temp`', '`2ndPlace`, `9lives`'],
            ['No spaces allowed', '`firstName`, `first_name`', '`first name`'],
            ['Case-sensitive', '`count` and `Count` are different', 'Mixing them up accidentally'],
            ['Cannot use C keywords', '`myInt`, `returnVal`', '`int`, `return`, `while`'],
          ],
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Every variable needs a type at creation and a matching `%` specifier inside `printf`.',
      pairs: [
        {
          label: 'Create, Update, and Display',
          pseudocode: `SET count TO 5
SET count TO count + 3
DISPLAY "Total: ", count`,
          cCode: `int count = 5;
count = count + 3;
printf("Total: %d\\n", count);`,
          note: 'Notice `%d` acts as a slot where the value of `count` (`8`) gets inserted.',
        },
      ],
    },
    examples: [
      {
        id: 'var-ex-1',
        title: 'Printing Multiple Variables Together',
        description: 'Match each format specifier in left-to-right order with its variable.',
        code: `#include <stdio.h>

int main() {
    int age = 19;
    float gpa = 3.85;
    char grade = 'A';

    printf("Age: %d, GPA: %.2f, Grade: %c\\n", age, gpa, grade);
    return 0;
}`,
        expectedOutput: 'Age: 19, GPA: 3.85, Grade: A',
      },
      {
        id: 'var-ex-2',
        title: 'Swapping Two Variables',
        description: 'Your classic pseudocode swap using a temporary `int` variable.',
        code: `#include <stdio.h>

int main() {
    int a = 10, b = 25;
    int temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
        expectedOutput: 'a = 25, b = 10',
      },
    ],
    errorCallout: {
      title: 'Passing a Variable Directly to `printf()` Without a Specifier',
      buggyCode: `#include <stdio.h>

int main() {
    int x = 42;
    printf(x);
    return 0;
}`,
      compilerError: `main.c:5:12: error: passing argument 1 of 'printf' makes pointer from integer without a cast`,
      fixExplanation: 'The first argument to `printf` must always be a format string—use `printf("%d\\n", x);`.',
      fixedCode: `#include <stdio.h>

int main() {
    int x = 42;
    printf("%d\\n", x);
    return 0;
}`,
    },
    questions: [
      {
        id: 'var-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `#include <stdio.h>

int main() {
    int x = 4;
    int y = 7;
    x = y;
    y = 10;
    printf("%d %d\\n", x, y);
    return 0;
}`,
        options: ['`7 10`', '`10 10`', '`4 10`', '`7 7`'],
        correctIndex: 0,
        explanation: '`x = y;` copies `7` into `x`. Changing `y` to `10` later does not affect `x`.',
      },
      {
        id: 'var-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why does line 5 cause a compile error?',
        code: `int main() {
    int score = 50;
    int score = 75;
    return 0;
}`,
        options: [
          '`score` is redeclared with `int` a second time; omit `int` when updating (`score = 75;`).',
          '`int` variables cannot be changed.',
          '75 is too big for `int`.',
          'Missing `printf`.',
        ],
        correctIndex: 0,
        explanation: 'Writing `int score` again tries to create a second variable with the same name in the same block.',
      },
      {
        id: 'var-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'What format specifier prints a single `char` variable in `printf()`?',
        placeholder: 'e.g. %...',
        acceptedAnswers: ['%c'],
        explanation: '`%c` prints a single character (`char`), while `%d` prints `int` and `%f` prints `float`.',
      },
    ],
    problems: [
      {
        id: 'var-p1',
        title: 'Pseudocode to C: Rectangle Area',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given `width` and `height` (pre-read for you in starter code), translate the pseudocode to compute `area` and print it.',
        pseudocode: `SET area TO width * height
DISPLAY "Area: ", area`,
        constraints: ['`width` and `height` are positive integers up to 1000.', 'Print `Area: <value>`.'],
        sampleInput: '6 4',
        sampleOutput: 'Area: 24',
        starterCode: `#include <stdio.h>

int main() {
    int width, height;
    scanf("%d %d", &width, &height); // Input read for you (taught in Lesson 20)

    // Declare area, compute it, and print "Area: <value>"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int width, height;
    scanf("%d %d", &width, &height);

    int area = width * height;
    printf("Area: %d\\n", area);
    return 0;
}`,
        hints: [
          'Multiply `width` and `height` and store the result in a new `int` variable `area`.',
          'Use `printf("Area: %d\\n", area);` to print the label and integer together.',
          'Add `int area = width * height;` followed by `printf("Area: %d\\n", area);`.',
        ],
        testCases: [
          { stdin: '6 4\n', expectedStdout: 'Area: 24', description: 'Sample rectangle 6x4' },
          { stdin: '10 15\n', expectedStdout: 'Area: 150', description: 'Rectangle 10x15' },
          { stdin: '1 99\n', expectedStdout: 'Area: 99', hidden: true },
        ],
      },
      {
        id: 'var-p2',
        title: 'Fix the Mismatched Specifiers & Quotes',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'Fix the variable declaration and `printf` format specifiers so the program prints `Rank: 1, Tier: S`.',
        constraints: ['Keep `rank` as `int` and `tier` as `char`.'],
        sampleInput: '(none)',
        sampleOutput: 'Rank: 1, Tier: S',
        starterCode: `#include <stdio.h>

int main() {
    int rank = 1;
    char tier = "S";
    printf("Rank: %c, Tier: %d\\n", rank, tier);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int rank = 1;
    char tier = 'S';
    printf("Rank: %d, Tier: %c\\n", rank, tier);
    return 0;
}`,
        hints: [
          'A single `char` must use single quotes `\'S\'`, not double quotes `"S"`.',
          'Check the order of `%c` and `%d` inside `printf`—they are swapped!',
          'Use `char tier = \'S\';` and `printf("Rank: %d, Tier: %c\\n", rank, tier);`.',
        ],
        testCases: [
          { stdin: '', expectedStdout: 'Rank: 1, Tier: S', description: 'Exact formatted output' },
          { stdin: '', expectedStdout: 'Rank: 1, Tier: S', hidden: true },
        ],
      },
      {
        id: 'var-p3',
        title: 'Swap & Report',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Two integers `a` and `b` are read for you. Swap their values using a temporary variable `temp`, then print `a` and `b` separated by a single space.',
        constraints: ['`-10000 <= a, b <= 10000`.'],
        sampleInput: '3 9',
        sampleOutput: '9 3',
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b); // Provided input

    // Swap a and b, then print "<a_new> <b_new>"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int temp = a;
    a = b;
    b = temp;
    printf("%d %d\\n", a, b);
    return 0;
}`,
        hints: [
          'Save `a` in `temp` before overwriting `a` with `b`.',
          'Declare `int temp = a;`, then `a = b;`, then `b = temp;`.',
          'Print both using `printf("%d %d\\n", a, b);`.',
        ],
        testCases: [
          { stdin: '3 9\n', expectedStdout: '9 3', description: 'Sample swap' },
          { stdin: '-5 12\n', expectedStdout: '12 -5', description: 'Negative number swap' },
          { stdin: '0 0\n', expectedStdout: '0 0', hidden: true },
        ],
      },
    ],
  },

  // 8. C Data Types
  {
    id: 'c-data-types',
    section: 'c-tutorial',
    title: 'C Data Types',
    subtitle: 'Choose between `int`, `float`, `double`, `char`, and `long`, control decimal precision, and inspect `sizeof()`.',
    kind: 'standard',
    keywords: ['data types', 'int', 'float', 'double', 'char', 'sizeof', 'precision', 'ascii'],
    explanations: [
      {
        heading: 'What Are Data Types?',
        paragraphs: [
          'Every variable in C must have a **data type**. A data type tells the compiler two essential things: ==what kind of value the variable can hold== (whole number, decimal, or character) and ==how many bytes of RAM to reserve for it==.',
        ],
        table: {
          headers: ['Data Type', 'Typical Size', 'What It Stores', 'Format Specifier'],
          rows: [
            ['`char`', '1 byte', 'A single character (`\'A\'`, `\'7\'`) or ASCII number', '`%c`'],
            ['`int`', '4 bytes', 'Whole numbers without decimals (~ -2.1B to +2.1B)', '`%d` or `%i`'],
            ['`float`', '4 bytes', 'Decimal numbers (~6–7 accurate digits)', '`%f`'],
            ['`double`', '8 bytes', 'High-precision decimal numbers (~15 accurate digits)', '`%lf` (or `%f` in `printf`)'],
          ],
        },
      },
      {
        heading: '`float` vs `double` — Which Should You Choose?',
        paragraphs: [
          'Both `float` and `double` store decimal numbers, but **`double` has more than twice the precision** (`15` digits vs `6–7` digits). That means fewer rounding mistakes in calculations.',
        ],
        callout: {
          variant: 'note',
          title: 'Best Practice',
          text: 'Prefer **`double`** for decimal calculations in C unless you specifically need to save memory with `float`.',
        },
      },
      {
        heading: 'Controlling Decimal Precision',
        paragraphs: [
          'By default, `printf("%f", 3.5);` prints **six digits** after the decimal point (`3.500000`). Put a dot and a number right before `f` to choose the exact number of decimals:',
        ],
        codeSnippet: {
          label: 'Decimal Precision Control',
          code: `double x = 3.5678;
printf("%f\\n", x);    // 3.567800 (default 6 decimals)
printf("%.1f\\n", x);  // 3.6      (1 decimal, rounded)
printf("%.2f\\n", x);  // 3.57     (2 decimals, rounded)`,
        },
      },
      {
        heading: 'Characters (`char`) & Checking Memory Size (`sizeof`)',
        bullets: [
          '**Characters & ASCII:** Behind the scenes, C stores every `char` as a tiny integer from the **ASCII table** (`\'A\'` is `65`, `\'a\'` is `97`, `\'0\'` is `48`). Printing a `char` with `%c` displays the letter; printing it with `%d` displays its ASCII number!',
          '**The `sizeof` operator:** Want to inspect how many bytes a type or variable actually takes on your computer? Use `sizeof(int)` and print the result with **`%zu`**.',
        ],
        callout: {
          variant: 'important',
          title: 'Important',
          text: 'Never store a decimal like `9.99` inside an `int`! C will silently chop off `.99` and keep only `9`.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode lumps all numbers together; C separates integers from high-precision decimals.',
      pairs: [
        {
          label: 'Formatted Decimal Output',
          pseudocode: `SET pi TO 3.14159265
DISPLAY ROUND(pi, 2)`,
          cCode: `double pi = 3.14159265;
printf("%.2f\\n", pi);`,
          note: '`%.2f` formats a `float` or `double` to exactly two digits after the decimal point.',
        },
      ],
    },
    examples: [
      {
        id: 'dt-ex-1',
        title: 'Controlling Decimal Places',
        description: 'Compare default `%f` (6 decimals) vs `%.1f` and `%.3f`.',
        code: `#include <stdio.h>

int main() {
    double price = 19.9876;
    printf("Default: %f\\n", price);
    printf("2 decimals: %.2f\\n", price);
    printf("1 decimal: %.1f\\n", price);
    return 0;
}`,
        expectedOutput: 'Default: 19.987600\n2 decimals: 19.99\n1 decimal: 20.0',
      },
      {
        id: 'dt-ex-2',
        title: 'Checking Sizes With sizeof()',
        description: 'Use `%zu` to print the byte size of each C data type on your machine.',
        code: `#include <stdio.h>

int main() {
    printf("char: %zu byte\\n", sizeof(char));
    printf("int: %zu bytes\\n", sizeof(int));
    printf("double: %zu bytes\\n", sizeof(double));
    return 0;
}`,
        expectedOutput: 'char: 1 byte\nint: 4 bytes\ndouble: 8 bytes',
      },
    ],
    errorCallout: {
      title: 'Storing a Decimal in an `int` (Silent Truncation)',
      buggyCode: `#include <stdio.h>

int main() {
    int price = 9.99;
    printf("%d\\n", price);
    return 0;
}`,
      compilerError: `(No compile error — prints 9 instead of 9.99!)`,
      fixExplanation: 'An `int` chops off everything after the decimal point; declare `double price = 9.99;` and print with `%.2f`.',
      fixedCode: `#include <stdio.h>

int main() {
    double price = 9.99;
    printf("%.2f\\n", price);
    return 0;
}`,
    },
    questions: [
      {
        id: 'dt-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `printf("%.2f\\n", 7.5);` print?',
        options: ['`7.50`', '`7.5`', '`7.500000`', '`8`'],
        correctIndex: 0,
        explanation: '`%.2f` always shows exactly two digits after the decimal point, padding with trailing zeros.',
      },
      {
        id: 'dt-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What is printed when a `char` is printed with `%d`?',
        code: `char c = 'A';
printf("%c %d\\n", c, c);`,
        options: ['`A 65`', '`A A`', '`65 65`', 'Compiler error'],
        correctIndex: 0,
        explanation: 'In C, `char` stores the ASCII code (`65` for `\'A\'`). `%c` shows the character; `%d` shows its integer code.',
      },
      {
        id: 'dt-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which specifier is used in `printf` to display a decimal rounded to 3 decimal places?',
        placeholder: 'e.g. %...f',
        acceptedAnswers: ['%.3f', '%.3lf'],
        explanation: '`%.3f` formats floating-point values to exactly 3 decimal places.',
      },
    ],
    problems: [
      {
        id: 'dt-p1',
        title: 'Pseudocode to C: Coffee Bill Total',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given `cups` (`int`) and `unitPrice` (`double`), calculate the total cost and print it rounded to 2 decimal places.',
        pseudocode: `SET total TO cups * unitPrice
DISPLAY "$" + FORMAT_2_DECIMALS(total)`,
        constraints: ['`1 <= cups <= 100`', 'Output must look like `$13.50`.'],
        sampleInput: '3 4.50',
        sampleOutput: '$13.50',
        starterCode: `#include <stdio.h>

int main() {
    int cups;
    double unitPrice;
    scanf("%d %lf", &cups, &unitPrice); // Provided input

    // Compute total as double and print "$<total>" with 2 decimals

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int cups;
    double unitPrice;
    scanf("%d %lf", &cups, &unitPrice);

    double total = cups * unitPrice;
    printf("$%.2f\\n", total);
    return 0;
}`,
        hints: [
          'Store `cups * unitPrice` in a `double` variable so decimals are preserved.',
          'Put `$` directly before `%.2f` inside the `printf` format string.',
          'Write `double total = cups * unitPrice;` then `printf("$%.2f\\n", total);`.',
        ],
        testCases: [
          { stdin: '3 4.50\n', expectedStdout: '$13.50', description: '3 cups at $4.50' },
          { stdin: '5 2.75\n', expectedStdout: '$13.75', description: '5 cups at $2.75' },
          { stdin: '1 0.99\n', expectedStdout: '$0.99', hidden: true },
        ],
      },
      {
        id: 'dt-p2',
        title: 'Fix the Truncated Average',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This program tries to print the average of three decimal temperatures to 1 decimal place, but it loses the fractional part. Fix the data type and format specifier.',
        constraints: ['Print to 1 decimal place.'],
        sampleInput: '20.5 21.0 22.4',
        sampleOutput: '21.3',
        starterCode: `#include <stdio.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c); // Provided input

    int avg = (a + b + c) / 3.0;
    printf("%d\\n", avg);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);

    double avg = (a + b + c) / 3.0;
    printf("%.1f\\n", avg);
    return 0;
}`,
        hints: [
          'Storing the result in `int avg` immediately throws away the `.3` decimal.',
          'Change `int avg` to `double avg` and change `%d` to `%.1f`.',
          'Use `double avg = (a + b + c) / 3.0;` and `printf("%.1f\\n", avg);`.',
        ],
        testCases: [
          { stdin: '20.5 21.0 22.4\n', expectedStdout: '21.3', description: 'Sample temperatures' },
          { stdin: '10.0 10.5 11.0\n', expectedStdout: '10.5', description: 'Half-degree average' },
          { stdin: '0.0 1.0 2.0\n', expectedStdout: '1.0', hidden: true },
        ],
      },
      {
        id: 'dt-p3',
        title: 'ASCII Code Inspector',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Given a single character `ch` (read for you), print both the character and its integer ASCII code in the format `<ch> -> <code_number>`.',
        constraints: ['`ch` is any printable non-space ASCII character.'],
        sampleInput: 'A',
        sampleOutput: 'A -> 65',
        starterCode: `#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch); // Provided input

    // Print "<ch> -> <ascii_code>"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);

    printf("%c -> %d\\n", ch, ch);
    return 0;
}`,
        hints: [
          'A `char` variable can be printed both as a character and as an integer.',
          'Use `%c` for the letter and `%d` for its ASCII number.',
          'Write `printf("%c -> %d\\n", ch, ch);`.',
        ],
        testCases: [
          { stdin: 'A\n', expectedStdout: 'A -> 65', description: 'Uppercase A' },
          { stdin: 'a\n', expectedStdout: 'a -> 97', description: 'Lowercase a' },
          { stdin: '0\n', expectedStdout: '0 -> 48', hidden: true },
        ],
      },
    ],
  },

  // 9. C Type Conversion
  {
    id: 'c-type-conversion',
    section: 'c-tutorial',
    title: 'C Type Conversion',
    subtitle: 'Avoid the #1 beginner math trap (`5 / 2 == 2`) with implicit vs explicit type casting `(double)`.',
    kind: 'standard',
    keywords: ['type conversion', 'casting', 'integer division', 'implicit', 'explicit', '(double)', '(float)'],
    explanations: [
      {
        heading: 'What Is Type Conversion?',
        paragraphs: [
          '**Type conversion** means converting a value from one data type to another (for example, turning an `int` into a `double`).',
          'Why does this matter right away? Because of C’s most famous beginner surprise: ==dividing two integers ALWAYS produces an integer and drops the decimal part!==',
        ],
        codeSnippet: {
          label: 'The Integer Division Surprise',
          code: `int a = 5, b = 2;
double wrong = a / b;         // 2.000000 (5 / 2 became 2 FIRST!)
double right = (double)a / b; // 2.500000 (exact decimal division!)`,
        },
      },
      {
        heading: 'Two Kinds of Conversion: Implicit vs Explicit',
        table: {
          headers: ['Kind', 'How It Happens', 'Example'],
          rows: [
            ['**Implicit (Automatic)**', 'C converts types automatically when mixing or assigning.', '`double d = 9;` → `9.0` • `int x = 9.99;` → `9` (loses `.99`!)'],
            ['**Explicit (Type Casting)**', 'You manually put `(type)` in front of a value or variable.', '`double avg = (double)5 / 2;` → `2.5`'],
          ],
        },
      },
      {
        heading: 'How to Cast Properly',
        syntax: {
          label: 'Explicit Type Cast Syntax',
          code: `(targetType)value`,
          notes: [
            'Put `(double)` directly on **at least one number before dividing**: `(double)sum / count`.',
            'Once one side is a `double`, C automatically promotes the other side to `double` too.',
          ],
        },
        callout: {
          variant: 'important',
          title: 'Important Trap',
          text: 'Write **`(double)a / b`**, NOT `(double)(a / b)`! Putting parentheses around `(a / b)` forces integer division to finish first—casting afterward is too late.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Whenever you divide two whole numbers and want decimals in C, cast one operand to `double`.',
      pairs: [
        {
          label: 'Exact Percentage Calculation',
          pseudocode: `SET percent TO (correct / total) * 100`,
          cCode: `double percent = ((double)correct / total) * 100.0;`,
          note: 'Without `(double)`, `7 / 10` becomes `0`, making `percent` equal `0.0`!',
        },
      ],
    },
    examples: [
      {
        id: 'tc-ex-1',
        title: 'Integer Division vs Explicit Cast',
        description: 'See the exact difference between `a / b`, `(double)(a / b)`, and `(double)a / b`.',
        code: `#include <stdio.h>

int main() {
    int a = 7, b = 2;
    printf("int division: %d\\n", a / b);
    printf("cast too late: %.2f\\n", (double)(a / b));
    printf("cast operand: %.2f\\n", (double)a / b);
    return 0;
}`,
        expectedOutput: 'int division: 3\ncast too late: 3.00\ncast operand: 3.50',
      },
      {
        id: 'tc-ex-2',
        title: 'Quiz Score Percentage',
        description: 'Classic real-world case where casting prevents a 0% bug.',
        code: `#include <stdio.h>

int main() {
    int earned = 17, maxScore = 20;
    double pct = (double)earned / maxScore * 100;
    printf("Score: %.1f%%\\n", pct);
    return 0;
}`,
        expectedOutput: 'Score: 85.0%',
      },
    ],
    errorCallout: {
      title: 'Casting After Division Already Happened',
      buggyCode: `#include <stdio.h>

int main() {
    int sum = 5, count = 2;
    double avg = (double)(sum / count);
    printf("%.2f\\n", avg);
    return 0;
}`,
      compilerError: `(Compiles with no error, but prints 2.00 instead of 2.50!)`,
      fixExplanation: 'Cast `sum` BEFORE the `/` runs: `double avg = (double)sum / count;`.',
      fixedCode: `#include <stdio.h>

int main() {
    int sum = 5, count = 2;
    double avg = (double)sum / count;
    printf("%.2f\\n", avg);
    return 0;
}`,
    },
    questions: [
      {
        id: 'tc-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `int a = 9, b = 4;
double r = a / b;
printf("%.2f\\n", r);`,
        options: ['`2.00`', '`2.25`', '`2`', 'Compiler error'],
        correctIndex: 0,
        explanation: '`a / b` performs integer division first (`9 / 4 == 2`), then stores `2.00` in `r`.',
      },
      {
        id: 'tc-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Which expression correctly computes `3.5` from `int x = 7, y = 2;`?',
        options: [
          '`(double)x / y`',
          '`(double)(x / y)`',
          '`x / y`',
          '`(int)x / (int)y`',
        ],
        correctIndex: 0,
        explanation: 'Casting `x` to `double` before dividing promotes `y` to `double` automatically, giving `3.5`.',
      },
      {
        id: 'tc-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Complete the cast so `avg` gets `2.5`: `double avg = ________5 / 2;`',
        placeholder: 'e.g. (double)',
        acceptedAnswers: ['(double)', '(float)'],
        explanation: 'Putting `(double)` or `(float)` directly in front of `5` triggers floating-point division.',
      },
    ],
    problems: [
      {
        id: 'tc-p1',
        title: 'Pseudocode to C: Exact Test Percentage',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given integers `correct` and `total`, calculate the percentage score accurate to 2 decimal places and print `<value>%`.',
        pseudocode: `SET pct TO (correct / total) * 100
DISPLAY FORMAT_2_DECIMALS(pct) + "%"`,
        constraints: ['`0 <= correct <= total <= 1000`, `total > 0`.', 'Use `%%` inside `printf` to print a literal `%`.'],
        sampleInput: '18 25',
        sampleOutput: '72.00%',
        starterCode: `#include <stdio.h>

int main() {
    int correct, total;
    scanf("%d %d", &correct, &total); // Provided input

    // Compute exact percentage and print with 2 decimals + '%'

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int correct, total;
    scanf("%d %d", &correct, &total);

    double pct = ((double)correct / total) * 100.0;
    printf("%.2f%%\\n", pct);
    return 0;
}`,
        hints: [
          'Remember: `correct / total` will be `0` unless you cast before dividing!',
          'Cast `correct` using `(double)correct / total`, multiply by `100.0`, and use `%%` to print `%`.',
          'Write `double pct = ((double)correct / total) * 100.0;` and `printf("%.2f%%\\n", pct);`.',
        ],
        testCases: [
          { stdin: '18 25\n', expectedStdout: '72.00%', description: '18 out of 25' },
          { stdin: '1 3\n', expectedStdout: '33.33%', description: 'Repeating decimal' },
          { stdin: '20 20\n', expectedStdout: '100.00%', hidden: true },
        ],
      },
      {
        id: 'tc-p2',
        title: 'Fix the Celsius-to-Fahrenheit Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'The formula `F = (9 / 5) * C + 32` is broken because `9 / 5` evaluates to `1` in C! Fix the type conversion so it outputs Fahrenheit to 1 decimal place.',
        constraints: ['`-100 <= c <= 200`.'],
        sampleInput: '25',
        sampleOutput: '77.0',
        starterCode: `#include <stdio.h>

int main() {
    int c;
    scanf("%d", &c); // Provided input

    double f = (9 / 5) * c + 32;
    printf("%.1f\\n", f);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int c;
    scanf("%d", &c);

    double f = (9.0 / 5.0) * c + 32.0;
    printf("%.1f\\n", f);
    return 0;
}`,
        hints: [
          'In C, `9 / 5` is integer division (`1`), NOT `1.8`!',
          'Change `9 / 5` to `9.0 / 5.0` (or `(double)9 / 5`).',
          'Use `double f = (9.0 / 5.0) * c + 32.0;` and keep `printf("%.1f\\n", f);`.',
        ],
        testCases: [
          { stdin: '25\n', expectedStdout: '77.0', description: 'Room temp 25C' },
          { stdin: '0\n', expectedStdout: '32.0', description: 'Freezing 0C' },
          { stdin: '37\n', expectedStdout: '98.6', hidden: true },
        ],
      },
      {
        id: 'tc-p3',
        title: 'Whole & Fractional Splitter',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given a positive `double` number `x`, extract its whole integer part using an explicit `(int)` cast and its fractional remainder (`x - whole`), then print both as `<whole> <fraction_2dp>`.',
        constraints: ['`0.0 <= x <= 10000.0`.', 'Format fractional part to 2 decimal places.'],
        sampleInput: '14.75',
        sampleOutput: '14 0.75',
        starterCode: `#include <stdio.h>

int main() {
    double x;
    scanf("%lf", &x); // Provided input

    // Extract whole part with (int) and fractional part

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double x;
    scanf("%lf", &x);

    int whole = (int)x;
    double frac = x - whole;
    printf("%d %.2f\\n", whole, frac);
    return 0;
}`,
        hints: [
          'Casting a positive `double` to `(int)` cleanly drops the decimal portion.',
          'Subtract `whole` from `x` to get the remaining decimal part.',
          '`int whole = (int)x; double frac = x - whole; printf("%d %.2f\\n", whole, frac);`',
        ],
        testCases: [
          { stdin: '14.75\n', expectedStdout: '14 0.75', description: '14.75 split' },
          { stdin: '0.25\n', expectedStdout: '0 0.25', description: 'Less than 1' },
          { stdin: '99.00\n', expectedStdout: '99 0.00', hidden: true },
        ],
      },
    ],
  },

  // 10. C Constants
  {
    id: 'c-constants',
    section: 'c-tutorial',
    title: 'C Constants',
    subtitle: 'Lock read-only values with `const` so accidental edits are caught by the compiler immediately.',
    kind: 'standard',
    keywords: ['constants', 'const', 'read-only', 'immutable', 'uppercase', 'pi'],
    explanations: [
      {
        heading: 'What Is a Constant?',
        paragraphs: [
          'A **constant** is a ==locked, read-only variable whose value can NEVER be changed== after you create it.',
          'Whenever your program uses fixed facts—like `PI = 3.14159`, `MINUTES_PER_HOUR = 60`, or `TAX_RATE = 0.10`—marking them with **`const`** prevents you (or teammates) from accidentally overwriting them later.',
        ],
        syntax: {
          label: 'Constant Syntax',
          code: `const type NAME = value;`,
          notes: [
            'Place the keyword **`const`** right before the data type.',
            'Good practice: write constant names in **`UPPER_SNAKE_CASE`** so anyone reading your code spots them immediately.',
          ],
        },
      },
      {
        heading: 'The Must-Initialize Rule',
        paragraphs: [
          'Unlike normal variables, you **cannot** declare a `const` first and assign it on a later line—==a constant must be given its value at the exact moment it is created==.',
        ],
        codeSnippet: {
          label: 'Right vs Wrong',
          code: `const int DAYS_IN_WEEK = 7; // Correct!

const int MONTHS;           // ERROR!
MONTHS = 12;                // Cannot assign to a const later!`,
        },
        callout: {
          variant: 'remember',
          title: 'Key Rule',
          text: 'You can **read** and calculate with a `const` variable anywhere (`2 * PI * r`), you just cannot assign a new value back into it (`PI = 3.0;` is blocked by GCC).',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Pseudocode `CONSTANT` maps directly to `const <type>`.',
      pairs: [
        {
          label: 'Read-Only Values',
          pseudocode: `CONSTANT PI = 3.14159
SET radius TO 5
DISPLAY PI * radius * radius`,
          cCode: `const double PI = 3.14159;
double radius = 5.0;
printf("%.2f\\n", PI * radius * radius);`,
          note: 'Trying to write `PI = 3.0;` later triggers an immediate compiler error.',
        },
      ],
    },
    examples: [
      {
        id: 'const-ex-1',
        title: 'Circle Circumference With `const double PI`',
        description: 'Using a named constant makes math formulas crystal clear.',
        code: `#include <stdio.h>

int main() {
    const double PI = 3.14159;
    double r = 4.0;
    printf("Circumference: %.2f\\n", 2 * PI * r);
    return 0;
}`,
        expectedOutput: 'Circumference: 25.13',
      },
      {
        id: 'const-ex-2',
        title: 'Seconds in Hours',
        description: 'Avoid mysterious "magic numbers" by naming constants.',
        code: `#include <stdio.h>

int main() {
    const int SECONDS_PER_HOUR = 3600;
    int hours = 3;
    printf("%d hours = %d seconds\\n", hours, hours * SECONDS_PER_HOUR);
    return 0;
}`,
        expectedOutput: '3 hours = 10800 seconds',
      },
    ],
    errorCallout: {
      title: 'Reassigning a `const` Variable',
      buggyCode: `#include <stdio.h>

int main() {
    const int LIMIT = 10;
    LIMIT = 20;
    printf("%d\\n", LIMIT);
    return 0;
}`,
      compilerError: `main.c:5:11: error: assignment of read-only variable 'LIMIT'`,
      fixExplanation: 'Remove the reassignment to `LIMIT`—or remove `const` if the variable is truly meant to change.',
      fixedCode: `#include <stdio.h>

int main() {
    const int LIMIT = 10;
    printf("%d\\n", LIMIT);
    return 0;
}`,
    },
    questions: [
      {
        id: 'const-q1',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Why is this declaration invalid in C?',
        code: `const int MAX_SCORE;
MAX_SCORE = 100;`,
        options: [
          'A `const` variable must be initialized at declaration and cannot be assigned later.',
          '`MAX_SCORE` cannot contain an underscore.',
          '`const` only works with `double`.',
          'Missing `printf`.',
        ],
        correctIndex: 0,
        explanation: 'You must write `const int MAX_SCORE = 100;` on the same declaration line.',
      },
      {
        id: 'const-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `const int BASE = 50;
int bonus = 15;
bonus = bonus + BASE;
printf("%d\\n", bonus);`,
        options: ['`65`', '`50`', 'Compiler error because `BASE` is used in math', '`15`'],
        correctIndex: 0,
        explanation: 'You can **read** a `const` variable anywhere in expressions—you just cannot modify it.',
      },
      {
        id: 'const-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Fill in the keyword that locks a variable as read-only: `_____ double TAX = 0.08;`',
        placeholder: 'Keyword...',
        acceptedAnswers: ['const'],
        explanation: 'The `const` keyword tells the compiler the variable is read-only.',
      },
    ],
    problems: [
      {
        id: 'const-p1',
        title: 'Pseudocode to C: Circle Area With Constant PI',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Declare `const double PI = 3.14159;` and compute the area of a circle with the given radius `r`, printed to 2 decimal places.',
        pseudocode: `CONSTANT PI = 3.14159
SET area TO PI * r * r
DISPLAY FORMAT_2_DECIMALS(area)`,
        constraints: ['Must declare `PI` using `const`.', '`0.0 <= r <= 1000.0`.'],
        sampleInput: '5.0',
        sampleOutput: '78.54',
        starterCode: `#include <stdio.h>

int main() {
    double r;
    scanf("%lf", &r); // Provided input

    // Declare const double PI = 3.14159; and compute area

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double r;
    scanf("%lf", &r);

    const double PI = 3.14159;
    double area = PI * r * r;
    printf("%.2f\\n", area);
    return 0;
}`,
        hints: [
          'Declare `PI` as a `const double` before computing `PI * r * r`.',
          'Format the result to 2 decimal places using `%.2f`.',
          '`const double PI = 3.14159; double area = PI * r * r; printf("%.2f\\n", area);`',
        ],
        testCases: [
          { stdin: '5.0\n', expectedStdout: '78.54', description: 'Radius 5' },
          { stdin: '1.0\n', expectedStdout: '3.14', description: 'Unit circle' },
          { stdin: '10.0\n', expectedStdout: '314.16', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bconst\\b', message: 'Use the `const` keyword to declare `PI`.' },
        ],
      },
      {
        id: 'const-p2',
        title: 'Fix the Read-Only Assignment Bug',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This code tries to modify `const double TAX_RATE` instead of storing the final price in a separate variable. Fix it while keeping `TAX_RATE` as `const`!',
        constraints: ['Keep `TAX_RATE` declared as `const` (`0.10`).', 'Print final price to 2 decimals.'],
        sampleInput: '50.00',
        sampleOutput: '55.00',
        starterCode: `#include <stdio.h>

int main() {
    double subtotal;
    scanf("%lf", &subtotal); // Provided input

    const double TAX_RATE = 0.10;
    TAX_RATE = subtotal + subtotal * TAX_RATE;
    printf("%.2f\\n", TAX_RATE);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    double subtotal;
    scanf("%lf", &subtotal);

    const double TAX_RATE = 0.10;
    double finalPrice = subtotal + subtotal * TAX_RATE;
    printf("%.2f\\n", finalPrice);
    return 0;
}`,
        hints: [
          'You cannot assign a new value to `TAX_RATE` because it is `const`.',
          'Store `subtotal + subtotal * TAX_RATE` in a new `double finalPrice` variable.',
          'Print `finalPrice` with `printf("%.2f\\n", finalPrice);`.',
        ],
        testCases: [
          { stdin: '50.00\n', expectedStdout: '55.00', description: '$50 + 10% tax' },
          { stdin: '120.00\n', expectedStdout: '132.00', description: '$120 + 10% tax' },
          { stdin: '9.99\n', expectedStdout: '10.99', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bconst\\b', message: 'Keep `TAX_RATE` declared with `const`.' },
        ],
      },
    ],
  },

  // 11. C Operators
  {
    id: 'c-operators',
    section: 'c-tutorial',
    title: 'C Operators',
    subtitle: 'Master arithmetic (`+ - * / %`), compound assignment (`+=`), increment (`++`), comparison (`== !=`), and logical (`&& || !`) operators.',
    kind: 'standard',
    keywords: ['operators', 'modulo', 'remainder', 'increment', 'assignment', 'logical', 'comparison', 'precedence'],
    explanations: [
      {
        heading: 'What Are Operators?',
        paragraphs: [
          '**Operators** are special symbols (`+`, `-`, `*`, `==`, `&&`) used to perform math, assign values, compare data, and combine logic on variables and numbers.',
        ],
      },
      {
        heading: '1. Arithmetic & Assignment Operators',
        paragraphs: [
          'Arithmetic operators calculate values; assignment operators store or update a variable quickly:',
        ],
        table: {
          headers: ['Operator', 'Name', 'Example', 'Result / Meaning'],
          rows: [
            ['`+` `-` `*` `/`', 'Add, Subtract, Multiply, Divide', '`10 / 3`', '`3` (integer division!)'],
            ['`%`', '**Modulo (Remainder)**', '`10 % 3`', '`1` (leftover after dividing; ==integers only!==)'],
            ['`++` / `--`', 'Increment / Decrement', '`x++`', 'Adds or subtracts `1`'],
            ['`+=` `-=` `*=` `/=`', 'Compound Assignment', '`x += 5;`', 'Shorthand for `x = x + 5;`'],
          ],
        },
      },
      {
        heading: '2. Comparison & Logical Operators',
        paragraphs: [
          'Comparison and logical operators test conditions and always evaluate to **`1` (true)** or **`0` (false)** in C:',
        ],
        table: {
          headers: ['Category', 'Operators', 'Meaning'],
          rows: [
            ['Comparison', '`==` `!=` `>` `<` `>=` `<=`', 'Equal to (`==`), Not equal (`!=`), Greater/Less than'],
            ['Logical', '`&&` (AND), `||` (OR), `!` (NOT)', 'Combine or flip conditions (never write words `AND`/`OR`)'],
          ],
        },
        callout: {
          variant: 'important',
          title: 'Two Critical C Rules',
          text: '1) **`==` compares; single `=` assigns!** 2) **C has NO exponent operator**—writing `3 ^ 2` does NOT calculate `3²` (it is bitwise XOR!). Multiply `3 * 3` instead.',
        },
      },
      {
        heading: '3. Operator Precedence (Order of Operations)',
        paragraphs: [
          'Just like school math, `*`, `/`, and `%` run **before** `+` and `-`. For example, `2 + 3 * 4` equals `14`, not `20`. ==Whenever you want a specific order, wrap it in parentheses `(2 + 3) * 4`!==',
        ],
      },
    ],
    pseudocodeBridge: {
      intro: 'Notice how pseudocode words (`MOD`, `AND`, `OR`, `NOT`, `≠`) translate to C symbols.',
      pairs: [
        {
          label: 'Modulo & Logical Symbols',
          pseudocode: `SET rem TO n MOD 10
SET isValid TO (x >= 1) AND (x <= 100)
SET isDiff TO (a ≠ b)`,
          cCode: `int rem = n % 10;
int isValid = (x >= 1) && (x <= 100);
int isDiff = (a != b);`,
          note: 'In C, comparisons evaluate to `1` (true) or `0` (false).',
        },
      ],
    },
    examples: [
      {
        id: 'op-ex-1',
        title: 'Division & Modulo Together (Minutes → Hours)',
        description: 'Using `/` and `%` splits total minutes into hours and leftover minutes cleanly.',
        code: `#include <stdio.h>

int main() {
    int totalMins = 135;
    int hours = totalMins / 60;
    int mins = totalMins % 60;
    printf("%dh %dm\\n", hours, mins);
    return 0;
}`,
        expectedOutput: '2h 15m',
      },
      {
        id: 'op-ex-2',
        title: 'Compound Assignment & Increment',
        description: 'Shorthand updates keep counters and totals tidy.',
        code: `#include <stdio.h>

int main() {
    int points = 10;
    points += 5;
    points *= 2;
    points++;
    printf("Points: %d\\n", points);
    return 0;
}`,
        expectedOutput: 'Points: 31',
      },
    ],
    errorCallout: {
      title: 'Using `^` for Exponents (Bitwise XOR Trap!)',
      buggyCode: `#include <stdio.h>

int main() {
    int sq = 3 ^ 2; // Expecting 9, actually bitwise XOR!
    printf("%d\\n", sq);
    return 0;
}`,
      compilerError: `(No compile error — prints 1 instead of 9! In C, ^ is bitwise XOR, NOT power!)`,
      fixExplanation: 'C has no exponent operator—multiply `x * x` directly (or use `pow()` from `<math.h>` later).',
      fixedCode: `#include <stdio.h>

int main() {
    int sq = 3 * 3;
    printf("%d\\n", sq);
    return 0;
}`,
    },
    questions: [
      {
        id: 'op-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does `printf("%d\\n", 17 % 5);` print?',
        options: ['`2`', '`3`', '`3.4`', '`0`'],
        correctIndex: 0,
        explanation: '5 goes into 17 three times (`15`) with a remainder of `2`.',
      },
      {
        id: 'op-q2',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this snippet output?',
        code: `int x = 5;
printf("%d\\n", x > 3 && x < 10);`,
        options: ['`1`', '`true`', '`0`', '`5`'],
        correctIndex: 0,
        explanation: 'Both `5 > 3` and `5 < 10` are true, so `&&` produces `1`.',
      },
      {
        id: 'op-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which C operator checks "not equal to"?',
        placeholder: 'Two symbols...',
        acceptedAnswers: ['!='],
        explanation: '`!=` returns `1` if two values differ and `0` if they are equal.',
      },
      {
        id: 'op-q4',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'Which expression fails to compile in C?',
        options: ['`5.5 % 2.0`', '`10 % 3`', '`5.5 / 2.0`', '`x += 4`'],
        correctIndex: 0,
        explanation: 'The `%` modulo operator only works on integer operands, not floating-point numbers.',
      },
    ],
    problems: [
      {
        id: 'op-p1',
        title: 'Pseudocode to C: Time Converter',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given `totalMinutes`, convert it into hours and remaining minutes and print `<hours>h <minutes>m`.',
        pseudocode: `SET hours TO totalMinutes DIV 60
SET mins TO totalMinutes MOD 60
DISPLAY hours + "h " + mins + "m"`,
        constraints: ['`0 <= totalMinutes <= 100000`.'],
        sampleInput: '145',
        sampleOutput: '2h 25m',
        starterCode: `#include <stdio.h>

int main() {
    int totalMinutes;
    scanf("%d", &totalMinutes); // Provided input

    // Compute hours and mins using / and %

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int totalMinutes;
    scanf("%d", &totalMinutes);

    int hours = totalMinutes / 60;
    int mins = totalMinutes % 60;
    printf("%dh %dm\\n", hours, mins);
    return 0;
}`,
        hints: [
          'Integer division `/` gives whole hours, and `%` gives leftover minutes.',
          'Compute `totalMinutes / 60` and `totalMinutes % 60`.',
          'Print with `printf("%dh %dm\\n", hours, mins);`.',
        ],
        testCases: [
          { stdin: '145\n', expectedStdout: '2h 25m', description: '145 minutes' },
          { stdin: '60\n', expectedStdout: '1h 0m', description: 'Exact hour' },
          { stdin: '45\n', expectedStdout: '0h 45m', hidden: true },
        ],
      },
      {
        id: 'op-p2',
        title: 'Fix Operator Precedence & Square',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'This code tries to compute `(a + b)²` for integers `a` and `b`, but makes two classic C mistakes: missing parentheses and using `^` instead of multiplication. Fix it!',
        constraints: ['`-1000 <= a, b <= 1000`.'],
        sampleInput: '3 4',
        sampleOutput: '49',
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b); // Provided input

    int result = a + b ^ 2;
    printf("%d\\n", result);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int sum = a + b;
    int result = sum * sum;
    printf("%d\\n", result);
    return 0;
}`,
        hints: [
          'In C, `^` is bitwise XOR, NOT exponentiation!',
          'First compute `int sum = a + b;`, then multiply `sum * sum`.',
          'Or write `int result = (a + b) * (a + b);`.',
        ],
        testCases: [
          { stdin: '3 4\n', expectedStdout: '49', description: '(3+4)^2 = 49' },
          { stdin: '-2 5\n', expectedStdout: '9', description: '(-2+5)^2 = 9' },
          { stdin: '0 0\n', expectedStdout: '0', hidden: true },
        ],
      },
      {
        id: 'op-p3',
        title: 'Last Two Digits Extractor',
        category: 'from-scratch',
        difficulty: 'Medium',
        statement: 'Given a positive integer `n` (`n >= 10`), extract its **tens digit** and **ones digit** using `/` and `%`, and print `<tens> <ones>`.',
        constraints: ['`10 <= n <= 999999`.'],
        sampleInput: '482',
        sampleOutput: '8 2',
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Extract tens and ones digits and print "<tens> <ones>"

    return 0;
}`,
        referenceSolution: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    int ones = n % 10;
    int tens = (n / 10) % 10;
    printf("%d %d\\n", tens, ones);
    return 0;
}`,
        hints: [
          'How do you strip off the last digit of any base-10 number? Remainder by `10`!',
          '`n % 10` gives the ones digit; `(n / 10) % 10` shifts right one digit and grabs the tens digit.',
          'Print with `printf("%d %d\\n", tens, ones);`.',
        ],
        testCases: [
          { stdin: '482\n', expectedStdout: '8 2', description: '3-digit number' },
          { stdin: '90\n', expectedStdout: '9 0', description: 'Ends in zero' },
          { stdin: '123456\n', expectedStdout: '5 6', hidden: true },
        ],
      },
    ],
  },

  // 12. C Booleans
  {
    id: 'c-booleans',
    section: 'c-tutorial',
    title: 'C Booleans',
    subtitle: 'Use `bool`, `true`, and `false` via `<stdbool.h>`, and understand how C treats `0` as false and non-zero as true.',
    kind: 'standard',
    keywords: ['booleans', 'bool', 'stdbool.h', 'true', 'false', 'truthy', '0', '1'],
    explanations: [
      {
        heading: 'What Is a Boolean?',
        paragraphs: [
          'In programming, you constantly need a data type that holds only one of **two possible answers**: `YES / NO`, `ON / OFF`, or **`TRUE / FALSE`**. That type is called a **boolean**.',
          'Unlike `int` or `char`, `bool` is not built into classic C automatically—==you must add `#include <stdbool.h>` at the top of your file== to use `bool`, `true`, and `false`.',
        ],
        syntax: {
          label: 'Boolean Syntax',
          code: `#include <stdbool.h>

bool isSunny = true;
bool isRaining = false;`,
          notes: [
            '`true` is stored internally as **`1`**.',
            '`false` is stored internally as **`0`**.',
          ],
        },
      },
      {
        heading: 'Printing Booleans & Comparing Values',
        paragraphs: [
          'Because C stores booleans as `1` and `0`, you print them with **`%d`** (there is no `%b` format specifier). You can also store the result of any comparison directly inside a `bool`:',
        ],
        codeSnippet: {
          label: 'Comparisons Produce Booleans',
          code: `int age = 20;
bool canVote = (age >= 18); // Evaluates to true (1)
printf("%d\\n", canVote);    // Prints: 1`,
        },
        callout: {
          variant: 'remember',
          title: 'Truthiness Rule in C',
          text: 'In C conditions, **`0` is ALWAYS false**, and **every non-zero number** (`1`, `42`, `-5`) is treated as **true**! Also never chain comparisons like `10 < x < 20`—write `(x > 10) && (x < 20)`.',
        },
      },
    ],
    pseudocodeBridge: {
      intro: 'Include `<stdbool.h>` so your pseudocode boolean flags look just as readable in C.',
      pairs: [
        {
          label: 'Boolean Flags',
          pseudocode: `SET isMember TO TRUE
SET canEnter TO isMember AND (age >= 18)
DISPLAY canEnter`,
          cCode: `#include <stdbool.h>

bool isMember = true;
bool canEnter = isMember && (age >= 18);
printf("%d\\n", canEnter);`,
          note: '`printf` displays `1` for `true` and `0` for `false`.',
        },
      ],
    },
    examples: [
      {
        id: 'bool-ex-1',
        title: 'Using `bool`, `true`, and `false`',
        description: 'Notice `<stdbool.h>` at the top and `%d` in `printf`.',
        code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool isLearningC = true;
    bool isOverwhelmed = false;

    printf("Learning C: %d\\n", isLearningC);
    printf("Overwhelmed: %d\\n", isOverwhelmed);
    return 0;
}`,
        expectedOutput: 'Learning C: 1\nOverwhelmed: 0',
      },
      {
        id: 'bool-ex-2',
        title: 'Storing Comparison Results in a `bool`',
        description: 'Evaluate eligibility without even needing an `if` statement yet.',
        code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int age = 20;
    bool canVote = (age >= 18);
    bool isTeen = (age >= 13 && age <= 19);

    printf("Can vote: %d\\n", canVote);
    printf("Is teen: %d\\n", isTeen);
    return 0;
}`,
        expectedOutput: 'Can vote: 1\nIs teen: 0',
      },
    ],
    errorCallout: {
      title: 'Using `bool` Without `#include <stdbool.h>`',
      buggyCode: `#include <stdio.h>

int main() {
    bool ok = true;
    printf("%d\\n", ok);
    return 0;
}`,
      compilerError: `main.c:4:5: error: unknown type name 'bool'
note: 'bool' is defined in header '<stdbool.h>'`,
      fixExplanation: 'Add `#include <stdbool.h>` at the top of your file whenever you use `bool`, `true`, or `false` in C11.',
      fixedCode: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool ok = true;
    printf("%d\\n", ok);
    return 0;
}`,
    },
    questions: [
      {
        id: 'bool-q1',
        kind: 'trace-output',
        inputMode: 'mcq',
        prompt: 'What does this code print?',
        code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool a = (10 == 10);
    bool b = !a;
    printf("%d %d\\n", a, b);
    return 0;
}`,
        options: ['`1 0`', '`true false`', '`10 0`', '`0 1`'],
        correctIndex: 0,
        explanation: '`10 == 10` is `true` (`1`), and `!a` negates it to `false` (`0`). `%d` prints `1 0`.',
      },
      {
        id: 'bool-q2',
        kind: 'spot-bug',
        inputMode: 'mcq',
        prompt: 'What happens if you assign `bool flag = 42;` in C11?',
        options: [
          '`flag` becomes `1` (`true`) because any non-zero value converts to `true`.',
          '`flag` stores `42`.',
          'Compiler error: only 0 and 1 are allowed.',
          '`flag` becomes `0`.',
        ],
        correctIndex: 0,
        explanation: 'Converting any non-zero value to `bool` yields `1` (`true`); only `0` converts to `0` (`false`).',
      },
      {
        id: 'bool-q3',
        kind: 'fill-blank',
        inputMode: 'text',
        prompt: 'Which header unlocks `bool`, `true`, and `false` in C11? `#include <_________>`',
        placeholder: 'Header name...',
        acceptedAnswers: ['stdbool.h'],
        explanation: '`<stdbool.h>` defines the standard `bool`, `true`, and `false` macros in C11.',
      },
    ],
    problems: [
      {
        id: 'bool-p1',
        title: 'Pseudocode to C: Range Validator',
        category: 'pseudocode-to-c',
        difficulty: 'Easy',
        statement: 'Given an integer `score`, set a `bool` named `isValid` to `true` if `score` is between `0` and `100` inclusive, and print it (`1` or `0`).',
        pseudocode: `SET isValid TO (score >= 0) AND (score <= 100)
DISPLAY isValid`,
        constraints: ['Include `<stdbool.h>` and declare `bool isValid`.'],
        sampleInput: '85',
        sampleOutput: '1',
        starterCode: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int score;
    scanf("%d", &score); // Provided input

    // Compute bool isValid and print with %d

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int score;
    scanf("%d", &score);

    bool isValid = (score >= 0) && (score <= 100);
    printf("%d\\n", isValid);
    return 0;
}`,
        hints: [
          'Combine two comparisons with logical AND (`&&`). Never write `0 <= score <= 100` in C!',
          'Write `bool isValid = (score >= 0) && (score <= 100);`.',
          'Print `isValid` using `printf("%d\\n", isValid);`.',
        ],
        testCases: [
          { stdin: '85\n', expectedStdout: '1', description: 'Valid score 85' },
          { stdin: '105\n', expectedStdout: '0', description: 'Above 100' },
          { stdin: '0\n', expectedStdout: '1', description: 'Lower boundary 0' },
          { stdin: '-1\n', expectedStdout: '0', hidden: true },
        ],
        sourceChecks: [
          { pattern: '\\bbool\\b', message: 'Use a `bool` variable from `<stdbool.h>`.' },
        ],
      },
      {
        id: 'bool-p2',
        title: 'Fix the Chained Comparison Trap',
        category: 'fix-or-complete',
        difficulty: 'Easy',
        statement: 'In math and pseudocode you can write `10 < x < 20`, but in C that evaluates `(10 < x) < 20` which is ALWAYS `1` (`0 < 20` or `1 < 20`)! Fix the boolean expression and missing header.',
        constraints: ['Print `1` if `x` is strictly between `10` and `20`, else `0`.'],
        sampleInput: '25',
        sampleOutput: '0',
        starterCode: `#include <stdio.h>

int main() {
    int x;
    scanf("%d", &x); // Provided input

    bool inRange = (10 < x < 20);
    printf("%d\\n", inRange);
    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int x;
    scanf("%d", &x);

    bool inRange = (x > 10) && (x < 20);
    printf("%d\\n", inRange);
    return 0;
}`,
        hints: [
          'First, add `#include <stdbool.h>` so `bool` compiles.',
          'Split `10 < x < 20` into two comparisons joined by `&&`.',
          'Use `bool inRange = (x > 10) && (x < 20);`.',
        ],
        testCases: [
          { stdin: '25\n', expectedStdout: '0', description: '25 is outside (10, 20)' },
          { stdin: '15\n', expectedStdout: '1', description: '15 is strictly inside' },
          { stdin: '10\n', expectedStdout: '0', hidden: true },
        ],
      },
      {
        id: 'bool-p3',
        title: 'Even & Positive Checker',
        category: 'from-scratch',
        difficulty: 'Easy',
        statement: 'Given an integer `n`, print `1` if `n` is both **strictly positive** (`> 0`) AND **even** (`n % 2 == 0`), otherwise print `0` — using a `bool` variable.',
        constraints: ['`-10000 <= n <= 10000`.'],
        sampleInput: '12',
        sampleOutput: '1',
        starterCode: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int n;
    scanf("%d", &n); // Provided input

    // Compute bool ok and print 1 or 0

    return 0;
}`,
        referenceSolution: `#include <stdio.h>
#include <stdbool.h>

int main() {
    int n;
    scanf("%d", &n);

    bool ok = (n > 0) && (n % 2 == 0);
    printf("%d\\n", ok);
    return 0;
}`,
        hints: [
          'You need two conditions to both be true: positive (`n > 0`) and even (`n % 2 == 0`).',
          'Join them with `&&` and store the result in a `bool`.',
          '`bool ok = (n > 0) && (n % 2 == 0); printf("%d\\n", ok);`',
        ],
        testCases: [
          { stdin: '12\n', expectedStdout: '1', description: 'Positive even' },
          { stdin: '-4\n', expectedStdout: '0', description: 'Negative even' },
          { stdin: '7\n', expectedStdout: '0', description: 'Positive odd' },
          { stdin: '0\n', expectedStdout: '0', hidden: true },
        ],
      },
    ],
  },
];
