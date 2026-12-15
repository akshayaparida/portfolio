import { LearningModule } from "@/types/learning";

export const algorithmIntroductionModule: LearningModule = {
  id: "00-algorithm-introduction",
  title: "0. Algorithm Introduction & Analysis Foundations",
  description:
    "Formal definition, Knuth's 5 algorithm properties, Algorithm vs Program, RAM model, A Priori vs A Posteriori analysis, Loop Invariants, Time/Space complexity, pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: ["Algorithms", "Foundation", "GATE CS", "UGC NET", "C", "Python"],
  detailedContent: `# Algorithm Introduction & Analysis Foundations

> **GATE CS & UGC NET Paper II — Topic 0 (Foundation Module)**
> Covers what an algorithm is, **Knuth's 5 essential properties**, **Algorithm vs. Program**, **RAM model**, **A Priori vs. A Posteriori** analysis, **Loop Invariants**, **Time & Auxiliary Space**, pseudocode, **C & Python** code, and verified **GATE CS** & **UGC NET** PYQs.

---

## 1. What Is an Algorithm?

### 1.1 Intuition & Formal Definition
An **algorithm** is a finite, step-by-step, unambiguous computational procedure that takes zero or more values as **input** and produces one or more values as **output** to solve a well-specified problem.

Think of the difference between a **problem**, an **algorithm**, and a **program**:
- **Problem:** *"Given an array of integers, return them in non-decreasing order."* (What needs to be solved)
- **Algorithm:** *Merge Sort* — the language-independent logic and steps for solving it.
- **Program:** A concrete implementation of Merge Sort written in **C** or **Python**.

### 1.2 Algorithm vs. Program (Key Exam Distinction)

| Dimension | **Algorithm** | **Program** |
| :--- | :--- | :--- |
| **Phase** | Design & analysis phase | Implementation & execution phase |
| **Language** | Language-independent (written in Pseudocode / Math) | Written in a specific language (C, Python, etc.) |
| **Termination** | **Must always terminate** in finite steps (Finiteness) | May run indefinitely (e.g., an OS kernel or web server) |
| **Analysis** | **A Priori** (mathematical step count) | **A Posteriori** (wall-clock timing & memory profiler) |
| **Who executes** | Conceptual (even by hand with pencil & paper) | Compiled/interpreted and run on hardware |

---

## 2. Knuth's 5 Essential Characteristics of an Algorithm

Every valid algorithm (as formalized by Donald Knuth) **must** satisfy all five properties:

1. **Input:** An algorithm accepts **zero or more** externally supplied inputs from a specified domain. *(Zero input is valid—for example, an algorithm that prints the first 100 prime numbers.)*
2. **Output:** An algorithm produces **at least one** output that bears a specified relation to the input.
3. **Definiteness:** Every instruction must be **clear, precise, and unambiguous**. Steps like *"add a small positive number"* or *"divide by something"* violate definiteness.
4. **Finiteness:** On every valid input, the algorithm must **terminate after a finite number of steps**. An infinite loop is *not* an algorithm.
5. **Effectiveness:** Every operation must be **sufficiently basic** that it can, in principle, be carried out exactly and in finite time using only pencil and paper (e.g., arithmetic on integers, comparisons—not uncomputable or infinite-precision oracle steps).

> [!TIP]
> **Exam Distractor Alert:** **Optimality / Efficiency** is desirable, **not** mandatory. A slow $O(n^3)$ sorting method is still a valid algorithm as long as it satisfies the 5 properties above!

---

### Immediate Real PYQ — Algorithm Properties

#### UGC NET CS (Paper II)
> Which one of the following properties of an algorithm ensures that each step is precisely defined, and the actions to be carried out are rigorously and unambiguously specified for each case?
> - (A) Finiteness
> - (B) Effectiveness
> - (C) Input and Output
> - (D) Definiteness

> [!ANSWER]
> **Answer:** **(D) Definiteness**
>
> **Reasoning:**
> - **Definiteness** requires every instruction to be clear and unambiguous with exact behavior for every case.
> - **Finiteness** guarantees termination in finite steps; **Effectiveness** ensures steps are basic enough to execute in finite time; **Input/Output** govern data supplied and results produced.

---

## 3. How We Analyze Algorithms: RAM Model & A Priori Analysis

### 3.1 A Priori Analysis vs. A Posteriori Testing

| Aspect | **A Priori Analysis** | **A Posteriori Testing** |
| :--- | :--- | :--- |
| **When done** | Before coding (theoretical) | After coding (empirical) |
| **Depends on CPU/OS?** | **No** (hardware-independent) | **Yes** (faster CPU gives smaller time) |
| **Result format** | Asymptotic function like $\\Theta(n \\log n)$ | Exact milliseconds (e.g., \`14.2 ms\`) |
| **Used in GATE/NET?** | **Primary method** | Not used for asymptotic bounds |

### 3.2 The RAM (Random Access Machine) Model
To perform A Priori analysis without depending on real hardware, we assume a standard **RAM model**:
- Instructions execute **one after another** (sequentially, no parallelism).
- Every **primitive operation** takes **$1$ unit of time** ($O(1)$):
  - Arithmetic (\`+\`, \`-\`, \`*\`, \`/\`, \`%\`)
  - Assignment (\`x <- y\`)
  - Comparison (\`<\`, \`==\`, \`>=\`)
  - Array indexing (\`A[i]\`) and pointer dereference
  - Function call / return overhead

### 3.3 Time Complexity vs. Space Complexity
1. **Time Complexity $T(n)$:** Total number of primitive operations executed as a function of input size $n$.
   - **Best Case:** Minimum time over all inputs of size $n$ (e.g., target at index $0$ in Linear Search $\\to \\Theta(1)$).
   - **Worst Case:** Maximum time over all inputs of size $n$ (standard guarantee in GATE CS).
   - **Average Case:** Expected time over a probability distribution of inputs of size $n$.
2. **Space Complexity $S(n)$:**
   $$S(n) = \\underbrace{C}_{\\text{Fixed Part}} + \\underbrace{S_P(n)}_{\\text{Variable / Auxiliary Part}}$$
   - **Fixed part ($C$):** Code instructions, constants, fixed-size variables.
   - **Auxiliary Space ($S_P(n)$):** Extra temporary arrays/structures allocated **plus** the **recursion call stack**!
   - An **in-place** algorithm uses $O(1)$ (or $O(\\log n)$ stack) extra space beyond the input.

---

### Immediate Real PYQ — Loop Step Counting (Time Complexity)

#### GATE CSE 2017 (Set 2)
> Consider the following C function:
> \`\`\`c
> int fun(int n) {
>     int i, j;
>     for (i = 1; i <= n; i++) {
>         for (j = 1; j < n; j += i) {
>             printf("%d %d", i, j);
>         }
>     }
> }
> \`\`\`
> What is the time complexity of \`fun\` in terms of $\\Theta$ notation?
> - (A) $\\Theta(n\\sqrt{n})$
> - (B) $\\Theta(n^2)$
> - (C) $\\Theta(n \\log n)$
> - (D) $\\Theta(n^2 \\log n)$

> [!ANSWER]
> **Answer:** **(C) $\\Theta(n \\log n)$**
>
> **Reasoning:**
> - For each outer value $i \\in \\{1, 2, \\dots, n\\}$, the inner loop steps by $i$ from $1$ up to $n-1$, so it executes $\\approx \\frac{n}{i}$ times.
> - Total \`printf\` executions across all $i$:
>   $$T(n) = \\sum_{i=1}^{n} \\left\\lceil \\frac{n-1}{i} \\right\\rceil \\approx n \\sum_{i=1}^{n} \\frac{1}{i} = n \\cdot H_n = \\Theta(n \\log n)$$
>   where $H_n = 1 + \\frac{1}{2} + \\dots + \\frac{1}{n} = \\Theta(\\log n)$ is the $n$-th Harmonic number.

---

## 4. Proving Correctness: Loop Invariants & Euclid's GCD

Testing an algorithm on 10 inputs does not prove it works for all inputs. To **prove** an iterative algorithm is correct, we use a **Loop Invariant** — a mathematical statement $P$ about program variables that satisfies three steps:

1. **Initialization:** $P$ is true *before* the first iteration of the loop.
2. **Maintenance:** If $P$ is true *before* an iteration, it remains true *before* the next iteration.
3. **Termination:** When the loop exits, $P$ combined with the negation of the loop guard guarantees the desired final result.

### Classic Case Study: Euclid's GCD Algorithm
- **Problem:** Given integers $a_0 \\ge b_0 > 0$, compute $\\gcd(a_0, b_0)$.
- **Mathematical Identity:** $\\gcd(a, b) = \\gcd(b, a \\bmod b)$.
- **Loop Invariant:** At the start of every \`while (b != 0)\` check, $\\gcd(a, b) = \\gcd(a_0, b_0)$.
  - *Initialization:* Initially $a = a_0, b = b_0$, so $\\gcd(a, b) = \\gcd(a_0, b_0)$.
  - *Maintenance:* Updating $(a, b) \\leftarrow (b, a \\bmod b)$ preserves the GCD by Euclid's identity.
  - *Termination:* Loop stops when $b = 0$; then $\\gcd(a, 0) = a = \\gcd(a_0, b_0)$.
- **Finiteness & Time:** Since $a \\bmod b < b$, $b$ strictly decreases every step until reaching $0$. By **Lamé's Theorem**, two consecutive steps cut the larger argument at least in half, giving **$O(\\log \\min(a, b))$** steps!
- **Space Difference:** Iterative Euclid takes **$O(1)$ auxiliary space**, whereas recursive Euclid takes **$O(\\log \\min(a, b))$** call-stack space.

---

### Immediate Real PYQ — Euclid's Algorithm Complexity

#### GATE CSE 2007
> Consider the following C function, let $n \\ge m$:
> \`\`\`c
> int gcd(int n, int m) {
>     if (n % m == 0)
>         return m;
>     n = n % m;
>     return gcd(m, n);
> }
> \`\`\`
> How many recursive calls are made by this function?
> - (A) $\\Theta(\\log_2 n)$
> - (B) $\\Omega(n)$
> - (C) $\\Theta(\\log_2 \\log_2 n)$
> - (D) $\\Theta(\\sqrt{n})$

> [!ANSWER]
> **Answer:** **(A) $\\Theta(\\log_2 n)$**
>
> **Reasoning:**
> - This is Euclid's GCD algorithm. In every two consecutive recursive calls, the value of the first argument drops by more than half (and the worst-case inputs are consecutive Fibonacci numbers $F_{k+1}, F_k$).
> - Since $F_k \\approx \\frac{\\phi^k}{\\sqrt{5}}$, the number of recursive calls $k$ satisfies $k = \\Theta(\\log_2 n)$ in the worst case.

---

## 5. Algorithm Pseudocode

\`\`\`text
ALGORITHM EuclidGCD_Iterative(a, b)
    // Input:  Integers a >= 0, b >= 0 (not both 0)
    // Output: gcd(a, b)
    // Time:   O(log(min(a, b))), Auxiliary Space: O(1)
    // Invariant: gcd(a, b) = gcd(a_initial, b_initial)
    while b != 0 do
        temp <- b
        b <- a mod b
        a <- temp
    return a

ALGORITHM EuclidGCD_Recursive(n, m)
    // Assumes n >= m > 0
    // Time: O(log n), Auxiliary Stack Space: O(log n)
    if n mod m == 0 then
        return m
    return EuclidGCD_Recursive(m, n mod m)

ALGORITHM HarmonicStepCount(n)
    // Illustrates GATE CSE 2017 Set 2 summation: sum_{i=1..n} ceil((n-1)/i)
    // Time: Theta(n log n), Auxiliary Space: O(1)
    ops <- 0
    for i <- 1 to n do
        j <- 1
        while j < n do
            ops <- ops + 1
            j <- j + i
    return ops

ALGORITHM FindMax(A, n)
    // Input:  Array A[0..n-1] with n >= 1
    // Output: Maximum element in A
    // Time:   Theta(n) always, Auxiliary Space: O(1) (in-place)
    maxVal <- A[0]
    for i <- 1 to n - 1 do
        if A[i] > maxVal then
            maxVal <- A[i]
    return maxVal
\`\`\`

---

## 6. Code Implementations (C and Python Only)

### C Implementation

\`\`\`c
#include <stdio.h>

/* Iterative Euclid GCD: O(log(min(a, b))) time, O(1) auxiliary space */
int gcd_iterative(int a, int b) {
    while (b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/* Recursive Euclid GCD (GATE 2007): O(log n) time, O(log n) stack space */
int gcd_recursive(int n, int m, int *calls) {
    (*calls)++;
    if (n % m == 0) {
        return m;
    }
    return gcd_recursive(m, n % m, calls);
}

/* GATE CSE 2017 Set 2: Nested harmonic loop -> Theta(n log n) */
long long harmonic_loop_ops(int n) {
    long long ops = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j < n; j += i) {
            ops++;
        }
    }
    return ops;
}

/* Array maximum: Theta(n) time, O(1) auxiliary space */
int find_max(const int arr[], int n) {
    int max_val = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max_val) {
            max_val = arr[i];
        }
    }
    return max_val;
}

int main(void) {
    int calls = 0;
    int a = 89, b = 55; /* Consecutive Fibonacci numbers: worst-case GCD */

    printf("Iterative GCD(%d, %d) = %d\\n", a, b, gcd_iterative(a, b));
    printf("Recursive GCD(%d, %d) = %d (calls = %d)\\n",
           a, b, gcd_recursive(a, b, &calls), calls);
    printf("Harmonic loop ops (n=1000): %lld\\n", harmonic_loop_ops(1000));

    int sample[] = {12, 45, 7, 89, 23};
    printf("Max element = %d\\n", find_max(sample, 5));
    return 0;
}
\`\`\`

---

### Python Implementation

\`\`\`python
def gcd_iterative(a: int, b: int) -> int:
    """Iterative Euclid GCD: O(log(min(a, b))) time, O(1) auxiliary space."""
    while b != 0:
        a, b = b, a % b
    return a


def gcd_recursive(n: int, m: int) -> tuple[int, int]:
    """Recursive Euclid GCD (GATE 2007): returns (gcd, call_count)."""
    if n % m == 0:
        return m, 1
    result, sub_calls = gcd_recursive(m, n % m)
    return result, 1 + sub_calls


def harmonic_loop_ops(n: int) -> int:
    """GATE CSE 2017 Set 2: Nested harmonic loop -> Theta(n log n)."""
    ops = 0
    for i in range(1, n + 1):
        j = 1
        while j < n:
            ops += 1
            j += i
    return ops


def find_max(arr: list[int]) -> int:
    """Array maximum: Theta(n) time, O(1) auxiliary space."""
    max_val = arr[0]
    for val in arr[1:]:
        if val > max_val:
            max_val = val
    return max_val


if __name__ == "__main__":
    a, b = 89, 55  # Consecutive Fibonacci numbers: worst-case GCD
    g, calls = gcd_recursive(a, b)

    print(f"Iterative GCD({a}, {b}) = {gcd_iterative(a, b)}")
    print(f"Recursive GCD({a}, {b}) = {g} (calls = {calls})")
    print(f"Harmonic loop ops (n=1000): {harmonic_loop_ops(1000)}")
    print(f"Max element = {find_max([12, 45, 7, 89, 23])}")
\`\`\`

---

## 7. Quick Revision Checklist

- **5 Mandatory Properties:** Input ($\\ge 0$), Output ($\\ge 1$), Definiteness, Finiteness, Effectiveness. (Optimality is *not* mandatory for existence.)
- **Loop Invariant Proof:** Initialization $\\to$ Maintenance $\\to$ Termination.
- **Space Complexity:** Always count the **recursion stack** in auxiliary space!
- **Harmonic Sum:** $\\sum_{i=1}^n \\frac{n}{i} = \\Theta(n \\log n)$.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "intro-ugcnet-definiteness",
      question:
        "Which one of the following properties of an algorithm ensures that each step is precisely defined, and the actions to be carried out are rigorously and unambiguously specified for each case?",
      options: [
        "Finiteness",
        "Effectiveness",
        "Input and Output",
        "Definiteness",
      ],
      correctAnswer: 3,
      explanation:
        "Definiteness states that every instruction of an algorithm must be clear, precise, and unambiguous for every possible case. Finiteness guarantees termination in finite steps, Effectiveness guarantees basic feasible steps, and Input/Output define domain inputs and produced results.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Algorithm Properties",
    },
    {
      id: "intro-gate-2007-gcd",
      question:
        "Consider the following C function, let n >= m:\n\nint gcd(n, m) {\n    if (n % m == 0) return m;\n    n = n % m;\n    return gcd(m, n);\n}\n\nHow many recursive calls are made by this function?",
      options: ["Θ(log₂ n)", "Ω(n)", "Θ(log₂ log₂ n)", "Θ(√n)"],
      correctAnswer: 0,
      explanation:
        "This function implements Euclid's algorithm. Every two consecutive modulo steps reduce the larger argument by at least half, with worst-case inputs being consecutive Fibonacci numbers. By Lamé's theorem, the worst-case number of recursive calls is Θ(log₂ n).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2007",
      topicTag: "Algorithm Analysis",
    },
    {
      id: "intro-gate-2017-harmonic",
      question:
        'Consider the following C function:\n\nint fun(int n) {\n    int i, j;\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j < n; j += i) {\n            printf("%d %d", i, j);\n        }\n    }\n}\n\nWhat is the time complexity of fun in terms of Θ notation?',
      options: ["Θ(n√n)", "Θ(n²)", "Θ(n log n)", "Θ(n² log n)"],
      correctAnswer: 2,
      explanation:
        "For outer loop index i, the inner loop increments by i up to n, executing roughly n/i times. Summing across i = 1 to n gives n(1 + 1/2 + 1/3 + ... + 1/n) = n · H_n = Θ(n log n).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2017 Set 2",
      topicTag: "Step Counting",
    },
  ],
};
