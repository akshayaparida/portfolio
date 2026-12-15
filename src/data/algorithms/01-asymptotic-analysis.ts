import { LearningModule } from "@/types/learning";

export const asymptoticAnalysisModule: LearningModule = {
  id: "01-asymptotic-analysis",
  title: "1. Asymptotic Notation",
  description:
    "Easy-to-understand Big-O, Big-Ω, Big-Θ, small-o/ω theory, growth-rate hierarchy, algorithm pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Asymptotic Notation",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Asymptotic Notation

> **GATE CS & UGC NET Paper II — Topic 1 (practicepaper.in Aligned)**
> Covers $O$, $\\Omega$, $\\Theta$, $o$, $\\omega$, algebraic properties, function growth comparisons, loop step counting, algorithm pseudocode, **C & Python** code, and verified **GATE CS** & **UGC NET** PYQs.

---

## 1. Why Asymptotic Notation?

When comparing two algorithms, measuring wall-clock seconds with a stopwatch fails because runtime depends on CPU speed, compiler optimizations, background load, and programming language.

**Asymptotic analysis** ignores machine-specific constants and asks a single clean question:
> *"As input size $n$ becomes very large ($n \\to \\infty$), how fast does the number of operations $f(n)$ grow?"*

---

## 2. Core Notations: Big-$O$, Big-$\\Omega$, and Big-$\\Theta$

Think of the three main notations as comparing two functions $f(n)$ and $g(n)$ (for all $n \\ge n_0$ with positive constants $c, c_1, c_2 > 0$):

| Notation | Role | Intuitive Comparison | Formal Definition ($\\forall n \\ge n_0$) |
| :--- | :--- | :--- | :--- |
| **$f(n) = O(g(n))$** | **Upper Bound** (Ceiling) | $f(n) \\le g(n)$ | $0 \\le f(n) \\le c \\cdot g(n)$ |
| **$f(n) = \\Omega(g(n))$** | **Lower Bound** (Floor) | $f(n) \\ge g(n)$ | $0 \\le c \\cdot g(n) \\le f(n)$ |
| **$f(n) = \\Theta(g(n))$** | **Tight Bound** (Exact Rate) | $f(n) = g(n)$ | $0 \\le c_1 g(n) \\le f(n) \\le c_2 g(n)$ |

### Key Exam Insights
- **Big-$O$ is NOT an exact bound:** $5n = O(n)$ is true, and $5n = O(n^2)$ is **also** true (just looser). Use $\\Theta$ when upper and lower bounds match.
- **Worst-case vs. Average-case:** For every input of size $n$, the average-case running time $A(n)$ can never exceed the worst-case running time $W(n)$, so $A(n) \\le W(n)$ always holds.

---

### Immediate Real PYQs — Bounds & Cases

#### GATE CSE 2012
> Let $W(n)$ and $A(n)$ denote respectively, the worst-case and average-case running time of an algorithm executed on an input of size $n$. Which of the following is **ALWAYS TRUE**?
> - (A) $A(n) = \\Omega(W(n))$
> - (B) $A(n) = \\Theta(W(n))$
> - (C) $A(n) = O(W(n))$
> - (D) $A(n) = o(W(n))$
>
> **Answer:** **(C) $A(n) = O(W(n))$**  
> **Explanation:** Average time is always $\\le$ worst-case time ($A(n) \\le 1 \\cdot W(n)$), which satisfies Big-$O$. Option (D) fails because for algorithms like Merge Sort, $A(n) = \\Theta(W(n))$, so $A(n)$ is not strictly smaller ($o$) than $W(n)$.

#### UGC NET CS (Nov 2020, Paper II)
> The running time of an algorithm is $O(g(n))$ if and only if:
> - (A) its worst-case running time is $O(g(n))$ and its best-case running time is $\\Omega(g(n))$
> - (B) its worst-case running time is $\\Omega(g(n))$ and its best-case running time is $O(g(n))$
> - (C) $O(g(n)) = \\Omega(g(n))$
> - (D) $O(g(n)) \\cap \\omega(g(n))$ is a non-empty set
>
> **Official Answer:** **(A)**  
> **Note:** UGC NET Nov 2020 marked **(A)** as the official key (connecting worst-case with upper bound $O$ and best-case with lower bound $\\Omega$; in strict CLRS terminology, this exact two-sided condition defines $\\Theta(g(n))$).

---

## 3. Strict Bounds ($o$, $\\omega$) & Algebraic Shortcuts

When an upper or lower bound is **strict** (the functions do not grow at the same rate), we use little-$o$ and little-$\\omega$:

| Notation | Limit Definition | Meaning | Analogy |
| :--- | :--- | :--- | :--- |
| **$f(n) = o(g(n))$** | $\\lim_{n \\to \\infty} \\frac{f(n)}{g(n)} = 0$ | $f$ grows **strictly slower** than $g$ | $f < g$ |
| **$f(n) = \\omega(g(n))$** | $\\lim_{n \\to \\infty} \\frac{f(n)}{g(n)} = \\infty$ | $f$ grows **strictly faster** than $g$ | $f > g$ |

### 4 Golden Algebraic Shortcuts
1. **Drop lower-order terms & constants:** $(n + k)^m = \\Theta(n^m)$ for any constants $k, m$.
2. **Adding to an exponent scales by a constant:** $2^{n+1} = 2 \\cdot 2^n = \\Theta(2^n)$.
3. **Multiplying inside an exponent changes the base:** $2^{2n} = 4^n \\neq O(2^n)$ because $\\frac{4^n}{2^n} = 2^n \\to \\infty$.
4. **Transitivity:** If $f(n) = O(g(n))$ and $g(n) = O(h(n))$, then $f(n) = O(h(n))$ (also holds for $\\Omega, \\Theta, o, \\omega$).

---

### Immediate Real PYQs — Algebraic Properties

#### GATE CSE 2003
> Consider the following three claims:
> - **I.** $(n + k)^m = \\Theta(n^m)$, where $k$ and $m$ are constants
> - **II.** $2^{n+1} = O(2^n)$
> - **III.** $2^{2n+1} = O(2^n)$
>
> Which of these claims are correct?
> - (A) I and II
> - (B) I and III
> - (C) II and III
> - (D) I, II and III
>
> **Answer:** **(A) I and II**  
> **Explanation:**
> - **I is True:** $\\lim_{n\\to\\infty} \\frac{(n+k)^m}{n^m} = \\lim_{n\\to\\infty}(1 + k/n)^m = 1 \\implies \\Theta(n^m)$.
> - **II is True:** $2^{n+1} = 2 \\cdot 2^n = O(2^n)$.
> - **III is False:** $2^{2n+1} = 2 \\cdot 4^n$, and $4^n / 2^n = 2^n \\to \\infty$, so it cannot be bounded above by $c \\cdot 2^n$.

#### UGC NET CS (Paper II)
> If $f(n) = \\Theta(g(n))$ and $g(n) = O(h(n))$, then which of the following is true?
> - (A) $f(n) = O(h(n))$
> - (B) $f(n) = \\Theta(h(n))$
> - (C) $h(n) = O(f(n))$
> - (D) $h(n) = \\Theta(f(n))$
>
> **Answer:** **(A) $f(n) = O(h(n))$**  
> **Explanation:** $f(n) = \\Theta(g(n)) \\implies f(n) = O(g(n))$. Combined with $g(n) = O(h(n))$, transitivity gives $f(n) = O(h(n))$. We cannot claim $\\Theta(h(n))$ because $g(n)$ could be strictly smaller than $h(n)$.

---

## 4. Growth-Rate Ladder & Comparison Tricks

Memorize this order from **slowest** to **fastest**:
$$\\frac{1}{n} \\;\\prec\\; 1 \\;\\prec\\; \\log \\log n \\;\\prec\\; \\log n \\;\\prec\\; (\\log n)^k \\;\\prec\\; \\sqrt{n} \\;\\prec\\; n \\;\\prec\\; n\\log n \\;\\prec\\; n^2 \\;\\prec\\; n^{\\log n} \\;\\prec\\; 2^n \\;\\prec\\; n! \\;\\prec\\; n^n$$

### Three Exam Comparison Rules
1. **Polynomial beats Polylog:** For every $\\epsilon > 0$ and $k > 0$, $(\\log n)^k = o(n^\\epsilon)$. Even $n^{0.01}$ eventually beats $(\\log n)^{100}$.
2. **Take $\\log$ for variable exponents:** When comparing $n^{\\log n}$, $n^{\\sqrt{n}}$, and $10^n$, apply $\\ln$ (or $\\log_2$) to every function—since $\\log$ is strictly increasing, the order stays identical!
3. **Stirling's Approximation:** $\\log(n!) = \\Theta(n \\log n)$.

---

### Immediate Real PYQs — Comparing Growth Rates

#### GATE CSE 2001
> Let $f(n) = n^2 \\log n$ and $g(n) = n(\\log n)^{10}$ be two positive functions of $n$. Which of the following statements is correct?
> - (A) $f(n) = O(g(n))$ and $g(n) \\neq O(f(n))$
> - (B) $f(n) \\neq O(g(n))$ and $g(n) = O(f(n))$
> - (C) $f(n) = O(g(n))$ and $g(n) = O(f(n))$
> - (D) $f(n) \\neq O(g(n))$ and $g(n) \\neq O(f(n))$
>
> **Answer:** **(B) $f(n) \\neq O(g(n))$ and $g(n) = O(f(n))$**  
> **Explanation:** Cancel $n \\log n$ from both: $f$ leaves $n$ while $g$ leaves $(\\log n)^9$. Since $n$ grows strictly faster than $(\\log n)^9$, $g(n) = O(f(n))$.

#### GATE CSE 2017 (Set 1)
> Consider the following functions from positive integers to real numbers:
> $$\\log_2 n, \\quad \\frac{100}{n}, \\quad 10, \\quad \\sqrt{n}, \\quad n$$
> The **CORRECT** arrangement of the above functions in increasing order of asymptotic complexity is:
> - (A) $\\log_2 n, \\, 100/n, \\, 10, \\, \\sqrt{n}, \\, n$
> - (B) $100/n, \\, 10, \\, \\log_2 n, \\, \\sqrt{n}, \\, n$
> - (C) $10, \\, 100/n, \\, \\sqrt{n}, \\, \\log_2 n, \\, n$
> - (D) $100/n, \\, \\log_2 n, \\, 10, \\, \\sqrt{n}, \\, n$
>
> **Answer:** **(B) $100/n, \\, 10, \\, \\log_2 n, \\, \\sqrt{n}, \\, n$**  
> **Explanation:** As $n \\to \\infty$, $100/n \\to 0$ (smaller than constant $10$), followed by $\\log_2 n < n^{0.5} < n^1$.

#### GATE CSE 2021 (Set 1)
> Consider the following three functions:
> $$f_1 = 10^n, \\quad f_2 = n^{\\log n}, \\quad f_3 = n^{\\sqrt{n}}$$
> Which one of the following options arranges the functions in the increasing order of asymptotic growth rate?
> - (A) $f_3, f_2, f_1$
> - (B) $f_2, f_1, f_3$
> - (C) $f_1, f_2, f_3$
> - (D) $f_2, f_3, f_1$
>
> **Answer:** **(D) $f_2, f_3, f_1$**  
> **Explanation (Take $\\ln$):**
> - $\\ln(f_1) = n \\ln 10 = \\Theta(n)$
> - $\\ln(f_2) = (\\log n)(\\ln n) = \\Theta(\\log^2 n)$
> - $\\ln(f_3) = \\sqrt{n} \\ln n = \\Theta(\\sqrt{n}\\log n)$  
> Since $\\log^2 n < \\sqrt{n}\\log n < n$, the increasing order is $f_2 < f_3 < f_1$.

#### UGC NET CS (Nov 2021) / GATE CSE 2011
> Which of the given options provides the increasing order of asymptotic complexity of functions $f_1, f_2, f_3$ and $f_4$?
> - $f_1(n) = 2^n$
> - $f_2(n) = n^{3/2}$
> - $f_3(n) = n \\log n$
> - $f_4(n) = n^{\\log n}$
> - (A) $f_3, f_2, f_4, f_1$
> - (B) $f_3, f_2, f_1, f_4$
> - (C) $f_2, f_3, f_1, f_4$
> - (D) $f_2, f_3, f_4, f_1$
>
> **Answer:** **(A) $f_3, f_2, f_4, f_1$**  
> **Explanation:** $n \\log n < n^{1.5} < n^{\\log n} < 2^n$ (comparing $\\log$ of $n^{1.5}$ vs $n^{\\log n}$ gives $1.5 \\log n < (\\log n)^2$).

---

## 5. Crossover Points & Input Scaling Under Time Limits

Asymptotic notation tells us what happens as $n \\to \\infty$, but for small $n$ an algorithm with a larger constant factor can be slower. Setting $T_B(n) < T_A(n)$ finds the exact **crossover point**.

### Immediate Real PYQs — Crossover & Scaling

#### GATE CSE 2010
> Two alternative packages $A$ and $B$ are available for processing a database having $10^k$ records. Package $A$ requires $0.0001 n^2$ time units and package $B$ requires $10 n \\log_{10} n$ time units to process $n$ records. What is the smallest value of $k$ for which package $B$ will be preferred over $A$?
> - (A) $12$
> - (B) $10$
> - (C) $6$
> - (D) $5$
>
> **Answer:** **(C) $6$**  
> **Explanation:** We need $10 n \\log_{10} n < 0.0001 n^2 \\implies 10^5 \\log_{10} n < n$. Putting $n = 10^k$ gives $10^5 \\cdot k < 10^k$.
> - $k = 5$: $5 \\times 10^5 < 10^5$ (False)
> - $k = 6$: $6 \\times 10^5 < 10^6$ (True!) $\\implies k = 6$.

#### UGC NET CS (2020 Official Paper)
> If algorithm $A$ takes $\\log_2(n)$ microseconds and algorithm $B$ takes $\\sqrt{n}$ microseconds to solve a problem, what is the maximum size of $n$ they can handle in $1$ second?
>
> **Answer:** $n \\le 2^{10^6}$ for $A$, and $n \\le 10^{12}$ for $B$.  
> **Explanation:** $1\\text{ second} = 10^6\\text{ }\\mu\\text{s}$.
> - For $A$: $\\log_2(n) \\le 10^6 \\implies n \\le 2^{10^6}$.
> - For $B$: $\\sqrt{n} \\le 10^6 \\implies n \\le (10^6)^2 = 10^{12}$.

---

## 6. Algorithm Pseudocode (Counting Operations)

To derive the asymptotic complexity of any iterative algorithm, count how many times the innermost step executes as a function of $n$:

\`\`\`text
ALGORITHM LinearSum(A, n)
    // Time: Theta(n), Space: Theta(1)
    total <- 0
    for i <- 0 to n - 1 do
        total <- total + A[i]     // executes n times
    return total

ALGORITHM HalvingSteps(n)
    // Time: Theta(log2 n), Space: Theta(1)
    steps <- 0
    while n > 1 do
        n <- floor(n / 2)         // n shrinks: n, n/2, n/4, ..., 1
        steps <- steps + 1        // executes floor(log2 n) times
    return steps

ALGORITHM DependentTriangular(n)
    // Time: Theta(n^2), Space: Theta(1)
    count <- 0
    for i <- 1 to n do
        for j <- 1 to i do        // inner loop depends on i!
            count <- count + 1    // sum_{i=1..n} i = n(n+1)/2
    return count

ALGORITHM FindCrossoverK()
    // Solves GATE CSE 2010: smallest integer k where 10*n*log10(n) < 0.0001*n^2
    for k <- 1 to 20 do
        n <- 10^k
        timeA <- 0.0001 * n * n
        timeB <- 10 * n * k       // since log10(10^k) = k
        if timeB < timeA then
            return k
\`\`\`

> **Loop Condition Trap:** In a pre-tested \`while (cond)\` or \`for\` loop that runs its body $m$ times, the condition itself is evaluated **$m + 1$ times** (one final check evaluates to \`false\` to exit).

---

## 7. Code Implementations (C and Python Only)

### C Implementation

\`\`\`c
#include <stdio.h>
#include <math.h>
#include <time.h>

/* Theta(log n): Halving loop */
long long count_log_n(long long n) {
    long long steps = 0;
    while (n > 1) {
        n /= 2;
        steps++;
    }
    return steps;
}

/* Theta(n): Single pass */
long long count_linear(long long n) {
    long long steps = 0;
    for (long long i = 0; i < n; i++) {
        steps++;
    }
    return steps;
}

/* Theta(n^2): Dependent triangular nested loop -> n * (n + 1) / 2 */
long long count_quadratic(long long n) {
    long long steps = 0;
    for (long long i = 1; i <= n; i++) {
        for (long long j = 1; j <= i; j++) {
            steps++;
        }
    }
    return steps;
}

/* GATE CSE 2010: Find smallest k (n = 10^k) where B beats A */
int find_crossover_k(void) {
    for (int k = 1; k <= 15; k++) {
        double n = pow(10.0, k);
        double timeA = 0.0001 * n * n;
        double timeB = 10.0 * n * k; /* log10(10^k) = k */
        if (timeB < timeA) {
            return k;
        }
    }
    return -1;
}

int main(void) {
    long long n = 1024;
    clock_t start = clock();

    printf("n = %lld\\n", n);
    printf("O(log n) ops : %lld\\n", count_log_n(n));
    printf("O(n)     ops : %lld\\n", count_linear(n));
    printf("O(n^2)   ops : %lld\\n", count_quadratic(n));
    printf("GATE 2010 smallest k: %d\\n", find_crossover_k());

    clock_t end = clock();
    double elapsed = (double)(end - start) / CLOCKS_PER_SEC;
    printf("Elapsed time: %.6f s\\n", elapsed);
    return 0;
}
\`\`\`

---

### Python Implementation

\`\`\`python
import math
import time


def count_log_n(n: int) -> int:
    """Theta(log n): halves n until <= 1."""
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps


def count_linear(n: int) -> int:
    """Theta(n): single loop over n items."""
    steps = 0
    for _ in range(n):
        steps += 1
    return steps


def count_quadratic(n: int) -> int:
    """Theta(n^2): triangular loop executing n*(n+1)/2 times."""
    steps = 0
    for i in range(1, n + 1):
        for _ in range(1, i + 1):
            steps += 1
    return steps


def find_crossover_k() -> int:
    """GATE CSE 2010: smallest k (n = 10^k) where 10*n*log10(n) < 0.0001*n^2."""
    for k in range(1, 16):
        n = 10 ** k
        time_a = 0.0001 * n * n
        time_b = 10 * n * math.log10(n)
        if time_b < time_a:
            return k
    return -1


if __name__ == "__main__":
    n = 1024
    start = time.perf_counter()

    print(f"n = {n}")
    print(f"O(log n) ops : {count_log_n(n)}")
    print(f"O(n)     ops : {count_linear(n)}")
    print(f"O(n^2)   ops : {count_quadratic(n)}")
    print(f"GATE 2010 smallest k: {find_crossover_k()}")

    elapsed = time.perf_counter() - start
    print(f"Elapsed time: {elapsed:.6f}s")
\`\`\`

---

## 8. Quick Revision Cheat Sheet

1. **Always check if $O$ vs $\\Theta$ is asked:** $O$ is an upper bound ($\\le$); $\\Theta$ is tight ($=$).
2. **Watch exponent multipliers:** $2^{n+1} = \\Theta(2^n)$, but $2^{2n} = 4^n \\neq O(2^n)$.
3. **Log trick for towers:** Compare $f_1, f_2, f_3$ with $n$ in exponents by taking $\\ln$ of all functions.
4. **Polynomial always beats polylog:** $n^\\epsilon = \\omega((\\log n)^k)$ for any $\\epsilon > 0, k > 0$.
5. **Stirling:** $\\log(n!) = \\Theta(n \\log n)$.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "asymp-gate-2012",
      question:
        "Let W(n) and A(n) denote respectively, the worst-case and average-case running time of an algorithm executed on an input of size n. Which of the following is ALWAYS TRUE?",
      options: [
        "A(n) = Ω(W(n))",
        "A(n) = Θ(W(n))",
        "A(n) = O(W(n))",
        "A(n) = o(W(n))",
      ],
      correctAnswer: 2,
      explanation:
        "The average-case running time A(n) can never exceed the worst-case running time W(n) for any input size n, so A(n) ≤ W(n) always holds. By definition of Big-O, A(n) = O(W(n)). It is not necessarily o(W(n)) because A(n) and W(n) can be asymptotically equal (e.g., Merge Sort has Θ(n log n) for both).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2012",
      topicTag: "Asymptotic Notation",
    },
    {
      id: "asymp-ugcnet-nov2020",
      question: "The running time of an algorithm is O(g(n)) if and only if:",
      options: [
        "its worst-case running time is O(g(n)) and its best-case running time is Ω(g(n))",
        "its worst-case running time is Ω(g(n)) and its best-case running time is O(g(n))",
        "O(g(n)) = Ω(g(n))",
        "O(g(n)) ∩ ω(g(n)) is a non-empty set",
      ],
      correctAnswer: 0,
      explanation:
        "In the UGC NET Nov 2020 official answer key, Option (A) is correct, matching worst-case complexity with the upper bound O(g(n)) and best-case complexity with the lower bound Ω(g(n)). (Note: in strict CLRS notation, this two-sided condition defines Θ(g(n)).)",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "UGC NET Nov 2020",
      topicTag: "UGC NET Paper II",
    },
    {
      id: "asymp-gate-2003",
      question:
        "Consider the following three claims:\nI. (n + k)^m = Θ(n^m), where k and m are constants\nII. 2^(n+1) = O(2^n)\nIII. 2^(2n+1) = O(2^n)\n\nWhich of these claims are correct?",
      options: ["I and II", "I and III", "II and III", "I, II and III"],
      correctAnswer: 0,
      explanation:
        "I is True: expanding (n + k)^m gives leading term n^m, and lower-order terms are dropped in Θ-notation.\nII is True: 2^(n+1) = 2 · 2^n, which is a constant multiple of 2^n, so 2^(n+1) = O(2^n).\nIII is False: 2^(2n+1) = 2 · 4^n, and 4^n / 2^n = 2^n → ∞, so it grows strictly faster than 2^n.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2003",
      topicTag: "Asymptotic Properties",
    },
    {
      id: "asymp-gate-2001",
      question:
        "Let f(n) = n² log n and g(n) = n (log n)¹⁰ be two positive functions of n. Which of the following statements is correct?",
      options: [
        "f(n) = O(g(n)) and g(n) ≠ O(f(n))",
        "f(n) ≠ O(g(n)) and g(n) = O(f(n))",
        "f(n) = O(g(n)) and g(n) = O(f(n))",
        "f(n) ≠ O(g(n)) and g(n) ≠ O(f(n))",
      ],
      correctAnswer: 1,
      explanation:
        "Compare f(n)/g(n) = (n² log n) / (n (log n)¹⁰) = n / (log n)⁹. Since any positive power of n grows strictly faster than any power of log n, lim_{n→∞} n / (log n)⁹ = ∞. Hence f(n) dominates g(n), meaning g(n) = O(f(n)) and f(n) ≠ O(g(n)).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2001",
      topicTag: "Growth Rate",
    },
    {
      id: "asymp-gate-2010",
      question:
        "Two alternative packages A and B are available for processing a database having 10^k records. Package A requires 0.0001 n² time units and package B requires 10 n log₁₀ n time units to process n records. What is the smallest value of k for which package B will be preferred over A?",
      options: ["12", "10", "6", "5"],
      correctAnswer: 2,
      explanation:
        "Package B is preferred when 10 n log₁₀ n < 0.0001 n², which simplifies to 10⁵ log₁₀ n < n. Substituting n = 10^k gives 10⁵ · k < 10^k. For k = 5: 5 × 10⁵ < 10⁵ is False. For k = 6: 6 × 10⁵ < 10⁶ is True. Thus the smallest value is k = 6.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2010",
      topicTag: "Asymptotic Crossover",
    },
    {
      id: "asymp-gate-2011-ugcnet-2021",
      question:
        "Which of the given options provides the increasing order of asymptotic complexity of functions f₁, f₂, f₃ and f₄?\n• f₁(n) = 2^n\n• f₂(n) = n^(3/2)\n• f₃(n) = n log n\n• f₄(n) = n^(log n)",
      options: [
        "f₃, f₂, f₄, f₁",
        "f₃, f₂, f₁, f₄",
        "f₂, f₃, f₁, f₄",
        "f₂, f₃, f₄, f₁",
      ],
      correctAnswer: 0,
      explanation:
        "Comparing growth rates as n → ∞:\n1. n log n < n^(3/2) (polynomial n^1.5 beats n log n)\n2. n^(3/2) < n^(log n) (taking log₂ gives 1.5 log₂ n < (log₂ n)²)\n3. n^(log n) < 2^n (taking log₂ gives (log₂ n)² < n)\nTherefore, the increasing order is f₃, f₂, f₄, f₁.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE 2011 / UGC NET Nov 2021",
      topicTag: "Growth Rate",
    },
    {
      id: "asymp-gate-2017",
      question:
        "Consider the following functions from positive integers to real numbers:\nlog₂ n,  100/n,  10,  √n,  n\n\nThe CORRECT arrangement of the above functions in increasing order of asymptotic complexity is:",
      options: [
        "log₂ n, 100/n, 10, √n, n",
        "100/n, 10, log₂ n, √n, n",
        "10, 100/n, √n, log₂ n, n",
        "100/n, log₂ n, 10, √n, n",
      ],
      correctAnswer: 1,
      explanation:
        "As n → ∞: 100/n approaches 0 (strictly smaller than any positive constant), 10 is Θ(1), log₂ n grows slower than any positive power of n, √n = n^0.5 grows slower than n¹. Thus the order is 100/n, 10, log₂ n, √n, n.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2017 Set 1",
      topicTag: "Growth Rate",
    },
    {
      id: "asymp-gate-2021",
      question:
        "Consider the following three functions:\n• f₁ = 10^n\n• f₂ = n^(log n)\n• f₃ = n^(√n)\n\nWhich one of the following options arranges the functions in the increasing order of asymptotic growth rate?",
      options: ["f₃, f₂, f₁", "f₂, f₁, f₃", "f₁, f₂, f₃", "f₂, f₃, f₁"],
      correctAnswer: 3,
      explanation:
        "Taking the natural logarithm (ln) of all three functions preserves increasing order for large n:\n• ln(f₁) = n ln 10 = Θ(n)\n• ln(f₂) = (log n)(ln n) = Θ((log n)²)\n• ln(f₃) = √n ln n = Θ(√n log n)\nSince (log n)² < √n log n < n for large n, the increasing order is f₂, f₃, f₁.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2021 Set 1",
      topicTag: "Growth Rate",
    },
  ],
};
