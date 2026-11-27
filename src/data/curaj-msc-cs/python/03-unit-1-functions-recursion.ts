import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const functionQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Q1",
    title: "Factorial Function",
    question:
      "Write a function factorial that takes an integer as input and returns its factorial.",
    code: String.raw`def factorial(n):
    if n < 0:
        return None
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

num = int(input("Enter a non-negative integer: "))
print("Factorial:", factorial(num))`,
    syntaxReason:
      "`def factorial(n):` binds a function object accepting parameter `n`. `return` passes the computed value back to the caller (printing inside the function would return `None`).",
    logicReason:
      "Initializing `result = 1` handles $0! = 1$ and $1! = 1$ naturally without special branches because `range(2, n + 1)` is empty for $n \\le 1$. Guarding `n < 0` prevents nonsense results for negative inputs.",
    dryRun:
      "`factorial(5)`: `result=1` -> `1*2=2` -> `2*3=6` -> `6*4=24` -> `24*5=120`.",
  },
  {
    qNumber: "Q2",
    title: "Reverse String Function",
    question:
      "Write a function reverse_string that accepts a string and returns the string reversed.",
    code: String.raw`def reverse_string(s):
    rev = ""
    for ch in s:
        rev = ch + rev
    return rev

text = input("Enter string: ")
print("Reversed:", reverse_string(text))`,
    syntaxReason:
      "Builds `rev` inside local scope and returns it via `return rev` so callers can print, compare, or slice it further.",
    logicReason:
      "Prepending `ch + rev` reverses character order in $O(n)$ iterations without relying on `[::-1]` or `reverse()`.",
    dryRun: "`reverse_string('dog')`: `'' -> 'd' -> 'od' -> 'god'`.",
  },
  {
    qNumber: "Q3",
    title: "Fahrenheit to Celsius Converter",
    question:
      "Write a function convert_to_celsius(f) that converts a temperature from Fahrenheit to Celsius.",
    code: String.raw`def convert_to_celsius(f):
    return (f - 32) * 5 / 9

f_temp = float(input("Enter temperature in Fahrenheit: "))
print(f"Celsius: {convert_to_celsius(f_temp):.2f}")`,
    syntaxReason:
      "Parentheses `(f - 32)` override operator precedence because `*` and `/` bind tighter than `-`.",
    logicReason:
      "Implements $C = \\frac{5}{9}(F - 32)$ cleanly as a pure function (no side effects).",
    dryRun: "`convert_to_celsius(98.6)` -> `(66.6) * 5 / 9 = 37.00`.",
  },
  {
    qNumber: "Q4",
    title: "String Length Without len()",
    question:
      "Write a function string_length(s) that returns the length of a string (without using len()).",
    code: String.raw`def string_length(s):
    count = 0
    for _ in s:
        count += 1
    return count

text = input("Enter a string: ")
print("Length:", string_length(text))`,
    syntaxReason:
      "`for _ in s:` iterates directly over the string iterable; `_` is Python's convention for an unused loop variable.",
    logicReason:
      "Counts characters in $O(n)$ time and $O(1)$ space without calling built-in `len()`.",
    dryRun: "`string_length('hi!')` increments `count` 3 times -> returns `3`.",
  },
  {
    qNumber: "Q5",
    title: "Maximum of Three Numbers via main()",
    question:
      "Write a function find_max that accepts three numbers as arguments and returns the largest number among three. Write another function main, in main() function accept three numbers from user and call find_max.",
    code: String.raw`def find_max(a, b, c):
    if a >= b and a >= c:
        return a
    elif b >= a and b >= c:
        return b
    return c

def main():
    x = float(input("First number: "))
    y = float(input("Second number: "))
    z = float(input("Third number: "))
    print("Largest:", find_max(x, y, z))

if __name__ == "__main__":
    main()`,
    syntaxReason:
      '`if __name__ == "__main__":` ensures `main()` runs when executed directly, but stays silent if another script imports `find_max`.',
    logicReason:
      "Separating I/O (`main`) from logic (`find_max`) makes functions unit-testable, and `>=` handles ties safely.",
    dryRun:
      "`find_max(12, 25, 25)` -> `12 >= 25` (`False`) -> `25 >= 12 and 25 >= 25` (`True`) -> returns `25`.",
  },
  {
    qNumber: "Q6",
    title: "Area of Circle",
    question:
      "Write a function area_of_circle(r) that returns the area of a circle given its radius.",
    code: String.raw`import math

def area_of_circle(r):
    return math.pi * r * r

radius = float(input("Enter radius: "))
print(f"Area: {area_of_circle(radius):.2f}")`,
    syntaxReason:
      "`math.pi` supplies full double-precision $\\pi$ (`3.141592653589793`) from Python's standard math library.",
    logicReason:
      "Computing $\\pi r^2$ inside a dedicated function lets callers control rounding (`:.2f`) without truncating intermediate precision.",
    dryRun: "`area_of_circle(7)` -> `math.pi * 49 = 153.94`.",
  },
  {
    qNumber: "Q7",
    title: "Vowel Checker & Counter with main()",
    question:
      "Write a function is_vowel that returns True if a given character is a vowel, and otherwise returns False. Also, write a main() function that accepts a string from the user and counts the number of vowels in that string.",
    code: String.raw`def is_vowel(ch):
    return len(ch) == 1 and ch.lower() in "aeiou"

def main():
    text = input("Enter a string: ")
    count = sum(1 for ch in text if is_vowel(ch))
    print("Vowel count:", count)

if __name__ == "__main__":
    main()`,
    syntaxReason:
      "Predicate function `is_vowel` returns the boolean expression directly without redundant `if ...: return True else: return False`. Generator `sum(1 for ...)` sums `1` per matching vowel.",
    logicReason:
      "`len(ch) == 1` prevents multi-char substrings like `'ae'` from falsely matching `in \"aeiou\"` if `is_vowel` is tested standalone.",
    dryRun:
      "`main()` with `'Exam'` -> `is_vowel('E')` (`True`), `'x'` (`False`), `'a'` (`True`), `'m'` (`False`) -> `2`.",
  },
  {
    qNumber: "Q8",
    title: "First n Fibonacci Terms",
    question:
      "Write a function fibonacci(n) that returns the first n terms of the Fibonacci series.",
    code: String.raw`def fibonacci(n):
    if n <= 0:
        return []
    series = []
    a, b = 0, 1
    for _ in range(n):
        series.append(a)
        a, b = b, a + b
    return series

n = int(input("Enter number of terms: "))
print("Fibonacci series:", fibonacci(n))`,
    syntaxReason:
      "Tuple assignment `a, b = b, a + b` evaluates `b` and `a + b` before rebinding `a` and `b`, eliminating the need for a third temporary variable `temp`.",
    logicReason:
      "Iterative generation runs in $O(n)$ time and avoids the exponential $O(2^n)$ blow-up of naive recursion when generating a whole list of terms.",
    dryRun:
      "`fibonacci(5)`: `(a,b)` goes `(0,1)->(1,1)->(1,2)->(2,3)->(3,5)` -> returns `[0, 1, 1, 2, 3]`.",
  },
  {
    qNumber: "Q9",
    title: "Palindrome Check Function",
    question:
      "Write a function palindrome_check that accepts a string and returns True if it is a palindrome, else False.",
    code: String.raw`def palindrome_check(s):
    s = s.strip().lower()
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

text = input("Enter string: ")
print("Is palindrome?", palindrome_check(text))`,
    syntaxReason:
      "Early `return False` inside `while` immediately exits both loop and function on the first character mismatch.",
    logicReason:
      "Normalizing `.strip().lower()` treats `'Level'` as a palindrome, and two pointers keep auxiliary memory at $O(1)$.",
    dryRun:
      "`palindrome_check('Level')` -> `'level'` -> `(0,4) 'l'=='l'`, `(1,3) 'e'=='e'` -> returns `True`.",
  },
  {
    qNumber: "Q10",
    title: "Prime Checker & Primes 1..100 via main()",
    question:
      "Write a function fun_prime that takes an integer as an argument and returns True if it is a prime number, or False otherwise. Also, write a main() function that displays all prime numbers between 1 and 100.",
    code: String.raw`def fun_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n**0.5) + 1):
        if n % d == 0:
            return False
    return True

def main():
    primes = [x for x in range(1, 101) if fun_prime(x)]
    print("Primes (1-100):", primes)

if __name__ == "__main__":
    main()`,
    syntaxReason:
      "Divisor loop `range(2, int(n**0.5) + 1)` tests trial divisors only up to $\\lfloor \\sqrt{n} \\rfloor$.",
    logicReason:
      "Number theory proof: if $n = a \\times b$ is composite, at least one factor must satisfy $\\le \\sqrt{n}$. Checking only up to $\\sqrt{n}$ improves time complexity per check from $O(n)$ to $O(\\sqrt{n})$. Guarding `n < 2` excludes `0`, `1`, and negatives.",
    dryRun:
      "`fun_prime(29)` checks `d = 2, 3, 4, 5` (`int(5.38)+1 = 6`): none divide `29` -> returns `True`.",
  },
  {
    qNumber: "Q11",
    title: "Sum of Cubes of List Elements",
    question:
      "Write a function in Python to find the sum of the cubes of elements in a list. The list is passed as an argument to the function, and the function must return the sum. Also, write a main() function that invokes the above function.",
    code: String.raw`def sum_of_cubes(nums):
    return sum(x**3 for x in nums)

def main():
    nums = list(map(int, input("Enter integers: ").split()))
    print("Sum of cubes:", sum_of_cubes(nums))

if __name__ == "__main__":
    main()`,
    syntaxReason:
      "Exponentiation `x**3` raises each item to power 3 inside a memory-efficient generator expression passed to `sum()`.",
    logicReason:
      "Passes `nums` by argument and returns the aggregate sum without mutating the caller's list.",
    dryRun: "`sum_of_cubes([1, 2, 3])` -> `1 + 8 + 27 = 36`.",
  },
  {
    qNumber: "Q12",
    title: "Sum Scores Ending with Zero (zero_ending)",
    question: String.raw`Write a function zero_ending(scores) to add all values in the list of scores that end with zero and display the sum.
Example:
Input: [200, 456, 300, 100, 234, 678]
Output: 600`,
    code: String.raw`def zero_ending(scores):
    total = sum(s for s in scores if s % 10 == 0)
    print("Sum of scores ending with 0:", total)

scores = [200, 456, 300, 100, 234, 678]
zero_ending(scores)`,
    syntaxReason:
      "Modulo `10` (`s % 10 == 0`) tests the base-10 least significant digit in constant $O(1)$ arithmetic time.",
    logicReason:
      "Avoids casting integers to strings (`str(s)[-1] == '0'`) and handles `0` cleanly (`0 % 10 == 0`).",
    dryRun:
      "Matches `200`, `300`, `100` (`456%10=6`, `234%10=4`, `678%10=8`) -> `200 + 300 + 100 = 600`.",
  },
  {
    qNumber: "Q13",
    title: "Display Places Longer Than 5 Characters (count_now)",
    question: String.raw`Write a function count_now(places) to display those place names from a list which have more than 5 characters.
Example:
Input: ["DELHI", "LONDON", "PARIS", "NEW YORK", "DUBAI"]
Output:
LONDON
NEW YORK`,
    code: String.raw`def count_now(places):
    for place in places:
        if len(place) > 5:
            print(place)

places = ["DELHI", "LONDON", "PARIS", "NEW YORK", "DUBAI"]
count_now(places)`,
    syntaxReason:
      "Strict inequality `len(place) > 5` checks character count including spaces.",
    logicReason:
      "Notice the distinction: `'more than 5'` means `> 5` (so 5-letter `'DELHI'`, `'PARIS'`, `'DUBAI'` are excluded, while `'LONDON'` (`6`) and `'NEW YORK'` (`8`) match).",
    dryRun:
      "`DELHI(5)`, `LONDON(6 -> print)`, `PARIS(5)`, `NEW YORK(8 -> print)`, `DUBAI(5)`.",
  },
  {
    qNumber: "Q14",
    title: "Binary Search on Descending List",
    question:
      "For a given list of values in descending order, write a function to search for a value using the Binary Search method. The function should return the position of the value, or -1 if the value is not present.",
    code: String.raw`def binary_search_desc(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            high = mid - 1  # Larger values lie to the LEFT in descending order
        else:
            low = mid + 1   # Smaller values lie to the RIGHT in descending order
    return -1

data = [90, 75, 60, 45, 30, 15, 5]
key = int(input("Enter value to search: "))
print("Position:", binary_search_desc(data, key))`,
    syntaxReason:
      "Integer floor division `// 2` computes `mid`; returns the matching index immediately or `-1` once `low > high`.",
    logicReason:
      "CRITICAL EXAM TRAP: standard Binary Search assumes ascending order. Here the list is **descending**, so elements strictly larger than `arr[mid]` lie to the **LEFT** (`high = mid - 1`) and smaller elements lie to the **RIGHT** (`low = mid + 1`). Runs in $O(\\log n)$ time and $O(1)$ space.",
    dryRun:
      "Search `75` in `[90, 75, 60, 45, 30, 15, 5]`: `low=0, high=6 -> mid=3 (45 < 75)` -> move LEFT `high = 2` -> `mid=1 (75 == 75)` -> returns `1`.",
  },
  {
    qNumber: "Q15",
    title: "Count Words in a Sentence",
    question:
      "Write a function count_words(sentence) that returns the number of words in a given sentence.",
    code: String.raw`def count_words(sentence):
    return len(sentence.split())

text = input("Enter a sentence: ")
print("Word count:", count_words(text))`,
    syntaxReason:
      "`sentence.split()` with no separator splits on arbitrary consecutive whitespace (spaces, tabs, newlines) and strips leading/trailing blanks.",
    logicReason:
      "`sentence.split(\" \")` would return `['']` (length 1) on an empty string and extra empty tokens on double spaces; `.split()` returns `[]` (length 0) safely.",
    dryRun:
      "`count_words('  Python   lab exam ')` -> `['Python', 'lab', 'exam']` -> `3`.",
  },
  {
    qNumber: "Q16",
    title: "Sum of Positive Numbers in List",
    question:
      "Given a list of numbers, create a function to find the sum of all positive numbers.",
    code: String.raw`def sum_positive(nums):
    return sum(x for x in nums if x > 0)

nums = list(map(float, input("Enter numbers: ").split()))
print("Sum of positive numbers:", sum_positive(nums))`,
    syntaxReason:
      "Generator expression filters `if x > 0` lazily inside `sum(...)` without building an intermediate list.",
    logicReason:
      "Strict `x > 0` excludes negative values and `0` while returning `0` cleanly when no positive numbers exist.",
    dryRun: "`sum_positive([-5, 0, 3.5, 2.5, -1])` -> `3.5 + 2.5 = 6.0`.",
  },
  {
    qNumber: "Q17",
    title: "Recursive Factorial",
    question:
      "Implement a function that returns the factorial of a given number using recursion.",
    code: String.raw`def fact_recursive(n):
    if n < 0:
        return None
    if n <= 1:
        return 1
    return n * fact_recursive(n - 1)

num = int(input("Enter integer: "))
print("Factorial:", fact_recursive(num))`,
    syntaxReason:
      "Base case `if n <= 1: return 1` terminates call-stack growth; recursive step solves subproblem `n - 1` and multiplies by `n` on stack unwind.",
    logicReason:
      "Directly encodes $n! = n \\times (n-1)!$ with $O(n)$ time and $O(n)$ call-stack space (up to Python's default recursion limit ~1000).",
    dryRun:
      "`fact(4)` -> `4 * fact(3)` -> `4 * 3 * fact(2)` -> `4 * 3 * 2 * 1 = 24`.",
  },
  {
    qNumber: "Q18",
    title: "Recursive Sum of Digits",
    question:
      "Write a recursive function to calculate the sum of the digits of a given positive integer.",
    code: String.raw`def sum_of_digits(n):
    if n == 0:
        return 0
    return (n % 10) + sum_of_digits(n // 10)

num = int(input("Enter a positive integer: "))
print("Sum of digits:", sum_of_digits(abs(num)))`,
    syntaxReason:
      "Base case `if n == 0: return 0` stops recursion; `% 10` extracts the units digit and `// 10` truncates the remaining digits.",
    logicReason:
      "Models the digit-sum recurrence $S(n) = (n \\bmod 10) + S(\\lfloor n/10 \\rfloor)$ with depth equal to the number of digits $O(\\log_{10} n)$.",
    dryRun:
      "`sum_of_digits(472)` -> `2 + sum_of_digits(47)` -> `2 + 7 + sum_of_digits(4)` -> `2 + 7 + 4 + 0 = 13`.",
  },
  {
    qNumber: "Q19",
    title: "Modify Global Variable Inside Function",
    question:
      "Write a program where a function modifies a global variable using the global keyword.",
    code: String.raw`counter = 0

def increment():
    global counter
    counter += 1

print("Before:", counter)
increment()
increment()
print("After:", counter)`,
    syntaxReason:
      "`global counter` instructs the bytecode compiler that `counter` inside `increment()` refers to the module-level binding rather than creating a new local variable.",
    logicReason:
      "Under Python's LEGB scope rules, any assignment (`counter += 1`) marks `counter` as local to the function; reading it before local initialization without `global` triggers `UnboundLocalError`.",
    dryRun:
      "Starts `0` -> 1st `increment()` updates global `counter` to `1` -> 2nd `increment()` updates global `counter` to `2`.",
  },
  {
    qNumber: "Q20",
    title: "Recursive Fibonacci Sequence",
    question:
      "Write a recursive function to generate the first n terms of the Fibonacci sequence.",
    code: String.raw`def fib(k):
    if k <= 1:
        return k
    return fib(k - 1) + fib(k - 2)

n = int(input("Enter number of terms: "))
series = [fib(i) for i in range(n)]
print("Fibonacci sequence:", series)`,
    syntaxReason:
      "Two base cases combined in `if k <= 1: return k` (`fib(0)=0`, `fib(1)=1`), driven across `range(n)` via list comprehension.",
    logicReason:
      "Directly expresses the recurrence $F(k) = F(k-1) + F(k-2)$ with $O(k)$ call-stack depth (note: for large `n > 35`, memoization `@functools.lru_cache` or iteration avoids recomputing subtrees).",
    dryRun:
      "`fib(4) = fib(3) + fib(2) = (fib(2)+fib(1)) + (fib(1)+fib(0)) = (1+1) + (1+0) = 3`.",
  },
];

export const pythonUnit1FunctionsModule: LearningModule = {
  id: "unit-1-functions-recursion",
  title: "Unit 1C: Functions, Binary Search & Recursion (20 Q&A)",
  description:
    "All 20 questions from File 04 covering user-defined functions, main() modular design, list-processing helpers (zero_ending, count_now), descending Binary Search, global scope, and recursive Factorial, Digit Sum, and Fibonacci.",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "Python Functions",
    "Recursion",
    "Binary Search",
    "Global Keyword",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Unit 1C: Functions & Recursion

> **Coverage**: Lab Sheet **04** (Q1–Q20) — **20 Complete Programs**  
> Remember to always place the **base case first** in recursion and watch out for **descending Binary Search (Q14)**.`,
    [
      {
        heading: "File 04 — Functions, Scope & Recursion (Q1–Q20)",
        intro: `**Core Theory Primer — Functions, LEGB Scope, Recursion & Binary Search:**
1. **Parameters & \`return\`:** Functions encapsulate reusable logic. Returning values (instead of just \`print()\`) keeps computation decoupled from I/O (tested via \`main()\` in Q5, Q7, Q10, Q11). Without \`return\`, a function returns \`None\`.
2. **LEGB Scope Rule:** Python resolves names in order: **Local -> Enclosing -> Global -> Built-in**. Assigning \`x = ...\` inside a function creates a local variable unless \`global x\` is declared first (otherwise \`x += 1\` raises \`UnboundLocalError\`).
3. **Recursion & Call Stack:** Every recursive function needs a **Base Case** (stopping condition checked first) and a **Recursive Step** moving strictly toward that base case. Each call pushes an activation frame onto the call stack ($O(\\text{depth})$ space).
4. **Binary Search Direction:** Standard Binary Search assumes ascending order; for **descending order (Q14)**, larger items sit to the LEFT, so \`arr[mid] < target\` moves \`high = mid - 1\`.`,
        questions: functionQuestions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u1c-q1",
      question:
        "In Q14 (Binary Search on a DESCENDING list), if `arr[mid] < target`, how must `low` or `high` be updated?",
      options: [
        "`low = mid + 1`",
        "`high = mid - 1`",
        "`low = mid`",
        "Return `-1` immediately",
      ],
      correctAnswer: 1,
      explanation:
        "In a descending array, larger values appear to the LEFT of `mid`. So if `arr[mid] < target`, you discard the right half by setting `high = mid - 1`.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Descending Binary Search",
    },
    {
      id: "py-u1c-q2",
      question:
        "What error occurs in Q19 if you execute `counter += 1` inside a function without `global counter`?",
      options: ["NameError", "TypeError", "UnboundLocalError", "SyntaxError"],
      correctAnswer: 2,
      explanation:
        "Assigning to `counter` inside the function makes Python treat `counter` as a local variable, so reading it before local assignment raises `UnboundLocalError`.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Global Scope",
    },
  ],
};
