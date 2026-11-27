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
      "`class Student:` defines a blueprint and `__init__(self, name, roll_no)` is the constructor automatically called upon instantiation `Student(...)`. Inside `__init__`, `self` refers to the newly allocated instance object in memory, binding `self.name` and `self.roll_no` into that instance's `__dict__` namespace.",
    logicReason:
      "Why `self` is explicit in Python OOP: unlike C++/Java where `this` is implicit, Python passes the instance reference explicitly as the first argument (`Student.__init__(s1, 'Akshaya', 101)`). Storing data on `self` ensures each object (`s1`, `s2`) keeps completely separate attribute copies.",
    dryRun:
      "`s1 = Student('Akshaya', 101)` allocates object -> runs `__init__` -> `s1.name='Akshaya'`, `s1.roll_no=101` -> prints both via dot access. **Viva note:** Class attributes defined outside `__init__` are shared across all instances, whereas `self.x` inside `__init__` is per-instance.",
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
      "Constructor `__init__(self, length, breadth)` binds rectangle state once at creation, and instance methods `area(self)` and `perimeter(self)` read `self.length` and `self.breadth` without needing parameters repeated on every method call.",
    logicReason:
      "Encapsulation couples data (dimensions) and behavior (calculations) inside a single cohesive entity (`Rectangle`). Whenever `r.area()` executes, Python automatically binds `self` to `r` (`Rectangle.area(r)`).",
    dryRun:
      "`r = Rectangle(10, 5)` -> `r.area()` computes `10 * 5 = 50`; `r.perimeter()` computes `2 * (10 + 5) = 30` -> prints `Area: 50 | Perimeter: 30`.",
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
      "Default argument `balance=0.0` lets callers omit starting balance (`BankAccount('Riya')`) or supply one (`BankAccount('Riya', 1000)`). Format specifier `:.2f` formats currency cleanly to two decimal places.",
    logicReason:
      "Methods act as state-transition guards: `deposit` blocks zero/negative deposits and `withdraw` rejects both non-positive amounts and overdrafts (`amount > self.balance`), preserving account invariant `balance >= 0`.",
    dryRun:
      "`balance=1000` -> `deposit(500)` makes `1500` -> `withdraw(300)` makes `1200` -> prints `Riya Balance: Rs.1200.00`.",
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
      "`class Employee(Person):` establishes an *is-a* single inheritance relationship. Because `Employee` defines its own `__init__`, it overrides `Person.__init__`, so `super().__init__(name, age)` explicitly delegates base attribute setup to `Person`.",
    logicReason:
      "Code reuse without duplication: `Employee` inherits `Person` structure while extending it with `salary` and `department`. If `Employee` did not call `super().__init__`, accessing `self.name` in `show()` would raise `AttributeError`.",
    dryRun:
      "`Employee('Ananya', 26, 65000, 'Engineering')` calls `super().__init__('Ananya', 26)` -> sets `name, age`, then `salary, department` -> prints `Ananya (26) - Engineering, Rs.65000`.",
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
      "`Circle` and `Square` both subclass `Shape` and redefine `area(self)` with the exact same method signature. `type(s).__name__` inspects the runtime class name string (`'Circle'` or `'Square'`).",
    logicReason:
      "Runtime dynamic dispatch (method overriding): when Python evaluates `s.area()`, it searches the object's class first (`Circle` or `Square`) before looking up the inheritance chain (`Shape`), running the specialized formula automatically.",
    dryRun:
      "`Circle(5).area()` -> `math.pi * 25 = 78.54`; `Square(4).area()` -> `16.00`. **Exam distinction:** Overriding changes parent behavior in a subclass; Python does not do C++/Java-style compile-time parameter overloading.",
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
      "`Cat`, `Dog`, and `Cow` share no parent class (other than `object`) yet implement a `.sound(self)` method. `make_sound(animal)` accepts any object and invokes `animal.sound()` directly.",
    logicReason:
      "Demonstrates Python **duck typing** (*'if it walks like a duck and quacks like a duck, it is a duck'*). Unlike statically typed languages requiring an abstract base class or interface keyword, Python resolves method compatibility dynamically at call time.",
    dryRun:
      "Loop passes `Cat()`, `Dog()`, `Cow()` sequentially to `make_sound` -> prints `Meow`, `Bark`, `Moo`. Passing an object lacking `.sound()` raises `AttributeError`.",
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
      "`class Professor(Teacher, Researcher):` specifies multiple comma-separated parent classes. `Professor` inherits every non-overridden method from both parents and invokes them via `self.teach()` and `self.research()`.",
    logicReason:
      "When two parents define the same method name, Python resolves conflicts deterministically using **C3 Linearization / Method Resolution Order (MRO)** (`Professor -> Teacher -> Researcher -> object`), which you can inspect via `Professor.mro()`.",
    dryRun:
      "`prof.role()` prints `Professor duties:`, resolves `teach` in `Teacher`, resolves `research` in `Researcher`. **Viva tip:** `Professor.__mro__` solves diamond inheritance problems cleanly.",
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
      "`super().__init__(name, city)` returns a proxy object pointing to the next class in `Student`'s MRO (`Person`) and automatically passes `self`, so you must NOT write `self` again inside `super().__init__(...)`.",
    logicReason:
      "Prefer `super().__init__(...)` over hardcoding `Person.__init__(self, ...)`: `super()` avoids repeating parent names if the base changes and ensures each `__init__` runs exactly once in diamond multiple inheritance.",
    dryRun:
      "`Student('Karan', 'Ajmer', 12, 'M.Sc. CS')` -> `Person.__init__` sets `name='Karan', city='Ajmer'` -> `Student.__init__` sets `roll_no=12, course='M.Sc. CS'` -> prints `[12] Karan (Ajmer) - M.Sc. CS`.",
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
      "Demonstrates **object composition** (*has-a* relationship): `Library` manages `self.books` as a list of `Book` instances, while each `Book` tracks `is_issued = False` and exposes state via `issue_book` / `return_book`.",
    logicReason:
      "Case-insensitive search (`b.title.lower() == title.lower()`) plus state guards prevent issuing an already-issued book or returning an unissued book. Early `return` stops scanning immediately on match instead of hitting `print('Book not found')`.",
    dryRun:
      "Add `'CLRS'` (`is_issued=False`) -> Issue `'clrs'` matches case-insensitively, flips `is_issued=True` -> Display shows `[Issued]` -> Return flips `is_issued=False` -> `'5'` exits loop.",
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
      "Double-underscore prefix `self.__pin` triggers Python **name mangling** (internally stored as `self._ATM__pin`), hiding sensitive fields from accidental direct access like `atm.__pin` (`AttributeError`).",
    logicReason:
      "Authentication happens once up front via `verify_pin()` before launching the menu loop. Inside the loop, `deposit` and `withdraw` enforce positive inputs and prevent overdrafts.",
    dryRun:
      "PIN `'4321'` passes `verify_pin` -> Deposit `1000` -> `balance=6000.0` -> Withdraw `7000` prints `Insufficient funds` -> Withdraw `2000` -> `balance=4000.0` -> `'5'` breaks loop.",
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
      "Any `.py` file is a **module**. `import math_operations` executes `math_operations.py` once, caches it in `sys.modules`, and binds its top-level functions (`add`, `subtract`, etc.) under the `math_operations` namespace.",
    logicReason:
      "Python searches for modules in `sys.path` (starting with the current script's directory, then standard library, then `site-packages`). Placing `main.py` and `math_operations.py` in the same folder ensures `import math_operations` resolves cleanly.",
    dryRun:
      "`math_operations.add(10, 5) -> 15`, `subtract -> 5`, `multiply -> 50`, `divide -> 2.0`. Notice the guard `b != 0` inside `divide` prevents `ZeroDivisionError`.",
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
      "`math` is a C-backed standard library module compiled into Python. `math.pi` (~3.14159) and `math.e` (~2.71828) are float module attributes, whereas `math.sqrt(x)` always returns a `float` (even for perfect squares).",
    logicReason:
      "Using built-in `math` constants guarantees full IEEE-754 double precision and avoids magic-number typos like `3.14`. `math.sqrt` is also faster than `x ** 0.5` for real numbers and raises `ValueError` on negative inputs (complex numbers require `cmath`).",
    dryRun:
      "Prints `pi: 3.141592653589793`, `e: 2.718281828459045`, `sqrt(25): 5.0`.",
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
      "A custom module (`area.py`) can itself import standard modules (`import math`) cleanly. In `main.py`, qualifying calls with `area.circle(...)` keeps your global namespace uncluttered.",
    logicReason:
      "Modularization obeys DRY (Don't Repeat Yourself): formulas live in one tested file (`area.py`) while any driver script (`main.py`) imports them. Using `area.` prevents collisions if `main.py` happens to have its own variable named `circle` or `rectangle`.",
    dryRun:
      "`area.circle(7)` -> `153.938...` rounded to `153.94`; `area.rectangle(10, 4)` -> `40`; `area.triangle(6, 8)` -> `24.0`.",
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
      "`from math import sqrt, factorial` loads the `math` module internally and binds direct references to only `sqrt` and `factorial` into the caller's global symbol table.",
    logicReason:
      "Advantage: concise direct calls (`sqrt(49)` instead of `math.sqrt(49)`). Trade-off: if you define your own `def sqrt(x):` later in the same file, it silently shadows the imported function.",
    dryRun:
      "`sqrt(49)` -> `7.0` (float); `factorial(5)` -> `5 * 4 * 3 * 2 * 1 = 120` (int). **Viva note:** `factorial` raises `ValueError` on negative or non-integer values.",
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
      "`from datetime import datetime` imports the `datetime` *class* from the `datetime` *module*. `.strftime(fmt)` converts a `datetime` object into a formatted string: `%d` zero-padded day, `%b` abbreviated month (`Nov`), `%Y` 4-digit year, `%I` 12-hour clock, `%M` minute, `%p` AM/PM.",
    logicReason:
      "Exam classic trap: `%H` is 24-hour (`00–23`), while `%I` is 12-hour (`01–12`) paired with `%p`. Also avoid `import datetime` followed by `datetime.now()` — the module itself lacks `.now()`, you'd need `datetime.datetime.now()`.",
    dryRun:
      "For `datetime(2025, 11, 12, 10, 30)`, `now.strftime('%d-%b-%Y, %I:%M %p')` outputs `12-Nov-2025, 10:30 AM`.",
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
      "A **package** is a directory grouping related modules plus an `__init__.py` file (often empty, or containing package-level exports). `from utilities import string_utils, number_utils` accesses submodules via package hierarchy.",
    logicReason:
      "CRITICAL EXAM RULE: `main.py` MUST be placed and run from the **parent directory outside `utilities/`**. Running from inside `utilities/` causes `ModuleNotFoundError: No module named 'utilities'`. Using `all(...)` up to $\\sqrt{n}$ checks primality in $O(\\sqrt{n})$.",
    dryRun:
      "`count_vowels('Hello World')`: matches `'e','o','o'` -> returns `3`. `is_prime(29)`: tests `d` in `range(2, 6)` (`2,3,4,5`), none divide `29` -> returns `True`.",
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
      "`random.randint(a, b)` returns a pseudo-random integer $N$ such that $a \\le N \\le b$ (**inclusive on both ends**). Underneath it uses the Mersenne Twister PRNG (`random.randrange(a, b + 1)`).",
    logicReason:
      "Viva comparison: `random.randint(1, 100)` includes `100`, whereas `random.randrange(1, 100)` excludes `100` (half-open like `range()`). For cryptographic security (OTPs/tokens), Python prefers the `secrets` module instead of `random`.",
    dryRun:
      "`random.randint(1, 100)` generates any integer from `1` through `100` inclusive (e.g., `42`) and prints it.",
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
      "`import math as m` binds the imported `math` module object to the short local identifier `m` instead of `math` (so calling `math.sqrt` afterwards raises `NameError` unless `math` is also imported).",
    logicReason:
      "Aliases shorten repeated module prefixes (standard practice in data science: `import numpy as np`, `import pandas as pd`) without polluting global scope via wildcard `*`. Note `m.pow(2, 5)` always returns float `32.0`, while `2 ** 5` returns int `32`.",
    dryRun:
      "`m.sqrt(16) -> 4.0`, `m.pow(2, 5) -> 32.0`, `m.ceil(4.2) -> 5` (smallest integer $\\ge 4.2$), `m.floor(4.8) -> 4` (largest integer $\\le 4.8$).",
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
      "`import temperature as temp` binds a long custom filename (`temperature.py`) to an ergonomic alias `temp`. `round(..., 2)` trims binary floating-point artifacts cleanly to two decimal digits.",
    logicReason:
      "Exact inverse relationship: $F = \\frac{9}{5}C + 32$ and $C = \\frac{5}{9}(F - 32)$. Wrapping `round(..., 2)` avoids float representation noise (like `37.00000000000001`).",
    dryRun:
      "`temp.c_to_f(25)` -> `25 * 9/5 + 32 = 77.0`; `temp.f_to_c(98.6)` -> `(98.6 - 32) * 5/9 = 37.0` -> `round(37.0, 2) = 37.0`.",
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
      "`from math_operations import *` copies every symbol in `math_operations` that does NOT begin with an underscore `_` (or every name listed in `__all__` if defined) straight into the current namespace.",
    logicReason:
      "Useful for quick interactive demos, **discouraged in production** (PEP 8) because it hides where functions originated (`add` could come from anywhere) and can silently overwrite existing names with the same identifier.",
    dryRun:
      "`add(8, 2) -> 10` and `multiply(8, 2) -> 16` execute directly with zero prefix.",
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
      "`os.getcwd()` returns the active directory string, `os.listdir('.')` returns entry names in the current folder, `os.mkdir(name)` creates one directory level, and `os.path.exists(path)` returns `True`/`False`.",
    logicReason:
      "Guarding `os.mkdir(folder)` with `if not os.path.exists(folder):` makes the script **idempotent** — running it twice will not crash with `FileExistsError`. (`os.makedirs(path, exist_ok=True)` also creates nested directories safely.)",
    dryRun:
      "First run: `os.path.exists('test_dir')` is `False` -> creates `test_dir` -> final check prints `Exists? True`. Second run skips creation cleanly -> still prints `Exists? True`.",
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
      "Standard library `statistics` offers pure-Python numeric summaries without third-party installs: `mean()` arithmetic average, `median()` middle (or average of two middle values when length is even), `mode()` most frequent element, and `stdev()` sample standard deviation.",
    logicReason:
      "Viva distinction: `stats.stdev()` divides squared deviations by $N - 1$ (Bessel-corrected **sample** std dev, requiring $\\ge 2$ points), whereas `stats.pstdev()` divides by $N$ (**population** std dev).",
    dryRun:
      "`data = [10, 20, 20, 30, 40, 50]` (6 items): `mean = 170/6 = 28.333...`, `median = (20+30)/2 = 25.0`, `mode = 20`, `stdev = 14.72`.",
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
      "`stringutils/` organizes two focused submodules (`case_utils.py` and `text_utils.py`). `from stringutils import case_utils, text_utils` binds both submodules while keeping function prefixes readable.",
    logicReason:
      "Using `s.split()` (no arguments) handles consecutive spaces, tabs, and newlines as a single separator and drops leading/trailing whitespace — far more accurate for word counting than `s.split(' ')`.",
    dryRun:
      "`txt = 'Hello Python Package'` -> `to_upper(txt)` prints `'HELLO PYTHON PACKAGE'`; `split()` gives `3` words; `len(txt)` gives `20` chars (including 2 spaces).",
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
      "Separation of concerns inside a package: `parity.py` holds modulo parity predicates (`n % 2`) while `checks.py` holds prime trial division and slice-reversal palindrome logic (`s == s[::-1]`).",
    logicReason:
      "`is_prime` short-circuits immediately via `all(...)` on the first divisor found up to $\\lfloor\\sqrt{n}\\rfloor$. Converting `n` to `str(n)` for `is_palindrome` preserves `n` unchanged and avoids arithmetic reversal boilerplate.",
    dryRun:
      "`n = 131`: `is_even -> False`, `is_odd -> True`, `is_prime -> True` (tested `d` in `2..11`), `is_palindrome -> True` (`'131' == '131'`).",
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
      "Dotted **deep import** `from student_package.marks import calc_total, calc_percentage` drills directly into a package submodule to bind specific functions. Default parameter `max_per_sub=100` keeps standard 100-mark grading concise yet customizable.",
    logicReason:
      "Combines multi-module package structure with ordered threshold branching (`pct >= 90`, `>= 75`, `>= 60`, `>= 40`): checking highest thresholds first with early `return` eliminates redundant range bounds.",
    dryRun:
      "`scores = [85, 92, 78, 88, 90]` -> `total = 433` -> `pct = (433 / 500) * 100 = 86.60%` -> `86.6 >= 75` -> `Grade: A` -> prints `Total: 433 | Percentage: 86.60% | Grade: A`.",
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
