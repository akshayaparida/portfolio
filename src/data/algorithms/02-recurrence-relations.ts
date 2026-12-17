import { LearningModule } from "@/types/learning";

export const recurrenceRelationsModule: LearningModule = {
  id: "recurrence-relations",
  title: "2. Recurrence Relations",
  description:
    "Iterative Substitution, Recursion Tree, Master Theorem (all cases + log extension & failures), Akra-Bazzi unequal splits, Change of Variables (sqrt n), pseudocode, C & Python implementations, and verified GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Recurrence Relations",
    "Master Theorem",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Recurrence Relations

A **recurrence relation** defines the running time $T(n)$ of a recursive algorithm in terms of its running time on smaller inputs (such as $T(n/2)$, $T(n-1)$, or $T(\\sqrt{n})$) together with a base case like $T(1) = \\Theta(1)$.

This module covers all 4 exam-solving tools (**Substitution**, **Recursion Tree & Akra–Bazzi**, **Master Theorem + failure traps**, and **Domain Transformation / Change of Variables**), algorithm pseudocode, **C & Python** code, and **verified GATE CS & UGC NET PYQs**.

---

## 1. Anatomy of Recursive Cost (Decrease vs. Divide)

Every recursive algorithm splits its total work into two parts:

$$T(n) = \\underbrace{\\text{Subproblem Calls}}_{a\\,T(n/b) \\text{ or } T(n-1)} \\;+\\; \\underbrace{f(n)}_{\\text{Combine / Root Work}}$$

| Family | Typical Form | Real Algorithms | Usual Growth |
| :--- | :--- | :--- | :--- |
| **Linear Decrease** | $T(n) = T(n-1) + c$ | Factorial, Recursive Linear Search | $\\Theta(n)$ |
| **Linear + Work** | $T(n) = T(n-1) + n$ | Recursive Selection / Bubble Sort | $\\Theta(n^2)$ |
| **Branching Decrease** | $T(n) = 2T(n-1) + c$ | Tower of Hanoi | $\\Theta(2^n)$ |
| **Fibonacci Decrease** | $T(n) = T(n-1) + T(n-2) + c$ | Naive Recursive Fibonacci | $\\Theta(\\phi^n) \\approx \\Theta(1.618^n)$ |
| **Decrease by Factor** | $T(n) = T(n/2) + c$ | Binary Search | $\\Theta(\\log n)$ |
| **Divide & Conquer** | $T(n) = aT(n/b) + f(n)$ | Merge Sort, Karatsuba, Strassen | Depends on $n^{\\log_b a}$ vs $f(n)$ |
| **Square-Root Shrink** | $T(n) = T(\\sqrt{n}) + c$ | van Emde Boas tree operations | $\\Theta(\\log \\log n)$ |

---

## 2. Method 1: Iterative / Back-Substitution Method

When a recurrence reduces $n$ by subtraction ($n - 1$, $n - k$) rather than division ($n / b$), **Master Theorem does NOT apply**—unroll the recurrence step by step until a clear summation pattern appears!

### Key Unrolled Patterns to Know
1. **Arithmetic Progression:**
   $$T(n) = T(n-1) + n = T(1) + 2 + 3 + \\dots + n = \\frac{n(n+1)}{2} + c = \\Theta(n^2)$$
2. **Harmonic Decrement:**
   $$T(n) = T(n-1) + \\frac{1}{n} = T(1) + \\sum_{i=2}^{n} \\frac{1}{i} = H_n = \\Theta(\\log n)$$
3. **Exponential Fan-Out:**
   $$T(n) = 2T(n-1) + c \\implies T(n) = 2^k T(n-k) + c(2^{k-1} + \\dots + 2 + 1) = \\Theta(2^n)$$
4. **Linear Homogeneous ($T(n) = T(n-1) + T(n-2)$):**
   Guess $T(n) = r^n$. The characteristic equation is $r^2 - r - 1 = 0 \\implies r = \\frac{1 \\pm \\sqrt{5}}{2}$. Hence $T(n) = \\Theta(\\phi^n)$ where $\\phi \\approx 1.618$.

---

### Immediate Real PYQs — Substitution & Linear Recurrences

#### PYQ 1 — GATE CSE 2004
> Let $T(1) = 1$ and $T(n) = 2T(n - 1) + n$ for $n \\ge 2$. What is the closed-form value of $T(n)$?
> - (A) $2^{n+1} - n - 2$
> - (B) $2^n - n$
> - (C) $2^{n+1} - 2^n - 2$
> - (D) $2^n + n$

> [!ANSWER]
> **Answer:** **(A) $2^{n+1} - n - 2$**
>
> **Reasoning:** Check base values directly from the recurrence first:
> - $T(1) = 1$, $T(2) = 2(1) + 2 = 4$, $T(3) = 2(4) + 3 = 11$.
> - Plug $n = 3$ into Option (A): $2^{4} - 3 - 2 = 16 - 5 = 11$ (matches!).
> - Unrolling formally gives an Arithmetico-Geometric Series:
>   $$T(n) = n + 2(n-1) + 4(n-2) + \\dots + 2^{n-1}(1) = 2^{n+1} - n - 2$$

#### PYQ 2 — UGC NET CS (Paper II)
> What is the time complexity of the recurrence relation $T(n) = T(n - 1) + n$ (with $T(1) = 1$)?
> - (A) $\\Theta(n)$
> - (B) $\\Theta(n \\log n)$
> - (C) $\\Theta(n^2)$
> - (D) $\\Theta(2^n)$

> [!ANSWER]
> **Answer:** **(C) $\\Theta(n^2)$**
>
> **Reasoning:** Unrolling $T(n) = n + (n-1) + (n-2) + \\dots + 1 = \\frac{n(n+1)}{2} = \\Theta(n^2)$.

> [!BLOG]
> **Blog Deep-Dive — Fast Check Trick for Closed-Form Recurrences (GATE 2004)**
>
> Under exam time pressure, you almost **never** need to algebraically sum a tricky Arithmetico-Geometric Progression (AGP) like $n + 2(n-1) + 4(n-2) + \\dots$ from scratch:
> - Compute **$T(1), T(2), T(3)$** directly by hand in 10 seconds: $1, 4, 11$.
> - Plug $n = 1, 2, 3$ into all 4 options:
>   - (A) $2^{n+1} - n - 2$: gives $1, 4, 11$ (exact match!)
>   - (B) $2^n - n$: gives $1, 2, 5$ (fails at $n=2$)
>   - (C) $2^{n+1} - 2^n - 2$: gives $0, 2, 6$ (fails at $n=1$)
>   - (D) $2^n + n$: gives $3, 6, 11$ (fails at $n=1, 2$)
> - Testing the first 3 terms eliminates wrong choices cleanly while letting you confirm via induction if needed.

---

## 3. Method 2: Recursion Tree & Akra–Bazzi (Unequal Splits)

A **recursion tree** draws every recursive call as a node showing its **non-recursive work at that level**. Summing **level-by-level** reveals where the total cost concentrates (at the **root**, **uniformly across levels**, or at the **leaves**).

### Example 1: Symmetric Balanced Split ($T(n) = 2T(n/2) + n$)
\`\`\`text
Level 0:               n                        -> level cost = n
                    /     \\
Level 1:         n/2       n/2                  -> level cost = n
                /   \\     /   \\
Level 2:      n/4  n/4  n/4  n/4                -> level cost = n
...
Level log2(n): 1   1   1 ... 1  (n leaves)      -> level cost = n

Total = (height + 1) * n = Theta(n log n)
\`\`\`

### Example 2: Asymmetric Unequal Split & Akra–Bazzi Intuition
Consider $T(n) = T(n/2) + T(2n/5) + 7n$:
\`\`\`text
Level 0:                7n                             -> 7n
                    /        \\
Level 1:       7(n/2)        7(2n/5)                   -> 7n * (9/10)
               /    \\        /      \\
Level 2:   7(n/4) 7(n/5)  7(n/5)  7(4n/25)             -> 7n * (9/10)^2
\`\`\`
Because the fractions sum to $\\frac{1}{2} + \\frac{2}{5} = \\frac{9}{10} < 1$, every level does **strictly less work** by a constant factor $9/10$, forming a converging geometric series dominated by the root!

> [!IMPORTANT]
> **Akra–Bazzi / Level-Ratio Shortcut for Unequal Splits $T(n) = \\sum_{i} a_i T(b_i n) + f(n)$:**
> Look at the **level multiplier** $r = \\sum_i a_i b_i$ when $f(n) = \\Theta(n)$:
> - **If $r < 1$** (e.g., $T(n/2) + T(2n/5) + 7n$, $r = 0.5 + 0.4 = 0.9 < 1$): Geometric decay $\\implies T(n) = \\Theta(n)$ (Root dominates!).
> - **If $r = 1$** (e.g., $T(n/3) + T(2n/3) + cn$, $r = 1/3 + 2/3 = 1$): Every top level costs $cn$ down to shortest path $\\log_3 n$, and longest path has length $\\log_{3/2} n = \\Theta(\\log n) \\implies T(n) = \\Theta(n \\log n)$.
> - **If $r > 1$** (e.g., $T(n/2) + T(2n/3) + n$, $r = 7/6 > 1$): Leaves explode! Solve $\\sum a_i b_i^p = 1$ to get $\\Theta(n^p)$.

---

### Immediate Real PYQ — Unequal Split / Recursion Tree

#### PYQ 3 — GATE CSE 2021 (Set 1)
> Consider the following recurrence relation:
> $$T(n) = \\begin{cases} T(n/2) + T(2n/5) + 7n & \\text{if } n > 0 \\\\ 1 & \\text{if } n = 0 \\end{cases}$$
> Which one of the following options is correct?
> - (A) $T(n) = \\Theta(n^{5/2})$
> - (B) $T(n) = \\Theta(n \\log n)$
> - (C) $T(n) = \\Theta(n)$
> - (D) $T(n) = \\Theta((\\log n)^{5/2})$

> [!ANSWER]
> **Answer:** **(C) $T(n) = \\Theta(n)$**
>
> **Reasoning:**
> - Notice Master Theorem cannot be applied directly because the two subproblem ratios differ ($1/2$ vs $2/5$).
> - Summing the non-recursive work at level $k$ of the recursion tree gives $7n \\cdot \\left(\\frac{1}{2} + \\frac{2}{5}\\right)^k = 7n \\cdot (0.9)^k$.
> - Because $0.9 < 1$, the total sum is bounded above by the infinite geometric series $7n \\sum_{k=0}^{\\infty} (0.9)^k = 70n = O(n)$, and clearly $T(n) \\ge 7n = \\Omega(n)$. Hence $T(n) = \\Theta(n)$.

> [!BLOG]
> **Blog Deep-Dive — Unequal Splits Trap ($1/3 + 2/3 = 1$ vs. $1/2 + 2/5 < 1$)**
>
> Why did $T(n/3) + T(2n/3) + n$ give **$\\Theta(n \\log n)$**, whereas **GATE CSE 2021** $T(n/2) + T(2n/5) + 7n$ dropped down to **$\\Theta(n)$**?
> - Whenever a problem splits into pieces whose fractions **sum to exactly $1$** ($1/3 + 2/3 = 1$, like balanced Quicksort), *no work disappears* as you go down the upper levels of the tree—every level keeps summing to $n$ across $\\Theta(\\log n)$ levels, yielding **$n \\log n$**.
> - In GATE 2021, $\\frac{1}{2} + \\frac{2}{5} = 0.9$, meaning **10% of the work vanishes at every single level**! Just like $1 + 0.9 + 0.81 + \\dots = 10$, a decaying geometric progression never accumulates a $\\log n$ factor—the root alone fixes the tight bound at $\\Theta(n)$!
> - **Extra Practice:** [PracticePaper.in — GATE CSE Recurrence Relations](https://practicepaper.in/gate-cse/recurrence-relation)

---

## 4. Method 3: Master Theorem (Standard, Extended & Traps)

For recurrences of the exact shape:
$$T(n) = a\\,T(n/b) + f(n), \\quad \\text{where } a \\ge 1,\\; b > 1$$
we race **leaf/recursion cost** $n^{\\log_b a}$ against **root/combine work** $f(n)$:

| Case | Condition comparing $f(n)$ vs. $n^{\\log_b a}$ | Result $T(n)$ | Intuitive Meaning |
| :--- | :--- | :--- | :--- |
| **Case 1 (Leaves win)** | $f(n) = O\\big(n^{\\log_b a - \\epsilon}\\big)$ for some constant $\\epsilon > 0$ *(polynomially smaller)* | $\\Theta\\big(n^{\\log_b a}\\big)$ | Recursion leaves dominate |
| **Case 2 (Tie / Log extension)** | $f(n) = \\Theta\\big(n^{\\log_b a} \\log^k n\\big)$ for constant $k \\ge 0$ | $\\Theta\\big(n^{\\log_b a} \\log^{k+1} n\\big)$ | Equal work across levels ($k=0 \\implies \\log n$) |
| **Case 2b ($k = -1$ boundary)** | $f(n) = \\Theta\\big(n^{\\log_b a} / \\log n\\big)$ | $\\Theta\\big(n^{\\log_b a} \\log \\log n\\big)$ | Harmonic decay over $\\log n$ levels |
| **Case 3 (Root wins)** | $f(n) = \\Omega\\big(n^{\\log_b a + \\epsilon}\\big)$ for $\\epsilon > 0$ **AND** $a\\,f(n/b) \\le c\\,f(n)$ ($c < 1$) | $\\Theta\\big(f(n)\\big)$ | Root work dominates |

### Common Master Theorem Failure Traps
> [!WARNING]
> **When Master Theorem CANNOT be applied directly:**
> 1. **Non-constant $a$ or $b$:** e.g. $T(n) = n\\,T(n/2) + n$ or $T(n) = 2^n T(n/2) + n^n$ (fails because $a$ depends on $n$).
> 2. **Non-polynomial gap between $f(n)$ and $n^{\\log_b a}$:** e.g. $T(n) = 2T(n/2) + \\frac{n}{\\log n}$ (here $n/\\log n$ is smaller than $n$, *but NOT by $n^\\epsilon$!* Solving via recursion tree gives $\\Theta(n \\log \\log n)$).
> 3. **Subtracted size:** e.g. $T(n) = T(n-1) + n$ ($b$ divides $n$, it does not subtract from $n$).
> 4. **Regularity fails in Case 3:** $a\\,f(n/b) \\le c\\,f(n)$ fails (often happens with oscillating $f(n)$ like $n(2 - \\cos n)$).

---

### Immediate Real PYQs — Master Theorem

#### PYQ 4 — GATE CSE 2005
> Suppose $T(n) = 2T(n/2) + n$, with $T(0) = T(1) = 1$. Which one of the following is **FALSE**?
> - (A) $T(n) = O(n^2)$
> - (B) $T(n) = \\Theta(n \\log n)$
> - (C) $T(n) = \\Omega(n^2)$
> - (D) $T(n) = O(n \\log n)$

> [!ANSWER]
> **Answer:** **(C) $T(n) = \\Omega(n^2)$ is FALSE**
>
> **Reasoning:** By Master Theorem Case 2 ($a = 2, b = 2, f(n) = n = \\Theta(n^{\\log_2 2})$), $T(n) = \\Theta(n \\log n)$. Therefore:
> - (B) $\\Theta(n \\log n)$ is TRUE, and (D) $O(n \\log n)$ and (A) $O(n^2)$ are TRUE (since $n\\log n \\le n^2$).
> - (C) $\\Omega(n^2)$ is FALSE because $n \\log n$ cannot lower-bound quadratic $n^2$.

#### PYQ 5 — GATE IT 2005
> Let $T(n)$ be defined by $T(n) = 2T(n/2) + \\sqrt{n}$ for $n \\ge 2$ and $T(1) = 1$. Which of the following is **TRUE**?
> - (A) $T(n) = \\Theta(\\log n)$
> - (B) $T(n) = \\Theta(\\sqrt{n})$
> - (C) $T(n) = \\Theta(n)$
> - (D) $T(n) = \\Theta(n \\log n)$

> [!ANSWER]
> **Answer:** **(C) $T(n) = \\Theta(n)$**
>
> **Reasoning:** Here $a = 2, b = 2 \\implies n^{\\log_b a} = n^1 = n$. Since $f(n) = n^{0.5} = O(n^{1 - 0.5})$ is polynomially smaller than $n$, **Master Theorem Case 1** gives $T(n) = \\Theta(n)$.

#### PYQ 6 — GATE CSE 2014 (Set 2)
> Which one of the following correctly determines the solution of the recurrence relation $T(n) = 2T(n/2) + \\log n$ with $T(1) = 1$?
> - (A) $\\Theta(n)$
> - (B) $\\Theta(n \\log n)$
> - (C) $\\Theta(n^2)$
> - (D) $\\Theta(\\log n)$

> [!ANSWER]
> **Answer:** **(A) $\\Theta(n)$**
>
> **Reasoning:** $n^{\\log_2 2} = n$, while $f(n) = \\log n = O(n^{1 - \\epsilon})$ for any $0 < \\epsilon < 1$ (since $\\log n$ is smaller than any positive power like $n^{0.5}$). By **Case 1**, the leaves win: $T(n) = \\Theta(n)$.

#### PYQ 7 — UGC NET CS (Paper II)
> Using the Master Theorem, the tight asymptotic solution of $T(n) = 9T(n/3) + n$ is:
> - (A) $\\Theta(n)$
> - (B) $\\Theta(n^3)$
> - (C) $\\Theta(n^2)$
> - (D) $\\Theta(n \\log n)$

> [!ANSWER]
> **Answer:** **(C) $\\Theta(n^2)$**
>
> **Reasoning:** $n^{\\log_3 9} = n^2$, and $f(n) = n = O(n^{2 - 1})$. **Case 1** applies directly, yielding $T(n) = \\Theta(n^2)$.

#### PYQ 8 — GATE IT 2008
> When $n = 2^{2^k}$ for some $k \\ge 0$, the recurrence relation $T(n) = \\sqrt{2}\\,T(n/2) + \\sqrt{n}$, with $T(1) = 1$, evaluates to:
> - (A) $\\sqrt{n}\\,(\\log n + 1)$
> - (B) $\\sqrt{n}\\,\\log n$
> - (C) $\\sqrt{n}\\,\\log \\sqrt{n}$
> - (D) $n\\,\\log \\sqrt{n}$

> [!ANSWER]
> **Answer:** **(A) $\\sqrt{n}\\,(\\log n + 1)$** *(with $\\log$ base $2$)*
>
> **Reasoning:**
> - Notice $a = \\sqrt{2}, b = 2 \\implies n^{\\log_2 \\sqrt{2}} = n^{1/2} = \\sqrt{n}$, which matches $f(n) = \\sqrt{n}$ (**Case 2** $\\implies \\Theta(\\sqrt{n} \\log n)$!).
> - Counting exact tree levels from $n = 2^m$ down to $1$ gives **$(m + 1) = (\\log_2 n + 1)$ levels**, each summing to $\\sqrt{n}$:
>   $$T(n) = \\sqrt{n} + \\sqrt{2}\\sqrt{n/2} + (\\sqrt{2})^2\\sqrt{n/4} + \\dots + (\\sqrt{2})^{\\log_2 n}\\cdot 1 = \\sqrt{n}(\\log_2 n + 1)$$

> [!BLOG]
> **Blog Deep-Dive — Why GATE IT 2008 Had $\\log n + 1$ & Why GATE 2014 Was Not $\\Theta(n \\log n)$**
>
> Two sneaky exam mistakes show up in Master Theorem PYQs:
> 1. **Forgetting off-by-one tree height (PYQ 8):** Master Theorem gives asymptotic $\\Theta(\\sqrt{n} \\log n)$, which matches both (A) and (B)! To separate $\\sqrt{n}(\\log n + 1)$ from $\\sqrt{n}\\log n$, check the base case **$n = 1$** ($2^{2^0}$? Wait: for $n = 1$, $\\log_2 1 = 0$, so Option (A) gives $\\sqrt{1}(0 + 1) = 1 = T(1)$, whereas Option (B) gives $0$!). Checking $n = 1$ or $n = 2$ solves closed-form options instantly!
> 2. **Polylog vs. Linear trap (PYQ 6):** Students see $2T(n/2)$ (thinking Merge Sort) plus $\\log n$ and reflexively multiply to $n \\log n$. Always compare against **$n^{\\log_b a} = n$** first! Since $\\log n$ is vastly smaller than $n$ (in fact $\\log n = O(n^{0.5})$), all the work actually lives in the $n$ leaves—so $\\log n$ at the root doesn't slow down $\\Theta(n)$ at all!

---

## 5. Method 4: Change of Variables (Domain Transformation)

When a recurrence takes $\\sqrt{n}$ (or $\\log n$) inside $T(\\dots)$ — like $T(n) = 2T(\\sqrt{n}) + 1$ or $T(n) = 2T(\\sqrt{n}) + \\log n$ — substitute **$n = 2^m$** (so **$m = \\log_2 n$** and **$\\sqrt{n} = 2^{m/2}$**):

1. Rewrite $T(2^m)$ in terms of $S(m) = T(2^m)$:
   $$T(2^m) = 2T(2^{m/2}) + \\log_2(2^m) \\implies S(m) = 2S(m/2) + m$$
2. Solve for $S(m)$ using standard **Master Theorem**:
   Here $a = 2, b = 2, f(m) = m \\implies S(m) = \\Theta(m \\log m)$.
3. Substitute $m = \\log_2 n$ back:
   $$T(n) = \\Theta(\\log n \\cdot \\log \\log n)$$

*(Quick comparison: if the non-recursive term was just $+1$, then $S(m) = 2S(m/2) + 1 \\implies S(m) = \\Theta(m) \\implies T(n) = \\Theta(\\log n)$; if it was $T(n) = T(\\sqrt{n}) + 1$, then $S(m) = S(m/2) + 1 = \\Theta(\\log m) \\implies T(n) = \\Theta(\\log \\log n)$!)*

---

### Immediate Real PYQ — Square-Root Substitution

#### PYQ 9 — GATE CSE 2006 / GATE CSE 2017 (Set 2)
> Consider the recurrence:
> $$T(n) = 2T(\\lceil \\sqrt{n} \\rceil) + 1, \\quad \\text{for } n > 1 \\quad (\\text{with } T(1) = 1)$$
> *(GATE 2017 Set 2 uses $T(n) = 2T(\\sqrt{n}) + 1$ for $n > 2$, $T(n) = 2$ for $0 < n \\le 2$.)*
> Which one of the following is TRUE?
> - (A) $T(n) = \\Theta(\\log \\log n)$
> - (B) $T(n) = \\Theta(\\log n)$
> - (C) $T(n) = \\Theta(\\sqrt{n})$
> - (D) $T(n) = \\Theta(n)$

> [!ANSWER]
> **Answer:** **(B) $T(n) = \\Theta(\\log n)$**
>
> **Reasoning:**
> - Let $n = 2^m \\implies m = \\log_2 n$, and define $S(m) = T(2^m)$.
> - The recurrence transforms cleanly to $S(m) = 2S(m/2) + 1$.
> - By Master Theorem Case 1 ($m^{\\log_2 2} = m > 1$), $S(m) = \\Theta(m)$.
> - Substituting back $m = \\log_2 n$ gives **$T(n) = \\Theta(\\log n)$**.

> [!BLOG]
> **Blog Deep-Dive — Never Confuse $T(\\sqrt{n}) + 1$ with $2T(\\sqrt{n}) + 1$**
>
> Look closely at the coefficient in front of $T(\\sqrt{n})$:
> - **$T(n) = 1 \\cdot T(\\sqrt{n}) + 1$:** Only **1 branch** at every step ($m \\to m/2 \\to m/4 \\dots$), so recursion stops in $\\log_2 m = \\Theta(\\log \\log n)$ steps, each adding $+1 \\implies \\mathbf{\\Theta(\\log \\log n)}$.
> - **$T(n) = 2 \\cdot T(\\sqrt{n}) + 1$ (GATE 2006 / 2017):** **2 branches** at every step double the number of nodes at each level ($1, 2, 4, \\dots, 2^{\\log_2 m} = m$ leaves)! Even though the tree depth is only $\\log \\log n$, the number of leaves explodes to $m = \\log n \\implies \\mathbf{\\Theta(\\log n)}$!
> - **Extra Discussions:** [GATE Overflow — Recurrence Tag & Proof Threads](https://gateoverflow.in/)

---

## 6. Algorithm Pseudocode

\`\`\`text
ALGORITHM RecurrenceTreeCost(n, a, b)
    // Simulates work done across levels for T(n) = a * T(n / b) + n
    // Demonstrates leaf dominance vs balanced level work
    if n <= 1 then
        return 1
    total <- 0
    for i <- 1 to a do
        total <- total + RecurrenceTreeCost(n / b, a, b)
    return total + n

ALGORITHM LinearDecreaseRecurrence(n)
    // GATE CSE 2004 recurrence: T(1) = 1, T(n) = 2*T(n - 1) + n
    // Iterative DP calculation in Theta(n) time, O(1) space
    if n <= 1 then
        return 1
    t <- 1
    for i <- 2 to n do
        t <- 2 * t + i
    return t

ALGORITHM UnequalSplitRecurrenceMemo(n, memo)
    // GATE CSE 2021 recurrence: T(0) = 1, T(n) = T(n/2) + T(2n/5) + 7n
    if n <= 0 then
        return 1
    if memo contains n then
        return memo[n]
    memo[n] <- UnequalSplitRecurrenceMemo(floor(n / 2), memo)
             + UnequalSplitRecurrenceMemo(floor((2 * n) / 5), memo)
             + 7 * n
    return memo[n]
\`\`\`

---

## 7. Code Implementations (C and Python Only)

### C Implementation

\`\`\`c
#include <stdio.h>
#include <math.h>

/* GATE CSE 2004: T(1) = 1, T(n) = 2*T(n - 1) + n */
long long gate2004_iterative(int n) {
    if (n <= 1) return 1;
    long long t = 1;
    for (int i = 2; i <= n; i++) {
        t = 2 * t + i;
    }
    return t;
}

long long gate2004_closed_form(int n) {
    return (1LL << (n + 1)) - n - 2; /* 2^(n+1) - n - 2 */
}

/* GATE CSE 2021 Set 1: T(0) = 1, T(n) = T(n/2) + T(2n/5) + 7n -> Theta(n) */
long long gate2021_recurrence(int n, long long memo[]) {
    if (n <= 0) return 1;
    if (memo[n] != -1) return memo[n];
    memo[n] = gate2021_recurrence(n / 2, memo)
            + gate2021_recurrence((2 * n) / 5, memo)
            + 7LL * n;
    return memo[n];
}

/* GATE CSE 2006 / 2017: T(1) = 1, T(n) = 2*T(ceil(sqrt(n))) + 1 -> Theta(log n) */
long long sqrt_recurrence(long long n) {
    if (n <= 1) return 1;
    long long root = (long long)ceil(sqrt((double)n));
    if (root >= n) root = n - 1; /* termination safeguard for n = 2 */
    return 2 * sqrt_recurrence(root) + 1;
}

int main(void) {
    for (int n = 1; n <= 5; n++) {
        printf("n=%d -> Iterative=%lld, ClosedForm=%lld\\n",
               n, gate2004_iterative(n), gate2004_closed_form(n));
    }

    long long memo[1001];
    for (int i = 0; i <= 1000; i++) memo[i] = -1;
    printf("GATE 2021 T(1000) = %lld (ratio T(n)/n = %.2f)\\n",
           gate2021_recurrence(1000, memo),
           (double)gate2021_recurrence(1000, memo) / 1000.0);

    printf("Sqrt recurrence T(65536) = %lld\\n", sqrt_recurrence(65536));
    return 0;
}
\`\`\`

---

### Python Implementation

\`\`\`python
import math
from functools import lru_cache


def gate2004_iterative(n: int) -> int:
    """GATE CSE 2004: T(1) = 1, T(n) = 2*T(n - 1) + n."""
    if n <= 1:
        return 1
    t = 1
    for i in range(2, n + 1):
        t = 2 * t + i
    return t


def gate2004_closed_form(n: int) -> int:
    """Exact closed form: 2^(n + 1) - n - 2."""
    return (1 << (n + 1)) - n - 2


@lru_cache(maxsize=None)
def gate2021_recurrence(n: int) -> int:
    """GATE CSE 2021 Set 1: T(0) = 1, T(n) = T(n//2) + T((2*n)//5) + 7n -> Theta(n)."""
    if n <= 0:
        return 1
    return (
        gate2021_recurrence(n // 2)
        + gate2021_recurrence((2 * n) // 5)
        + 7 * n
    )


@lru_cache(maxsize=None)
def sqrt_recurrence(n: int) -> int:
    """GATE CSE 2006 / 2017: T(n) = 2*T(ceil(sqrt(n))) + 1 -> Theta(log n)."""
    if n <= 1:
        return 1
    root = math.ceil(math.sqrt(n))
    if root >= n:
        root = n - 1
    return 2 * sqrt_recurrence(root) + 1


if __name__ == "__main__":
    for k in range(1, 6):
        assert gate2004_iterative(k) == gate2004_closed_form(k)
        print(f"n={k}: T(n) = {gate2004_iterative(k)}")

    val_1000 = gate2021_recurrence(1000)
    print(f"GATE 2021 T(1000) = {val_1000} (T(n)/n = {val_1000 / 1000:.2f})")
    print(f"Sqrt recurrence T(65536) = {sqrt_recurrence(65536)}")
\`\`\`

---

## 8. Quick Cheat Sheet & Recommended Blogs

| Recurrence | Method | Tight Bound |
| :--- | :--- | :--- |
| $T(n) = T(n-1) + \\frac{1}{n}$ | Harmonic Unrolling | $\\Theta(\\log n)$ |
| $T(n) = 2T(n-1) + c$ | Geometric Unrolling | $\\Theta(2^n)$ |
| $T(n) = T(n-1) + T(n-2) + 1$ | Characteristic Eq. | $\\Theta(\\phi^n)$ |
| $T(n) = T(n/2) + T(2n/5) + 7n$ | Akra–Bazzi ($0.9 < 1$) | $\\Theta(n)$ |
| $T(n) = T(n/3) + T(2n/3) + n$ | Recursion Tree ($1 = 1$) | $\\Theta(n \\log n)$ |
| $T(n) = 2T(n/2) + \\log n$ | Master Theorem Case 1 | $\\Theta(n)$ |
| $T(n) = 2T(n/2) + n\\log n$ | Master Extended Case 2 | $\\Theta(n \\log^2 n)$ |
| $T(n) = 2T(n/2) + \\frac{n}{\\log n}$ | Recursion Tree (MT Gap!) | $\\Theta(n \\log \\log n)$ |
| $T(n) = 2T(\\sqrt{n}) + 1$ | Sub $n = 2^m$ + MT | $\\Theta(\\log n)$ |
| $T(n) = 2T(\\sqrt{n}) + \\log n$ | Sub $n = 2^m$ + MT | $\\Theta(\\log n \\log \\log n)$ |

### Recommended Blogs & Deeper Reading
- **[PracticePaper.in — GATE CSE Recurrence Relations PYQs](https://practicepaper.in/gate-cse/recurrence-relation)** — Topic-wise solved GATE CS recurrence relation questions and mock practice.
- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Full GATE CSE algorithms topic sequence and notes.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Official GATE CSE papers with community proofs for Master Theorem edge cases and recursion trees.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "rec-gate-2004",
      question:
        "Let T(1) = 1 and T(n) = 2T(n - 1) + n for n ≥ 2. What is the closed-form value of T(n)?",
      options: ["2^(n+1) - n - 2", "2^n - n", "2^(n+1) - 2^n - 2", "2^n + n"],
      correctAnswer: 0,
      explanation:
        "Unrolling gives T(1)=1, T(2)=4, T(3)=11. Option (A) 2^(n+1) - n - 2 matches all base cases and sums the arithmetico-geometric series n + 2(n-1) + ... + 2^(n-1)(1).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2004",
      topicTag: "Substitution Method",
    },
    {
      id: "rec-ugcnet-linear",
      question:
        "What is the tight asymptotic complexity of the recurrence relation T(n) = T(n - 1) + n with T(1) = 1?",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(2^n)"],
      correctAnswer: 2,
      explanation:
        "Expanding gives n + (n - 1) + ... + 1 = n(n + 1)/2 = Θ(n²).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Iteration Method",
    },
    {
      id: "rec-gate-2021-split",
      question:
        "Consider the recurrence T(n) = T(n/2) + T(2n/5) + 7n for n > 0, and T(0) = 1. Which one of the following is correct?",
      options: [
        "T(n) = Θ(n^(5/2))",
        "T(n) = Θ(n log n)",
        "T(n) = Θ(n)",
        "T(n) = Θ((log n)^(5/2))",
      ],
      correctAnswer: 2,
      explanation:
        "The subproblem fractions sum to 1/2 + 2/5 = 9/10 < 1, so each level of the recursion tree decays geometrically by 0.9. Total cost is bounded by 7n / (1 - 0.9) = 70n = Θ(n).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2021 Set 1",
      topicTag: "Recursion Tree / Akra-Bazzi",
    },
    {
      id: "rec-gate-2005-false",
      question:
        "Suppose T(n) = 2T(n/2) + n with T(0) = T(1) = 1. Which one of the following is FALSE?",
      options: [
        "T(n) = O(n²)",
        "T(n) = Θ(n log n)",
        "T(n) = Ω(n²)",
        "T(n) = O(n log n)",
      ],
      correctAnswer: 2,
      explanation:
        "Master Theorem Case 2 gives T(n) = Θ(n log n). Thus O(n²), Θ(n log n), and O(n log n) are true, while Ω(n²) is false because n log n grows strictly slower than n².",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2005",
      topicTag: "Master Theorem",
    },
    {
      id: "rec-gate-it-2005",
      question:
        "Let T(n) = 2T(n/2) + √n for n ≥ 2 and T(1) = 1. Which of the following is TRUE?",
      options: [
        "T(n) = Θ(log n)",
        "T(n) = Θ(√n)",
        "T(n) = Θ(n)",
        "T(n) = Θ(n log n)",
      ],
      correctAnswer: 2,
      explanation:
        "n^(log₂ 2) = n, and √n = O(n^(1 - 0.5)). By Master Theorem Case 1, T(n) = Θ(n).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE IT 2005",
      topicTag: "Master Theorem",
    },
    {
      id: "rec-gate-2014-log",
      question:
        "Which one of the following correctly determines the solution of T(n) = 2T(n/2) + log n with T(1) = 1?",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
      correctAnswer: 0,
      explanation:
        "n^(log₂ 2) = n, and f(n) = log n is polynomially smaller than n (O(n^0.5)). By Master Theorem Case 1, T(n) = Θ(n).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2014 Set 2",
      topicTag: "Master Theorem",
    },
    {
      id: "rec-ugcnet-mt",
      question:
        "Using the Master Theorem, what is the tight asymptotic bound for T(n) = 9T(n/3) + n?",
      options: ["Θ(n)", "Θ(n³)", "Θ(n²)", "Θ(n log n)"],
      correctAnswer: 2,
      explanation:
        "n^(log₃ 9) = n², and f(n) = n = O(n^(2-1)). By Master Theorem Case 1, T(n) = Θ(n²).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Master Theorem",
    },
    {
      id: "rec-gate-it-2008",
      question:
        "When n = 2^(2^k) for k ≥ 0, T(n) = √2 · T(n/2) + √n with T(1) = 1 evaluates to:",
      options: ["√n (log n + 1)", "√n log n", "√n log √n", "n log √n"],
      correctAnswer: 0,
      explanation:
        "Each of the (log₂ n + 1) levels of the recursion tree contributes √n work, summing to √n (log₂ n + 1). Notice T(1) = √1 (0 + 1) = 1 confirms Option (A).",
      difficulty: "hard",
      type: "MCQ",
      gateYear: "GATE IT 2008",
      topicTag: "Recursion Tree",
    },
    {
      id: "rec-gate-2006-2017-sqrt",
      question:
        "Consider T(n) = 2T(⌈√n⌉) + 1 for n > 1 with T(1) = 1. Which one of the following is TRUE?",
      options: [
        "T(n) = Θ(log log n)",
        "T(n) = Θ(log n)",
        "T(n) = Θ(√n)",
        "T(n) = Θ(n)",
      ],
      correctAnswer: 1,
      explanation:
        "Let n = 2^m and S(m) = T(2^m). Then S(m) = 2S(m/2) + 1 = Θ(m) by Master Theorem Case 1. Substituting m = log₂ n back gives T(n) = Θ(log n).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE 2006 / 2017 Set 2",
      topicTag: "Change of Variables",
    },
  ],
};
