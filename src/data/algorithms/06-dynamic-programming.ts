import { LearningModule } from "@/types/learning";

export const dynamicProgrammingModule: LearningModule = {
  id: "06-dynamic-programming",
  title: "8. Dynamic Programming (DP)",
  description:
    "Overlapping subproblems, optimal substructure, Memoization vs Tabulation, 1D backward space optimization, 0/1 Knapsack (pseudo-polynomial), LCS (length & counting), Matrix Chain Multiplication, Coin Change, pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Dynamic Programming",
    "0/1 Knapsack",
    "LCS",
    "MCM",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Dynamic Programming (DP)

**Dynamic Programming (DP)** solves optimization and counting problems by breaking them into **overlapping subproblems** over a DAG of states, caching each subproblem's solution once (**Memoization** or **Tabulation**), and combining optimal sub-solutions (**Optimal Substructure**).

---

## 1. Intuition: The Fibonacci Tragedy & The Sticky Note

\`\`\`text
Naive Recursive Fibonacci: fib(5)
                           fib(5)
                       /           \\
                  fib(4)            fib(3)
                 /      \\          /      \\
             fib(3)    fib(2)    fib(2)   fib(1)
            /     \\     /   \\     /   \\
        fib(2)  fib(1) f(1) f(0) f(1) f(0)

Notice: fib(3) is computed 2x; fib(2) is computed 3x -> O(phi^n) = O(1.618^n)!
With a DP cache (sticky note), each unique state 0..n runs ONCE -> Theta(n) time!
\`\`\`

> [!IMPORTANT]
> A problem fits Dynamic Programming iff it satisfies two pillars:
> 1. **Overlapping Subproblems:** Recursive branches revisit the exact same subproblems repeatedly. *(Unlike Divide & Conquer where subproblems are disjoint.)*
> 2. **Optimal Substructure:** An optimal global answer can be built from optimal answers to its subproblems. *(Note: **Longest Simple Path** in general graphs fails optimal substructure and is NP-hard!)*

---

## 2. Top-Down (Memoization) vs. Bottom-Up (Tabulation)

| Dimension | **Top-Down (Memoization)** | **Bottom-Up (Tabulation)** |
| :--- | :--- | :--- |
| **Style** | Recursive function + cache lookup | Iterative nested loops filling DP table |
| **Call Stack** | $O(\\text{depth})$ recursion stack | **$O(1)$ call stack** (zero stack overflow) |
| **Reachable States** | Evaluates **only** needed states | Evaluates all table cells in topological order |
| **Space Optimization** | Harder to discard old rows | **Easy** (e.g., rolling 1D array $O(W)$) |

> [!TIP]
> **Aditya Verma's 3-Step DP Transition:** Always derive the **recursive choice diagram** first, add **memoization** cleanly, and only then convert to iterative **tabulation** (see [Section 7](#7-curated-video-playlist-aditya-verma-dynamic-programming-series)).

---

## 3. Classic DP Recurrences (High-Yield Exam Trio)

### 3.1 0/1 Knapsack (O(nW) Pseudo-Polynomial)
Given $n$ items ($wt[i], val[i]$) and capacity $W$:
$$DP[i][w] = \\begin{cases} DP[i-1][w] & \\text{if } wt[i-1] > w \\\\ \\max\\big(DP[i-1][w],\\; val[i-1] + DP[i-1][w - wt[i-1]]\\big) & \\text{if } wt[i-1] \\le w \\end{cases}$$

- **Why Pseudo-Polynomial?** Numerical value $W$ is encoded in $b = \\lfloor \\log_2 W \\rfloor + 1$ bits, making $\\Theta(nW) = \\Theta(n \\cdot 2^b)$ exponential in bit length $b$.
- **1D Backward Loop Rule:** When compressing $DP[n+1][W+1]$ to 1D \`dp[W+1]\`, iterate $w$ **backwards from $W$ down to $wt[i]$** so \`dp[w - wt[i]]\` still holds row $i - 1$ (0/1 constraint). Forward iteration solves *Unbounded Knapsack*!

### 3.2 Longest Common Subsequence — LCS (O(mn))
For strings $X[0..m-1]$ and $Y[0..n-1]$:
$$LCS[i][j] = \\begin{cases} 0 & \\text{if } i = 0 \\text{ or } j = 0 \\\\ 1 + LCS[i-1][j-1] & \\text{if } X[i-1] = Y[j-1] \\\\ \\max(LCS[i-1][j],\\; LCS[i][j-1]) & \\text{if } X[i-1] \\ne Y[j-1] \\end{cases}$$

### 3.3 Matrix Chain Multiplication — MCM (O(n³) time, O(n²) space)
Given $A_1 \\dots A_n$ where $A_i$ is $p_{i-1} \\times p_i$:
$$m[i, j] = \\begin{cases} 0 & \\text{if } i = j \\\\ \\min_{i \\le k < j} \\{ m[i, k] + m[k+1, j] + p_{i-1} p_k p_j \\} & \\text{if } i < j \\end{cases}$$

---

### Immediate Real PYQs — 0/1 Knapsack, LCS & Matrix Chain Multiplication

#### PYQ 1 — GATE CSE 2013
> What is the time complexity of solving the **0/1 Knapsack problem** with $n$ items and integer capacity $W$ using Dynamic Programming?
> - (A) $O(n \\log W)$
> - (B) $O(n W)$
> - (C) $O(n^2)$
> - (D) $O(2^n)$

> [!ANSWER]
> **Answer:** **(B) $O(nW)$**
>
> **Reasoning:** The DP table has $(n + 1) \\times (W + 1)$ states and each cell computes $\\max$ in $O(1)$ time, giving $\\Theta(nW)$ time (pseudo-polynomial in $W$).

#### PYQ 2 — GATE CSE 2014 (Set 2, NAT)
> Consider two strings $A = \\text{"qpqrr"}$ and $B = \\text{"pqprqrp"}$. Let $x$ be the length of the **longest common subsequence** (not necessarily contiguous) between $A$ and $B$, and let $y$ be the **number of distinct longest common subsequences** between $A$ and $B$. Then $x + 10y =$ \\_\\_\\_\\_\\_\\_.

> [!ANSWER]
> **Answer:** **34** ($x = 4,\\; y = 3$)
>
> **Reasoning:**
> - String $A = \\text{"qpqrr"}$ has length $5$; note $A$ itself is not a subsequence of $B$ (since after \`B[1..2] = "qp"\`, only one \`q\` and two \`r\`s remain in \`B\`, leaving \`qprr\` or \`qpqr\` at max length $4$).
> - Checking all $5$ length-4 subsequences obtained by dropping 1 character from $A = \\text{"qpqrr"}$:
>   1. \`"pqrr"\` (match \`B[0,1,3,5]\`) — **Yes**
>   2. \`"qqrr"\` — No (only one \`r\` after second \`q\` at \`B[4]\`)
>   3. \`"qprr"\` (match \`B[1,2,3,5]\`) — **Yes**
>   4. \`"qpqr"\` (match \`B[1,2,4,5]\`) — **Yes** (dropping either last \`r\` produces the same string \`"qpqr"\`)
> - Distinct LCS strings = **$3$** (\`"pqrr"\`, \`"qprr"\`, \`"qpqr"\`) of length **$4$** $\\implies x + 10y = 4 + 10(3) = \\mathbf{34}$.

#### PYQ 3 — GATE CSE 2016 (Set 2, NAT)
> Let $A_1, A_2, A_3, A_4$ be four matrices of dimensions $10 \\times 5,\\; 5 \\times 20,\\; 20 \\times 10,\\; 10 \\times 5$ respectively. What is the **minimum number of scalar multiplications** required to compute $A_1 A_2 A_3 A_4$?

> [!ANSWER]
> **Answer:** **1500**
>
> **Reasoning ($p = [10, 5, 20, 10, 5]$):**
> - Length-2 subchains:
>   - $m[1,2] = 10 \\cdot 5 \\cdot 20 = 1000$
>   - $m[2,3] = 5 \\cdot 20 \\cdot 10 = 1000$
>   - $m[3,4] = 20 \\cdot 10 \\cdot 5 = 1000$
> - Length-3 subchains:
>   - $m[1,3] = \\min(0 + 1000 + 10 \\cdot 5 \\cdot 10,\\; 1000 + 0 + 10 \\cdot 20 \\cdot 10) = \\min(1500, 3000) = 1500$
>   - $m[2,4] = \\min(0 + 1000 + 5 \\cdot 20 \\cdot 5,\\; 1000 + 0 + 5 \\cdot 10 \\cdot 5) = \\min(1500, 1250) = 1250$
> - Full chain $m[1,4]$:
>   - $k = 1$: $0 + 1250 + 10 \\cdot 5 \\cdot 5 = \\mathbf{1500}$ (optimal: $A_1 ((A_2 A_3) A_4)$!)
>   - $k = 2$: $1000 + 1000 + 10 \\cdot 20 \\cdot 5 = 3000$
>   - $k = 3$: $1500 + 0 + 10 \\cdot 10 \\cdot 5 = 2000$
>   Minimal cost $= \\mathbf{1500}$.

#### PYQ 4 — GATE CSE 2018
> Consider a matrix multiplication chain $F_1 F_2 F_3 F_4 F_5$ of dimensions $2\\times 25,\\; 25\\times 3,\\; 3\\times 16,\\; 16\\times 1,\\; 1\\times 1000$. Define $G_i G_{i+1}$ as an *explicitly computed pair* if directly multiplied. In the optimal parenthesization, the explicitly computed pair(s) is/are:
> - (A) $F_1 F_2$ and $F_3 F_4$ only
> - (B) $F_2 F_3$ only
> - (C) $F_3 F_4$ only
> - (D) $F_1 F_2$ and $F_4 F_5$ only

> [!ANSWER]
> **Answer:** **(C) $F_3 F_4$ only**
>
> **Reasoning:**
> - Look at the bottleneck tiny dimension $1$ at $F_4 (16 \\times 1)$ and giant $1000$ at $F_5 (1 \\times 1000)$! Multiplying anything into $1000$ early explodes cost—we must collapse $F_1 F_2 F_3 F_4$ down to size $2 \\times 1$ *before* touching $F_5$!
> - Parenthesizing $((F_1(F_2(F_3 F_4))) \\cdot F_5)$ costs:
>   $3\\cdot 16\\cdot 1 + 25\\cdot 3\\cdot 1 + 2\\cdot 25\\cdot 1 + 2\\cdot 1\\cdot 1000 = 48 + 75 + 50 + 2000 = 2173$!
> - The only leaf pair multiplied directly is **$F_3 F_4$**.

#### PYQ 5 — UGC NET CS (Paper II)
> Match **List-I** with **List-II**:
> - **a.** Longest Common Subsequence (LCS)
> - **b.** Matrix Chain Multiplication (MCM)
> - **c.** 0/1 Knapsack Problem
> - **d.** Dijkstra's Algorithm
> - **List-II:** **I.** Greedy Approach   **II.** Dynamic Programming   **III.** Divide and Conquer   **IV.** Backtracking
> - (A) a-II, b-II, c-II, d-I
> - (B) a-III, b-I, c-II, d-IV
> - (C) a-II, b-III, c-I, d-IV
> - (D) a-I, b-III, c-II, d-IV

> [!ANSWER]
> **Answer:** **(A) a-II, b-II, c-II, d-I**
>
> **Reasoning:** LCS ($O(mn)$), MCM ($O(n^3)$), and 0/1 Knapsack ($O(nW)$) all solve overlapping subproblems via **Dynamic Programming (II)**, while Dijkstra uses the **Greedy Approach (I)**.

> [!BLOG]
> **Blog Deep-Dive — MCM Exam Intuition Without Filling All $n(n+1)/2$ Cells**
>
> On a 5-matrix problem like **GATE 2018**, computing every $m[i,j]$ cell by hand takes several minutes—use the **smallest-dimension-collapse intuition** to predict the parenthesization fast, then verify:
> - Every intermediate matrix multiplication cancels one inner dimension and leaves outer dimensions alive!
> - In $2\\times 25, 25\\times 3, 3\\times 16, 16\\times 1, 1\\times 1000$, dimension **$1$** is tiny and **$1000$** is huge. You want the inner chain $F_1 \\dots F_4$ to collapse right-to-left starting from $(F_3 F_4)$ so that **$1$** absorbs the intermediate products ($48 + 75 + 50$) while never multiplying anything by $1000$ until the very last $2 \\times 1 \\times 1000$ product!
> - Watch also **LCS distinct-count** questions (**GATE 2014**): remember that two different DP table paths can emit the **same** subsequence string (e.g. dropping either \`r\` in \`"qpqrr"\` gives \`"qpqr"\`), so always deduplicate candidate strings carefully!

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM Knapsack01_1D(W, wt, val, n)
    // Time: Theta(n * W), Auxiliary Space: Theta(W)
    dp <- array of W + 1 zeros
    for i <- 0 to n - 1 do
        for w <- W downto wt[i] do      // Backward prevents reusing item i!
            dp[w] <- max(dp[w], val[i] + dp[w - wt[i]])
    return dp[W]

ALGORITHM LCS_Length(X, Y, m, n)
    // Time: Theta(m * n), Space: Theta(m * n)
    dp <- 2D array (m + 1) x (n + 1) filled with 0
    for i <- 1 to m do
        for j <- 1 to n do
            if X[i - 1] == Y[j - 1] then
                dp[i][j] <- 1 + dp[i - 1][j - 1]
            else
                dp[i][j] <- max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]

ALGORITHM MatrixChainOrder(p, n)
    // Matrix i has dimension p[i-1] x p[i]; total matrices = n
    // Time: Theta(n^3), Space: Theta(n^2)
    m <- 2D array (n + 1) x (n + 1) initialized to 0
    for chainLen <- 2 to n do
        for i <- 1 to n - chainLen + 1 do
            j <- i + chainLen - 1
            m[i][j] <- INF
            for k <- i to j - 1 do
                cost <- m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]
                if cost < m[i][j] then m[i][j] <- cost
    return m[1][n]
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation (0/1 Knapsack 1D, LCS & Matrix Chain Multiplication)

\`\`\`c
#include <stdio.h>
#include <string.h>
#include <limits.h>

static int max_int(int a, int b) { return a > b ? a : b; }

/* 0/1 Knapsack (1D space-optimized O(W)): Backward w prevents item reuse */
int knapsack_01(int W, const int wt[], const int val[], int n) {
    int dp[1001];
    memset(dp, 0, sizeof(int) * (size_t)(W + 1));

    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = max_int(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}

/* Longest Common Subsequence: Theta(m * n) */
int lcs_length(const char *X, const char *Y) {
    int m = (int)strlen(X);
    int n = (int)strlen(Y);
    int dp[101][101];

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 || j == 0) dp[i][j] = 0;
            else if (X[i - 1] == Y[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = max_int(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
}

/* Matrix Chain Multiplication: Theta(n^3) time, Theta(n^2) space */
long long matrix_chain_order(const int p[], int num_matrices) {
    long long m[51][51] = {{0}};
    for (int len = 2; len <= num_matrices; len++) {
        for (int i = 1; i <= num_matrices - len + 1; i++) {
            int j = i + len - 1;
            m[i][j] = LLONG_MAX;
            for (int k = i; k < j; k++) {
                long long cost = m[i][k] + m[k + 1][j]
                               + (long long)p[i - 1] * p[k] * p[j];
                if (cost < m[i][j]) m[i][j] = cost;
            }
        }
    }
    return m[1][num_matrices];
}

int main(void) {
    int wt[] = {10, 20, 30}, val[] = {60, 100, 120};
    printf("0/1 Knapsack (W=50) = %d\\n", knapsack_01(50, wt, val, 3));

    printf("LCS('qpqrr', 'pqprqrp') len = %d\\n", lcs_length("qpqrr", "pqprqrp"));

    int gate2016[] = {10, 5, 20, 10, 5};
    printf("GATE 2016 MCM min multiplications = %lld\\n", matrix_chain_order(gate2016, 4));
    return 0;
}
\`\`\`

---

### Python Implementation (LCS String + Count, MCM & Coin Change)

\`\`\`python
def knapsack_01(W: int, wt: list[int], val: list[int]) -> int:
    """0/1 Knapsack in O(n * W) time and O(W) space (backward capacity sweep)."""
    dp = [0] * (W + 1)
    for w_i, v_i in zip(wt, val):
        for w in range(W, w_i - 1, -1):
            dp[w] = max(dp[w], v_i + dp[w - w_i])
    return dp[W]


def lcs_table_and_all_strings(X: str, Y: str) -> tuple[int, set[str]]:
    """Computes LCS length and distinct LCS strings (solves GATE 2014 Set 2)."""
    m, n = len(X), len(Y)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if X[i - 1] == Y[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    memo: dict[tuple[int, int], set[str]] = {}

    def backtrack(i: int, j: int) -> set[str]:
        if i == 0 or j == 0:
            return {""}
        if (i, j) in memo:
            return memo[(i, j)]
        res: set[str] = set()
        if X[i - 1] == Y[j - 1]:
            for s in backtrack(i - 1, j - 1):
                res.add(s + X[i - 1])
        else:
            if dp[i - 1][j] >= dp[i][j - 1]:
                res |= backtrack(i - 1, j)
            if dp[i][j - 1] >= dp[i - 1][j]:
                res |= backtrack(i, j - 1)
        memo[(i, j)] = res
        return res

    return dp[m][n], backtrack(m, n)


def matrix_chain_order(p: list[int]) -> int:
    """Matrix Chain Multiplication in O(n^3) time."""
    n = len(p) - 1
    m = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            m[i][j] = min(
                m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]
                for k in range(i, j)
            )
    return m[1][n]


def coin_change_min(coins: list[int], amount: int) -> int:
    """Unbounded Coin Change (minimum coins): O(amount * len(coins))."""
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a >= c:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return int(dp[amount]) if dp[amount] != float("inf") else -1


if __name__ == "__main__":
    print("0/1 Knapsack:", knapsack_01(50, [10, 20, 30], [60, 100, 120]))
    lcs_len, lcs_set = lcs_table_and_all_strings("qpqrr", "pqprqrp")
    print(f"GATE 2014 LCS: len={lcs_len}, count={len(lcs_set)} -> {sorted(lcs_set)}")
    print("GATE 2016 MCM min:", matrix_chain_order([10, 5, 20, 10, 5]))
    print("Coin Change (40c with {25,20,10,5,1}):", coin_change_min([25, 20, 10, 5, 1], 40))
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Dynamic Programming PYQs](https://practicepaper.in/gate-cse/dynamic-programming)** — Topic-wise solved GATE CS DP questions (Knapsack, LCS, MCM, Coin Change, Edit Distance).
- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete GATE CS algorithm sequence.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Detailed DP state transitions and step-by-step table derivations.

---

## 7. Curated Video Playlist: Aditya Verma Dynamic Programming Series

\`\`\`video
{
  "id": "nqowUJzG-iM",
  "title": "Dynamic Programming | Introduction & Problem Identification",
  "channel": "Aditya Verma",
  "duration": "14:20",
  "speed": "1.25x",
  "relevance": "Pattern-based DP playlist covering 0/1 Knapsack, Unbounded Knapsack, LCS, MCM, and DP on Trees.",
  "takeaway": "Spot overlapping subproblems, write recursive choice diagrams first, then optimize cleanly via memoization and tabulation."
}
\`\`\`

- **[Aditya Verma — Full DP Playlist](https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go)**

| Category / Parent Pattern | Core Variations Covered | Key Takeaway |
| :--- | :--- | :--- |
| **1. 0/1 Knapsack** | Subset Sum, Equal Sum Partition, Count Subsets, Min Subset Sum Diff, Target Sum | Iterate capacity backwards for $O(W)$ 1D space |
| **2. Unbounded Knapsack** | Rod Cutting, Coin Change I (Ways), Coin Change II (Min Coins) | Reuse item index $i$ on inclusion (forward sweep) |
| **3. Fibonacci / 1D Chain** | Climbing Stairs, House Robber, Min Cost Climbing | $dp[i] = dp[i-1] + dp[i-2]$ in $O(1)$ space |
| **4. LCS Family** | Longest Common Substring, SCS, Min Insert/Delete, LPS, Repeating Subsequence | Compare $X[i-1]$ vs $Y[j-1]$; backtrack from $dp[m][n]$ |
| **5. MCM / Interval DP** | Boolean Parenthesization, Palindrome Partitioning, Scramble String, Egg Dropping | Loop split $k \\in [i, j-1]$ in $\\Theta(n^3)$ time |
| **6. DP on Trees** | Tree Diameter, Max Path Sum (Any-to-Any / Leaf-to-Leaf) | Post-order DFS bubbling heights/sums up to parent |
`,
  subModules: [],
  videoLectures: [
    {
      id: "lec-dp-aditya-verma-intro",
      title: "Dynamic Programming | Introduction & Problem Identification",
      channel: "Aditya Verma",
      youtubeId: "nqowUJzG-iM",
      duration: "14:20",
      recommendedSpeed: "1.25x",
      description:
        "How to identify Dynamic Programming problems, formulate recursion first, and systematically transition to memoization (top-down) and tabulation (bottom-up).",
      examRelevance:
        "Essential Foundation | GATE CS, UGC NET & Coding Interviews",
      keyTopics: [
        "How to Identify DP Problems",
        "Recursive Choice Diagram",
        "Memoization (Top-Down)",
        "Tabulation (Bottom-Up)",
        "Knapsack & LCS Patterns",
      ],
      directUrl:
        "https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go",
    },
    {
      id: "lec-dp-01-knapsack-aditya-verma",
      title: "0/1 Knapsack Problem | Recursive, Memoization & Tabulation",
      channel: "Aditya Verma",
      youtubeId: "kvyShbFVAu8",
      duration: "18:45",
      recommendedSpeed: "1.25x",
      description:
        "Detailed explanation of the 0/1 Knapsack decision tree, base condition derivation, memoization matrix, and iterative tabulation.",
      examRelevance: "Core DP Pattern | 6 Standard Knapsack Variations",
      keyTopics: [
        "Knapsack Decision Tree",
        "Recursive Code & Base Conditions",
        "Memoization Matrix",
        "Tabulation Table Initialization",
      ],
      directUrl:
        "https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go",
    },
  ],
  resources: [
    {
      title: "PracticePaper.in: GATE CSE Dynamic Programming PYQs",
      url: "https://practicepaper.in/gate-cse/dynamic-programming",
      type: "article",
    },
    {
      title:
        "Aditya Verma: Dynamic Programming Master Playlist (Complete Series)",
      url: "https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go",
      type: "video",
    },
  ],
  practiceQuiz: [
    {
      id: "dp-gate-2013-knapsack",
      question:
        "What is the time complexity of solving the 0/1 Knapsack problem with n items and capacity W using Dynamic Programming?",
      options: ["O(n log W)", "O(nW)", "O(n²)", "O(2^n)"],
      correctAnswer: 1,
      explanation:
        "Filling the (n+1) x (W+1) DP matrix takes O(nW) time, which is pseudo-polynomial because W is exponential in input bit-length b = log₂ W.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2013",
      topicTag: "0/1 Knapsack",
    },
    {
      id: "dp-gate-2014-lcs-count",
      question:
        'Consider A = "qpqrr" and B = "pqprqrp". Let x be the length of the LCS and y be the number of distinct LCS strings between A and B. What is x + 10y?',
      options: ["24", "34", "44", "14"],
      correctAnswer: 1,
      explanation:
        'Distinct LCS strings are "pqrr", "qprr", and "qpqr" (y = 3) each of length x = 4. Thus x + 10y = 4 + 30 = 34.',
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2014 Set 2 NAT",
      topicTag: "LCS",
    },
    {
      id: "dp-gate-2016-mcm",
      question:
        "Four matrices A₁, A₂, A₃, A₄ have dimensions 10×5, 5×20, 20×10, and 10×5. What is the minimum number of scalar multiplications needed to compute A₁A₂A₃A₄?",
      options: ["1000", "1250", "1500", "2000"],
      correctAnswer: 2,
      explanation:
        "Optimal parenthesization A₁((A₂A₃)A₄) yields 5·20·10 + 5·10·5 + 10·5·5 = 1000 + 250 + 250 = 1500.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2016 Set 2 NAT",
      topicTag: "Matrix Chain Multiplication",
    },
    {
      id: "dp-gate-2018-mcm-pair",
      question:
        "For matrix chain F₁(2×25), F₂(25×3), F₃(3×16), F₄(16×1), F₅(1×1000), which adjacent pair(s) are explicitly multiplied directly in the optimal parenthesization?",
      options: [
        "F₁F₂ and F₃F₄ only",
        "F₂F₃ only",
        "F₃F₄ only",
        "F₁F₂ and F₄F₅ only",
      ],
      correctAnswer: 2,
      explanation:
        "The optimal parenthesization is ((F₁(F₂(F₃F₄)))F₅) (total 2173 scalar mults), where F₃F₄ is the only directly multiplied leaf pair.",
      difficulty: "hard",
      type: "MCQ",
      gateYear: "GATE CSE 2018",
      topicTag: "Matrix Chain Multiplication",
    },
    {
      id: "dp-ugcnet-match",
      question:
        "Match List-I with List-II:\na. LCS   b. Matrix Chain Multiplication   c. 0/1 Knapsack   d. Dijkstra's Algorithm\nList-II: I. Greedy   II. Dynamic Programming   III. Divide & Conquer   IV. Backtracking",
      options: [
        "a-II, b-II, c-II, d-I",
        "a-III, b-I, c-II, d-IV",
        "a-II, b-III, c-I, d-IV",
        "a-I, b-III, c-II, d-IV",
      ],
      correctAnswer: 0,
      explanation:
        "LCS, MCM, and 0/1 Knapsack are Dynamic Programming algorithms (II), whereas Dijkstra uses Greedy choices (I).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "DP Paradigm",
    },
    {
      id: "dp-gate-q4",
      question:
        "When optimizing 0/1 Knapsack from 2D DP[n+1][W+1] down to 1D dp[W+1], why must capacity w iterate DOWNWARDS from W to wt[i]?",
      options: [
        "To ensure each item i is used at most once by reading dp[w - wt[i]] from the previous item's row",
        "Because descending loops reduce branch mispredictions",
        "To reduce time complexity from O(nW) to O(W)",
        "To keep knapsack capacity non-negative",
      ],
      correctAnswer: 0,
      explanation:
        "Scanning backwards keeps smaller indices untouched from row i-1, enforcing at-most-once usage (0/1). Scanning forwards converts it into Unbounded Knapsack.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Space Optimization",
    },
    {
      id: "dp-gate-q5",
      question:
        "Which of the following problems does NOT exhibit Optimal Substructure, preventing direct Dynamic Programming?",
      options: [
        "Longest Simple Path between two vertices in a general directed graph",
        "Shortest Path in a directed graph without negative cycles",
        "Matrix Chain Multiplication minimum cost",
        "Longest Increasing Subsequence (LIS)",
      ],
      correctAnswer: 0,
      explanation:
        "Longest Simple Path fails optimal substructure because concatenating two longest simple subpaths u->w and w->v can repeat vertices and create cycles.",
      difficulty: "hard",
      type: "MCQ",
      topicTag: "Optimal Substructure",
    },
  ],
};
