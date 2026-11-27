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
      '`sqlite3.connect("school.db")` returns a `Connection` object (creating `school.db` on disk if absent, or opening it if present). `conn.cursor()` allocates a `Cursor` handle used to submit SQL statements via `cur.execute(...)`. SQLite uses dynamic/manifest typing (`INTEGER PRIMARY KEY`, `TEXT`, `REAL`).',
    logicReason:
      "`CREATE TABLE IF NOT EXISTS` guarantees **idempotency** — re-running the setup script will not fail with `OperationalError: table Student already exists`. Calling `conn.commit()` persists schema changes and `conn.close()` releases the `.db` file lock cleanly.",
    dryRun:
      "Opens/creates `school.db` -> executes DDL creating 5-column `Student` table with `StudentID` primary key -> commits -> closes connection -> prints confirmation message.",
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
      '`cur.execute("SELECT * FROM Student")` prepares and runs the query without committing (read-only). `cur.fetchall()` drains all matched result rows into a Python `list` of `tuple`s (or `[]` if the table has zero rows).',
    logicReason:
      "Each returned tuple preserves exact column definition order `(StudentID, StudentName, Age, Course, Marks)`. For massive tables with millions of rows, iterating `for row in cur:` streams lazily without loading everything into RAM at once, whereas `fetchall()` is ideal for normal lab datasets.",
    dryRun:
      "If `Student` holds 2 rows -> `fetchall()` returns `[(1, 'Aarav', 21, 'MSc CS', 85.0), (2, 'Diya', 22, 'MCA', 78.0)]` -> loop prints each tuple on its own line -> `conn.close()`.",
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
      "`cur.fetchone()` retrieves the next single unread row as a `tuple` and advances the cursor pointer by one position; if no unread rows remain (or the query matched nothing), it returns `None`.",
    logicReason:
      "Checking `if row` (or conditional expression `row if row else ...`) prevents `TypeError: 'NoneType' object is not subscriptable` when code later reads `row[0]` on an empty table.",
    dryRun:
      "Non-empty table -> returns `(1, 'Aarav', ...)` and prints it. Empty table -> `fetchone()` returns `None` -> prints `First student: No records found`.",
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
      "SQL clause evaluation order: `FROM Student` -> `WHERE Marks > 60` filters rows strictly above 60 -> `ORDER BY Marks DESC` sorts remaining rows highest-to-lowest (default without `DESC` is ascending `ASC`).",
    logicReason:
      "Pushing filtering and sorting down into SQLite's C query engine minimizes memory transfer to Python and leverages any SQL indexes defined on `Marks`.",
    dryRun:
      "Rows with marks `[85, 58, 92, 60]` -> `58` and `60` fail `> 60` (strict inequality) -> sorted DESC -> prints `(92)` then `(85)`.",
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
      "SQLite uses **`?`** DB-API (`qmark`) parameter placeholders. Passing a single bind parameter MUST be a 1-element tuple **`(sid,)`** with a trailing comma — writing `(sid)` without a comma evaluates to a bare `int` and raises `ValueError` / `ProgrammingError`!",
    logicReason:
      "`conn.commit()` is mandatory after every write (`INSERT`, `UPDATE`, `DELETE`) — SQLite auto-opens a transaction, so forgetting `commit()` causes all deletions to silently roll back when `conn.close()` runs!",
    dryRun:
      "Input `sid = 2` -> `DELETE FROM Student WHERE StudentID = 2` -> `conn.commit()` persists removal -> `SELECT *` prints remaining tuples.",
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
      "`cur.executemany(sql, seq_of_tuples)` compiles the SQL statement once and executes it for every tuple in `books`, providing one `?` placeholder per table column (`5` columns -> `5` placeholders).",
    logicReason:
      "`INSERT OR IGNORE` (SQLite conflict clause) silently skips rows whose `BookID` primary key already exists instead of crashing with `sqlite3.IntegrityError: UNIQUE constraint failed: Book.BookID` when the script is executed multiple times.",
    dryRun:
      "Creates `Book` table -> batch-inserts 5 tuples (`BookID` 1..5) in one transaction -> `conn.commit()` -> prints `5 books inserted.`.",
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
      "SQL `LIKE` wildcards (`%` = zero or more characters, `_` = single character) MUST be concatenated inside the Python bound string `(f\"%{part}%\",)`, **never** written inside quotes as `LIKE '%?%'` (where `?` would be treated as a literal question mark!).",
    logicReason:
      "Parameterized binding protects against SQL injection even if `part` contains single quotes `'`, while SQLite's default `LIKE` on ASCII text matches case-insensitively (`'neha'` matches `'Neha'`).",
    dryRun:
      "Input `part = 'eh'` -> bound parameter `'%eh%'` -> query runs `LIKE '%eh%'` -> matches and prints `'Neha'`, `'Sneha'`, etc.",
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
      "CRITICAL SQLITE VIVA FACT: SQLite disables foreign-key checking by default for backward compatibility! Running `conn.execute('PRAGMA foreign_keys = ON')` per connection is required so `FOREIGN KEY (DeptID) REFERENCES Department(DeptID)` actually rejects invalid `DeptID`s.",
    logicReason:
      "Referential integrity order: parent `Department` rows (`1, 2`) must be inserted before child `Employee` rows (`101, 102`). Afterward, `JOIN ... ON e.DeptID = d.DeptID` recombines normalized tables into readable `(EmpID, EmpName, DeptName)` tuples.",
    dryRun:
      "Inserts `(1, 'CS'), (2, 'AI')` -> inserts `(101, 'Aarav', 1), (102, 'Meera', 2)` -> JOIN outputs `[(101, 'Aarav', 'CS'), (102, 'Meera', 'AI')]`.",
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
      "Positional `?` placeholders bind strictly left-to-right: first `?` receives `new_marks`, second `?` receives `sid`, matching `(new_marks, sid)`. Swapping tuple order silently updates the wrong student or sets marks to the ID!",
    logicReason:
      "`WHERE StudentID = ?` restricts the update to one targeted student (omitting `WHERE` would overwrite every student's marks!). Checking `cur.rowcount` tells you whether the record existed (`1`) or not (`0`).",
    dryRun:
      "Input `sid = 1, new_marks = 95.5` -> `SET Marks = 95.5 WHERE StudentID = 1` -> `conn.commit()` -> prints `Rows updated: 1`.",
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
      "`ALTER TABLE Student ADD COLUMN Email TEXT` appends column `Email` to existing schema. `sqlite3.connect(':memory:')` creates a volatile in-RAM SQLite database discarded automatically when `conn.close()` runs.",
    logicReason:
      "Any existing rows receive `NULL` in the newly added column until backfilled by an explicit `UPDATE`. Note SQLite rule: you cannot `ADD COLUMN ... NOT NULL` without providing a `DEFAULT` value if the table already has rows.",
    dryRun:
      "Creates row `(1, 'Neha', 'MSc CS', 88.0)` -> `ALTER TABLE` adds `Email` (`None`) -> `UPDATE` sets `'neha@curaj.ac.in'` -> prints `[(1, 'Neha', 'MSc CS', 88.0, 'neha@curaj.ac.in')]`.",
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
      "`ALTER TABLE old_name RENAME TO new_name` atomically renames the table definition (and preserves any rows/indexes attached to it) inside SQLite's `sqlite_schema` catalog.",
    logicReason:
      "Once renamed, any reference to `Employee` fails with `OperationalError: no such table: Employee`; all inserts and queries must immediately address `Staff`.",
    dryRun:
      "Creates `Employee` -> renames to `Staff` -> inserts `(1, 'Rohan')` into `Staff` -> prints `Staff records: [(1, 'Rohan')]`.",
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
      "DDL constraints enforce data rules inside the database engine: `UNIQUE` forbids duplicate emails, `NOT NULL` rejects missing emails, `DEFAULT 'Student'` auto-populates omitted `Role`, and `CHECK (Age >= 18)` validates numeric range. Violations raise `sqlite3.IntegrityError`.",
    logicReason:
      "Database-level constraints guarantee bad records can never sneak in even if multiple scripts write to the DB. Wrapping invalid test inserts in `try ... except sqlite3.IntegrityError` keeps valid rows committed cleanly.",
    dryRun:
      "Row 1 (`Age=21`, `Role` omitted) succeeds with `Role='Student'`. Row 2 (`Age=15`) fails `CHECK` -> caught -> prints `Constraint caught: CHECK constraint failed: Age >= 18` -> `Valid rows: [(1, 'a@curaj.ac.in', 'Student', 21)]`.",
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
      "Table aliases `Student s` and `Course c` qualify shared column names cleanly (`s.CourseID = c.CourseID`). `JOIN` defaults to `INNER JOIN` in SQL.",
    logicReason:
      "Database **normalization**: storing `CourseID` in `Student` instead of duplicating `'Algorithms'` for hundreds of students prevents update anomalies (changing course name once in `Course` updates every student's output).",
    dryRun:
      "`Course` has `(10, 'Algorithms'), (20, 'Python')`; `Student` has `(1, 'Kabir', 10), (2, 'Sara', 20)` -> JOIN produces `[(1, 'Kabir', 'Algorithms'), (2, 'Sara', 'Python')]`.",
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
      "`INNER JOIN Department d ON e.DeptID = d.DeptID` explicitly selects only the intersection where both tables share a non-NULL matching `DeptID`.",
    logicReason:
      "Exam distinction (`INNER JOIN` vs `LEFT JOIN`): because `NULL = d.DeptID` evaluates to UNKNOWN (falsy) in SQL 3-valued logic, employee `103` (`'Temp', DeptID=None`) is excluded by `INNER JOIN`. Using `LEFT JOIN` would keep `'Temp'` with `DeptName=None`.",
    dryRun:
      "Matches `101 ('Dev', 1)` -> `'Data Science'` and `102 ('Isha', 2)` -> `'Systems'`; skips `103` -> prints `[('Dev', 'Data Science'), ('Isha', 'Systems')]`.",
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
      "`mysql.connector.connect(host=..., user=..., password=...)` opens a client-server TCP/Unix-socket session to the external MySQL server daemon (`mysqld`). Unlike embedded `sqlite3`, MySQL runs as a separate background service listening on port `3306`.",
    logicReason:
      "Calling `conn.is_connected()` verifies the authentication handshake succeeded before executing queries; closing via `conn.close()` frees server-side connection slots (MySQL enforces `max_connections`).",
    dryRun:
      "Connects to local `mysqld` on `localhost:3306` as `root` -> `conn.is_connected()` returns `True` -> prints `Connected: True` -> closes session.",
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
      "`CREATE DATABASE IF NOT EXISTS school` executes DDL to provision a new schema namespace on the MySQL server only if `school` is absent.",
    logicReason:
      "Important order: omit `database='school'` in `.connect(...)` when creating the database itself! Passing `database='school'` before `school` exists triggers `ER_BAD_DB_ERROR (1049): Unknown database 'school'`.",
    dryRun:
      "Connects to MySQL server without selecting a DB -> runs `CREATE DATABASE IF NOT EXISTS school` -> prints `Database 'school' ready.` -> closes connection.",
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
      "Note the 2-argument call `cur.execute(sql, (sid, name, course, marks))`: do **NOT** write `sql % (...)` yourself! `mysql.connector` parses `%s` markers internally and escapes each bound tuple element securely.",
    logicReason:
      "Using `%s` parameter binding blocks SQL injection (`O'Reilly` or `'; DROP TABLE ...`) completely, and explicit column listing `(StudentID, StudentName, Course, Marks)` works even if the table has extra nullable columns like `Age`.",
    dryRun:
      "Reads user inputs `(6, 'Meera', 'MSc CS', 91)` -> executes parameterized `INSERT` -> `conn.commit()` persists row to InnoDB -> prints `Record inserted.`.",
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
      "MySQL's default `InnoDB` engine enforces `FOREIGN KEY (DeptID) REFERENCES Department(DeptID)` automatically without needing any `PRAGMA` (unlike SQLite). `DeptID` types must match identically (`INT`) in both parent and child tables.",
    logicReason:
      "Referential integrity constraint dictates parent rows (`Department`) MUST exist before child rows (`Employee`) referencing them can be inserted — reversing insertion order raises `ER_NO_REFERENCED_ROW_2` (`1452`).",
    dryRun:
      "Creates `Department` & `Employee` -> inserts `(1, 'AI'), (2, 'Systems')` -> inserts `(101, 'Ananya', 1), (102, 'Vikram', 2)` -> `conn.commit()`.",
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
      "Aliases `Employee e` and `Department d` disambiguate matching column names cleanly in `ON e.DeptID = d.DeptID`, projecting only the 3 requested fields instead of `SELECT *` (which would repeat `DeptID` twice).",
    logicReason:
      "Relational join reassembles normalized data across parent-child tables inside MySQL before sending lightweight tuples over the wire to Python.",
    dryRun:
      "Joins `101 ('Ananya', DeptID=1)` with `(1, 'AI')` -> prints `(101, 'Ananya', 'AI')` and `(102, 'Vikram', 'Systems')`.",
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
      'Cursor acts as a forward-only stream pointer across the result set returned by `cur.execute("SELECT ...")`. Calling `cur.fetchall()` before `cur.close()` also prevents `InternalError: Unread result found` in `mysql.connector`.',
    logicReason:
      "`fetchone()` reads 1 row (tuple or `None`), `fetchmany(n)` reads the next `n` rows as a list of tuples, and `fetchall()` reads all remaining unread rows — never resetting back to row 1 unless `execute()` is re-run.",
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
      "MySQL `TIMESTAMPDIFF(unit, datetime_expr1, datetime_expr2)` computes completed integer intervals (`YEAR`) between `DOB` and `CURDATE()`, aliased cleanly as `Age`. Python tuple unpacking `for name, dob, age in ...` binds each column directly.",
    logicReason:
      "Why prefer `TIMESTAMPDIFF(YEAR, DOB, CURDATE())` over `YEAR(CURDATE()) - YEAR(DOB)`: naive year subtraction overcounts by 1 if the student's birthday has not yet occurred this calendar year (`2004-12-20` in Nov 2026).",
    dryRun:
      "If `DOB = 2004-05-10` and today is `2026-11-27` -> `TIMESTAMPDIFF` returns `22` -> prints `Name | DOB: 2004-05-10 | Age: 22`.",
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
      "`GROUP BY Course` partitions rows into distinct course buckets, and aggregate function `COUNT(*)` returns row count per bucket (one summary row per unique `Course`).",
    logicReason:
      "SQL `ONLY_FULL_GROUP_BY` rule (enabled by default in MySQL 8): every non-aggregated expression in `SELECT` (`Course`) MUST appear in `GROUP BY` (adding `WHERE` filters rows *before* grouping; `HAVING` filters groups *after* aggregation).",
    dryRun:
      "With 3 `'MSc CS'` and 2 `'MCA'` students -> `GROUP BY Course` returns `[('MSc CS', 3), ('MCA', 2)]` -> prints counts per course.",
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
      "`mysql.connector.Error` captures all DB-API exceptions raised during connection or query execution, exposing MySQL's numeric `err.errno` compared symbolically via `mysql.connector.errorcode` (`ER_DUP_ENTRY=1062`, `ER_PARSE_ERROR=1064`, `ER_ACCESS_DENIED_ERROR=1045`).",
    logicReason:
      "Initializing `conn = None` *before* `try:` avoids `NameError` inside `finally:` if `.connect()` fails before assigning `conn` (e.g. bad password or server down), ensuring graceful cleanup.",
    dryRun:
      "`StudentID=1` already exists -> `INSERT` raises `Error (1062)` -> matches `ER_DUP_ENTRY` -> prints `Error: Duplicate primary key!` -> `finally` closes `conn`.",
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
      "Decomposes full **CRUD** (Create=`INSERT`, Read=`SELECT`/`LIKE`, Update=`UPDATE`, Delete=`DELETE`) into single-purpose functions sharing one open `conn` handle across the `while True:` menu loop.",
    logicReason:
      "Every mutating helper (`insert_student`, `update_marks`, `delete_student`) explicitly calls `conn.commit()`, every dynamic value uses `%s` binding (even `LIKE %s` with `f'%{name}%'`), and `'6'` exits the loop so `conn.close()` runs cleanly.",
    dryRun:
      "Opens single DB connection -> `'1'` inserts student + commits -> `'3'` searches via `LIKE %s` -> `'4'` updates marks + commits -> `'5'` deletes row + commits -> `'6'` breaks & closes `conn`.",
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
