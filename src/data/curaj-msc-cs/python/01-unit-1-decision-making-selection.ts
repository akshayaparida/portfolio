import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const file01Questions: PythonLabQuestion[] = [
  {
    qNumber: "Q1",
    title: "Positive, Negative, or Zero",
    question:
      "Write a program to check whether a given number is positive, negative, or zero.",
    code: String.raw`num = float(input("Enter a number: "))

if num > 0:
    print("Positive")
elif num < 0:
    print("Negative")
else:
    print("Zero")`,
    syntaxReason:
      "`input()` always returns a `str` (text). Wrapping it in `float(...)` performs explicit type casting into IEEE-754 floating-point so numeric comparisons (`>`, `<`) work for both whole integers (`5`) and decimals (`-3.5`). The trailing colon `:` opens an indented block (4 spaces per PEP 8).",
    logicReason:
      "Real numbers partition cleanly into three mutually exclusive sets: positive (`> 0`), negative (`< 0`), and zero (`== 0`). Using `if / elif / else` evaluates conditions top-to-bottom and short-circuits after the first `True` branch, so `else` requires no condition.",
    dryRun:
      "Input `-4.2` -> `num = -4.2` -> `-4.2 > 0` is `False` -> `-4.2 < 0` is `True` -> prints `Negative` and skips `else`.",
  },
  {
    qNumber: "Q2",
    title: "Even or Odd",
    question: "Write a program to check whether a given number is even or odd.",
    code: String.raw`num = int(input("Enter an integer: "))

if num % 2 == 0:
    print("Even")
else:
    print("Odd")`,
    syntaxReason:
      "`int(...)` converts numeric text into an arbitrary-precision Python integer. `%` is the modulo operator (returns division remainder), while `==` is the equality comparison operator (distinct from `=` assignment).",
    logicReason:
      "By definition of integer parity, any integer $n$ satisfies $n = 2q + r$ where $r \\in \\{0, 1\\}$. If $r = 0$, the number is divisible by 2 (Even); otherwise $r = 1$ (Odd), including negative integers (`-4 % 2 == 0`, `-3 % 2 == 1`).",
    dryRun:
      "Input `-7` -> `-7 % 2` gives `1` in Python (since sign matches divisor `2`) -> `1 == 0` is `False` -> prints `Odd`.",
  },
  {
    qNumber: "Q3",
    title: "Largest of Two Numbers",
    question: "Write a program to find the largest of two numbers.",
    code: String.raw`a = float(input("Enter first number: "))
b = float(input("Enter second number: "))

if a > b:
    print(f"{a} is largest")
elif b > a:
    print(f"{b} is largest")
else:
    print("Both numbers are equal")`,
    syntaxReason:
      'An f-string (`f"..."`) evaluates expressions inside `{ }` at runtime and formats them directly into strings without manual `+ str(...)` concatenation.',
    logicReason:
      "If you only wrote `if a > b ... else: print(b is largest)`, equal inputs like `(5, 5)` would misleadingly claim one is larger. The 3-branch trichotomy (`a > b`, `b > a`, `a == b`) handles equality accurately.",
    dryRun:
      "Input `a = 10, b = 10` -> `10 > 10` (`False`) -> `10 > 10` (`False`) -> `else` prints `Both numbers are equal`.",
  },
  {
    qNumber: "Q4",
    title: "Voting Eligibility",
    question: "Write a program to check whether a person can vote (age ≥ 18).",
    code: String.raw`age = int(input("Enter your age: "))

if age < 0:
    print("Invalid age")
elif age >= 18:
    print("Eligible to vote")
else:
    print("Not eligible to vote")`,
    syntaxReason:
      "Relational operator `>=` tests inclusive lower bound (`18` or above). Guarding `age < 0` first validates domain boundaries before checking eligibility.",
    logicReason:
      "Off-by-one exam trap: writing `age > 18` wrongly rejects 18-year-olds. Always validate impossible inputs (`< 0`) at the top so they don't fall into `Not eligible`.",
    dryRun:
      "Input `18` -> `18 < 0` (`False`) -> `18 >= 18` (`True`) -> prints `Eligible to vote`.",
  },
  {
    qNumber: "Q5",
    title: "Vowel or Consonant",
    question:
      "Write a program to check whether a given character is a vowel or a consonant.",
    code: String.raw`ch = input("Enter a single letter: ").strip().lower()

if len(ch) != 1 or not ch.isalpha():
    print("Invalid input")
elif ch in "aeiou":
    print("Vowel")
else:
    print("Consonant")`,
    syntaxReason:
      "Method chaining `.strip().lower()` executes left-to-right on the returned string: `.strip()` removes accidental whitespace, `.lower()` folds uppercase (`'A'` -> `'a'`). `isalpha()` returns `True` only when all characters are alphabetic letters (`A-Z`, `a-z`), and `in` checks substring membership.",
    logicReason:
      "Without checking `len(ch) != 1 or not ch.isalpha()`, entering a digit `'5'`, symbol `'@'`, or empty string `''` would fail `in 'aeiou'` and falsely fall into `else` printing `Consonant`.",
    dryRun:
      "Input `' E '` -> `.strip().lower()` gives `'e'` -> `len('e') == 1` & `'e'.isalpha()` is `True` -> `'e' in 'aeiou'` is `True` -> prints `Vowel`.",
  },
  {
    qNumber: "Q6",
    title: "Largest of Three Numbers",
    question: "Write a program to find the largest of three numbers.",
    code: String.raw`a = float(input("Enter first number: "))
b = float(input("Enter second number: "))
c = float(input("Enter third number: "))

if a >= b and a >= c:
    largest = a
elif b >= a and b >= c:
    largest = b
else:
    largest = c

print(f"Largest number is {largest}")`,
    syntaxReason:
      "Logical `and` uses short-circuit evaluation: if the left comparison (`a >= b`) is `False`, Python skips evaluating `a >= c` and moves to `elif`.",
    logicReason:
      "Using `>=` instead of strict `>` is critical when two values tie for maximum! On `(10, 10, 5)`, strict `a > b` (`10 > 10`) is `False` and `b > a` is `False`, which would fall through to `else` and wrongly output `5`.",
    dryRun:
      "Input `10, 10, 5` -> `10 >= 10 and 10 >= 5` is `True` -> `largest = 10`.",
  },
  {
    qNumber: "Q7",
    title: "Student Marks to Grade (A, B, C, D, F)",
    question:
      "Write a program that accepts student marks and prints grades (A, B, C, D, F).",
    code: String.raw`marks = float(input("Enter marks (0-100): "))

if not (0 <= marks <= 100):
    grade = "Invalid Marks"
elif marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 60:
    grade = "C"
elif marks >= 40:
    grade = "D"
else:
    grade = "F"

print("Grade:", grade)`,
    syntaxReason:
      "Python supports mathematical chained comparisons: `0 <= marks <= 100` evaluates identically to `(0 <= marks) and (marks <= 100)` without repeating `marks`. `not (...)` inverts the boolean to catch values outside `[0, 100]`.",
    logicReason:
      "Thresholds MUST be ordered strictly descending (`90 -> 75 -> 60 -> 40`). Because `elif` stops at the very first `True` condition, putting `>= 40` first would classify `95` as Grade `D`. Storing the result in `grade` uses a single `print()` at the end.",
    dryRun:
      "Input `78` -> `0 <= 78 <= 100` is `True` (`not` is `False`) -> `78 >= 90` (`False`) -> `78 >= 75` (`True`) -> `grade = 'B'`.",
  },
  {
    qNumber: "Q8",
    title: "Leap Year Check",
    question: "Write a program to check whether a given year is a leap year.",
    code: String.raw`year = int(input("Enter a year: "))

if (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0):
    print("Leap Year")
else:
    print("Not a Leap Year")`,
    syntaxReason:
      "Operator precedence in Python evaluates `==`/`!=` first, then `and`, then `or`. Explicit parentheses `(year % 400 == 0) or (...)` document the two valid Gregorian paths unmistakably.",
    logicReason:
      "Astronomical year is ~365.2422 days, so Gregorian rules skip 3 century leap years every 400 years: years divisible by `100` (`1700, 1800, 1900`) are NOT leap years unless also divisible by `400` (`2000, 2400`). Joining all three with `and` is impossible because `year % 400 == 0` implies `year % 100 == 0`.",
    dryRun:
      "Test `1900`: `1900 % 400 == 0` (`False`) or (`1900 % 4 == 0` (`True`) and `1900 % 100 != 0` (`False`)) -> `Not a Leap Year`. Test `2000`: left side `2000 % 400 == 0` (`True`) -> short-circuits to `Leap Year`.",
  },
  {
    qNumber: "Q9",
    title: "Profit, Loss, or No Profit-No Loss",
    question:
      "Write a program to accept a product's cost price and selling price and determine whether there is a profit, loss, or no profit-no loss.",
    code: String.raw`cp = float(input("Enter cost price: "))
sp = float(input("Enter selling price: "))

if cp < 0 or sp < 0:
    print("Invalid price")
elif sp > cp:
    print(f"Profit of {sp - cp:.2f}")
elif cp > sp:
    print(f"Loss of {cp - sp:.2f}")
else:
    print("No profit, no loss")`,
    syntaxReason:
      "Format specifier `:.2f` inside f-string rounds and pads floating-point values to 2 decimal places (avoiding binary float noise like `19.99999999999998`).",
    logicReason:
      "Uses `or` for domain validation (`cp < 0 or sp < 0`) because either negative price makes the transaction invalid. Positive profit is `sp - cp`; positive loss magnitude is `cp - sp`.",
    dryRun:
      "Input `cp = 120, sp = 95` -> `sp > cp` (`False`) -> `cp > sp` (`True`) -> prints `Loss of 25.00`.",
  },
  {
    qNumber: "Q10",
    title: "Divisible by 7 and 11",
    question:
      "Write a program to input a number and check whether it is divisible by 7 and 11.",
    code: String.raw`num = int(input("Enter an integer: "))

if num % 7 == 0 and num % 11 == 0:
    print(f"{num} is divisible by both 7 and 11")
else:
    print(f"{num} is not divisible by both 7 and 11")`,
    syntaxReason:
      "Boolean `and` requires BOTH `num % 7 == 0` and `num % 11 == 0` to evaluate to `True`.",
    logicReason:
      "Since `7` and `11` are coprime, divisibility by both is equivalent to divisibility by `lcm(7, 11) = 77`. Writing both modulo checks explicitly matches the problem statement directly.",
    dryRun:
      "Input `77` -> `77 % 7 == 0` (`True`) and `77 % 11 == 0` (`True`) -> passes. Input `21` -> `21 % 11 == 10 != 0` -> fails.",
  },
  {
    qNumber: "Q11",
    title: "Positive/Negative Even/Odd (with String Guard)",
    question:
      "Write a program to check whether a given number is positive even, positive odd, negative even, or negative odd.",
    code: String.raw`try:
    num = int(input("Enter an integer: "))
    if num > 0:
        print("Positive Even" if num % 2 == 0 else "Positive Odd")
    elif num < 0:
        print("Negative Even" if num % 2 == 0 else "Negative Odd")
    else:
        print("Zero")
except ValueError:
    print("Invalid input: please enter an integer")`,
    syntaxReason:
      'Demonstrates two key concepts: (1) inline conditional expression (`A if cond else B`) inside outer `if / elif`, and (2) exception handling (`try / except ValueError`) to catch non-integer strings like `"abc"` or `"3.5"` when calling `int()`.',
    logicReason:
      "Using `.isdigit()` alone fails on negative numbers like `\"-5\"` because `'-'` is not a digit! `try / except ValueError` safely handles positive, negative, zero, and arbitrary invalid strings in one clean structure.",
    dryRun:
      'Input `"-6"` -> `int("-6") = -6` -> `-6 < 0` (`True`) -> `-6 % 2 == 0` (`True`) -> `Negative Even`. Input `"hello"` -> `int()` raises `ValueError` -> jumps to `except`.',
  },
  {
    qNumber: "Q12",
    title: "Temperature Weather Suggestion",
    question:
      "Write a program to accept the temperature and suggest whether the weather is Cold, Cool, or Warm.",
    code: String.raw`temp = float(input("Enter temperature (C): "))

if temp < 15:
    print("Cold")
elif temp <= 25:
    print("Cool")
else:
    print("Warm")`,
    syntaxReason: "Ordered threshold ladder using `<`, `<=`, and `else`.",
    logicReason:
      "Because `if temp < 15` intercepts all values below 15, execution reaches `elif temp <= 25` ONLY when `temp >= 15` is already guaranteed—so `elif temp <= 25` cleanly covers `[15, 25]` without redundant checks.",
    dryRun:
      "Input `20` -> `20 < 15` (`False`) -> `20 <= 25` (`True`) -> prints `Cool`.",
  },
  {
    qNumber: "Q13",
    title: "Month Number (1-12) to Number of Days",
    question:
      "Write a program that accepts a month number (1–12) and displays the number of days in that month.",
    code: String.raw`month = int(input("Enter month number (1-12): "))

if not (1 <= month <= 12):
    print("Invalid month number")
elif month == 2:
    print("28 or 29 days")
elif month in (4, 6, 9, 11):
    print("30 days")
else:
    print("31 days")`,
    syntaxReason:
      "Membership operator `in` tests `month` against a tuple literal `(4, 6, 9, 11)` in a single readable expression instead of chaining `month == 4 or month == 6 or ...`.",
    logicReason:
      "Partitioning the 12 months by complementary sets reduces mistakes: validate `1-12` first, isolate February (`2`), list only the 4 thirty-day months (Apr, Jun, Sep, Nov), and let `else` handle the remaining 7 thirty-one-day months.",
    dryRun:
      "Input `9` -> `1 <= 9 <= 12` (`True`) -> `9 == 2` (`False`) -> `9 in (4, 6, 9, 11)` (`True`) -> prints `30 days`.",
  },
  {
    qNumber: "Q14",
    title: "Simple Calculator using if-elif-else",
    question:
      "Write a program to design a simple calculator that performs addition, subtraction, multiplication, and division using if-elif-else.",
    code: String.raw`a = float(input("Enter first number: "))
b = float(input("Enter second number: "))
op = input("Enter operator (+, -, *, /): ").strip()

if op == "+":
    print("Result:", a + b)
elif op == "-":
    print("Result:", a - b)
elif op == "*":
    print("Result:", a * b)
elif op == "/":
    if b != 0:
        print("Result:", a / b)
    else:
        print("Error: Cannot divide by zero")
else:
    print("Invalid operator")`,
    syntaxReason:
      "`.strip()` removes leading/trailing spaces around the operator symbol; `/` performs true floating-point division in Python 3 (unlike `//` floor division).",
    logicReason:
      'Examiners routinely test division by zero during viva/evaluation. Nesting `if b != 0:` inside `elif op == "/":` prevents an unhandled `ZeroDivisionError` crash.',
    dryRun:
      "Input `10, 0, '/'` -> matches `op == '/'` -> `b != 0` is `False` -> prints `Error: Cannot divide by zero`.",
  },
  {
    qNumber: "Q15",
    title: "Nested Login Authentication",
    question: String.raw`Write a program that accepts a username and a password.
a. If the username is correct, then check whether the password is correct.
b. Print "Login Successful" if both match; otherwise, an error message will appear.`,
    code: String.raw`saved_user, saved_pass = "admin", "1234"
username = input("Enter username: ")
password = input("Enter password: ")

if username == saved_user:
    if password == saved_pass:
        print("Login Successful")
    else:
        print("Error: Incorrect Password")
else:
    print("Error: Incorrect Username")`,
    syntaxReason:
      'Tuple unpacking `saved_user, saved_pass = "admin", "1234"` initializes two variables on one line. Inner `if / else` is indented 8 spaces (nested inside the 4-space outer `if` block).',
    logicReason:
      "Part (a) explicitly dictates sequential dependency: evaluate `password` ONLY when `username` succeeds. Unlike a flat `if u == ... and p == ...`, nesting distinguishes whether the username or password failed.",
    dryRun:
      "Input `username='admin', password='000'` -> outer `if` is `True` -> enters inner block -> `password == saved_pass` is `False` -> prints `Error: Incorrect Password`.",
  },
  {
    qNumber: "Q16",
    title: "Electricity Bill Slab Calculator",
    question: String.raw`Write a program to accept electricity units consumed.
- If units ≤ 100 → print "No charge".
- If units > 100:
  - If ≤ 200 → charge ₹5 per unit above 100.
  - If > 200 → charge ₹10 per unit above 200.`,
    code: String.raw`units = float(input("Enter electricity units consumed: "))

if units < 0:
    print("Invalid units")
elif units <= 100:
    print("No charge")
elif units <= 200:
    bill = (units - 100) * 5
    print(f"Total Bill: Rs. {bill:.2f}")
else:
    bill = (100 * 5) + (units - 200) * 10
    print(f"Total Bill: Rs. {bill:.2f}")`,
    syntaxReason:
      "Sequential slab checks (`< 0`, `<= 100`, `<= 200`, `else`) compute piecewise linear functions.",
    logicReason:
      "Slab billing is cumulative (marginal), NOT flat-rate: the first `100` units are always free, the next `100` units (`101-200`) are billed at Rs.5 (`max = 100 * 5 = Rs.500`), and ONLY units exceeding `200` (`units - 200`) are billed at Rs.10. Multiplying `units * 10` directly is a classic exam mistake.",
    dryRun:
      "For `300` units: `1-100` = Rs.0; `101-200` = `100 * 5 = Rs.500`; `201-300` = `(300 - 200) * 10 = Rs.1000` -> Total = `Rs.1500.00`. For `350` units -> `500 + 1500 = Rs.2000.00`.",
  },
];

const file02Questions: PythonLabQuestion[] = [
  {
    qNumber: "Q1",
    title: "Day Number (1-7) to Weekday Name",
    question:
      "Write a program that prompts the user to input a number from 1 to 7. The program should display the corresponding day for the given number. For example, if the user types 1, the output should be Sunday. If the user types 7, the output should be Saturday. The user should get an error message if the number is not between 1 and 7.",
    code: String.raw`day = int(input("Enter a number (1-7): "))

if day == 1:
    print("Sunday")
elif day == 2:
    print("Monday")
elif day == 3:
    print("Tuesday")
elif day == 4:
    print("Wednesday")
elif day == 5:
    print("Thursday")
elif day == 6:
    print("Friday")
elif day == 7:
    print("Saturday")
else:
    print("Error: Number must be between 1 and 7")`,
    syntaxReason:
      "Multi-way branching with `if / elif / else` tests discrete integer values `1` through `7` using `==`.",
    logicReason:
      "Every integer outside `[1, 7]` falls into the final `else` branch. Note that in Python 3.10+, `match / case` or a dictionary lookup `{1: 'Sunday', ...}.get(day, 'Error')` gives the same $O(1)$ mapping.",
    dryRun:
      "Input `1` -> prints `Sunday`. Input `9` -> skips all 7 branches -> `else` prints `Error: Number must be between 1 and 7`.",
  },
  {
    qNumber: "Q2",
    title: "BMI Calculator and Classification",
    question: String.raw`Write a program that prompts the user to enter their weight (in kilograms) and height (in meters). The program should calculate the Body Mass Index (BMI) using the formula: BMI = weight / (height * height). The program should then classify the BMI into one of the following categories:
a. Less than 18.5 - Underweight
b. BMI between 18.5 and 24.9 - Normal weight
c. BMI between 25 and 29.9 - Overweight
d. BMI 30 or greater - Obesity`,
    code: String.raw`weight = float(input("Enter weight (kg): "))
height = float(input("Enter height (m): "))

if weight <= 0 or height <= 0:
    print("Invalid weight or height")
else:
    bmi = weight / (height * height)
    print(f"BMI: {bmi:.2f}")
    if bmi < 18.5:
        print("Underweight")
    elif bmi < 25:
        print("Normal weight")
    elif bmi < 30:
        print("Overweight")
    else:
        print("Obesity")`,
    syntaxReason:
      "Parentheses around `(height * height)` override left-to-right `/` and `*` precedence (otherwise `weight / height * height` would compute `(weight / height) * height = weight`!).",
    logicReason:
      "Guarding `height <= 0` stops `ZeroDivisionError`. Using continuous intervals `< 18.5`, `< 25`, `< 30`, `else` prevents floating-point values like `24.94` from falling through a gap between `24.9` and `25`.",
    dryRun:
      "Input `weight=70, height=1.75` -> `bmi = 70 / 3.0625 = 22.86` -> `< 18.5` (`False`) -> `< 25` (`True`) -> `Normal weight`.",
  },
  {
    qNumber: "Q3",
    title: "Roots of a Quadratic Equation",
    question: String.raw`The roots of the quadratic equation ax² + bx + c = 0, the following formula gives a ≠ 0: (-b ± √(b² - 4ac)) / (2a).
In this formula, the term b² - 4ac is called the discriminant. If b² - 4ac = 0, the equation has two equal roots. If b² - 4ac > 0, the equation has two real roots. If b² - 4ac < 0, the equation has two complex roots.
Write a program that prompts the user to input the value of a (the coefficient of x²), b (the coefficient of x), and c (the constant term), and outputs the roots of the quadratic equation.`,
    code: String.raw`import math

a = float(input("Enter a (non-zero): "))
b = float(input("Enter b: "))
c = float(input("Enter c: "))

if a == 0:
    print("Not a quadratic equation (a cannot be 0)")
else:
    d = b**2 - 4*a*c
    if d > 0:
        r1 = (-b + math.sqrt(d)) / (2 * a)
        r2 = (-b - math.sqrt(d)) / (2 * a)
        print(f"Two real roots: {r1:.2f} and {r2:.2f}")
    elif d == 0:
        r = -b / (2 * a)
        print(f"Two equal roots: {r:.2f}")
    else:
        real_part = -b / (2 * a)
        imag_part = math.sqrt(-d) / (2 * a)
        print(f"Two complex roots: {real_part:.2f}+{imag_part:.2f}i and {real_part:.2f}-{imag_part:.2f}i")`,
    syntaxReason:
      "`math.sqrt(x)` computes real square roots for $x \\ge 0$ and raises `ValueError` for $x < 0$. Exponentiation `b**2` binds tighter than unary `-` and `*`.",
    logicReason:
      "First enforce $a \\neq 0$ (if $a = 0$, the equation is linear and `2 * a` divides by zero). When discriminant $d < 0$, compute $\\sqrt{-d}$ separately for the imaginary coefficient (alternatively `cmath.sqrt(d)` handles complex numbers natively).",
    dryRun:
      "Input `a=1, b=-5, c=6` -> `d = 25 - 24 = 1 > 0` -> roots `3.00` and `2.00`. Input `a=1, b=2, c=5` -> `d = -16 < 0` -> `-1.00+2.00i` and `-1.00-2.00i`.",
  },
  {
    qNumber: "Q4",
    title: "Monthly Telephone Bill Calculator",
    question: String.raw`Write a program that prompts the user to input the number of calls and calculates the monthly telephone bills as per the following rule:
a. Minimum Rs. 200 for up to 100 calls.
b. Plus Rs. 0.60 per call for the next 50 calls.
c. Plus Rs. 0.50 per call for the next 50 calls.
d. Plus Rs. 0.40 per call for any call beyond 200 calls.`,
    code: String.raw`calls = int(input("Enter number of calls: "))

if calls < 0:
    print("Invalid number of calls")
elif calls <= 100:
    bill = 200.0
elif calls <= 150:
    bill = 200.0 + (calls - 100) * 0.60
elif calls <= 200:
    bill = 200.0 + (50 * 0.60) + (calls - 150) * 0.50
else:
    bill = 200.0 + (50 * 0.60) + (50 * 0.50) + (calls - 200) * 0.40

if calls >= 0:
    print(f"Monthly Telephone Bill: Rs. {bill:.2f}")`,
    syntaxReason:
      "Four cumulative `if / elif / else` slab tiers with floating-point per-call multipliers (`0.60`, `0.50`, `0.40`).",
    logicReason:
      "The word **'Plus'** means each slab adds onto full previous slabs: `0-100` costs fixed `200`, `101-150` adds up to `50*0.60 = 30` (subtotal `230`), `151-200` adds up to `50*0.50 = 25` (subtotal `255`), and calls `> 200` add `(calls - 200) * 0.40`.",
    dryRun:
      "For `220` calls: `200 + 30 + 25 + (20 * 0.40) = 200 + 30 + 25 + 8 = Rs. 263.00`.",
  },
  {
    qNumber: "Q5",
    title: "Bus Fare with Age-Based Discount",
    question: String.raw`Write a Python program that accepts the age of a passenger and the distance to be travelled (in km). The bus fare is calculated at the rate of ₹5 per km. Apply the following conditions:
a. If the passenger is a child (< 12 years), they get a 50% discount.
b. If the passenger is a senior citizen (≥ 60 years), they get a 30% discount.
c. Otherwise, charge the full fare.`,
    code: String.raw`age = int(input("Enter passenger age: "))
distance = float(input("Enter distance (km): "))

if age < 0 or distance < 0:
    print("Invalid input")
else:
    fare = distance * 5.0
    if age < 12:
        fare *= 0.50
    elif age >= 60:
        fare *= 0.70
    print(f"Total Bus Fare: Rs. {fare:.2f}")`,
    syntaxReason:
      "Augmented assignment `fare *= 0.70` computes `fare = fare * 0.70` (paying 70% after a 30% discount).",
    logicReason:
      "Computing base `fare = distance * 5.0` once before applying the age discount follows DRY (Don't Repeat Yourself) and avoids multiplying by `5` in three separate branches.",
    dryRun:
      "Input `age=65, distance=40` -> base `200.0` -> `age >= 60` (`True`) -> `200.0 * 0.70 = Rs. 140.00`.",
  },
  {
    qNumber: "Q6",
    title: "Library Late Book Return Fine",
    question: String.raw`Write a Python program that accepts the number of days a library book is returned late and calculates the fine according to the following rules:
i. If the book is returned within 1–5 days, → fine is ₹2 per day.
ii. If returned within 6–10 days, → fine is ₹3 per day.
iii. If returned within 11–30 days, → fine is ₹5 per day.
iv. If returned after 30 days → the membership is cancelled.`,
    code: String.raw`days = int(input("Enter number of days late: "))

if days < 0:
    print("Invalid number of days")
elif days == 0:
    print("Returned on time! Fine: Rs. 0")
elif days <= 5:
    print(f"Fine: Rs. {days * 2}")
elif days <= 10:
    print(f"Fine: Rs. {days * 3}")
elif days <= 30:
    print(f"Fine: Rs. {days * 5}")
else:
    print("Membership cancelled!")`,
    syntaxReason:
      "Ascending `<=` boundary ladder handles ranges `[1, 5]`, `[6, 10]`, `[11, 30]`, and `> 30`.",
    logicReason:
      "Note the difference from Q4/Q16: here the rule assigns a flat per-day rate based on which bracket `days` falls into (`days * rate`), rather than cumulative slabs, and `days == 0` must be checked so on-time returns pay `0`.",
    dryRun:
      "Input `8` -> falls into `<= 10` -> `8 * 3 = Rs. 24`. Input `31` -> falls into `else` -> `Membership cancelled!`.",
  },
];

export const pythonUnit1DecisionSelectionModule: LearningModule = {
  id: "unit-1-decision-making-selection",
  title: "Unit 1A: Decision Making & Selection Statements (22 Q&A)",
  description:
    "Complete lab solutions for File 01 (16 questions on if/elif/else, nested login, leap year, electricity slabs) and File 02 (6 applied selection programs: weekday, BMI, quadratic roots, telephone bill, bus fare, library fine) — each with Python code, theory, syntax breakdown, and dry runs.",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "Python Unit 1",
    "if elif else",
    "Selection Statements",
    "Lab Practical",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Unit 1A: Decision Making & Selection Statements

> **Coverage**: Lab Sheet **01** (Q1–Q16) + Lab Sheet **02** (Q1–Q6) — **22 Complete Programs**  
> Every program includes runnable **Python 3 code**, **Syntax & Theory**, **Logic / Exam Trap**, and a **Dry Run trace**.`,
    [
      {
        heading: "File 01 — Decision Making using if, elif, else (Q1–Q16)",
        intro: `**Core Theory Primer — Boolean Logic, Control Flow & Precedence:**
1. **Input & Type Casting:** \`input()\` always returns \`str\`. Comparing strings (\`"9" > "10"\`) uses lexicographical ASCII order (\`True\`!), so always cast numeric inputs via \`int()\` or \`float()\`.
2. **Selection Semantics (\`if / elif / else\`):** Python evaluates conditions top-to-bottom and executes **only the first \`True\` branch**, skipping the rest (short-circuit control flow). Always order overlapping thresholds monotonically (e.g., \`>= 90 -> >= 75 -> >= 60\`).
3. **Operator Precedence (High -> Low):** Arithmetic (\`**\`, \`*\`, \`/\`, \`%\`) -> Comparisons (\`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\`, \`in\`) -> \`not\` -> \`and\` -> \`or\`. Use parentheses whenever mixing \`and\` with \`or\`.
4. **Indentation Rule:** Colons (\`:\`) open a block; consistent 4-space indentation defines block scope instead of curly braces \`{}\`.`,
        questions: file01Questions,
      },
      {
        heading: "File 02 — Selection Statements (Q1–Q6)",
        intro: `**Core Theory Primer — Applied Branching, Domain Guards & Slab Models:**
1. **Guard Clauses First:** Validate impossible inputs (\`height <= 0\`, \`a == 0\`, \`days < 0\`) before division or domain logic so your program never crashes with \`ZeroDivisionError\` or \`ValueError\` during viva testing.
2. **Cumulative vs. Bracket Slabs:**
   - **Cumulative/Marginal (Electricity, Telephone):** Subtract previous tier upper limits (\`(units - 200) * 10 + 500\`).
   - **Flat Bracket (Library Fine):** Apply the matching bracket's multiplier directly (\`days * rate\`).
3. **Continuous Float Ranges:** Avoid gaps between decimal boundaries (e.g., \`24.9\` to \`25\`) by chaining strict upper bounds (\`< 18.5\`, \`< 25\`, \`< 30\`).`,
        questions: file02Questions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u1a-q1",
      question:
        "Why must the leap year condition combine (year % 400 == 0) with (year % 4 == 0 and year % 100 != 0) using OR instead of AND?",
      options: [
        "Because Python does not support three AND conditions",
        "Because a year divisible by 400 is also divisible by 100, so joining all three with AND can never be True",
        "Because % 400 has lower precedence than % 4",
        "Because OR runs faster than AND in Python",
      ],
      correctAnswer: 1,
      explanation:
        "Any multiple of 400 (like 2000) has year % 100 == 0, making year % 100 != 0 False. Using OR separates century leap years (% 400 == 0) from non-century leap years (% 4 == 0 and % 100 != 0).",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Leap Year Logic",
    },
    {
      id: "py-u1a-q2",
      question:
        "Using File 01 Q16 electricity slabs (<=100 free, 101-200 @ Rs.5/unit above 100, >200 @ Rs.10/unit above 200), what is the total bill for 300 units?",
      options: ["Rs. 3000", "Rs. 1000", "Rs. 1500", "Rs. 2000"],
      correctAnswer: 2,
      explanation:
        "First 100 units = Rs. 0; next 100 units (101-200) = 100 * 5 = Rs. 500; remaining 100 units (>200) = 100 * 10 = Rs. 1000. Total = Rs. 1500.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Cumulative Slabs",
    },
    {
      id: "py-u1a-q3",
      question:
        "In Q6 (Largest of 3 numbers), why should you write `a >= b and a >= c` instead of `a > b and a > c`?",
      options: [
        "Python raises a SyntaxError with strict > on three variables",
        "If the two largest numbers are equal (e.g., 10, 10, 5), strict > fails both if and elif and prints 5",
        ">= works for floats while > only works for integers",
        "and requires >= operators",
      ],
      correctAnswer: 1,
      explanation:
        "When a == b > c (such as 10, 10, 5), a > b is False and b > a is False, so strict > falls through to else and outputs c (5) wrongly.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Boundary Conditions",
    },
  ],
};
