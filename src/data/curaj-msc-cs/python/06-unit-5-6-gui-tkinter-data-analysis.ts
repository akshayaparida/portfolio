import { LearningModule } from "@/types/learning";
import { buildPythonLabMarkdown, PythonLabQuestion } from "./labHelpers";

const tkinterQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Tkinter Q1",
    title: "Student Registration Form Using grid()",
    question:
      "Write a Python program to create a student registration form using Tkinter with fields for Student Name, Registration Number, Course, and Age. Arrange the widgets using the grid() geometry manager and display the entered information when the Submit button is clicked.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Student Registration")

fields = ["Student Name", "Reg Number", "Course", "Age"]
entries = {}
for r, label in enumerate(fields):
    tk.Label(root, text=label + ":").grid(row=r, column=0, padx=8, pady=4, sticky="w")
    ent = tk.Entry(root, width=25)
    ent.grid(row=r, column=1, padx=8, pady=4)
    entries[label] = ent

output = tk.Label(root, text="", justify="left", fg="blue")
output.grid(row=5, column=0, columnspan=2, pady=6)

def submit():
    info = "\n".join(f"{k}: {v.get()}" for k, v in entries.items())
    output.config(text=info)

tk.Button(root, text="Submit", command=submit).grid(row=4, column=0, columnspan=2, pady=6)
root.mainloop()`,
    syntaxReason:
      "`tk.Tk()` initializes the root window and `root.mainloop()` starts Tkinter's GUI event loop. `.grid(row=r, column=c, sticky='w')` arranges widgets in a 2D table grid (left-aligning labels via `'w'` West), while `columnspan=2` spans the Submit button and output Label across both columns.",
    logicReason:
      "Golden Tkinter geometry rule: **never mix `.pack()` and `.grid()` inside the same master container (`root`)**, or the GUI freezes indefinitely resolving competing layouts. Storing `Entry` widgets in `entries[label]` keeps form collection concise via a single dict comprehension.",
    dryRun:
      "Renders rows 0–3 (`Student Name`, `Reg Number`, `Course`, `Age`) -> user enters details and clicks Submit -> `submit()` reads each `v.get()`, formats `key: value` lines, and updates `output` Label text dynamically.",
  },
  {
    qNumber: "Tkinter Q2",
    title:
      "Feedback Form (Label, Entry, Text, Checkbutton, Radiobutton, Listbox)",
    question:
      "Write a Python program to demonstrate the use of Tkinter widgets, including Label, Entry, Text, Checkbutton, Radiobutton, and Listbox. Create a student feedback form that accepts user input, allows multiple selections, and displays the selected information on submission.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Student Feedback Form")

tk.Label(root, text="Name:").pack()
name_ent = tk.Entry(root)
name_ent.pack()

tk.Label(root, text="Rating:").pack()
rating_var = tk.StringVar(value="Good")
for val in ["Excellent", "Good", "Average"]:
    tk.Radiobutton(root, text=val, variable=rating_var, value=val).pack()

tk.Label(root, text="Liked Features:").pack()
cb_lab = tk.IntVar()
cb_notes = tk.IntVar()
tk.Checkbutton(root, text="Lab Sessions", variable=cb_lab).pack()
tk.Checkbutton(root, text="Study Notes", variable=cb_notes).pack()

tk.Label(root, text="Subjects (Multi-select):").pack()
lb = tk.Listbox(root, selectmode=tk.MULTIPLE, height=3)
for sub in ["Python", "Algorithms", "AI"]:
    lb.insert(tk.END, sub)
lb.pack()

tk.Label(root, text="Comments:").pack()
comments = tk.Text(root, height=3, width=30)
comments.pack()

res_lbl = tk.Label(root, text="", fg="green")
res_lbl.pack()

def show():
    selected = [lb.get(i) for i in lb.curselection()]
    likes = [t for v, t in [(cb_lab, "Labs"), (cb_notes, "Notes")] if v.get()]
    txt = comments.get("1.0", "end-1c")
    res_lbl.config(text=f"{name_ent.get()} | {rating_var.get()} | {likes} | {selected} | {txt}")

tk.Button(root, text="Submit Feedback", command=show).pack(pady=5)
root.mainloop()`,
    syntaxReason:
      'Demonstrates all 6 core input widgets: `Entry.get()` reads single-line text; `Text.get("1.0", "end-1c")` reads multi-line input excluding Tkinter\'s hidden trailing newline; `Radiobutton` binds a shared `StringVar`; `Checkbutton` binds separate `IntVar`s (`0`/`1`); and `Listbox(selectmode=tk.MULTIPLE)` reads selected index tuples via `lb.curselection()`.',
    logicReason:
      "Single-selection (`Radiobutton`) uses ONE `StringVar` shared across mutually exclusive buttons (`value=val`), whereas multi-selection (`Checkbutton`) requires an independent `IntVar` per box so toggling one doesn't toggle others.",
    dryRun:
      "Name=`'Aarav'`, Rating=`'Excellent'`, both Checkboxes checked, Listbox rows `0, 2` selected -> clicking Submit updates green label: `Aarav | Excellent | ['Labs', 'Notes'] | ['Python', 'AI'] | ...`.",
  },
  {
    qNumber: "Tkinter Q3",
    title: "Simple Calculator with Input & Zero-Division Guards",
    question:
      "Create a simple calculator using Tkinter. Accept two numbers from the user and provide buttons for addition, subtraction, multiplication, and division. Display the result using a Label widget and handle invalid inputs and division by zero.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Calculator")

e1 = tk.Entry(root); e1.grid(row=0, column=0, columnspan=2, padx=5, pady=4)
e2 = tk.Entry(root); e2.grid(row=1, column=0, columnspan=2, padx=5, pady=4)
res = tk.Label(root, text="Result: ", font=("Arial", 11))
res.grid(row=3, column=0, columnspan=4, pady=6)

def calc(op):
    try:
        a, b = float(e1.get()), float(e2.get())
        if op == "+": out = a + b
        elif op == "-": out = a - b
        elif op == "*": out = a * b
        elif op == "/":
            if b == 0:
                res.config(text="Error: Cannot divide by zero", fg="red")
                return
            out = a / b
        res.config(text=f"Result: {out:.2f}", fg="black")
    except ValueError:
        res.config(text="Error: Enter valid numbers", fg="red")

for idx, symbol in enumerate(["+", "-", "*", "/"]):
    tk.Button(root, text=symbol, width=4, command=lambda s=symbol: calc(s)).grid(row=2, column=idx, padx=3)

root.mainloop()`,
    syntaxReason:
      "Default argument `lambda s=symbol: calc(s)` captures each button's operator symbol **by value** at loop creation time instead of late-binding to the final loop value `'/'`.",
    logicReason:
      "Without `s=symbol`, every button (`+`, `-`, `*`, `/`) would call `calc('/')`! Wrapping input parsing in `try / except ValueError` handles non-numeric boxes cleanly while explicit `b == 0` stops `ZeroDivisionError`.",
    dryRun:
      "User enters `12` and `0`, clicks `/` -> `b == 0` triggers red `Error: Cannot divide by zero` label without crashing the Tkinter loop.",
  },
  {
    qNumber: "Tkinter Q4",
    title: "Event Handling Using Button command Option",
    question:
      "Demonstrate event handling using command in Tkinter: buttons to change Label text, clear the message, and close the application.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Command Event Handling")

lbl = tk.Label(root, text="Initial Message", font=("Arial", 12))
lbl.pack(pady=10)

tk.Button(root, text="Change Text", command=lambda: lbl.config(text="Welcome to Tkinter!")).pack(pady=3)
tk.Button(root, text="Clear", command=lambda: lbl.config(text="")).pack(pady=3)
tk.Button(root, text="Close", command=root.destroy).pack(pady=3)

root.mainloop()`,
    syntaxReason:
      "`Button(..., command=callback)` registers a zero-argument callable invoked on button release (`command=root.destroy` passes the function reference itself; using `lambda:` wraps methods that take arguments like `lbl.config(...)`).",
    logicReason:
      "Common exam pitfall: writing `command=root.destroy()` with parentheses executes immediately while building the UI instead of on click! Also note `root.destroy` cleanly tears down widgets and terminates `mainloop()`.",
    dryRun:
      "Startup displays `'Initial Message'` -> click Change Text updates label to `'Welcome to Tkinter!'` -> click Clear empties label -> click Close calls `root.destroy()` ending `mainloop()`.",
  },
  {
    qNumber: "Tkinter Q5",
    title: "Mouse Event Handling Using bind()",
    question:
      "Handle mouse events using bind(): show coordinates of left-click (event.x, event.y), and handle right-click, double-click, mouse Enter, and Leave.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Mouse Events")

box = tk.Label(root, text="Interact with mouse here", width=35, height=10, bg="lightblue")
box.pack(padx=15, pady=15)

status = tk.Label(root, text="Status: Waiting...")
status.pack(pady=5)

box.bind("<Button-1>", lambda e: status.config(text=f"Left Click at ({e.x}, {e.y})"))
box.bind("<Button-3>", lambda e: status.config(text=f"Right Click at ({e.x}, {e.y})"))
box.bind("<Double-1>", lambda e: status.config(text=f"Double Click at ({e.x}, {e.y})"))
box.bind("<Enter>", lambda e: box.config(bg="lightgreen"))
box.bind("<Leave>", lambda e: box.config(bg="lightblue"))

root.mainloop()`,
    syntaxReason:
      "`widget.bind(sequence, callback)` attaches low-level X11/Tk event listeners passing an `Event` argument (`e`) automatically. `e.x` and `e.y` report cursor coordinates relative to the bound `box` widget's top-left corner.",
    logicReason:
      "Standard Tk mouse sequences: `<Button-1>` (left click), `<Button-2>` (middle), `<Button-3>` (right click), `<Double-1>` (double left click), `<Enter>` / `<Leave>` (pointer hovers in/out for visual hover styling).",
    dryRun:
      "Moving cursor onto `box` fires `<Enter>` turning background `lightgreen` -> left click at `(45, 30)` sets status to `Left Click at (45, 30)` -> leaving box restores `lightblue`.",
  },
  {
    qNumber: "Tkinter Q6",
    title: "Keyboard Events Using bind() (event.keysym)",
    question:
      "Handle keyboard events using bind(): display pressed key name via event.keysym, and implement special actions for Enter and Escape.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Keyboard Events")

lbl = tk.Label(root, text="Press any key (Enter = Confirm, Esc = Quit)", font=("Arial", 11))
lbl.pack(padx=20, pady=30)

root.bind("<Key>", lambda e: lbl.config(text=f"Key pressed: {e.keysym}"))
root.bind("<Return>", lambda e: lbl.config(text="Enter pressed! Action confirmed."))
root.bind("<Escape>", lambda e: root.destroy())

root.mainloop()`,
    syntaxReason:
      "Unlike Button `command=`, keyboard bindings on `root` capture global window keypresses and pass an `Event` object whose `.keysym` holds readable symbolic key names (`'a'`, `'Return'`, `'Escape'`, `'Shift_L'`).",
    logicReason:
      "Specific key bindings (`<Return>`, `<Escape>`) are evaluated cleanly alongside generic `<Key>` catch-alls (`root.bind` requires the window or a child widget to have focus; pressing `Escape` immediately invokes `root.destroy()`).",
    dryRun:
      "Press `'k'` -> prints `Key pressed: k` -> press Enter -> displays `Enter pressed! Action confirmed.` -> press Esc -> closes window cleanly.",
  },
  {
    qNumber: "Tkinter Q7",
    title: "Menu Bar (File, Edit, Help) with tearoff=0",
    question:
      "Write a Python program to create a menu bar in Tkinter with File, Edit, and Help menus. Include options such as New, Open, Save, Clear, About, and Exit. Use add_command(), add_separator(), and add_cascade() to create the menus, and use tearoff=0 to disable the tear-off feature.",
    code: String.raw`import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Menu Bar Demo")
status = tk.Label(root, text="Ready", pady=20)
status.pack()

menubar = tk.Menu(root)

file_menu = tk.Menu(menubar, tearoff=0)
file_menu.add_command(label="New", command=lambda: status.config(text="New File"))
file_menu.add_command(label="Open", command=lambda: status.config(text="Open File"))
file_menu.add_command(label="Save", command=lambda: status.config(text="Save File"))
file_menu.add_separator()
file_menu.add_command(label="Exit", command=root.destroy)
menubar.add_cascade(label="File", menu=file_menu)

edit_menu = tk.Menu(menubar, tearoff=0)
edit_menu.add_command(label="Clear", command=lambda: status.config(text=""))
menubar.add_cascade(label="Edit", menu=edit_menu)

help_menu = tk.Menu(menubar, tearoff=0)
help_menu.add_command(label="About", command=lambda: messagebox.showinfo("About", "Tkinter Menu App"))
menubar.add_cascade(label="Help", menu=help_menu)

root.config(menu=menubar)
root.mainloop()`,
    syntaxReason:
      "`tk.Menu(root)` creates the top bar, `tk.Menu(menubar, tearoff=0)` creates dropdown submenus (suppressing legacy dashed floating tear-off bars), `add_command()` adds clickable actions, `add_separator()` adds a divider line, and `add_cascade()` attaches each dropdown under `'File'`, `'Edit'`, `'Help'`.",
    logicReason:
      "Essential setup step: top-level menus are NOT geometry-managed with `.pack()` or `.grid()` — you MUST install the bar on the window frame using `root.config(menu=menubar)` so the OS/window manager places it natively at the top.",
    dryRun:
      "Clicking `File -> New` updates label to `'New File'`; `Help -> About` pops up modal `messagebox.showinfo`; `File -> Exit` triggers `root.destroy()`.",
  },
  {
    qNumber: "Tkinter Q8",
    title: "Focus Events (FocusIn & FocusOut)",
    question:
      "Demonstrate focus events using bind() with Username and Password Entry widgets showing messages on FocusIn and FocusOut.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Focus Events")

tk.Label(root, text="Username:").pack()
u_ent = tk.Entry(root); u_ent.pack(pady=3)

tk.Label(root, text="Password:").pack()
p_ent = tk.Entry(root, show="*"); p_ent.pack(pady=3)

msg = tk.Label(root, text="Click an input box", fg="blue")
msg.pack(pady=8)

u_ent.bind("<FocusIn>", lambda e: msg.config(text="Typing Username..."))
u_ent.bind("<FocusOut>", lambda e: msg.config(text="Left Username field"))
p_ent.bind("<FocusIn>", lambda e: msg.config(text="Typing Password..."))
p_ent.bind("<FocusOut>", lambda e: msg.config(text="Left Password field"))

root.mainloop()`,
    syntaxReason:
      '`<FocusIn>` fires when a widget receives keyboard input focus (mouse click or Tab key), `<FocusOut>` fires when focus moves away, and `tk.Entry(root, show="*")` masks typed characters visually without altering `.get()` output.',
    logicReason:
      "In production GUI forms, `<FocusIn>` highlights active fields or displays inline format hints while `<FocusOut>` triggers on-blur validation (e.g., checking password strength the instant a user tabs away).",
    dryRun:
      "Click Username box -> `<FocusIn>` shows `Typing Username...` -> press Tab to move to Password -> Username `<FocusOut>` fires then Password `<FocusIn>` shows `Typing Password...` while typed characters display as `***`.",
  },
  {
    qNumber: "Tkinter Q9",
    title: "Text Editor (Char/Word Count, Uppercase, Clear)",
    question:
      "Create a text editor using Tkinter Text widget with buttons to count characters and words, convert text to uppercase, and clear the text area.",
    code: String.raw`import tkinter as tk

root = tk.Tk()
root.title("Mini Text Editor")

text_area = tk.Text(root, width=45, height=10)
text_area.pack(padx=10, pady=8)
info = tk.Label(root, text="Chars: 0 | Words: 0")
info.pack()

def count_stats():
    content = text_area.get("1.0", "end-1c")
    info.config(text=f"Chars: {len(content)} | Words: {len(content.split())}")

def make_upper():
    content = text_area.get("1.0", "end-1c").upper()
    text_area.delete("1.0", tk.END)
    text_area.insert("1.0", content)

def clear_text():
    text_area.delete("1.0", tk.END)
    info.config(text="Chars: 0 | Words: 0")

btn_frame = tk.Frame(root)
btn_frame.pack(pady=6)
tk.Button(btn_frame, text="Count", command=count_stats).pack(side="left", padx=4)
tk.Button(btn_frame, text="Uppercase", command=make_upper).pack(side="left", padx=4)
tk.Button(btn_frame, text="Clear", command=clear_text).pack(side="left", padx=4)

root.mainloop()`,
    syntaxReason:
      "Tkinter `Text` indexes use `'line.char'` strings (`'1.0'` = line 1, char 0). `'end-1c'` means 1 character before `tk.END`.",
    logicReason:
      "Tkinter automatically appends an invisible trailing `'\\n'` at the end of every `Text` buffer. Reading up to `tk.END` would overcount characters by 1, so `'end-1c'` gives the exact character count.",
    dryRun:
      "Typing `'Hi there'` (8 chars, 2 words) -> `text_area.get('1.0', 'end-1c')` returns `'Hi there'` -> `Chars: 8 | Words: 2`.",
  },
  {
    qNumber: "Tkinter Q10",
    title: "Input Validation Form (Name, Age, Email)",
    question:
      "Implement input validation in a Tkinter form containing Name, Age, and Email fields, showing error messages for empty/invalid inputs or success.",
    code: String.raw`import tkinter as tk
import re

root = tk.Tk()
root.title("Form Validation")

tk.Label(root, text="Name:").grid(row=0, column=0, sticky="w", padx=6, pady=3)
e_name = tk.Entry(root); e_name.grid(row=0, column=1)
tk.Label(root, text="Age:").grid(row=1, column=0, sticky="w", padx=6, pady=3)
e_age = tk.Entry(root); e_age.grid(row=1, column=1)
tk.Label(root, text="Email:").grid(row=2, column=0, sticky="w", padx=6, pady=3)
e_email = tk.Entry(root); e_email.grid(row=2, column=1)

status = tk.Label(root, text="")
status.grid(row=4, column=0, columnspan=2, pady=6)

def validate():
    name = e_name.get().strip()
    age_s = e_age.get().strip()
    email = e_email.get().strip()

    if not name or not name.replace(" ", "").isalpha():
        status.config(text="Error: Enter a valid name", fg="red")
    elif not age_s.isdigit() or not (1 <= int(age_s) <= 120):
        status.config(text="Error: Age must be 1-120", fg="red")
    elif not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        status.config(text="Error: Invalid email format", fg="red")
    else:
        status.config(text="Form submitted successfully!", fg="green")

tk.Button(root, text="Validate & Submit", command=validate).grid(row=3, column=0, columnspan=2, pady=6)
root.mainloop()`,
    syntaxReason:
      "Raw regex string `r'^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'` with `re.match(...)` verifies a non-empty local part, `@`, domain, dot, and TLD without spaces. `.replace(' ', '').isalpha()` permits multi-word alphabetic names like `'Aarav Sharma'`.",
    logicReason:
      "Chained `if / elif / else` runs short-circuit validation from first field to last after `.strip()`, catching blank/whitespace-only entries, out-of-range ages (`1..120`), and malformed emails while coloring status messages red vs green.",
    dryRun:
      "Input `Name='Aarav'`, `Age='abc'`, `Email='x@y.com'` -> fails `age_s.isdigit()` -> displays red `Error: Age must be 1-120`.",
  },
];

const dataAnalysisQuestions: PythonLabQuestion[] = [
  {
    qNumber: "Data Q1",
    title: "1D, 2D, and 3D NumPy Arrays & Properties",
    question:
      "Create 1D, 2D, and 3D NumPy arrays and display their dimensions, shape, size, and data type.",
    code: String.raw`import numpy as np

a1 = np.array([10, 20, 30])
a2 = np.array([[1, 2, 3], [4, 5, 6]])
a3 = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])

for name, arr in [("1D", a1), ("2D", a2), ("3D", a3)]:
    print(f"{name}: ndim={arr.ndim}, shape={arr.shape}, size={arr.size}, dtype={arr.dtype}")`,
    syntaxReason:
      "Every `numpy.ndarray` exposes structural metadata attributes: `.ndim` (number of axes), `.shape` (tuple of sizes along each axis), `.size` (product of `shape`, i.e., total elements), and `.dtype` (uniform C-level storage type such as `int64`).",
    logicReason:
      "Unlike ragged Python lists-of-lists, NumPy arrays store homogeneous values in one contiguous memory block, enabling fast C/SIMD vectorization across any number of dimensions.",
    dryRun:
      "`1D`: `ndim=1, shape=(3,), size=3` | `2D`: `ndim=2, shape=(2, 3), size=6` | `3D`: `ndim=3, shape=(2, 2, 2), size=8`, all `dtype=int64`.",
  },
  {
    qNumber: "Data Q2",
    title: "NumPy Arithmetic, Indexing, Slicing & Reshaping",
    question:
      "Perform arithmetic (+, -, *, /) on two NumPy arrays and demonstrate indexing, slicing, and reshaping.",
    code: String.raw`import numpy as np

a = np.array([10, 20, 30, 40, 50, 60])
b = np.array([2, 4, 5, 8, 10, 12])

print("Add:", a + b, "| Sub:", a - b)
print("Mul:", a * b, "| Div:", a / b)
print("Index a[2]:", a[2], "| Slice a[1:4]:", a[1:4])

mat = a.reshape(2, 3)
print("Reshaped (2x3):\n", mat)
print("Element mat[1, 2]:", mat[1, 2])`,
    syntaxReason:
      "Arithmetic operators (`+`, `-`, `*`, `/`) operate **element-wise** (unlike Python lists where `+` concatenates!). `.reshape(rows, cols)` returns a new view over the same memory, and 2D indexing uses comma notation `mat[row, col]`.",
    logicReason:
      "Constraint for `.reshape(r, c)`: the product `r * c` MUST equal `arr.size` (`2 * 3 == 6`). True division `/` converts integers cleanly to `float64` (e.g. `10 / 2 = 5.0`), whereas slicing `a[1:4]` returns a **view** (no copy).",
    dryRun:
      "`a + b` -> `[12 24 35 48 60 72]`, `a / b` -> `[5. 5. 6. 5. 5. 5.]`, `a[1:4]` -> `[20 30 40]`, `mat = [[10,20,30],[40,50,60]]`, `mat[1, 2]` -> `60`.",
  },
  {
    qNumber: "Data Q3",
    title: "50 Random Numbers & Descriptive Statistics",
    question:
      "Generate an array of 50 random numbers using NumPy and display mean, median, mode, variance, standard deviation, min, and max.",
    code: String.raw`import numpy as np
import statistics as stats

arr = np.random.randint(1, 51, size=50)
print("Array:", arr)
print("Mean:", np.mean(arr))
print("Median:", np.median(arr))
print("Mode:", stats.mode(arr.tolist()))
print("Variance:", round(np.var(arr), 2))
print("Std Dev:", round(np.std(arr), 2))
print("Min:", np.min(arr), "| Max:", np.max(arr))`,
    syntaxReason:
      "`np.random.randint(low, high, size)` samples uniformly from `[low, high)` (50 integers in `1..50`). `np.var` and `np.std` compute population variance ($\\sigma^2$) and standard deviation ($\\sigma$) by default (`ddof=0`).",
    logicReason:
      "EXAM TRAP: NumPy does NOT provide `np.mode()` because finding mode on continuous floats is ill-defined. Convert via `arr.tolist()` and pass to `statistics.mode(...)` (or use `scipy.stats.mode(arr)`).",
    dryRun:
      "`arr.shape == (50,)` -> `np.mean`, `np.median`, `np.var`, `np.std`, `np.min`, `np.max` run in vectorized C loops while `statistics.mode` returns the most frequent integer.",
  },
  {
    qNumber: "Data Q4",
    title: "Pandas Series & DataFrames Inspection",
    question:
      "Create Pandas Series and DataFrames using different structures, and display first 5 rows, last 5 rows, shape, columns, and dtypes.",
    code: String.raw`import pandas as pd

s = pd.Series([10, 20, 30, 40], index=["a", "b", "c", "d"])
print("Series:\n", s)

data = {
    "ID": [1, 2, 3, 4, 5, 6],
    "Name": ["Aarav", "Diya", "Kabir", "Neha", "Rohan", "Sara"],
    "Marks": [85, 92, 74, 88, 67, 95],
}
df = pd.DataFrame(data)
print("Head(5):\n", df.head(5))
print("Tail(5):\n", df.tail(5))
print("Shape:", df.shape, "| Columns:", list(df.columns))
print("Dtypes:\n", df.dtypes)`,
    syntaxReason:
      "`pd.Series(data, index=...)` builds a labeled 1D array, whereas `pd.DataFrame(dict_of_lists)` constructs a 2D table whose dictionary keys become column headers. `.head(5)`/`.tail(5)` preview ends while `.shape`, `.columns`, and `.dtypes` inspect dimensions and per-column types.",
    logicReason:
      "Unlike a NumPy array (single global `dtype`), a Pandas `DataFrame` is heterogeneously typed per column (`ID` and `Marks` are `int64`, while `Name` is `object`/`str`).",
    dryRun:
      "`df.head(5)` shows IDs `1..5`; `df.tail(5)` shows IDs `2..6`; `df.shape` prints `(6, 3)`; `df.columns` lists `['ID', 'Name', 'Marks']`.",
  },
  {
    qNumber: "Data Q5",
    title: "Read CSV, Filter with loc() & Sort",
    question:
      "Read a CSV file using Pandas, filter/select rows and columns using loc(), and sort the dataset by a specified column.",
    code: String.raw`import pandas as pd

# Assuming students.csv exists (or create via df.to_csv("students.csv", index=False))
df = pd.read_csv("students.csv")

filtered = df.loc[df["Marks"] > 75, ["StudentName", "Course", "Marks"]]
sorted_df = filtered.sort_values(by="Marks", ascending=False)
print(sorted_df)`,
    syntaxReason:
      "`pd.read_csv()` parses headered CSV files into a DataFrame. `df.loc[row_selector, col_selector]` takes a boolean mask `df['Marks'] > 75` for rows and `['StudentName', 'Course', 'Marks']` for columns, then `.sort_values(by='Marks', ascending=False)` orders highest first.",
    logicReason:
      "Label-based `.loc[mask, cols]` performs row filtering and column projection cleanly in ONE indexing step, avoiding Pandas `SettingWithCopyWarning` caused by chained `df[mask][cols]` indexing (`iloc` uses integer positions instead).",
    dryRun:
      "Filters out students with `Marks <= 75`, projects 3 columns, and prints top scorers descending from highest Marks downward.",
  },
  {
    qNumber: "Data Q6",
    title: "Exploratory Data Analysis (EDA) & groupby()",
    question:
      "Perform EDA using Pandas: mean, median, mode, min, max, std, describe(), and grouping/aggregation using groupby().",
    code: String.raw`import pandas as pd

df = pd.DataFrame({
    "Course": ["MSc CS", "MSc CS", "MCA", "MCA", "MSc CS"],
    "Marks": [85, 90, 72, 72, 95]
})

print("Mean:", df["Marks"].mean(), "| Median:", df["Marks"].median())
print("Mode:", df["Marks"].mode()[0])
print("Min:", df["Marks"].min(), "| Max:", df["Marks"].max(), "| Std:", df["Marks"].std())
print("\nDescribe:\n", df.describe())
print("\nGroupby Course Mean:\n", df.groupby("Course")["Marks"].agg(["count", "mean", "max"]))`,
    syntaxReason:
      "Series aggregations (`.mean()`, `.median()`, `.min()`, `.max()`, `.std()`, `.describe()`) skip `NaN` automatically by default. Note `df['Marks'].mode()` returns a `Series` (in case of multimodal ties), so `[0]` extracts the scalar mode, and `.std()` uses `ddof=1` sample std dev.",
    logicReason:
      "`df.groupby('Course')['Marks'].agg(['count', 'mean', 'max'])` implements **Split-Apply-Combine**, computing multiple summary metrics per course group in a single pass instead of looping over unique categories.",
    dryRun:
      "`Marks=[85,90,72,72,95]`: `mean=82.8`, `median=85.0`, `mode[0]=72`, `min=72`, `max=95`; `groupby` yields `MCA (count=2, mean=72.0, max=72)` and `MSc CS (count=3, mean=90.0, max=95)`.",
  },
  {
    qNumber: "Data Q7",
    title: "Matplotlib Visualizations (Line, Bar, Scatter, Histogram, Pie)",
    question:
      "Create line chart, bar chart, scatter plot, histogram, and pie chart in Matplotlib with titles, axis labels, and legends.",
    code: String.raw`import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [10, 25, 18, 32, 40]
cats = ["Python", "C", "Java", "SQL"]
vals = [45, 30, 15, 10]

fig, axs = plt.subplots(2, 3, figsize=(12, 7))

axs[0, 0].plot(x, y, marker="o", label="Growth")
axs[0, 0].set(title="Line Chart", xlabel="X", ylabel="Y"); axs[0, 0].legend()

axs[0, 1].bar(cats, vals, color="skyblue", label="Usage")
axs[0, 1].set(title="Bar Chart", xlabel="Language", ylabel="Score"); axs[0, 1].legend()

axs[0, 2].scatter(x, y, color="red", label="Points")
axs[0, 2].set(title="Scatter Plot", xlabel="X", ylabel="Y"); axs[0, 2].legend()

axs[1, 0].hist([12, 15, 18, 22, 22, 25, 30, 35, 38], bins=4, label="Freq")
axs[1, 0].set(title="Histogram", xlabel="Bins", ylabel="Count"); axs[1, 0].legend()

axs[1, 1].pie(vals, labels=cats, autopct="%1.1f%%")
axs[1, 1].set_title("Pie Chart"); axs[1, 1].legend()

axs[1, 2].axis("off")
plt.tight_layout()
plt.show()`,
    syntaxReason:
      "`fig, axs = plt.subplots(2, 3, figsize=(12, 7))` uses Matplotlib's object-oriented `Axes` API (`axs[row, col]`) to draw 5 distinct plot types in one grid: `.plot()` (trend), `.bar()` (categories), `.scatter()` (correlation), `.hist(..., bins=4)` (distribution), and `.pie(..., autopct='%1.1f%%')` (proportions). `axs[1, 2].axis('off')` hides the empty 6th slot.",
    logicReason:
      "Always pair `title`, `xlabel`, `ylabel`, and `.legend()` (passing `label=...` to plot calls) plus `plt.tight_layout()` so subplot titles and axis labels never overlap cleanly before `plt.show()`.",
    dryRun:
      "Renders a 2x3 figure window showing Line, Bar, Scatter in Row 0 and Histogram, Pie (`45.0%, 30.0%, 15.0%, 10.0%`), blank cell in Row 1.",
  },
  {
    qNumber: "Data Q8",
    title: "Merging & Concatenating DataFrames",
    question:
      "Create two DataFrames containing student personal details and academic details, merge them on StudentID, and also show concatenation.",
    code: String.raw`import pandas as pd

personal = pd.DataFrame({"StudentID": [101, 102, 103], "Name": ["Aarav", "Diya", "Kabir"], "City": ["Jaipur", "Ajmer", "Kota"]})
academic = pd.DataFrame({"StudentID": [101, 102, 103], "Course": ["MSc CS", "AI", "MSc CS"], "CGPA": [8.9, 9.2, 8.4]})

merged = pd.merge(personal, academic, on="StudentID", how="inner")
print("Merged on StudentID:\n", merged)

extra = pd.DataFrame({"StudentID": [104], "Name": ["Neha"], "City": ["Udaipur"]})
concat_df = pd.concat([personal, extra], ignore_index=True)
print("\nConcatenated Rows:\n", concat_df)`,
    syntaxReason:
      "`pd.merge(left, right, on='StudentID', how='inner')` performs a relational SQL-style horizontal join combining columns by shared key `StudentID`. `pd.concat([personal, extra], ignore_index=True)` stacks rows vertically (`axis=0` default) and re-numbers row index `0..3`.",
    logicReason:
      "Key viva distinction: **merge** aligns *columns* side-by-side on matching keys (`how='inner'|'left'|'right'|'outer'`), whereas **concat** appends *rows* (or columns with `axis=1`) by index. Omitting `ignore_index=True` would keep duplicate index `0` from `extra` (`0, 1, 2, 0`).",
    dryRun:
      "`merged` has shape `(3, 5)` (`StudentID, Name, City, Course, CGPA`); `concat_df` has shape `(4, 3)` with sequential indices `0, 1, 2, 3`.",
  },
  {
    qNumber: "Data Q9",
    title: "Student Performance Analysis (Pandas + Matplotlib)",
    question:
      "Write a Python program to analyse student performance using Pandas and Matplotlib. Load student records containing StudentID, StudentName, Course, and Marks. Calculate average marks, identify the highest and lowest scoring students, categorize students into grades, and display subject-wise performance using a bar chart.",
    code: String.raw`import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "StudentID": [1, 2, 3, 4, 5],
    "StudentName": ["Aarav", "Diya", "Kabir", "Neha", "Rohan"],
    "Course": ["Python", "Algorithms", "Python", "AI", "Algorithms"],
    "Marks": [88, 95, 72, 61, 84],
})

print(f"Average Marks: {df['Marks'].mean():.2f}")
print("Top Scorer:", df.loc[df["Marks"].idxmax(), "StudentName"])
print("Lowest Scorer:", df.loc[df["Marks"].idxmin(), "StudentName"])

df["Grade"] = pd.cut(df["Marks"], bins=[0, 59, 74, 89, 100], labels=["D", "C", "B", "A"])
print(df)

course_avg = df.groupby("Course")["Marks"].mean()
course_avg.plot(kind="bar", color="teal", label="Avg Marks")
plt.title("Course-Wise Average Performance")
plt.xlabel("Course"); plt.ylabel("Average Marks"); plt.legend()
plt.tight_layout(); plt.show()`,
    syntaxReason:
      "`df['Marks'].idxmax()` / `.idxmin()` return the exact row index of the maximum/minimum value so `df.loc[idx, 'StudentName']` pulls the student's name cleanly. `pd.cut(series, bins=[0, 59, 74, 89, 100], labels=['D','C','B','A'])` discretizes numeric marks into categorical right-closed intervals `(0,59], (59,74], (74,89], (89,100]`.",
    logicReason:
      "Grouping by `Course` before `.plot(kind='bar')` averages multiple enrollments per course cleanly (`Algorithms: (95+84)/2 = 89.5`, `Python: (88+72)/2 = 80.0`, `AI: 61.0`), turning raw student rows into course insights.",
    dryRun:
      "`Average Marks: 80.00`, `Top Scorer: Diya` (95, `'A'`), `Lowest Scorer: Neha` (61, `'C'`), bar chart plots AI (`61.0`), Algorithms (`89.5`), Python (`80.0`).",
  },
  {
    qNumber: "Data Q10",
    title: "Sales Data Analysis (Category, Monthly, Region)",
    question:
      "Write a Python program to perform sales data analysis using Pandas. Load a sales dataset containing ProductName, Category, Quantity, Price, Date, and Region. Calculate total sales, category-wise revenue, monthly sales, and region-wise sales. Display the results using suitable graph.",
    code: String.raw`import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "ProductName": ["Laptop", "Mouse", "Desk", "Chair", "Monitor"],
    "Category": ["Electronics", "Electronics", "Furniture", "Furniture", "Electronics"],
    "Quantity": [2, 10, 3, 4, 5],
    "Price": [50000, 500, 8000, 4000, 12000],
    "Date": ["2026-01-15", "2026-01-20", "2026-02-10", "2026-02-18", "2026-03-05"],
    "Region": ["North", "South", "North", "West", "South"],
})

df["Revenue"] = df["Quantity"] * df["Price"]
df["Date"] = pd.to_datetime(df["Date"])
df["Month"] = df["Date"].dt.to_period("M").astype(str)

print("Total Sales:", df["Revenue"].sum())
cat_rev = df.groupby("Category")["Revenue"].sum()
month_rev = df.groupby("Month")["Revenue"].sum()
reg_rev = df.groupby("Region")["Revenue"].sum()
print("Category Revenue:\n", cat_rev)
print("Monthly Sales:\n", month_rev)
print("Region Sales:\n", reg_rev)

cat_rev.plot(kind="bar", color="steelblue", label="Revenue")
plt.title("Category-Wise Sales Revenue")
plt.xlabel("Category"); plt.ylabel("Revenue (Rs.)"); plt.legend()
plt.tight_layout(); plt.show()`,
    syntaxReason:
      "`pd.to_datetime(df['Date'])` parses ISO strings into `datetime64[ns]`, enabling `.dt.to_period('M')` to extract `YYYY-MM` periods cleanly for time-series grouping.",
    logicReason:
      "Follows Pandas' **Split-Apply-Combine** pattern: compute `Revenue = Quantity * Price` once, then `.groupby(dim)['Revenue'].sum()` summarizes total revenue across Category, Month, and Region uniformly.",
    dryRun:
      "Jan (`Laptop 100k + Mouse 5k = 105k`), Feb (`Desk 24k + Chair 16k = 40k`), Mar (`Monitor 60k`) -> Total Sales = `205000`.",
  },
];

export const pythonUnit5And6GuiDataModule: LearningModule = {
  id: "unit-5-6-gui-tkinter-data-analysis",
  title: "Units 5B & 6: Tkinter GUI & Data Analysis (20 Q&A)",
  description:
    "All 10 Tkinter GUI & event-handling programs (grid registration form, feedback widgets, calculator with validation, mouse/keyboard/focus bind(), menu bar with tearoff=0, text editor, regex validation) and all 10 NumPy, Pandas & Matplotlib data analysis programs.",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC03",
    "Tkinter GUI",
    "Event Handling",
    "NumPy",
    "Pandas",
    "Matplotlib",
  ],
  detailedContent: buildPythonLabMarkdown(
    `# 6.0CSC03: Advanced Python Programming — Units 5B & 6: Tkinter GUI & Data Analysis

> **Coverage**: Lab Sheet **09** (Tkinter GUI Q1–Q10) + Lab Sheet **10** (NumPy, Pandas & Matplotlib Q1–Q10) — **20 Complete Programs**`,
    [
      {
        heading:
          "File 09 — GUI Programming and Event Handling Using Tkinter (Q1–Q10)",
        intro: `**Core Theory Primer — Event-Driven GUI Architecture & Tkinter Geometry:**
1. **Event Loop (\`root.mainloop()\`):** Unlike linear CLI scripts, GUI apps register widgets and callbacks, then enter an infinite event loop waiting for button clicks, keystrokes, or mouse motion.
2. **Geometry Managers (\`pack\` vs \`grid\`):** Never mix \`.pack()\` and \`.grid()\` inside the same container widget! Use \`grid(row, column)\` for aligned forms and \`pack()\` for simple vertical/horizontal stacks.
3. **Callbacks & Late-Binding Trap:** Pass \`command=fn\` (no parentheses). Inside loops creating buttons, bind loop values via default arguments (\`lambda s=symbol: calc(s)\`). For \`.bind(event, handler)\`, Tkinter automatically passes an \`Event\` object (\`e.x\`, \`e.y\`, \`e.keysym\`).`,
        questions: tkinterQuestions,
      },
      {
        heading: "File 10 — Data Analysis and Visualization (Q1–Q10)",
        intro: `**Core Theory Primer — Vectorization, DataFrames & Visual Grammar:**
1. **NumPy \`ndarray\`:** Homogeneous contiguous C-memory buffers enable **vectorized operations** (\`a + b\`, \`a * 2\`) orders of magnitude faster than Python loops. \`.reshape()\` returns a view with zero data copy when compatible.
2. **Pandas \`Series\` & \`DataFrame\`:** Label-indexed 1D and 2D tabular structures. Always use \`.loc[row_mask, cols]\` for label-based filtering and \`.groupby()\` for **Split-Apply-Combine** aggregations.
3. **Matplotlib Complete Figures:** Every practical plot must label axes (\`xlabel\`, \`ylabel\`), add a descriptive \`title\`, show a \`legend()\` when labeled, and call \`plt.show()\` cleanly.`,
        questions: dataAnalysisQuestions,
      },
    ],
  ),
  practiceQuiz: [
    {
      id: "py-u56-q1",
      question:
        'Why do we pass `"1.0", "end-1c"` instead of `"1.0", tk.END` when counting characters in a Tkinter `Text` widget?',
      options: [
        "`tk.END` only reads the first line",
        "`Text` automatically appends a trailing newline character; `end-1c` excludes that extra newline",
        "`end-1c` converts text to lowercase",
        "`tk.END` raises TclError",
      ],
      correctAnswer: 1,
      explanation:
        'Tkinter `Text` widgets always store an extra `\\n` at the end. Using `"end-1c"` (1 character before `END`) prevents overcounting by 1 character.',
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Tkinter Text",
    },
    {
      id: "py-u56-q2",
      question:
        "How do you compute the statistical mode of a 1D NumPy integer array `arr` in Python?",
      options: [
        "`np.mode(arr)`",
        "`arr.mode()`",
        "`statistics.mode(arr.tolist())` (or `scipy.stats.mode(arr)`)",
        "`np.median(arr, mode=True)`",
      ],
      correctAnswer: 2,
      explanation:
        "NumPy does not have a built-in `np.mode()` function. Use Python's `statistics.mode(arr.tolist())` or `scipy.stats.mode(arr)`.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "NumPy Statistics",
    },
  ],
};
