import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const stringQuestions: PythonLabQuestion[] = [
  {
    qNumber: "String Q1",
    title: "Swap First and Last Characters",
    question:
      "Write a Python program that takes a string input from the user, then generates and displays a new string with its first and last characters swapped.",
    code: String.raw`s = input("Enter a string: ")

if len(s) <= 1:
    result = s
else:
    result = s[-1] + s[1:-1] + s[0]

print("Swapped string:", result)`,
    syntaxReason:
      "Strings are immutable, so slicing `s[-1] + s[1:-1] + s[0]` builds a new string; `len(s) <= 1` guards empty/1-char inputs.",
    logicReason:
      'Without the `len(s) <= 1` check, a 1-character string like `"a"` would become `"aa"`, and `""` would raise `IndexError`.',
  },
  {
    qNumber: "String Q2",
    title: "Reverse String Without Slicing ([::-1])",
    question:
      "Accept a string from the user and display the string in reverse order without using slicing ([::-1]).",
    code: String.raw`s = input("Enter a string: ")
rev = ""

for ch in s:
    rev = ch + rev

print("Reversed string:", rev)`,
    syntaxReason:
      "Iterates character-by-character over `s` using `for ch in s:` and prepends `ch` before `rev` (`ch + rev`).",
    logicReason:
      "Because each new character is placed at the front of `rev`, the first character ends up at the back and the last character ends up at the front—reversing the string without `[::-1]` or `reverse()`.",
    dryRun:
      "Input `'cat'`: step 1 `rev='c'` -> step 2 `rev='a'+'c'='ac'` -> step 3 `rev='t'+'ac'='tac'`.",
  },
  {
    qNumber: "String Q3",
    title: "Print Name Initials",
    question:
      "Write a program that asks the user to input his name and print its initials. For example, if the user enters Rahul Kumar Sharma the program should display R. K. S.",
    code: String.raw`name = input("Enter full name: ").strip()
words = name.split()

initials = " ".join(w[0].upper() + "." for w in words)
print("Initials:", initials)`,
    syntaxReason:
      '`.split()` splits on any whitespace into a list of words; `.join()` combines formatted `w[0].upper() + "."` tokens.',
    logicReason:
      "Using `.split()` with no arguments automatically ignores extra spaces between words instead of breaking on double spaces.",
  },
  {
    qNumber: "String Q4",
    title: "Palindrome Check Without reverse()",
    question:
      "Write a program that determines whether the string is a palindrome. Do not use reverse() method.",
    code: String.raw`s = input("Enter a string: ").strip().lower()
left, right = 0, len(s) - 1
is_pal = True

while left < right:
    if s[left] != s[right]:
        is_pal = False
        break
    left += 1
    right -= 1

print("Palindrome" if is_pal else "Not a Palindrome")`,
    syntaxReason:
      "Two-pointer `while left < right:` compares symmetric characters in-place (`s[left] != s[right]`) and exits immediately via `break` on mismatch.",
    logicReason:
      "Avoids both `reverse()` and `[::-1]` while running in $O(n)$ time and $O(1)$ auxiliary memory (no extra reversed string copy allocated).",
    dryRun:
      "Input `'madam'`: `(0,4) 'm'=='m'` -> `(1,3) 'a'=='a'` -> `left=2 == right=2` loop ends -> `Palindrome`.",
  },
  {
    qNumber: "String Q5",
    title: "Password Validator",
    question: String.raw`Write a program in python that accepts a string to setup a passwords. Your entered password must meet the following requirements:
a. The password must be at least eight characters long.
b. It must contain at least one uppercase letter.
c. It must contain at least one lowercase letter.
d. It must contain at least one numeric digit.`,
    code: String.raw`pwd = input("Enter password: ")

has_len = len(pwd) >= 8
has_upper = any(c.isupper() for c in pwd)
has_lower = any(c.islower() for c in pwd)
has_digit = any(c.isdigit() for c in pwd)

if has_len and has_upper and has_lower and has_digit:
    print("Valid Password")
else:
    print("Invalid Password")`,
    syntaxReason:
      "`any(cond for c in pwd)` short-circuits to `True` as soon as one character satisfies `.isupper()`, `.islower()`, or `.isdigit()`.",
    logicReason:
      "Separating all four boolean flags makes it trivial to print specific missing rules if an examiner asks why a password failed.",
  },
  {
    qNumber: "String Q6",
    title: "Count Vowels in a String",
    question:
      "Write a program that accepts a string from user and counts and displays the number of vowels in that string.",
    code: String.raw`s = input("Enter a string: ")
count = 0

for ch in s.lower():
    if ch in "aeiou":
        count += 1

print("Number of vowels:", count)`,
    syntaxReason:
      '`.lower()` normalizes uppercase vowels (`A, E, I, O, U`) before checking `ch in "aeiou"`.',
    logicReason:
      "Accumulating `count += 1` inside a single pass runs in $O(n)$ time and $O(1)$ extra space.",
  },
  {
    qNumber: "String Q7",
    title: "Replace Spaces with Hyphen (-)",
    question:
      "Accept a string from the user and replace all spaces with a hyphen (-).",
    code: String.raw`s = input("Enter a string: ")
print("Modified string:", s.replace(" ", "-"))`,
    syntaxReason:
      '`str.replace(" ", "-")` returns a new string with every space replaced by `-`.',
    logicReason:
      "Because Python strings are immutable, `s.replace(...)` does not modify `s` in-place; print or assign its return value.",
  },
];

const listQuestions: PythonLabQuestion[] = [
  {
    qNumber: "List Q1",
    title: "Read n Numbers into a List",
    question:
      "Write a Python program to accept n numbers from the user, store them in a list, and display the list.",
    code: String.raw`n = int(input("How many numbers? "))
nums = []

for i in range(n):
    val = int(input(f"Enter number {i + 1}: "))
    nums.append(val)

print("List:", nums)`,
    syntaxReason:
      "Initializes an empty list `[]` and grows it dynamically via `.append(val)` inside `range(n)`.",
    logicReason:
      "Looping `n` times guarantees exactly `n` inputs regardless of how the user enters them.",
  },
  {
    qNumber: "List Q2",
    title: "Largest Number Without max()",
    question:
      "Find and display the largest number of a list without using built-in function max(). Your program should ask the user to input values in list from keyboard.",
    code: String.raw`n = int(input("Enter count: "))
nums = [int(input(f"Element {i + 1}: ")) for i in range(n)]

if not nums:
    print("List is empty")
else:
    largest = nums[0]
    for x in nums[1:]:
        if x > largest:
            largest = x
    print("Largest element:", largest)`,
    syntaxReason:
      "List comprehension reads inputs cleanly; `nums[1:]` skips comparing `nums[0]` against itself.",
    logicReason:
      "Always initialize `largest = nums[0]` instead of `0`! Initializing to `0` fails if all list elements are negative.",
  },
  {
    qNumber: "List Q3",
    title: "Sum and Average of List Elements",
    question:
      "Write a program to calculate the sum and average of all elements in a list.",
    code: String.raw`nums = list(map(float, input("Enter numbers separated by space: ").split()))

if not nums:
    print("Empty list")
else:
    total = 0.0
    for x in nums:
        total += x
    avg = total / len(nums)
    print(f"Sum: {total}, Average: {avg:.2f}")`,
    syntaxReason:
      "`map(float, ...split())` converts space-separated inputs into a list of floats; `len(nums)` gets element count.",
    logicReason:
      "Guarding `if not nums:` avoids `ZeroDivisionError` when computing `total / len(nums)`.",
  },
  {
    qNumber: "List Q4",
    title: "Remove Duplicate Elements from List",
    question:
      "Write a Python program to remove duplicate elements from a list.",
    code: String.raw`nums = list(map(int, input("Enter integers: ").split()))
unique = []

for x in nums:
    if x not in unique:
        unique.append(x)

print("Without duplicates:", unique)`,
    syntaxReason:
      "`x not in unique` checks whether `x` was already seen before appending.",
    logicReason:
      "Unlike `list(set(nums))`, appending into `unique` preserves the original insertion order.",
  },
  {
    qNumber: "List Q5",
    title: "Common Elements of Two Lists",
    question:
      "Write a program that accepts two lists and creates a third list containing only common elements.",
    code: String.raw`list1 = input("Enter first list elements: ").split()
list2 = input("Enter second list elements: ").split()
common = []

for x in list1:
    if x in list2 and x not in common:
        common.append(x)

print("Common elements:", common)`,
    syntaxReason:
      "Combines membership checks `x in list2` and `x not in common`.",
    logicReason:
      "The `x not in common` guard prevents duplicate occurrences in `list1` from appearing twice in `common`.",
  },
  {
    qNumber: "List Q6",
    title: "Sort List Ascending Without sort()",
    question:
      "Accept a list of integers and sort it in ascending order without using the built-in sort() method.",
    code: String.raw`nums = list(map(int, input("Enter integers: ").split()))
n = len(nums)

for i in range(n - 1):
    swapped = False
    for j in range(n - i - 1):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
            swapped = True
    if not swapped:
        break

print("Sorted list:", nums)`,
    syntaxReason:
      "`tuple` swapping `nums[j], nums[j + 1] = nums[j + 1], nums[j]` evaluates the right-hand side as a tuple first, then unpacks into the left-hand side—swapping in-place without a temporary variable.",
    logicReason:
      "Bubble Sort pushes the largest unsorted value to the right end in each pass. The `swapped` flag detects an already-sorted list on pass 1 and exits early in $O(n)$ time instead of wasting $O(n^2)$ passes.",
    dryRun:
      "Input `[5, 1, 4]`: Pass 1 swaps `(5,1)->[1,5,4]`, `(5,4)->[1,4,5]` (`swapped=True`). Pass 2 makes 0 swaps (`swapped=False`) -> breaks early!",
  },
  {
    qNumber: "List Q7",
    title: "Stack Implementation Using List",
    question:
      "Write a Python program to implement a stack using a list with push, pop, and display operations.",
    code: String.raw`stack = []

while True:
    print("\n1. Push  2. Pop  3. Display  4. Exit")
    choice = input("Choice: ").strip()

    if choice == "1":
        val = input("Enter value to push: ")
        stack.append(val)
    elif choice == "2":
        if not stack:
            print("Stack Underflow (empty)")
        else:
            print("Popped:", stack.pop())
    elif choice == "3":
        print("Stack (bottom -> top):", stack)
    elif choice == "4":
        break
    else:
        print("Invalid choice")`,
    syntaxReason:
      "`list.append()` pushes to the top (end) and `list.pop()` pops from the top in $O(1)$ amortized time.",
    logicReason:
      "Always check `if not stack:` before `.pop()` to prevent `IndexError: pop from empty list` (Stack Underflow).",
  },
  {
    qNumber: "List Q8",
    title: "Addition of Two n x m Matrices",
    question: "Write a program to add two matrices of size n x m.",
    code: String.raw`n = int(input("Rows (n): "))
m = int(input("Cols (m): "))

print("Enter Matrix A rows:")
A = [list(map(int, input().split())) for _ in range(n)]
print("Enter Matrix B rows:")
B = [list(map(int, input().split())) for _ in range(n)]

C = [[A[i][j] + B[i][j] for j in range(m)] for i in range(n)]
print("Sum Matrix:")
for row in C:
    print(row)`,
    syntaxReason:
      "Nested list comprehension creates a 2D `n x m` list `C` indexed as `C[i][j]`.",
    logicReason:
      "Matrix addition adds corresponding positions `(i, j)` cleanly without mutating `A` or `B`.",
  },
];

const tupleQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Tuples Q1",
    title: "Sum and Average of Tuple Elements",
    question:
      "Write a program to calculate the sum and average of all elements in a tuple.",
    code: String.raw`t = tuple(map(float, input("Enter numbers: ").split()))

if not t:
    print("Empty tuple")
else:
    total = sum(t)
    print(f"Sum: {total}, Average: {total / len(t):.2f}")`,
    syntaxReason:
      "`tuple(map(float, ...))` creates a tuple directly; `sum(t)` and `len(t)` work on tuples just like lists.",
    logicReason:
      "Checking `if not t:` prevents division by zero on an empty tuple.",
  },
  {
    qNumber: "Tuples Q2",
    title: "Remove Duplicate Elements from Tuple",
    question:
      "Write a Python program to remove duplicate elements from a tuple.",
    code: String.raw`t = tuple(input("Enter elements: ").split())
unique = ()

for item in t:
    if item not in unique:
        unique += (item,)

print("Tuple without duplicates:", unique)`,
    syntaxReason:
      "Single-element tuple requires a trailing comma `(item,)` — without the comma, `(item)` is just parentheses!",
    logicReason:
      "Concatenating `unique += (item,)` preserves order while respecting tuple immutability.",
  },
  {
    qNumber: "Tuples Q3",
    title: "Count Occurrences of Each Element in Tuple",
    question: "Write a program to count how many times each element appears.",
    code: String.raw`t = tuple(input("Enter elements: ").split())
seen = []

for item in t:
    if item not in seen:
        seen.append(item)
        print(f"{item}: {t.count(item)} time(s)")`,
    syntaxReason:
      "`t.count(item)` counts all occurrences of `item` inside tuple `t`.",
    logicReason:
      "Tracking `seen` prevents printing the frequency of repeated elements multiple times.",
  },
  {
    qNumber: "Tuples Q4",
    title: "Longest and Shortest String in Tuple",
    question:
      "Write a program to accept a tuple of strings and display the longest and shortest string.",
    code: String.raw`words = tuple(input("Enter words separated by space: ").split())

if not words:
    print("Empty tuple")
else:
    longest = min_word = words[0]
    for w in words[1:]:
        if len(w) > len(longest):
            longest = w
        if len(w) < len(min_word):
            min_word = w
    print("Longest:", longest, "| Shortest:", min_word)`,
    syntaxReason:
      "Compares `len(w)` across tuple elements (`max(words, key=len)` is the built-in alternative).",
    logicReason:
      "Initializing both `longest` and `min_word` to `words[0]` guarantees valid baselines for single-word tuples.",
  },
  {
    qNumber: "Tuples Q5",
    title: "Stack-Like Operations Using Tuples",
    question:
      "Write a Python program to implement stack-like operations (push, pop, display) using tuples. (Hint: Since tuples are immutable, create a new tuple after each operation).",
    code: String.raw`stack = ()

while True:
    print("\n1. Push  2. Pop  3. Display  4. Exit")
    ch = input("Choice: ").strip()

    if ch == "1":
        val = input("Enter value: ")
        stack = stack + (val,)
    elif ch == "2":
        if not stack:
            print("Stack is empty")
        else:
            print("Popped:", stack[-1])
            stack = stack[:-1]
    elif ch == "3":
        print("Tuple stack:", stack)
    elif ch == "4":
        break
    else:
        print("Invalid choice")`,
    syntaxReason:
      "Push uses `stack + (val,)` where the trailing comma creates a 1-tuple `(val,)`; pop reads `stack[-1]` and slices `stack[:-1]` (all items except the last).",
    logicReason:
      "Since Python tuples are immutable (no `.append()` or `.pop()`), every push/pop creates a fresh tuple and rebinds `stack` to it in $O(n)$ time.",
    dryRun:
      "Start `()` -> Push `'A'`: `('A',)` -> Push `'B'`: `('A', 'B')` -> Pop: prints `'B'`, `stack = ('A',)`.",
  },
  {
    qNumber: "Tuples Q6",
    title: "Function Returning Max and Min of Tuple",
    question:
      "Write a function that accepts a tuple of integers and returns the maximum and minimum values.",
    code: String.raw`def tuple_min_max(t):
    if not t:
        return None, None
    return max(t), min(t)

nums = tuple(map(int, input("Enter integers: ").split()))
hi, lo = tuple_min_max(nums)
print(f"Max: {hi}, Min: {lo}")`,
    syntaxReason:
      "`return max(t), min(t)` packs two values into a tuple and `hi, lo = ...` unpacks them.",
    logicReason:
      "Returning `(None, None)` when `t` is empty prevents `ValueError: max() iterable argument is empty`.",
  },
  {
    qNumber: "Tuples Q7",
    title: "Merge Two Tuples Without Duplicates",
    question:
      "Write a function that accepts two tuples and returns a merged tuple (without duplicates).",
    code: String.raw`def merge_unique(t1, t2):
    merged = ()
    for item in t1 + t2:
        if item not in merged:
            merged += (item,)
    return merged

a = tuple(input("Tuple 1: ").split())
b = tuple(input("Tuple 2: ").split())
print("Merged:", merge_unique(a, b))`,
    syntaxReason:
      "`t1 + t2` concatenates both tuples before deduplicating into `merged`.",
    logicReason:
      "Iterative check preserves exact element order across both tuples rather than scrambling via `set`.",
  },
  {
    qNumber: "Tuples Q8",
    title: "Filter Even Numbers from Tuple",
    question:
      "Write a function that accepts a tuple of numbers and returns a new tuple containing only even numbers.",
    code: String.raw`def even_tuple(t):
    return tuple(x for x in t if x % 2 == 0)

nums = tuple(map(int, input("Enter integers: ").split()))
print("Even numbers tuple:", even_tuple(nums))`,
    syntaxReason:
      "Generator expression inside `tuple(...)` filters elements satisfying `x % 2 == 0`.",
    logicReason:
      "Writing `(x for x in t ...)` inside `tuple(...)` creates a tuple directly (note: `(x for ...)` alone is a generator, not a tuple!).",
  },
];

const setQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Sets Q1",
    title: "Union, Intersection, and Difference of Two Sets",
    question:
      "Accept two sets of integers from the user and display their union, intersection, and difference.",
    code: String.raw`s1 = set(map(int, input("Enter Set 1 integers: ").split()))
s2 = set(map(int, input("Enter Set 2 integers: ").split()))

print("Union:", s1 | s2)
print("Intersection:", s1 & s2)
print("Difference (S1 - S2):", s1 - s2)`,
    syntaxReason:
      "`|`, `&`, and `-` perform union, intersection, and set difference (equivalent to `.union()`, `.intersection()`, `.difference()`).",
    logicReason:
      "Using `set(map(int, ...))` automatically deduplicates any repeated numbers entered by the user.",
  },
  {
    qNumber: "Sets Q2",
    title: "Subset Check",
    question:
      "Write a Python program to check whether one set is a subset of another set.",
    code: String.raw`s1 = set(map(int, input("Enter Set 1: ").split()))
s2 = set(map(int, input("Enter Set 2: ").split()))

print("S1 is subset of S2:", s1.issubset(s2))
print("S2 is subset of S1:", s2 <= s1)`,
    syntaxReason:
      "`s1.issubset(s2)` and operator `s1 <= s2` both return `True` if every element of `s1` is in `s2`.",
    logicReason:
      "Checking both directions makes it clear that subset relation is non-symmetric unless sets are equal.",
  },
  {
    qNumber: "Sets Q3",
    title: "Symmetric Difference of Two Sets",
    question:
      "Write a Python program to accept two sets from the user and create a new set containing elements that are present in exactly one of the sets (symmetric difference).",
    code: String.raw`s1 = set(map(int, input("Enter Set 1: ").split()))
s2 = set(map(int, input("Enter Set 2: ").split()))

sym_diff = s1 ^ s2
print("Symmetric Difference:", sym_diff)`,
    syntaxReason:
      "`s1 ^ s2` (or `s1.symmetric_difference(s2)`) returns elements in `s1` or `s2` but NOT both.",
    logicReason: "Mathematically equivalent to `(s1 | s2) - (s1 & s2)`.",
  },
  {
    qNumber: "Sets Q4",
    title: "Function Returning Max and Min of Set",
    question:
      "Write a function that accepts a set of integers and returns the maximum and minimum values.",
    code: String.raw`def set_min_max(s):
    if not s:
        return None, None
    return max(s), min(s)

s = set(map(int, input("Enter integers: ").split()))
hi, lo = set_min_max(s)
print(f"Max: {hi}, Min: {lo}")`,
    syntaxReason:
      "Built-in `max()` and `min()` accept any non-empty iterable including `set`.",
    logicReason:
      "Empty-set guard `if not s:` prevents `ValueError` at runtime.",
  },
  {
    qNumber: "Sets Q5",
    title: "Remove Specific Element Safely from Set",
    question:
      "Write a Python program to remove a specific element from a set if it exists.",
    code: String.raw`s = set(input("Enter set elements: ").split())
target = input("Element to remove: ").strip()

if target in s:
    s.discard(target)
    print("Removed. Updated set:", s)
else:
    print("Element not found. Set unchanged:", s)`,
    syntaxReason:
      "`.discard(x)` removes `x` without raising `KeyError` if `x` is absent (unlike `.remove(x)`).",
    logicReason:
      "In exams, `.discard()` is safer than `.remove()` when membership isn't guaranteed.",
  },
  {
    qNumber: "Sets Q6",
    title: "Sort Set in Ascending Order via List",
    question:
      "Accept a set of integers and display it in ascending order (convert to a list for sorting).",
    code: String.raw`s = set(map(int, input("Enter integers: ").split()))
lst = list(s)
lst.sort()
print("Sorted elements:", lst)`,
    syntaxReason:
      "Sets are unordered, so `list(s)` converts it to a list before calling `.sort()`.",
    logicReason:
      "`sorted(s)` also returns a sorted list directly, while `list(s)` + `.sort()` satisfies the explicit conversion hint.",
  },
  {
    qNumber: "Sets Q7",
    title: "Set of Vowels Used in Multiple Words",
    question:
      "Accept multiple words from the user and create a set of vowels used in those words.",
    code: String.raw`words = input("Enter multiple words: ").lower()
vowels = {ch for ch in words if ch in "aeiou"}
print("Vowels used:", vowels)`,
    syntaxReason:
      "Set comprehension `{ch for ch in words if ...}` automatically keeps only distinct vowels.",
    logicReason:
      "Converting to `.lower()` once merges `'A'` and `'a'` into a single `'a'` entry.",
  },
  {
    qNumber: "Sets Q8",
    title: "Square of Each Element Using Set Comprehension",
    question:
      "Accept a set of numbers and display the square of each element using set comprehension.",
    code: String.raw`nums = set(map(int, input("Enter integers: ").split()))
squares = {x**2 for x in nums}
print("Squares set:", squares)`,
    syntaxReason:
      "Curly braces `{expr for var in iterable}` construct a `set` via set comprehension.",
    logicReason:
      "Note that negative and positive pairs like `-3` and `3` collapse into one `9` inside a set.",
  },
];

export const pythonUnit1StringsListsTuplesSetsModule: LearningModule = {
  id: "unit-1-strings-lists-tuples-sets",
  title: "Unit 1B: Strings, Lists, Tuples & Sets (31 Q&A)",
  description:
    "All 31 lab programs from File 03 covering String manipulation without built-in slicing/reverse, List algorithms (manual max, deduplication, bubble sort, stack, matrix addition), Tuple immutability & stack tricks, and Set algebra & comprehensions.",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "Python Strings",
    "Python Lists",
    "Python Tuples",
    "Python Sets",
    "Lab Practical",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Unit 1B: Strings, Lists, Tuples & Sets

> **Coverage**: Lab Sheet **03** — **31 Complete Programs** (7 Strings + 8 Lists + 8 Tuples + 8 Sets)  
> Pay special attention to the **"no built-ins" restrictions** (\`[::-1]\`, \`reverse()\`, \`max()\`, \`sort()\`).`,
    [
      {
        heading: "Section 1: Strings (Q1–Q7)",
        intro: `**Core Theory Primer — Strings (\`str\`) & Immutability:**
1. **Immutability:** Python \`str\` objects cannot be mutated in-place (\`s[0] = 'x'\` raises \`TypeError\`). Every method (\`.replace()\`, \`.lower()\`, slicing) allocates and returns a **new string**.
2. **Indexing & Slicing (\`s[start:stop:step]\`):** \`s[0]\` is the first character, \`s[-1]\` is the last; \`s[1:-1]\` slices strictly from index \`1\` up to (excluding) the last index.
3. **Two-Pointer vs. Prepending:** Without \`[::-1]\` or \`reverse()\`, prepend characters (\`rev = ch + rev\`) to reverse, or walk \`left\` and \`right\` inward in $O(1)$ space for palindrome checks.`,
        questions: stringQuestions,
      },
      {
        heading: "Section 2: Lists (Q1–Q8)",
        intro: `**Core Theory Primer — Lists (\`list\`) & Dynamic Arrays:**
1. **Mutability & Memory:** A Python \`list\` is a mutable, heterogeneous dynamic array storing object references. \`.append(x)\` and \`.pop()\` at the end run in **$O(1)$ amortized time**, making lists natural **LIFO Stacks**.
2. **Shallow vs. Nested Lists (Matrices):** Avoid \`[[0] * m] * n\` (which aliases the same row list $n$ times!). Use nested comprehensions \`[[... for j in range(m)] for i in range(n)]\` so every row is an independent list.
3. **Manual Algorithms:** Always initialize \`largest = nums[0]\` (not \`0\`) for negative-safe max, and use a \`swapped\` flag in Bubble Sort so already-sorted lists exit in $O(n)$.`,
        questions: listQuestions,
      },
      {
        heading: "Section 3: Tuples (Q1–Q8)",
        intro: `**Core Theory Primer — Tuples (\`tuple\`), Packing & Immutability:**
1. **Why Tuples Exist:** Tuples are **immutable** ordered sequences—faster and slightly smaller in memory than lists, hashable (usable as dict keys/set items if elements are immutable), and ideal for fixed records and returning multiple values from functions.
2. **1-Element Tuple Trap:** Parentheses alone are grouping operators (\`(5)\` is an \`int\`). A trailing comma creates a 1-tuple: \`(5,)\`.
3. **Simulating Mutation:** Since tuples lack \`.append()\`/\`.pop()\`, rebind the variable to a new tuple via concatenation (\`t + (val,)\`) and slicing (\`t[:-1]\`).`,
        questions: tupleQuestions,
      },
      {
        heading: "Section 4: Sets (Q1–Q8)",
        intro: `**Core Theory Primer — Sets (\`set\`), Hashing & Algebra:**
1. **Hash Table Internals:** A \`set\` is an unordered collection of **unique, hashable** elements backed by a hash table, giving **$O(1)$ average-time** membership testing (\`x in s\`), insertion, and deletion (vs. $O(n)$ for lists/tuples).
2. **Set Operations:** \`|\` (Union), \`&\` (Intersection), \`-\` (Difference), \`^\` (Symmetric Difference), \`<=\` / \`.issubset()\`.
3. **Safe Deletion:** \`.remove(x)\` raises \`KeyError\` if \`x\` is missing; \`.discard(x)\` removes \`x\` safely without crashing.`,
        questions: setQuestions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u1b-q1",
      question:
        "Why must you write `t = t + (val,)` instead of `t = t + (val)` when pushing onto a tuple stack?",
      options: [
        "Python requires parentheses with commas for all assignments",
        "Without the trailing comma, `(val)` is evaluated as a plain value/expression, raising TypeError when concatenated to a tuple",
        "Trailing commas make tuples mutable",
        "`(val)` creates a set instead of a tuple",
      ],
      correctAnswer: 1,
      explanation:
        "In Python syntax, parentheses alone group expressions; the comma creates a 1-element tuple `(val,)`. Concatenating `tuple + int` raises `TypeError`.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Tuple Immutability",
    },
    {
      id: "py-u1b-q2",
      question:
        "What is the difference between `s.remove(x)` and `s.discard(x)` on a Python set when `x` is NOT in `s`?",
      options: [
        "Both raise KeyError",
        "`remove(x)` raises KeyError whereas `discard(x)` does nothing safely",
        "`discard(x)` returns False whereas `remove(x)` returns None",
        "`remove(x)` clears the entire set",
      ],
      correctAnswer: 1,
      explanation:
        "`set.discard(x)` removes `x` if present and silently leaves the set unchanged if absent, avoiding a runtime `KeyError`.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Python Sets",
    },
    {
      id: "py-u1b-q3",
      question:
        "When finding the largest number in a list without `max()`, why is initializing `largest = 0` a bug?",
      options: [
        "Because `0` is a float",
        "If all numbers in the list are negative (e.g., `[-10, -5, -2]`), it wrongly outputs `0`",
        "Because Python lists start at index 1",
        "It triggers an IndexError",
      ],
      correctAnswer: 1,
      explanation:
        "Always initialize `largest = nums[0]` (after verifying the list is non-empty) so negative-only lists return the true maximum (`-2`).",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "List Algorithms",
    },
  ],
};
