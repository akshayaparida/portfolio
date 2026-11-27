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
      "`float(input(...))` handles both integers and decimals; `if / elif / else` ends with `:` and indents 4 spaces.",
    logicReason:
      "Three mutually exclusive outcomes only need two checks (`> 0` and `< 0`); `else` catches `0` automatically without extra comparison.",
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
      "`int(...)` parses whole numbers; `%` is the modulo (remainder) operator and `==` checks equality.",
    logicReason:
      "Every integer divided by `2` leaves remainder `0` (even) or `1` (odd).",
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
      'f-string `f"{a} ..."` embeds variable values directly inside output text.',
    logicReason:
      "Checking `a > b`, `b > a`, and `else` avoids falsely printing one number is larger when both inputs are equal.",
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
      "`>=` checks greater-than-or-equal-to; negative ages are validated first.",
    logicReason:
      "Age `18` itself must be eligible (`>=`, not `>`), and guarding `< 0` prevents nonsensical negative ages from reaching `else`.",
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
      "`.strip().lower()` trims whitespace and converts uppercase to lowercase; `in` checks string membership.",
    logicReason:
      "`len(ch) != 1 or not ch.isalpha()` stops digits, symbols, or words from falling into `else` and being mislabeled as consonants.",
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
      "`and` requires both relational comparisons to evaluate to `True`.",
    logicReason:
      "Use `>=` rather than `>`. On equal top inputs like `(10, 10, 5)`, strict `>` fails both `if` and `elif` and wrongly prints `5`.",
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
      "`0 <= marks <= 100` uses Python's chained comparison; `not (...)` rejects out-of-range scores.",
    logicReason:
      "Thresholds must descend (`90 -> 75 -> 60 -> 40`) because `elif` stops at the first match; checking `>= 40` first would give `95` a `D`.",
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
      "`!=` checks not-equal; `and` binds tighter than `or`, with parentheses clarifying the two conditions.",
    logicReason:
      "Century years (e.g., `1900`) divide by `4` but are NOT leap years unless also divisible by `400` (e.g., `2000`). Never join all three with `and`.",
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
      "`:.2f` formats floating-point currency amounts to two decimal places.",
    logicReason:
      "Comparing `sp > cp`, `cp > sp`, and `else` covers gain, loss, and exact break-even cleanly.",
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
    syntaxReason: "Combines two modulo remainder checks with `and`.",
    logicReason:
      "Both remainders must be `0` simultaneously (`77` passes; `14` or `22` fails).",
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
      "Uses nested conditional expressions inside `> 0` / `< 0` and `try / except ValueError` to catch non-numeric string inputs.",
    logicReason:
      'Outer branch classifies sign while inner `% 2 == 0` classifies parity; `try/except` prevents crashing when a string like `"abc"` is entered.',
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
    syntaxReason: "Sequential `if / elif / else` range thresholds.",
    logicReason:
      "Since `< 15` is handled by `if`, `elif temp <= 25` implicitly represents the `15` to `25` range.",
  },
  {
    qNumber: "Q13",
    title: "Month Number (1-12) to Number of Days",
    question:
      "Write a program that accepts a month number (1-12) and displays the number of days in that month.",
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
      "`month in (4, 6, 9, 11)` checks tuple membership instead of writing four `or` comparisons.",
    logicReason:
      "Validate `1-12` first, isolate February (`2`) and the four 30-day months, leaving `else` for all seven 31-day months.",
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
      "`.strip()` removes stray spaces around the operator before equality comparisons.",
    logicReason:
      "Guarding `b != 0` inside the `/` branch prevents `ZeroDivisionError` during practical testing.",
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
      "Nested `if / else` indented 4 extra spaces inside the outer `if username == saved_user:` block.",
    logicReason:
      "Follows part (a) literally by checking the password only after verifying the username, enabling distinct error feedback.",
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
      "Cumulative `if / elif / else` slab ranges with `:.2f` formatting.",
    logicReason:
      "Tiered billing! For `350` units: first `100` = Rs.0, next `100` (`101-200`) = `100 * 5 = Rs.500`, remaining `150` (`> 200`) = `150 * 10 = Rs.1500` -> Total `Rs.2000`.",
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
      "Uses `if / elif / else` exact equality checks `==` for integers `1` through `7`.",
    logicReason:
      "Any number outside `1-7` (such as `0`, `8`, or `-2`) falls cleanly into `else` to display the error message.",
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
      "Guards `height <= 0` before division and formats BMI with `:.2f`.",
    logicReason:
      "Using `< 18.5`, `< 25`, `< 30`, `else` leaves zero boundary gaps for values like `24.95` between `24.9` and `25`.",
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
      "Imports `math.sqrt` and checks `a == 0` first to avoid dividing by zero in `2 * a`.",
    logicReason:
      "When `d < 0`, `math.sqrt(d)` raises `ValueError`, so take `math.sqrt(-d)` and print the imaginary `i` component explicitly.",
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
      "Cumulative bracket additions using floating-point rates (`0.60`, `0.50`, `0.40`).",
    logicReason:
      "First `100` calls have a flat minimum of `Rs.200`, calls `101-150` add up to `50*0.60 = Rs.30`, calls `151-200` add up to `50*0.50 = Rs.25`, and calls `> 200` add `0.40` each.",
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
      "Compound multiplication assignment (`*=`) applies `50%` (`0.50` payable) or `30%` discount (`0.70` payable).",
    logicReason:
      "Compute base `fare = distance * 5.0` once, then adjust by mutually exclusive age tiers.",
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
      "Ordered upper bounds (`<= 5`, `<= 10`, `<= 30`) with `else` catching `> 30`.",
    logicReason:
      "Checking `days <= 0` first ensures on-time returns (`0`) or negative entries don't get charged or cancelled.",
  },
];

export const pythonUnit1DecisionSelectionModule: LearningModule = {
  id: "unit-1-decision-making-selection",
  title: "Unit 1A: Decision Making & Selection Statements (22 Q&A)",
  description:
    "Complete lab solutions for File 01 (16 questions on if/elif/else, nested login, leap year, electricity slabs) and File 02 (6 applied selection programs: weekday, BMI, quadratic roots, telephone bill, bus fare, library fine) — each with Python code, syntax breakdown, and exam logic.",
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
> Every program includes runnable **Python 3 code**, **Syntax notes**, and the **Logic / Exam Trap reason**.`,
    [
      {
        heading: "File 01 — Decision Making using if, elif, else (Q1–Q16)",
        questions: file01Questions,
      },
      {
        heading: "File 02 — Selection Statements (Q1–Q6)",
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
