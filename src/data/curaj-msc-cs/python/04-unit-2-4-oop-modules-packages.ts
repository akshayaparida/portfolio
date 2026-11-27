import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const oopQuestions: PythonLabQuestion[] = [
  {
    qNumber: "OOP Q1",
    title: "Student Class with Attributes",
    question:
      "Create a class named Student with attributes name and roll_no. Create an object and display its attributes.",
    code: String.raw`class Student:
    def __init__(self, name, roll_no):
        self.name = name
        self.roll_no = roll_no

s1 = Student("Akshaya", 101)
print("Name:", s1.name)
print("Roll No:", s1.roll_no)`,
    syntaxReason:
      "`__init__(self, ...)` initializes instance attributes stored on `self`.",
    logicReason:
      "Every object gets its own independent `name` and `roll_no` attributes accessed via dot notation.",
  },
  {
    qNumber: "OOP Q2",
    title: "Rectangle Class with Constructor",
    question:
      "Create a class Rectangle that calculates area and perimeter using a constructor to initialize length and breadth.",
    code: String.raw`class Rectangle:
    def __init__(self, length, breadth):
        self.length = length
        self.breadth = breadth

    def area(self):
        return self.length * self.breadth

    def perimeter(self):
        return 2 * (self.length + self.breadth)

r = Rectangle(10, 5)
print("Area:", r.area(), "| Perimeter:", r.perimeter())`,
    syntaxReason:
      "Instance methods accept `self` as first parameter to read `self.length` and `self.breadth`.",
    logicReason:
      "Encapsulating dimensions inside the object avoids passing length/breadth repeatedly to separate functions.",
  },
  {
    qNumber: "OOP Q3",
    title: "BankAccount Class (Deposit, Withdraw, Balance)",
    question:
      "Implement a class BankAccount with methods to deposit, withdraw, and display balance.",
    code: String.raw`class BankAccount:
    def __init__(self, holder, balance=0.0):
        self.holder = holder
        self.balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            print(f"Deposited Rs.{amount:.2f}")
        else:
            print("Invalid deposit amount")

    def withdraw(self, amount):
        if amount <= 0:
            print("Invalid amount")
        elif amount > self.balance:
            print("Insufficient balance")
        else:
            self.balance -= amount
            print(f"Withdrew Rs.{amount:.2f}")

    def display_balance(self):
        print(f"{self.holder} Balance: Rs.{self.balance:.2f}")

acc = BankAccount("Riya", 1000)
acc.deposit(500)
acc.withdraw(300)
acc.display_balance()`,
    syntaxReason:
      "Default parameter `balance=0.0` allows creating empty or funded accounts.",
    logicReason:
      "Validating `amount > self.balance` and `amount <= 0` prevents negative balance corruption.",
  },
  {
    qNumber: "OOP Q4",
    title: "Single Inheritance (Person -> Employee)",
    question:
      "Demonstrate inheritance by creating base class Person and derived class Employee adding salary and department.",
    code: String.raw`class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

class Employee(Person):
    def __init__(self, name, age, salary, department):
        super().__init__(name, age)
        self.salary = salary
        self.department = department

    def show(self):
        print(f"{self.name} ({self.age}) - {self.department}, Rs.{self.salary}")

emp = Employee("Ananya", 26, 65000, "Engineering")
emp.show()`,
    syntaxReason:
      "`class Employee(Person):` inherits from `Person`; `super().__init__(name, age)` initializes base attributes.",
    logicReason:
      "Reuses `Person`'s initialization without duplicating `self.name` and `self.age` assignments.",
  },
  {
    qNumber: "OOP Q5",
    title: "Method Overriding (Shape -> Circle & Square)",
    question:
      "Demonstrate method overriding by creating base class Shape with area() and derived classes Circle and Square overriding area().",
    code: String.raw`import math

class Shape:
    def area(self):
        return 0

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r * self.r

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

for s in [Circle(5), Square(4)]:
    print(f"{type(s).__name__} Area: {s.area():.2f}")`,
    syntaxReason:
      "Subclasses define a method with the exact same name `area(self)` as `Shape`.",
    logicReason:
      "Python dispatches `s.area()` dynamically at runtime to the subclass's overridden implementation.",
  },
  {
    qNumber: "OOP Q6",
    title: "Polymorphism with Common Interface (Cat, Dog, Cow)",
    question:
      "Demonstrate polymorphism by creating classes Cat, Dog, and Cow having sound(), and call them using a common interface.",
    code: String.raw`class Cat:
    def sound(self):
        return "Meow"

class Dog:
    def sound(self):
        return "Bark"

class Cow:
    def sound(self):
        return "Moo"

def make_sound(animal):
    print(animal.sound())

for pet in [Cat(), Dog(), Cow()]:
    make_sound(pet)`,
    syntaxReason:
      "`make_sound(animal)` uses Python duck typing — any object implementing `.sound()` works without sharing a base class.",
    logicReason:
      "The same interface call `animal.sound()` produces different behaviors depending on the object passed.",
  },
  {
    qNumber: "OOP Q7",
    title: "Multiple Inheritance (Teacher + Researcher -> Professor)",
    question:
      "Demonstrate multiple inheritance by creating two base classes Teacher and Researcher, and a derived class Professor inheriting from both.",
    code: String.raw`class Teacher:
    def teach(self):
        print("Teaching M.Sc. Computer Science")

class Researcher:
    def research(self):
        print("Publishing Algorithms research")

class Professor(Teacher, Researcher):
    def role(self):
        print("Professor duties:")
        self.teach()
        self.research()

prof = Professor()
prof.role()`,
    syntaxReason:
      "`class Professor(Teacher, Researcher):` lists multiple parent classes separated by commas.",
    logicReason:
      "Python resolves inherited methods following Method Resolution Order (MRO) left-to-right (`Teacher` then `Researcher`).",
  },
  {
    qNumber: "OOP Q8",
    title: "Using super() in Derived Class Constructor",
    question:
      "Demonstrate super() by creating base class Person and derived class Student using super() to initialize base attributes.",
    code: String.raw`class Person:
    def __init__(self, name, city):
        self.name = name
        self.city = city

class Student(Person):
    def __init__(self, name, city, roll_no, course):
        super().__init__(name, city)
        self.roll_no = roll_no
        self.course = course

    def display(self):
        print(f"[{self.roll_no}] {self.name} ({self.city}) - {self.course}")

st = Student("Karan", "Ajmer", 12, "M.Sc. CS")
st.display()`,
    syntaxReason:
      "`super().__init__(name, city)` automatically passes `self` to the parent constructor.",
    logicReason:
      "Using `super()` is preferred over `Person.__init__(self, ...)` because it respects cooperative multiple inheritance (MRO).",
  },
  {
    qNumber: "OOP Q9",
    title: "Library Management System (Menu-Driven OOP)",
    question:
      "Write a Python program to develop a simple Library Management System using Object-Oriented Programming (OOP) concepts. Create suitable classes to represent books and the library. The system should provide options to add new books, display the list of books, issue an available book, and return an issued book. Use appropriate methods and attributes to manage the availability and status of books.",
    code: String.raw`class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author
        self.is_issued = False

class Library:
    def __init__(self):
        self.books = []

    def add_book(self, title, author):
        self.books.append(Book(title, author))
        print(f"Added '{title}'")

    def display_books(self):
        if not self.books:
            print("Library is empty")
            return
        for b in self.books:
            status = "Issued" if b.is_issued else "Available"
            print(f"- {b.title} by {b.author} [{status}]")

    def issue_book(self, title):
        for b in self.books:
            if b.title.lower() == title.lower():
                if not b.is_issued:
                    b.is_issued = True
                    print(f"Issued '{b.title}'")
                else:
                    print("Book is already issued")
                return
        print("Book not found")

    def return_book(self, title):
        for b in self.books:
            if b.title.lower() == title.lower():
                if b.is_issued:
                    b.is_issued = False
                    print(f"Returned '{b.title}'")
                else:
                    print("Book was not issued")
                return
        print("Book not found")

lib = Library()
while True:
    print("\n1.Add  2.Display  3.Issue  4.Return  5.Exit")
    ch = input("Choice: ").strip()
    if ch == "1":
        lib.add_book(input("Title: "), input("Author: "))
    elif ch == "2":
        lib.display_books()
    elif ch == "3":
        lib.issue_book(input("Title to issue: "))
    elif ch == "4":
        lib.return_book(input("Title to return: "))
    elif ch == "5":
        break`,
    syntaxReason:
      "Composition (`Library` holds a list of `Book` objects) combined with a `while True:` menu loop.",
    logicReason:
      "Storing `is_issued` boolean on each `Book` cleanly prevents double-issuing an already borrowed book.",
  },
  {
    qNumber: "OOP Q10",
    title: "ATM System (Menu-Driven OOP with Validation)",
    question:
      "Write a Python program to develop a simple ATM System using OOP concepts. The system should provide options to check balance, deposit money, withdraw money, and display account details, with appropriate validations.",
    code: String.raw`class ATM:
    def __init__(self, acc_no, holder, pin, balance=0.0):
        self.acc_no = acc_no
        self.holder = holder
        self.__pin = pin
        self.balance = balance

    def verify_pin(self, entered_pin):
        return self.__pin == entered_pin

    def check_balance(self):
        print(f"Current Balance: Rs.{self.balance:.2f}")

    def deposit(self, amt):
        if amt <= 0:
            print("Amount must be positive")
        else:
            self.balance += amt
            print(f"Deposited Rs.{amt:.2f}")

    def withdraw(self, amt):
        if amt <= 0:
            print("Amount must be positive")
        elif amt > self.balance:
            print("Insufficient funds")
        else:
            self.balance -= amt
            print(f"Withdrew Rs.{amt:.2f}")

    def account_details(self):
        print(f"Account: {self.acc_no} | Holder: {self.holder} | Balance: Rs.{self.balance:.2f}")

atm = ATM("ACC1001", "Akshaya", "4321", 5000.0)
if atm.verify_pin(input("Enter PIN: ")):
    while True:
        print("\n1.Balance 2.Deposit 3.Withdraw 4.Details 5.Exit")
        op = input("Choice: ").strip()
        if op == "1": atm.check_balance()
        elif op == "2": atm.deposit(float(input("Amount: ")))
        elif op == "3": atm.withdraw(float(input("Amount: ")))
        elif op == "4": atm.account_details()
        elif op == "5": break
else:
    print("Invalid PIN")`,
    syntaxReason:
      "Double-underscore `self.__pin` demonstrates data hiding (name mangling) in Python OOP.",
    logicReason:
      "Authenticates PIN before entering the menu loop and guards invalid/overdraft amounts inside methods.",
  },
];

const moduleQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Modules Q1",
    title: "User-Defined math_operations Module",
    question:
      "Write a Python program to create a module named math_operations containing functions for addition, subtraction, multiplication, and division. Import this module into another program and use all its functions.",
    code: String.raw`# --- File 1: math_operations.py ---
def add(a, b): return a + b
def subtract(a, b): return a - b
def multiply(a, b): return a * b
def divide(a, b): return a / b if b != 0 else "Cannot divide by zero"

# --- File 2: main.py (in same directory) ---
import math_operations

print(math_operations.add(10, 5))
print(math_operations.subtract(10, 5))
print(math_operations.multiply(10, 5))
print(math_operations.divide(10, 5))`,
    syntaxReason:
      "Any `.py` file is a module; `import math_operations` imports its namespace.",
    logicReason:
      "Both files must sit in the same directory (or on `sys.path`) so Python locates `math_operations.py`.",
  },
  {
    qNumber: "Modules Q2",
    title: "Built-in math Module Constants & sqrt",
    question:
      "Import the built-in math module and display the values of pi, e, and the square root of 25.",
    code: String.raw`import math

print("pi:", math.pi)
print("e:", math.e)
print("sqrt(25):", math.sqrt(25))`,
    syntaxReason:
      "`math.pi` and `math.e` are module constants; `math.sqrt(25)` returns `5.0` (float).",
    logicReason:
      "Using `math` avoids hardcoded approximations and keeps standard precision.",
  },
  {
    qNumber: "Modules Q3",
    title: "Custom area Module",
    question:
      "Create a module named area that contains functions to calculate the area of a circle, rectangle, and triangle. Import and use these functions in another Python file.",
    code: String.raw`# --- File 1: area.py ---
import math
def circle(r): return math.pi * r * r
def rectangle(l, b): return l * b
def triangle(b, h): return 0.5 * b * h

# --- File 2: main.py ---
import area
print("Circle:", round(area.circle(7), 2))
print("Rectangle:", area.rectangle(10, 4))
print("Triangle:", area.triangle(6, 8))`,
    syntaxReason:
      "Namespace prefix `area.` avoids name collisions with variables in `main.py`.",
    logicReason:
      "Separating geometry formulas into `area.py` makes them reusable across multiple scripts.",
  },
  {
    qNumber: "Modules Q4",
    title: "Selective Import (from math import sqrt, factorial)",
    question:
      "Write a Python program that imports specific functions (sqrt, factorial) from the math module and demonstrates their use.",
    code: String.raw`from math import sqrt, factorial

print("sqrt(49):", sqrt(49))
print("factorial(5):", factorial(5))`,
    syntaxReason:
      "`from module import name1, name2` binds only those symbols directly into the current namespace.",
    logicReason:
      "No `math.` prefix is needed when calling `sqrt()` and `factorial()` directly.",
  },
  {
    qNumber: "Modules Q5",
    title: "Formatted Date and Time Using datetime",
    question:
      "Import the datetime module and print the current date and time in a formatted way (e.g., '12-Nov-2025, 10:30 AM').",
    code: String.raw`from datetime import datetime

now = datetime.now()
print("Formatted:", now.strftime("%d-%b-%Y, %I:%M %p"))`,
    syntaxReason:
      "`strftime` format codes: `%d` day, `%b` short month, `%Y` 4-digit year, `%I` 12-hour clock, `%M` minutes, `%p` AM/PM.",
    logicReason:
      "Exam favorite: remember `%I` (12-hr) pairs with `%p` (AM/PM), whereas `%H` is 24-hour.",
  },
  {
    qNumber: "Modules Q6",
    title: "utilities Package (string_utils & number_utils)",
    question: String.raw`Write a Python package named utilities that contains two modules:
- string_utils.py – with a function to count vowels in a string.
- number_utils.py – with a function to check whether a number is prime.
Import and use both modules in a main program.`,
    code: String.raw`# Folder layout:
# utilities/
#   __init__.py
#   string_utils.py
#   number_utils.py
# main.py

# --- utilities/string_utils.py ---
def count_vowels(s):
    return sum(1 for ch in s.lower() if ch in "aeiou")

# --- utilities/number_utils.py ---
def is_prime(n):
    if n < 2: return False
    return all(n % d != 0 for d in range(2, int(n**0.5) + 1))

# --- main.py (outside utilities/) ---
from utilities import string_utils, number_utils
print("Vowels:", string_utils.count_vowels("Hello World"))
print("Is 29 prime?", number_utils.is_prime(29))`,
    syntaxReason:
      "A Python package is a folder containing `__init__.py` (can be empty) alongside submodule files.",
    logicReason:
      "CRITICAL EXAM RULE: `main.py` MUST run from the parent directory outside `utilities/`, not inside `utilities/`.",
  },
  {
    qNumber: "Modules Q7",
    title: "Random Integer Using random Module",
    question:
      "Demonstrate the random module by generating a random integer between 1 and 100.",
    code: String.raw`import random

num = random.randint(1, 100)
print("Random integer (1-100):", num)`,
    syntaxReason:
      "`random.randint(a, b)` includes BOTH endpoints `a` and `b` (`1 <= num <= 100`).",
    logicReason:
      "Unlike `randrange(1, 100)` which stops at `99`, `randint(1, 100)` can produce `100`.",
  },
  {
    qNumber: "Modules Q8",
    title: "Module Alias (import math as m)",
    question:
      "Import the math module using alias m and calculate square root, power, ceiling, and floor of given numbers.",
    code: String.raw`import math as m

print("sqrt(16):", m.sqrt(16))
print("pow(2, 5):", m.pow(2, 5))
print("ceil(4.2):", m.ceil(4.2))
print("floor(4.8):", m.floor(4.8))`,
    syntaxReason:
      "`import math as m` binds the `math` module to short identifier `m`.",
    logicReason:
      "`m.ceil(4.2)` rounds up to `5`; `m.floor(4.8)` rounds down to `4`.",
  },
  {
    qNumber: "Modules Q9",
    title: "Custom temperature Module with Alias",
    question:
      "Create a module named temperature.py containing functions to convert Celsius to Fahrenheit and Fahrenheit to Celsius. Import the module using an alias and demonstrate both conversions.",
    code: String.raw`# --- temperature.py ---
def c_to_f(c): return (c * 9 / 5) + 32
def f_to_c(f): return (f - 32) * 5 / 9

# --- main.py ---
import temperature as temp
print("25 C in F:", temp.c_to_f(25))
print("98.6 F in C:", round(temp.f_to_c(98.6), 2))`,
    syntaxReason:
      "`import temperature as temp` creates a clean alias for custom modules just like built-ins.",
    logicReason:
      "Verifies inverse consistency: $0^\\circ C = 32^\\circ F$ and $100^\\circ C = 212^\\circ F$.",
  },
  {
    qNumber: "Modules Q10",
    title: "Wildcard Import (from module import *)",
    question:
      "Import all functions from a user-defined module using `from module_name import *` and demonstrate their use.",
    code: String.raw`# Assuming math_operations.py exists from Q1:
from math_operations import *

print("Add:", add(8, 2))
print("Multiply:", multiply(8, 2))`,
    syntaxReason:
      "`from module import *` imports all public symbols (those not starting with `_`) into current scope.",
    logicReason:
      "Convenient for quick demos, though explicit imports are preferred in larger projects to avoid name clashes.",
  },
  {
    qNumber: "Modules Q11",
    title: "Directory & File Inspection with os Module",
    question:
      "Use the built-in os module to display current working directory, list files/folders, create a new directory, and check if a specified file or directory exists.",
    code: String.raw`import os

print("CWD:", os.getcwd())
print("Contents:", os.listdir("."))

folder = "test_dir"
if not os.path.exists(folder):
    os.mkdir(folder)
    print(f"Created '{folder}'")

print("Exists?", os.path.exists(folder))`,
    syntaxReason:
      "`os.getcwd()`, `os.listdir()`, `os.mkdir()`, and `os.path.exists()` cover core filesystem tasks.",
    logicReason:
      "Always guard `os.mkdir()` with `if not os.path.exists(...)` so re-running the script doesn't raise `FileExistsError`.",
  },
  {
    qNumber: "Modules Q12",
    title: "Descriptive Statistics Using statistics Module",
    question:
      "Use the statistics module to calculate mean, median, mode, and standard deviation of a given list of numbers.",
    code: String.raw`import statistics as stats

data = [10, 20, 20, 30, 40, 50]
print("Mean:", stats.mean(data))
print("Median:", stats.median(data))
print("Mode:", stats.mode(data))
print("Std Dev:", round(stats.stdev(data), 2))`,
    syntaxReason:
      "Standard library `statistics` provides `mean`, `median`, `mode`, and sample `stdev` directly.",
    logicReason:
      "`stdev()` requires at least 2 elements and computes sample standard deviation ($N-1$ denominator).",
  },
  {
    qNumber: "Modules Q13",
    title: "stringutils Package (case_utils & text_utils)",
    question:
      "Create package stringutils with case_utils.py (uppercase/lowercase) and text_utils.py (count words and characters). Import and use both.",
    code: String.raw`# --- stringutils/__init__.py --- (empty)
# --- stringutils/case_utils.py ---
def to_upper(s): return s.upper()
def to_lower(s): return s.lower()

# --- stringutils/text_utils.py ---
def word_count(s): return len(s.split())
def char_count(s): return len(s)

# --- main.py ---
from stringutils import case_utils, text_utils
txt = "Hello Python Package"
print(case_utils.to_upper(txt))
print("Words:", text_utils.word_count(txt), "| Chars:", text_utils.char_count(txt))`,
    syntaxReason:
      "Each submodule groups cohesive string helpers under the `stringutils` package.",
    logicReason:
      "Using `s.split()` for word count cleanly handles multiple spaces.",
  },
  {
    qNumber: "Modules Q14",
    title: "number_utils Package (Even/Odd, Prime, Palindrome)",
    question:
      "Create package number_utils containing modules to check whether a number is even, odd, prime, or palindrome, and demonstrate in main.",
    code: String.raw`# --- number_utils/__init__.py --- (empty)
# --- number_utils/parity.py ---
def is_even(n): return n % 2 == 0
def is_odd(n): return n % 2 != 0

# --- number_utils/checks.py ---
def is_prime(n):
    if n < 2: return False
    return all(n % d != 0 for d in range(2, int(n**0.5) + 1))

def is_palindrome(n):
    s = str(n)
    return s == s[::-1]

# --- main.py ---
from number_utils import parity, checks
n = 131
print("Even:", parity.is_even(n), "| Odd:", parity.is_odd(n))
print("Prime:", checks.is_prime(n), "| Palindrome:", checks.is_palindrome(n))`,
    syntaxReason:
      "`str(n) == str(n)[::-1]` checks numeric palindrome cleanly without modifying `n`.",
    logicReason:
      "Splits parity and number-theory checks into separate submodules inside `number_utils/`.",
  },
  {
    qNumber: "Modules Q15",
    title: "student_package (marks.py & grade.py)",
    question:
      "Create a Python package named student_package containing marks.py for calculating total and percentage and grade.py for determining the grade. Import both modules and generate a student's result.",
    code: String.raw`# --- student_package/__init__.py --- (empty)
# --- student_package/marks.py ---
def calc_total(scores): return sum(scores)
def calc_percentage(scores, max_per_sub=100):
    return (sum(scores) / (len(scores) * max_per_sub)) * 100

# --- student_package/grade.py ---
def get_grade(pct):
    if pct >= 90: return "A+"
    if pct >= 75: return "A"
    if pct >= 60: return "B"
    if pct >= 40: return "C"
    return "F"

# --- main.py ---
from student_package.marks import calc_total, calc_percentage
from student_package.grade import get_grade

scores = [85, 92, 78, 88, 90]
total = calc_total(scores)
pct = calc_percentage(scores)
print(f"Total: {total} | Percentage: {pct:.2f}% | Grade: {get_grade(pct)}")`,
    syntaxReason:
      "Deep import `from student_package.marks import calc_total, calc_percentage` pulls specific functions from a package submodule.",
    logicReason:
      "Combines modular package architecture with result calculation in a realistic mini-project.",
  },
];

export const pythonUnit2And4OopModulesModule: LearningModule = {
  id: "unit-2-4-oop-modules-packages",
  title: "Units 2 & 4: OOP, Modules & Packages (25 Q&A)",
  description:
    "All 10 OOP lab programs (classes, super(), method overriding, polymorphism, multiple inheritance, Library & ATM systems) and all 15 Modules & Packages programs (math, datetime, random, os, statistics, and multi-module packages with __init__.py).",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "Python OOP",
    "Inheritance",
    "Polymorphism",
    "Modules and Packages",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Units 2 & 4: OOP, Modules & Packages

> **Coverage**: Lab Sheet **05** (OOP Q1–Q10) + Lab Sheet **06** (Modules & Packages Q1–Q15) — **25 Complete Programs**`,
    [
      {
        heading: "File 05 — Object-Oriented Programming (Q1–Q10)",
        intro: `**Core Theory Primer — OOP Pillars, \`self\`, \`super()\` & Name Mangling:**
1. **\`self\` & \`__init__\`:** When \`obj.method()\` is called, Python passes \`obj\` automatically as the first argument \`self\`. \`__init__\` is the constructor hook called right after object creation to bind instance attributes.
2. **Encapsulation (Data Hiding):** Prefixing an attribute with double underscore (\`self.__pin\`) triggers **name mangling** (\`_ATM__pin\`), preventing accidental external tampering.
3. **Inheritance, \`super()\` & MRO:** \`class Child(Parent):\` reuses and extends parent behavior. \`super().__init__(...)\` resolves parent constructors cleanly following Python's **C3 Method Resolution Order (MRO)**—crucial in multiple inheritance (\`Professor(Teacher, Researcher)\`).
4. **Polymorphism & Overriding:** Redefining a parent method (\`area()\`) in subclasses or passing unrelated objects sharing a method name (\`sound()\`) leverages **dynamic dispatch** and **duck typing**.`,
        questions: oopQuestions,
      },
      {
        heading: "File 06 — Modules and Packages (Q1–Q15)",
        intro: `**Core Theory Primer — Namespaces, \`sys.path\` & Package Structure:**
1. **Modules vs. Packages:** Any \`.py\` file is a **module**; any folder containing \`__init__.py\` and module files is a **package**.
2. **Import Forms:** \`import mod\` (keeps \`mod.\` prefix), \`import mod as m\` (alias), \`from mod import f1, f2\` (selective binding), \`from pkg import submod\`.
3. **Execution Directory Rule:** Python looks for packages starting in the directory of the entry script (\`sys.path[0]\`). Always place \`main.py\` **outside** the package directory (\`utilities/\`, \`student_package/\`), never inside it.`,
        questions: moduleQuestions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u24-q1",
      question:
        "Where must `main.py` be placed when importing `from utilities import string_utils`?",
      options: [
        "Inside `utilities/` alongside `__init__.py`",
        "In the parent directory OUTSIDE the `utilities/` package folder",
        "Inside Python's `Lib/` folder only",
        "Anywhere on the desktop",
      ],
      correctAnswer: 1,
      explanation:
        "Python searches the script's directory (the parent of `utilities/`) for a package folder named `utilities` containing `__init__.py`. Running `main.py` inside `utilities/` causes `ModuleNotFoundError: No module named 'utilities'`.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Python Packages",
    },
    {
      id: "py-u24-q2",
      question:
        "Which `strftime` format string produces `'12-Nov-2025, 10:30 AM'`?",
      options: [
        "`%D-%M-%Y, %H:%M`",
        "`%d-%b-%Y, %I:%M %p`",
        "`%d-%B-%y, %H:%m %P`",
        "`%Y-%m-%d %I:%M`",
      ],
      correctAnswer: 1,
      explanation:
        "`%d` = zero-padded day, `%b` = abbreviated month (`Nov`), `%Y` = 4-digit year, `%I` = 12-hour clock, `%M` = minutes, `%p` = AM/PM.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "datetime Module",
    },
  ],
};
