import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const sqliteQuestions: PythonLabQuestion[] = [
  {
    qNumber: "SQLite Q1",
    title: "Connect to school.db and Create Student Table",
    question:
      "Connect to SQLite database named school.db and create a table named Student with StudentID, StudentName, Age, Course, and Marks.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS Student (
    StudentID INTEGER PRIMARY KEY,
    StudentName TEXT NOT NULL,
    Age INTEGER,
    Course TEXT,
    Marks REAL
)
""")
conn.commit()
conn.close()
print("Student table created in school.db")`,
    syntaxReason:
      '`sqlite3.connect("school.db")` creates/opens the database file; `cur.execute(...)` runs SQL DDL.',
    logicReason:
      "`IF NOT EXISTS` makes the script safe to re-run without raising `OperationalError: table Student already exists`.",
  },
  {
    qNumber: "SQLite Q2",
    title: "Retrieve All Records Using fetchall()",
    question:
      "Retrieve and display all records from the Student table using fetchall().",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

cur.execute("SELECT * FROM Student")
rows = cur.fetchall()
for row in rows:
    print(row)

conn.close()`,
    syntaxReason:
      "`cur.fetchall()` returns a list of tuples containing every row matched by `SELECT`.",
    logicReason:
      "Always close `conn.close()` after fetching to release file locks on `school.db`.",
  },
  {
    qNumber: "SQLite Q3",
    title: "Retrieve Single Record Using fetchone()",
    question: "Retrieve and display a single student record using fetchone().",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

cur.execute("SELECT * FROM Student")
row = cur.fetchone()
print("First student:", row if row else "No records found")

conn.close()`,
    syntaxReason:
      "`cur.fetchone()` returns the next single row as a tuple, or `None` if the table is empty.",
    logicReason:
      "Checking `if row` avoids errors when trying to index `row[0]` on an empty table.",
  },
  {
    qNumber: "SQLite Q4",
    title: "Filter Marks > 60 Ordered Descending",
    question:
      "Display all students whose marks are greater than 60 and arrange results in descending order of marks.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

cur.execute("SELECT * FROM Student WHERE Marks > 60 ORDER BY Marks DESC")
for row in cur.fetchall():
    print(row)

conn.close()`,
    syntaxReason:
      "`WHERE Marks > 60` filters rows; `ORDER BY Marks DESC` sorts highest-to-lowest.",
    logicReason:
      "Letting SQLite filter and sort in SQL is faster and cleaner than loading all rows into Python first.",
  },
  {
    qNumber: "SQLite Q5",
    title: "Delete Record by StudentID and Show Remaining",
    question:
      "Delete a student record based on StudentID and display the remaining records.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

sid = int(input("Enter StudentID to delete: "))
cur.execute("DELETE FROM Student WHERE StudentID = ?", (sid,))
conn.commit()

cur.execute("SELECT * FROM Student")
print("Remaining records:", cur.fetchall())
conn.close()`,
    syntaxReason:
      "SQLite uses **`?`** placeholders; single parameter MUST be passed as a 1-tuple `(sid,)` with a trailing comma.",
    logicReason:
      "`conn.commit()` is mandatory after `DELETE` — without it, changes roll back when `conn.close()` runs!",
  },
  {
    qNumber: "SQLite Q6",
    title: "Create Book Table with Primary Key & Insert 5 Records",
    question:
      "Write a Python program to create a Book table with BookID, Title, Author, Price, and Publisher. Define BookID as the primary key and insert at least five records.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS Book (
    BookID INTEGER PRIMARY KEY,
    Title TEXT,
    Author TEXT,
    Price REAL,
    Publisher TEXT
)
""")

books = [
    (1, "CLRS Algorithms", "Cormen", 850.0, "MIT Press"),
    (2, "Python Crash Course", "Matthes", 550.0, "No Starch"),
    (3, "Fluent Python", "Ramalho", 790.0, "OReilly"),
    (4, "Clean Code", "Martin", 620.0, "Pearson"),
    (5, "OS Concepts", "Silberschatz", 700.0, "Wiley"),
]
cur.executemany("INSERT OR IGNORE INTO Book VALUES (?, ?, ?, ?, ?)", books)
conn.commit()
conn.close()
print("5 books inserted.")`,
    syntaxReason:
      "`cur.executemany(sql, list_of_tuples)` inserts multiple rows in one batch.",
    logicReason:
      "`INSERT OR IGNORE` prevents `IntegrityError` if you re-run the script with the same primary keys.",
  },
  {
    qNumber: "SQLite Q7",
    title: "Search Students Using SQL LIKE",
    question:
      "Search student records using the SQL LIKE operator by accepting a partial student name from the user.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

part = input("Enter partial student name: ").strip()
cur.execute("SELECT * FROM Student WHERE StudentName LIKE ?", (f"%{part}%",))
for row in cur.fetchall():
    print(row)

conn.close()`,
    syntaxReason:
      'Wrap wildcard `%` in the Python parameter string `(f"%{part}%",)`, NOT inside the SQL quotes.',
    logicReason:
      "Parameterized `LIKE ?` prevents SQL injection and safely matches substrings anywhere in `StudentName`.",
  },
  {
    qNumber: "SQLite Q8",
    title: "Department & Employee Foreign Key Relationship",
    question:
      "Create two SQLite tables, Department and Employee, using a PRIMARY KEY in the Department table and a suitable FOREIGN KEY in the Employee table. Insert records and retrieve employee details along with their department names.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("company.db")
conn.execute("PRAGMA foreign_keys = ON")
cur = conn.cursor()

cur.execute("CREATE TABLE IF NOT EXISTS Department (DeptID INTEGER PRIMARY KEY, DeptName TEXT)")
cur.execute("""
CREATE TABLE IF NOT EXISTS Employee (
    EmpID INTEGER PRIMARY KEY,
    EmpName TEXT,
    DeptID INTEGER,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
)
""")

cur.executemany("INSERT OR IGNORE INTO Department VALUES (?, ?)", [(1, "CS"), (2, "AI")])
cur.executemany("INSERT OR IGNORE INTO Employee VALUES (?, ?, ?)", [(101, "Aarav", 1), (102, "Meera", 2)])
conn.commit()

cur.execute("""
SELECT e.EmpID, e.EmpName, d.DeptName
FROM Employee e JOIN Department d ON e.DeptID = d.DeptID
""")
print(cur.fetchall())
conn.close()`,
    syntaxReason:
      "`PRAGMA foreign_keys = ON` enables foreign-key constraint enforcement in SQLite (off by default).",
    logicReason:
      "Joining on `e.DeptID = d.DeptID` resolves department IDs to readable department names.",
  },
  {
    qNumber: "SQLite Q9",
    title: "Parameterized UPDATE Query",
    question:
      "Update the marks of a student based on StudentID using a parameterized UPDATE query.",
    code: String.raw`import sqlite3

conn = sqlite3.connect("school.db")
cur = conn.cursor()

sid = int(input("Enter StudentID: "))
new_marks = float(input("Enter new marks: "))

cur.execute("UPDATE Student SET Marks = ? WHERE StudentID = ?", (new_marks, sid))
conn.commit()
print("Rows updated:", cur.rowcount)
conn.close()`,
    syntaxReason:
      "Order of values in tuple `(new_marks, sid)` must match the order of `?` placeholders in the SQL string.",
    logicReason:
      "`cur.rowcount` confirms whether a matching `StudentID` was actually updated (`1` vs `0`).",
  },
  {
    qNumber: "SQLite Q10",
    title: "ALTER TABLE to Add Email Column",
    question:
      "Write a Python program to create a table named Student with fields StudentID, StudentName, Course, and Marks. Use the ALTER TABLE statement to add a new column Email to the table and display the table records.",
    code: String.raw`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("CREATE TABLE Student (StudentID INT PRIMARY KEY, StudentName TEXT, Course TEXT, Marks REAL)")
cur.execute("INSERT INTO Student VALUES (1, 'Neha', 'MSc CS', 88)")
cur.execute("ALTER TABLE Student ADD COLUMN Email TEXT")
cur.execute("UPDATE Student SET Email = 'neha@curaj.ac.in' WHERE StudentID = 1")
conn.commit()

cur.execute("SELECT * FROM Student")
print(cur.fetchall())
conn.close()`,
    syntaxReason:
      "`ALTER TABLE Student ADD COLUMN Email TEXT` adds a new column (initially `NULL` for existing rows).",
    logicReason:
      "Using `:memory:` creates a clean temporary DB ideal for testing schema alterations without leftover files.",
  },
  {
    qNumber: "SQLite Q11",
    title: "ALTER TABLE to Rename Employee to Staff",
    question:
      "Create a table named Employee and use ALTER TABLE to rename the table from Employee to Staff.",
    code: String.raw`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("CREATE TABLE Employee (EmpID INT PRIMARY KEY, Name TEXT)")
cur.execute("ALTER TABLE Employee RENAME TO Staff")
cur.execute("INSERT INTO Staff VALUES (1, 'Rohan')")
conn.commit()

cur.execute("SELECT * FROM Staff")
print("Staff records:", cur.fetchall())
conn.close()`,
    syntaxReason:
      "`ALTER TABLE old_name RENAME TO new_name` renames an existing SQLite table.",
    logicReason:
      "Subsequent queries must target `Staff` because `Employee` no longer exists after the rename.",
  },
  {
    qNumber: "SQLite Q12",
    title: "SQLite Constraints (UNIQUE, NOT NULL, DEFAULT, CHECK)",
    question:
      "Create an SQLite table using UNIQUE, NOT NULL, DEFAULT, and CHECK constraints, and insert valid and invalid records to demonstrate them.",
    code: String.raw`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("""
CREATE TABLE UserAcc (
    ID INTEGER PRIMARY KEY,
    Email TEXT UNIQUE NOT NULL,
    Role TEXT DEFAULT 'Student',
    Age INTEGER CHECK (Age >= 18)
)
""")

cur.execute("INSERT INTO UserAcc (ID, Email, Age) VALUES (1, 'a@curaj.ac.in', 21)")
conn.commit()

try:
    cur.execute("INSERT INTO UserAcc (ID, Email, Age) VALUES (2, 'b@curaj.ac.in', 15)")
except sqlite3.IntegrityError as e:
    print("Constraint caught:", e)

cur.execute("SELECT * FROM UserAcc")
print("Valid rows:", cur.fetchall())
conn.close()`,
    syntaxReason:
      "Column-level constraints (`UNIQUE`, `NOT NULL`, `DEFAULT`, `CHECK`) trigger `sqlite3.IntegrityError` on violation.",
    logicReason:
      "Omitting `Role` uses `'Student'` via `DEFAULT`, while `Age = 15` violates `CHECK (Age >= 18)`.",
  },
  {
    qNumber: "SQLite Q13",
    title: "Student & Course Tables with FOREIGN KEY and JOIN",
    question:
      "Create Student and Course tables linked by FOREIGN KEY and retrieve student and course details using an SQL JOIN.",
    code: String.raw`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
cur = conn.cursor()

cur.execute("CREATE TABLE Course (CourseID INT PRIMARY KEY, CourseName TEXT)")
cur.execute("""
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    StudentName TEXT,
    CourseID INT,
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
)
""")

cur.executemany("INSERT INTO Course VALUES (?, ?)", [(10, "Algorithms"), (20, "Python")])
cur.executemany("INSERT INTO Student VALUES (?, ?, ?)", [(1, "Kabir", 10), (2, "Sara", 20)])
conn.commit()

cur.execute("""
SELECT s.StudentID, s.StudentName, c.CourseName
FROM Student s
JOIN Course c ON s.CourseID = c.CourseID
""")
print(cur.fetchall())
conn.close()`,
    syntaxReason:
      "`JOIN Course c ON s.CourseID = c.CourseID` links matching rows across both tables.",
    logicReason:
      "Normalized two-table design prevents repeating full course names in every student record.",
  },
  {
    qNumber: "SQLite Q14",
    title: "Department & Employee INNER JOIN",
    question:
      "Create Department and Employee tables and demonstrate an SQL INNER JOIN to display employees along with their department names.",
    code: String.raw`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("CREATE TABLE Department (DeptID INT PRIMARY KEY, DeptName TEXT)")
cur.execute("CREATE TABLE Employee (EmpID INT PRIMARY KEY, EmpName TEXT, DeptID INT)")
cur.executemany("INSERT INTO Department VALUES (?, ?)", [(1, "Data Science"), (2, "Systems")])
cur.executemany("INSERT INTO Employee VALUES (?, ?, ?)", [(101, "Dev", 1), (102, "Isha", 2), (103, "Temp", None)])
conn.commit()

cur.execute("""
SELECT e.EmpName, d.DeptName
FROM Employee e
INNER JOIN Department d ON e.DeptID = d.DeptID
""")
print("INNER JOIN result:", cur.fetchall())
conn.close()`,
    syntaxReason:
      "`INNER JOIN` explicitly returns only rows where `e.DeptID` matches an existing `d.DeptID`.",
    logicReason:
      "Employee `103` (`DeptID = None`) is excluded by `INNER JOIN`, demonstrating how inner joins drop unmatched rows.",
  },
];

const mysqlQuestions: PythonLabQuestion[] = [
  {
    qNumber: "MySQL Q1",
    title: "Connect to MySQL Server Using mysql.connector",
    question:
      "Connect to a MySQL database server using mysql.connector module (host='localhost', user='root').",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="your_password"
)
print("Connected:", conn.is_connected())
conn.close()`,
    syntaxReason:
      "`mysql.connector.connect(...)` opens a TCP/socket connection to the local MySQL daemon.",
    logicReason:
      "Calling `conn.is_connected()` confirms the handshake succeeded before running queries.",
  },
  {
    qNumber: "MySQL Q2",
    title: "Create Database school Using IF NOT EXISTS",
    question:
      "Create a MySQL database named school using the CREATE DATABASE IF NOT EXISTS statement.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password")
cur = conn.cursor()

cur.execute("CREATE DATABASE IF NOT EXISTS school")
print("Database 'school' ready.")
conn.close()`,
    syntaxReason:
      "`CREATE DATABASE IF NOT EXISTS school` prevents `DatabaseExists` errors on repeat runs.",
    logicReason:
      "Initial database creation connects without specifying `database=...` yet.",
  },
  {
    qNumber: "MySQL Q3",
    title: "Student Table + Insert 5 Rows + Marks > 60 DESC",
    question:
      "Write a Python program to create a Student table with the fields StudentID, StudentName, Course, Marks, and Age. Insert at least five records and display students whose marks are greater than 60 in descending order of marks.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS Student (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(100),
    Course VARCHAR(50),
    Marks INT,
    Age INT
)
""")
students = [
    (1, "Aarav", "MSc CS", 85, 22),
    (2, "Diya", "MSc CS", 58, 21),
    (3, "Kabir", "MCA", 92, 23),
    (4, "Neha", "MSc CS", 74, 22),
    (5, "Rohan", "MCA", 61, 21),
]
cur.executemany("INSERT IGNORE INTO Student VALUES (%s, %s, %s, %s, %s)", students)
conn.commit()

cur.execute("SELECT * FROM Student WHERE Marks > 60 ORDER BY Marks DESC")
for row in cur.fetchall():
    print(row)
conn.close()`,
    syntaxReason:
      "CRITICAL DIFFERENCE: `mysql.connector` uses **`%s`** placeholders (never `?`!), regardless of whether the column type is `INT` or `VARCHAR`.",
    logicReason:
      "`INSERT IGNORE` safely skips duplicate primary-key rows on repeat runs while `WHERE Marks > 60 ORDER BY Marks DESC` delegates filtering and sorting to MySQL's query engine.",
    dryRun:
      "Inserts 5 rows -> `SELECT` returns Kabir (`92`), Aarav (`85`), Neha (`74`), Rohan (`61`) in descending order, excluding Diya (`58`).",
  },
  {
    qNumber: "MySQL Q4",
    title: "Parameterized INSERT from User Input",
    question:
      "Accept StudentID, StudentName, Course, and Marks from user and insert into MySQL Student table using parameterized INSERT query.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

sid = int(input("StudentID: "))
name = input("Name: ")
course = input("Course: ")
marks = int(input("Marks: "))

sql = "INSERT INTO Student (StudentID, StudentName, Course, Marks) VALUES (%s, %s, %s, %s)"
cur.execute(sql, (sid, name, course, marks))
conn.commit()
print("Record inserted.")
conn.close()`,
    syntaxReason:
      "Passing values as a tuple `(sid, name, course, marks)` separates SQL structure from user data.",
    logicReason:
      "Parameterized `%s` binding automatically escapes quotes and blocks SQL injection.",
  },
  {
    qNumber: "MySQL Q5",
    title: "Department & Employee Foreign Key in MySQL",
    question:
      "Create Department (PRIMARY KEY DeptID) and Employee tables with a foreign-key relationship and insert records into both.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("CREATE TABLE IF NOT EXISTS Department (DeptID INT PRIMARY KEY, DeptName VARCHAR(50))")
cur.execute("""
CREATE TABLE IF NOT EXISTS Employee (
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(100),
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
)
""")
cur.executemany("INSERT IGNORE INTO Department VALUES (%s, %s)", [(1, "AI"), (2, "Systems")])
cur.executemany("INSERT IGNORE INTO Employee VALUES (%s, %s, %s)", [(101, "Ananya", 1), (102, "Vikram", 2)])
conn.commit()
conn.close()`,
    syntaxReason:
      "InnoDB enforces `FOREIGN KEY (DeptID) REFERENCES Department(DeptID)` automatically in MySQL.",
    logicReason:
      "Parent `Department` rows must always be inserted before child `Employee` rows referencing them.",
  },
  {
    qNumber: "MySQL Q6",
    title: "Retrieve Employee Details Using INNER JOIN",
    question:
      "Retrieve employee details along with their department names using an SQL INNER JOIN.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("""
SELECT e.EmpID, e.EmpName, d.DeptName
FROM Employee e
INNER JOIN Department d ON e.DeptID = d.DeptID
""")
for row in cur.fetchall():
    print(row)
conn.close()`,
    syntaxReason:
      "Table aliases `e` and `d` shorten column references in the `INNER JOIN ... ON` clause.",
    logicReason:
      "Returns only employees with a valid matching department record.",
  },
  {
    qNumber: "MySQL Q7",
    title: "Demonstrate fetchone(), fetchmany(), and fetchall()",
    question:
      "Retrieve records from a MySQL table using fetchone(), fetchmany(), and fetchall() and demonstrate the difference.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("SELECT * FROM Student")
print("fetchone():", cur.fetchone())        # Row 1
print("fetchmany(2):", cur.fetchmany(2))    # Rows 2 & 3
print("fetchall():", cur.fetchall())      # Remaining rows

conn.close()`,
    syntaxReason:
      'Cursor acts as a forward-only stream pointer across the result set returned by `cur.execute("SELECT ...")`.',
    logicReason:
      "`fetchone()` reads 1 row (tuple or `None`), `fetchmany(n)` reads the next `n` rows as a list of tuples, and `fetchall()` reads all remaining unread rows—never resetting back to row 1 unless `execute()` is re-run.",
    dryRun:
      "On 5 rows: `fetchone()` consumes Row 1 -> `fetchmany(2)` consumes Rows 2–3 -> `fetchall()` consumes Rows 4–5.",
  },
  {
    qNumber: "MySQL Q8",
    title: "Calculate Student Age from Date of Birth",
    question:
      "Calculate the age of students from their date of birth stored in MySQL and display name, DOB, and calculated age.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("""
SELECT StudentName, DOB, TIMESTAMPDIFF(YEAR, DOB, CURDATE()) AS Age
FROM StudentDOB
""")
for name, dob, age in cur.fetchall():
    print(f"{name} | DOB: {dob} | Age: {age}")
conn.close()`,
    syntaxReason:
      "MySQL `TIMESTAMPDIFF(YEAR, dob, CURDATE())` computes exact completed years between `DOB` and today.",
    logicReason:
      "Unlike `YEAR(CURDATE()) - YEAR(DOB)`, `TIMESTAMPDIFF` accounts accurately for whether this year's birthday has passed.",
  },
  {
    qNumber: "MySQL Q9",
    title: "Student Count per Course Using GROUP BY & COUNT()",
    question:
      "Display the number of students in each course using SQL GROUP BY and COUNT() via Python.",
    code: String.raw`import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
cur = conn.cursor()

cur.execute("SELECT Course, COUNT(*) FROM Student GROUP BY Course")
for course, total in cur.fetchall():
    print(f"{course}: {total} student(s)")
conn.close()`,
    syntaxReason:
      "`GROUP BY Course` collapses rows per course and `COUNT(*)` counts rows in each group.",
    logicReason:
      "Every non-aggregated column in `SELECT` (`Course`) must appear in `GROUP BY`.",
  },
  {
    qNumber: "MySQL Q10",
    title: "Handle MySQL Errors with try-except",
    question:
      "Handle common MySQL database errors (duplicate primary keys, invalid SQL statements, connection errors) using try-except.",
    code: String.raw`import mysql.connector
from mysql.connector import errorcode

conn = None
try:
    conn = mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")
    cur = conn.cursor()
    cur.execute("INSERT INTO Student (StudentID, StudentName) VALUES (%s, %s)", (1, "DupTest"))
    conn.commit()
except mysql.connector.Error as err:
    if err.errno == errorcode.ER_DUP_ENTRY:
        print("Error: Duplicate primary key!")
    elif err.errno == errorcode.ER_PARSE_ERROR:
        print("Error: Invalid SQL syntax!")
    elif err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
        print("Error: Wrong username/password!")
    else:
        print("MySQL Error:", err)
finally:
    if conn and conn.is_connected():
        conn.close()`,
    syntaxReason:
      "`mysql.connector.Error` exposes `err.errno` matched against `errorcode` constants.",
    logicReason:
      "`finally:` guarantees the connection closes cleanly even when an exception occurs.",
  },
  {
    qNumber: "MySQL Q11",
    title: "Menu-Driven MySQL CRUD Application",
    question:
      "Write a Python program to implement a menu-driven MySQL application with the following options: Insert Student, Display Students, Search Student, Update Marks, Delete Student, and Exit. Use functions for each operation.",
    code: String.raw`import mysql.connector

def get_conn():
    return mysql.connector.connect(host="localhost", user="root", password="your_password", database="school")

def insert_student(conn):
    cur = conn.cursor()
    sid = int(input("ID: ")); name = input("Name: "); course = input("Course: "); marks = int(input("Marks: "))
    cur.execute("INSERT INTO Student (StudentID, StudentName, Course, Marks) VALUES (%s,%s,%s,%s)",
                (sid, name, course, marks))
    conn.commit()

def display_students(conn):
    cur = conn.cursor()
    cur.execute("SELECT * FROM Student")
    for r in cur.fetchall(): print(r)

def search_student(conn):
    cur = conn.cursor()
    name = input("Name keyword: ")
    cur.execute("SELECT * FROM Student WHERE StudentName LIKE %s", (f"%{name}%",))
    for r in cur.fetchall(): print(r)

def update_marks(conn):
    cur = conn.cursor()
    sid = int(input("ID: ")); marks = int(input("New Marks: "))
    cur.execute("UPDATE Student SET Marks = %s WHERE StudentID = %s", (marks, sid))
    conn.commit()

def delete_student(conn):
    cur = conn.cursor()
    sid = int(input("ID to delete: "))
    cur.execute("DELETE FROM Student WHERE StudentID = %s", (sid,))
    conn.commit()

conn = get_conn()
while True:
    print("\n1.Insert 2.Display 3.Search 4.Update 5.Delete 6.Exit")
    ch = input("Choice: ").strip()
    if ch == "1": insert_student(conn)
    elif ch == "2": display_students(conn)
    elif ch == "3": search_student(conn)
    elif ch == "4": update_marks(conn)
    elif ch == "5": delete_student(conn)
    elif ch == "6": break
conn.close()`,
    syntaxReason:
      "Modularizes each CRUD operation into a function sharing one `conn` object.",
    logicReason:
      "Calls `conn.commit()` on all write operations (`INSERT`, `UPDATE`, `DELETE`) and uses parameterized `%s` everywhere.",
  },
];

export const pythonUnit5DatabasesModule: LearningModule = {
  id: "unit-5-databases-sqlite-mysql",
  title: "Unit 5A: SQLite & MySQL Database Connectivity (25 Q&A)",
  description:
    "All 14 SQLite lab programs (school.db, fetchall/fetchone, LIKE, ALTER TABLE, constraints, FOREIGN KEY & INNER JOIN) plus all 11 MySQL lab programs (mysql.connector, %s binding, fetchmany, TIMESTAMPDIFF age, GROUP BY, error handling, and CRUD menu app).",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "SQLite3",
    "MySQL Connector",
    "SQL JOIN",
    "Database CRUD",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Unit 5A: SQLite & MySQL Databases

> **Coverage**: Lab Sheet **07** (SQLite Q1–Q14) + Lab Sheet **08** (MySQL Q1–Q11) — **25 Complete Programs**  
> **Key Rule**: SQLite uses **\`?\`** placeholders; MySQL uses **\`%s\`** placeholders. Always call \`conn.commit()\` after writes!`,
    [
      {
        heading: "File 07 — Database using SQLite (Q1–Q14)",
        intro: `**Core Theory Primer — Python DB-API 2.0, SQLite & Relational Integrity:**
1. **DB-API Lifecycle:** Connect (\`sqlite3.connect()\`) -> Create Cursor (\`conn.cursor()\`) -> Execute SQL (\`cur.execute()\`) -> Persist writes (\`conn.commit()\`) or Read results (\`fetchone()\` / \`fetchmany()\` / \`fetchall()\`) -> Close (\`conn.close()\`).
2. **Parameterized Queries (\`?\`):** Always pass user data as a tuple in \`cur.execute(sql, (val,))\` rather than f-strings! SQLite parses the SQL query separately from parameter values, neutralizing **SQL Injection**.
3. **Constraints & Foreign Keys:** SQLite leaves foreign key enforcement OFF by default—execute \`PRAGMA foreign_keys = ON\` per connection so \`FOREIGN KEY ... REFERENCES\` rejects orphan child rows.`,
        questions: sqliteQuestions,
      },
      {
        heading: "File 08 — Database using MySQL (Q1–Q11)",
        intro: `**Core Theory Primer — Client-Server MySQL, Placeholders & Transactions:**
1. **Embedded vs. Client-Server:** SQLite reads/writes a local file (\`school.db\`) directly; MySQL connects over TCP to a running \`mysqld\` server (\`host\`, \`user\`, \`password\`, \`database\`).
2. **Placeholder Trap (\`?\` vs \`%s\`):** \`sqlite3\` uses \`?\`, whereas \`mysql.connector\` uses **\`%s\`** (even for integers and floats—never put quotes around \`%s\`).
3. **Transactions & Error Handling:** DML changes (\`INSERT\`, \`UPDATE\`, \`DELETE\`) stay uncommitted until \`conn.commit()\`. Wrapping queries in \`try / except mysql.connector.Error / finally\` handles duplicate keys, syntax errors, and ensures \`conn.close()\` always runs.`,
        questions: mysqlQuestions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u5a-q1",
      question:
        "What parameter placeholder must be used in `sqlite3` vs `mysql.connector` parameterized queries?",
      options: [
        "`%s` for both",
        "`?` for `sqlite3` and `%s` for `mysql.connector`",
        "`?` for both",
        "`$` for `sqlite3` and `?` for `mysql.connector`",
      ],
      correctAnswer: 1,
      explanation:
        "Python's `sqlite3` driver uses qmark style (`?`), whereas `mysql.connector` uses format style (`%s`). Using the wrong placeholder raises a syntax/programming error.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "DB Placeholders",
    },
    {
      id: "py-u5a-q2",
      question:
        "Which statement must you run in SQLite before creating tables if you want FOREIGN KEY constraints to actually be enforced?",
      options: [
        "`conn.commit()`",
        "`PRAGMA foreign_keys = ON`",
        "`ALTER TABLE ENABLE KEYS`",
        "`SET FOREIGN_KEY_CHECKS = 1`",
      ],
      correctAnswer: 1,
      explanation:
        "SQLite disables foreign key enforcement by default for legacy compatibility; executing `PRAGMA foreign_keys = ON` enables it per connection.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "SQLite Foreign Keys",
    },
  ],
};
