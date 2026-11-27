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
      "Python strings are **immutable** (`s[0] = s[-1]` raises `TypeError: 'str' object does not support item assignment`), so we construct a **new string** using positive/negative indexing (`s[0]` = first char, `s[-1]` = last char) and slicing `s[start:stop]` (`s[1:-1]` takes index `1` up to, excluding, index `-1`).",
    logicReason:
      'Guarding `if len(s) <= 1:` handles two edge cases: an empty string `""` (where `s[0]` would crash with `IndexError`) and a 1-character string like `"A"` (where `s[-1] + s[1:-1] + s[0]` would wrongly become `"AA"`).',
    dryRun:
      "For `\"HELLO\"`: `s[-1]='O'`, `s[1:-1]='ELL'`, `s[0]='H'` -> `\"OELLH\"`. For `\"ab\"`: `'b' + '' + 'a'` -> `\"ba\"`.",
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
      '`name.split()` with no arguments splits on any run of whitespace into a list of non-empty words; `" ".join(...)` concatenates formatted `w[0].upper() + "."` tokens with single spaces.',
    logicReason:
      'Avoid `.split(" ")` because accidental double spaces produce an empty string `""`, where `w[0]` would crash with `IndexError`. No-arg `.split()` eliminates empty tokens automatically.',
    dryRun:
      "Input `'  rahul   kumar sharma '` -> `words = ['rahul', 'kumar', 'sharma']` -> `'R. K. S.'`.",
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
      "`any(generator)` evaluates lazily and short-circuits to `True` as soon as one character satisfies `.isupper()`, `.islower()`, or `.isdigit()`. `len(pwd) >= 8` checks total character count.",
    logicReason:
      "Storing four separate boolean flags cleanly decomposes all four requirements (and lets you print exact reasons if asked why a password failed) instead of writing complex nested loops.",
    dryRun:
      "Input `'Pass123'` (`len=7`) -> `has_len=False` -> `Invalid Password`. Input `'Pass1234'` -> all 4 flags `True` -> `Valid Password`.",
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
      '`s.lower()` converts uppercase letters (`A, E, I, O, U`) into lowercase before checking membership `ch in "aeiou"`.',
    logicReason:
      "Normalizing case once before iterating cuts the vowel lookup set in half and runs in a single $O(n)$ pass with $O(1)$ extra space.",
    dryRun:
      "Input `'Apple'` -> `.lower()` `'apple'` -> matches `'a'` (`1`), `'e'` (`2`) -> outputs `2`.",
  },
  {
    qNumber: "String Q7",
    title: "Replace Spaces with Hyphen (-)",
    question:
      "Accept a string from the user and replace all spaces with a hyphen (-).",
    code: String.raw`s = input("Enter a string: ")
print("Modified string:", s.replace(" ", "-"))`,
    syntaxReason:
      '`str.replace(old, new)` scans the string and returns a new string where every exact match of `" "` is substituted with `"-"`.',
    logicReason:
      'Viva trap: because strings are immutable, calling `s.replace(" ", "-")` alone without printing or reassigning (`s = s.replace(...)`) discards the result!',
    dryRun: "Input `'Python Lab Exam'` -> outputs `'Python-Lab-Exam'`.",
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
      "`nums = []` allocates an empty mutable list; `.append(val)` adds one element to the end in $O(1)$ amortized time inside `range(n)` (`0` to `n-1`).",
    logicReason:
      "Using `i + 1` in the prompt shows human-friendly 1-based numbering (`Enter number 1:`) while keeping 0-based Python loop indexing.",
    dryRun:
      "Input `n=3` with `10, 20, 30` -> `nums` grows `[] -> [10] -> [10, 20] -> [10, 20, 30]`.",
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
      "List comprehension `[... for i in range(n)]` builds the list compactly; `nums[1:]` slices from index `1` onward to skip comparing `nums[0]` with itself.",
    logicReason:
      "Classic exam trap: NEVER initialize `largest = 0`! If all inputs are negative (`[-10, -4, -9]`), `largest` would wrongly stay `0`. Always seed `largest = nums[0]` after guarding `if not nums:`.",
    dryRun:
      "Input `[-10, -4, -9]`: `largest=-10` -> `-4 > -10` updates `largest=-4` -> `-9 > -4` (`False`) -> outputs `-4`.",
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
      "`map(float, ...split())` lazily applies `float()` to every whitespace-split token, and `list(...)` materializes the iterator into a list.",
    logicReason:
      "Guarding `if not nums:` prevents `ZeroDivisionError` when dividing `total / len(nums)` on empty input.",
    dryRun:
      "Input `'10 20 30'` -> `total=60.0`, `len=3` -> `Sum: 60.0, Average: 20.00`.",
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
      "`x not in unique` performs linear membership lookup in `unique` before `.append(x)`.",
    logicReason:
      "Unlike `list(set(nums))` which scrambles element order, building `unique` sequentially preserves the **original first-seen order** in $O(n^2)$ time (or $O(n)$ if paired with a `seen` set).",
    dryRun:
      "Input `[4, 2, 4, 1, 2]` -> `unique` becomes `[4] -> [4, 2] -> skip 4 -> [4, 2, 1] -> skip 2` -> `[4, 2, 1]`.",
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
      "Joins two membership conditions (`x in list2` and `x not in common`) using short-circuit `and`.",
    logicReason:
      "Checking `x not in common` prevents repeated elements in `list1` (e.g., `['a', 'a']`) from appearing twice in `common`.",
    dryRun:
      "`list1=['1','2','2','3']`, `list2=['2','3','4']` -> appends `'2'`, skips second `'2'`, appends `'3'` -> `['2', '3']`.",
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
      "`stack.append(val)` appends to the tail (top of stack) and `stack.pop()` removes and returns the tail element, both in $O(1)$ amortized time. `while True:` with `break` drives the interactive menu.",
    logicReason:
      "Stacks obey **LIFO (Last-In, First-Out)**. Guarding `if not stack:` before `stack.pop()` prevents `IndexError: pop from empty list` (Stack Underflow).",
    dryRun:
      "Push `10`, Push `20` -> `stack=[10, 20]` -> Pop removes and prints `20`, leaving `[10]`.",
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
      "Nested list comprehension `[[expr for j in range(m)] for i in range(n)]` allocates `n` independent row lists of length `m` indexed via `C[i][j]`.",
    logicReason:
      "Matrix addition is defined element-wise ($C_{ij} = A_{ij} + B_{ij}$) for identical dimensions $n \\times m$ in $O(nm)$ time and space.",
    dryRun:
      "`A=[[1,2],[3,4]]`, `B=[[5,6],[7,8]]` -> `C[0]=[6,8]`, `C[1]=[10,12]`.",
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
      "`tuple(map(float, ...))` builds an immutable tuple directly from user tokens; built-in `sum(t)` and `len(t)` work on any sized iterable.",
    logicReason:
      "Guarding `if not t:` prevents `ZeroDivisionError` when calculating `total / len(t)` on an empty tuple `()`.",
    dryRun:
      "Input `'4 6 8'` -> `t=(4.0, 6.0, 8.0)` -> `Sum: 18.0, Average: 6.00`.",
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
      "Empty tuple is `()`; concatenating one element requires a trailing comma `(item,)` because `(item)` without a comma is evaluated as a plain value/string, raising `TypeError`!",
    logicReason:
      "Rebinding `unique += (item,)` constructs a new tuple on each unique element while preserving original order.",
    dryRun:
      "Input `('a', 'b', 'a')` -> `()` -> `('a',)` -> `('a', 'b')` -> skips `'a'` -> `('a', 'b')`.",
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
      "Tuples support only two non-dunder methods: `.count(val)` (counts exact matches) and `.index(val)` (first index).",
    logicReason:
      "Recording `seen` prevents printing the same frequency line multiple times for repeated items.",
    dryRun:
      "Input `('x', 'y', 'x')` -> prints `x: 2 time(s)` and `y: 1 time(s)` (skips second `'x'`).",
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
      "Chained initialization `longest = min_word = words[0]` binds both references to the first word; `len(w)` measures character count.",
    logicReason:
      "Seeding both trackers from `words[0]` avoids arbitrary initial length constants and guarantees correct results even for single-word tuples.",
    dryRun:
      "Input `('ai', 'python', 'c')`: starts `longest='ai', min_word='ai'` -> `'python'` updates `longest` -> `'c'` updates `min_word`.",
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
      "Returning `max(t), min(t)` automatically packs two values into a 2-tuple; `hi, lo = tuple_min_max(nums)` unpacks them into separate variables.",
    logicReason:
      "Returning `(None, None)` when `t` is empty avoids `ValueError: max() iterable argument is empty` while preserving the 2-value unpacking contract.",
    dryRun: "Input `(7, 2, 9)` -> returns `(9, 2)` -> `hi=9, lo=2`.",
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
      "`t1 + t2` creates a combined tuple sequence, which the loop iterates once to build `merged` via `merged += (item,)`.",
    logicReason:
      "Iterative filtering keeps exact order across both tuples, unlike `tuple(set(t1 + t2))` which loses insertion order.",
    dryRun:
      "`a=('1','2')`, `b=('2','3')` -> `t1+t2=('1','2','2','3')` -> returns `('1','2','3')`.",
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
      "Note: Python has NO 'tuple comprehension'—`(x for x in t ...)` produces a lazy **generator object**; wrapping it in `tuple(...)` materializes the resulting tuple.",
    logicReason:
      "`x % 2 == 0` selects multiples of 2 (including `0` and negative evens) into a new immutable tuple without mutating `t`.",
    dryRun:
      "Input `(1, 2, 3, 4, 6)` -> generator yields `2, 4, 6` -> returns `(2, 4, 6)`.",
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
      "Binary operators `|` (union), `&` (intersection), and `-` (difference) correspond directly to `.union()`, `.intersection()`, and `.difference()` when both operands are `set`s.",
    logicReason:
      "Sets store unique hashable elements; notice `s1 - s2` is non-commutative (`s1 - s2 != s2 - s1`). Note that empty braces `{}` create a `dict`, so empty sets require `set()`.",
    dryRun:
      "`s1={1,2,3}, s2={2,3,4}` -> Union `{1,2,3,4}`, Intersection `{2,3}`, Difference `{1}`.",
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
      "`s1.issubset(s2)` and relational operator `s1 <= s2` both return `True` iff $\\forall x \\in s1, x \\in s2$ (`<` checks *proper* subset).",
    logicReason:
      "Testing both directions highlights that $S_1 \\subseteq S_2$ does not imply $S_2 \\subseteq S_1$ unless $S_1 = S_2$.",
    dryRun:
      "`s1={1,2}, s2={1,2,3}` -> `s1.issubset(s2)` is `True`; `s2 <= s1` is `False`.",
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
      "`^` (XOR / symmetric difference operator, equivalent to `s1.symmetric_difference(s2)`) keeps elements appearing in **exactly one** set.",
    logicReason:
      "Mathematically $A \\triangle B = (A \\cup B) \\setminus (A \\cap B) = (A - B) \\cup (B - A)$.",
    dryRun:
      "`s1={1,2,3}, s2={3,4,5}` -> `3` is excluded because it's in both -> `{1, 2, 4, 5}`.",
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
      "`max(s)` and `min(s)` scan the set in $O(n)$ time (sets are hash-unordered, so indexing `s[0]` is illegal and raises `TypeError`).",
    logicReason: "Guarding `if not s:` prevents `ValueError` on empty sets.",
    dryRun: "`s = {15, 3, 27}` -> `max=27, min=3`.",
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
      "`s.discard(x)` deletes `x` in $O(1)$ average time and does nothing if missing; `s.remove(x)` raises `KeyError` if missing.",
    logicReason:
      "Know both for viva: `.discard()` is safe when absence shouldn't crash; `.remove()` is used when missing keys must be caught as errors.",
    dryRun:
      "`s={'a','b'}`, `target='c'` -> `target in s` is `False` -> prints unchanged `{'a','b'}` with zero crash.",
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
      "`list(s)` copies set elements into an ordered list; `.sort()` sorts the list **in-place** in $O(n \\log n)$ using Timsort and returns `None`.",
    logicReason:
      "Sets have no `.sort()` method because hash-table buckets have no sequential order. Viva trap: `print(lst.sort())` prints `None`—always call `lst.sort()` on its own line!",
    dryRun:
      "`s={30, 10, 20}` -> `lst=[...]` -> `lst.sort()` -> `[10, 20, 30]`.",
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
      'Set comprehension `{ch for ch in words if ch in "aeiou"}` uses `{}` without `key: value` colons to build a `set`.',
    logicReason:
      "Lowercasing once merges `'A'` and `'a'` into one distinct entry, and the set automatically ignores repeated vowels.",
    dryRun:
      "Input `'Data Science'` -> `'data science'` -> distinct vowels `{'a', 'i', 'e'}`.",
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
      "`{x**2 for x in nums}` evaluates `x**2` for each element and inserts results into a new `set` in one expression.",
    logicReason:
      "Because squaring is many-to-one ($x^2 = (-x)^2$), inputs containing both `-3` and `3` collapse into a single `9` in `squares`.",
    dryRun: "Input `{-3, 2, 3}` -> `squares = {4, 9}`.",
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
