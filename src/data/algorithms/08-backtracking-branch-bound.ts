import { LearningModule } from "@/types/learning";

export const backtrackingModule: LearningModule = {
  id: "08-backtracking-branch-bound",
  title: "9. Backtracking & Branch-and-Bound",
  description:
    "State-space trees, live vs E-node vs dead nodes, bounding functions & pruning, N-Queens (4-Queens & 8-Queens counts), Hamiltonian Cycle, Graph Coloring, Subset Sum, FIFO/LIFO/LC Branch-and-Bound for TSP & 0/1 Knapsack, pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Backtracking",
    "Branch and Bound",
    "N-Queens",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Backtracking & Branch-and-Bound

Both **Backtracking** and **Branch-and-Bound** explore exponential **state-space trees** for hard combinatorial problems (CSP feasibility and NP-hard optimization), using **bounding functions** to prune dead subtrees early without generating all $2^n$ or $n!$ candidates.

---

## 1. State-Space Tree Terminology (UGC NET Core)

\`\`\`text
                        [ Root: Start State ]
                       /          |          \\
                     (c1)        (c2)        (c3)
                   [Live]      [E-Node]     [Dead]  <- pruned by bounding!
                  /      \\
               ...        ...
\`\`\`

- **Live Node:** Generated node whose children have not yet all been explored.
- **E-Node (Expansion Node):** The single live node currently generating children.
- **Dead Node:** Node that either failed its bounding condition (infeasible/non-optimal) or finished expanding all children.
- **Two Bounding Categories:**
  - *Implicit Constraints:* Rules determining which tuples satisfy the problem condition (e.g., queens cannot attack diagonally; subset sum cannot exceed target $M$).
  - *Explicit Constraints:* Domain bounds on each decision variable (e.g., $x_i \\in \\{0, 1\\}$ or $x_i \\in \\{1 \\dots n\\}$).

---

## 2. Backtracking vs. Branch-and-Bound

| Feature | **Backtracking** | **Branch-and-Bound (B&B)** |
| :--- | :--- | :--- |
| **Traversal Strategy** | **Depth-First Search (DFS)** | **BFS (FIFO)**, **DFS (LIFO)**, or **LC Search (Least-Cost Priority Queue)** |
| **Primary Target** | Decision / Feasibility / Counting all solutions | **Optimization** (minimum cost or maximum profit) |
| **Pruning Mechanism** | **Constraint check** (violated rule $\\implies$ prune) | **Lower/Upper bound vs. best incumbent solution** |
| **Classic Problems** | $N$-Queens, Graph Coloring, Hamiltonian Cycle, Sum of Subsets, Sudoku | Travelling Salesperson (TSP reduction matrix), 0/1 Knapsack maximization |
| **Active Memory** | $O(\\text{depth})$ on recursion call stack | $O(\\text{frontier size})$ in queue / priority heap |

---

## 3. Classic Backtracking & Branch-and-Bound Problems

### 3.1 N-Queens Safety Rule & Solution Counts
Place $N$ queens on an $N \\times N$ chessboard (one per row \`board[row] = col\`). Two queens at $(r_1, c_1)$ and $(r_2, c_2)$ attack each other iff:
1. **Same Column:** $c_1 = c_2$
2. **Same Diagonal:** $|r_1 - r_2| = |c_1 - c_2|$ (slope $= \\pm 1$)

- **4-Queens:** Exact valid placements $= \\mathbf{2}$ (first queen cannot sit in corner \`(0, 0)\` — it forces column \`1\` or \`2\` on row 0).
- **8-Queens:** Brute force examines $\\binom{64}{8} \\approx 4.4 \\times 10^9$ boards; backtracking prunes down to **92 distinct solutions** ($12$ fundamental up to rotation/reflection).

### 3.2 LC Branch-and-Bound (TSP & 0/1 Knapsack)
- **LC Search (Least-Cost):** Uses a Min-Heap ordered by **cost estimate $\\hat{c}(x) = g(x) + h(x)$** so the most promising live node becomes the next E-node immediately.
- **0/1 Knapsack B&B Upper Bound:** At any partial node, compute its fractional-relaxation profit upper bound $U$. If $U \\le \\text{bestProfit}$, kill the entire subtree without branching further!

---

### Immediate Real PYQs — Paradigms & Matching

#### PYQ 1 — GATE CSE 2015
> Match the following algorithms to their corresponding design paradigms:
> - **P.** Prim's algorithm
> - **Q.** Floyd–Warshall algorithm
> - **R.** Merge Sort
> - **S.** Hamiltonian circuit
> - **Design Paradigms:** (i) Backtracking, (ii) Greedy method, (iii) Dynamic programming, (iv) Divide and conquer
> - (A) P-iii, Q-ii, R-iv, S-i
> - (B) P-i, Q-ii, R-iv, S-iii
> - (C) P-ii, Q-iii, R-iv, S-i
> - (D) P-ii, Q-i, R-iii, S-iv

> [!ANSWER]
> **Answer:** **(C) P-ii, Q-iii, R-iv, S-i**
>
> **Reasoning:** Prim's MST = Greedy (**ii**); Floyd–Warshall = DP (**iii**); Merge Sort = Divide & Conquer (**iv**); Hamiltonian Circuit search = Backtracking (**i**).

#### PYQ 2 — UGC NET CS (2023, Paper II)
> Match **List-I** with **List-II**:
> - **A.** 8-Queens problem
> - **B.** Closest pair of points
> - **C.** String Edit problem
> - **D.** Knapsack problem (Fractional)
> - **List-II:** I. Divide and conquer   II. Dynamic Programming   III. Greedy Method   IV. Backtracking
> - (A) A-I, B-II, C-III, D-IV
> - (B) A-I, B-IV, C-II, D-III
> - (C) A-IV, B-I, C-II, D-III
> - (D) A-II, B-III, C-IV, D-I

> [!ANSWER]
> **Answer:** **(C) A-IV, B-I, C-II, D-III**
>
> **Reasoning:** 8-Queens = Backtracking (**IV**), Closest Pair = Divide & Conquer (**I**), Edit Distance = Dynamic Programming (**II**), Fractional Knapsack = Greedy (**III**).

#### PYQ 3 — UGC NET CS (Jan 2026 Shift 1, Paper II)
> Match **List-I** (Algorithm design techniques) with **List-II**:
> - **A.** Dynamic programming
> - **B.** Greedy
> - **C.** Backtracking
> - **D.** Branch and bound
> - **List-II:** I. Floyd–Warshall shortest path   II. Huffman coding   III. Hamiltonian cycle problem   IV. Travelling salesman (TSP) using lower bound
> - (A) A-II, B-III, C-IV, D-I
> - (B) A-IV, B-III, C-II, D-I
> - (C) A-I, B-II, C-III, D-IV
> - (D) A-III, B-IV, C-I, D-II

> [!ANSWER]
> **Answer:** **(C) A-I, B-II, C-III, D-IV**
>
> **Reasoning:** Floyd–Warshall = DP (**I**); Huffman Coding = Greedy (**II**); Hamiltonian Cycle (decision/path search) = Backtracking (**III**); TSP minimization via reduced-matrix lower-bound pruning = Branch and Bound (**IV**).

> [!BLOG]
> **Blog Deep-Dive — When Does a Problem Use Backtracking vs. Branch-and-Bound vs. DP?**
>
> Exams love asking you to separate these three state-space techniques cleanly:
> - **Decision / Find-All-Valid-Configs $\\implies$ Backtracking:** Does a graph have a Hamiltonian Cycle? Find all $N$-Queens placements? Color a map with $m$ colors? There is no numeric objective bound tighter than true/false constraint checks.
> - **Exponential NP-Hard Optimization w/ Bounds $\\implies$ Branch-and-Bound:** Minimize TSP tour cost using a reduced cost matrix lower bound, or maximize 0/1 Knapsack using a fractional relaxation upper bound.
> - **Polynomially Overlapping Table $\\implies$ Dynamic Programming:** When subproblem keys collapse to polynomial size ($nW$ in 0/1 Knapsack when $W$ is small, $V^3$ in Floyd–Warshall, $n^3$ in MCM). Notice how TSP can be solved *either* by Held-Karp DP ($O(n^2 2^n)$) or by **LC Branch-and-Bound** with reduced matrix bounds!

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM SolveNQueens(board, row, N)
    // Backtracking DFS: O(N!) upper bound (heavy diagonal/column pruning)
    if row == N then
        recordSolution(board)
        return
    for col <- 0 to N - 1 do
        if isSafe(board, row, col) then
            board[row] <- col          // CHOOSE
            SolveNQueens(board, row + 1, N) // EXPLORE
            // UN-CHOOSE happens automatically when loop overwrites board[row]

ALGORITHM SubsetSumBacktrack(nums, n, idx, currSum, target)
    // Implicit bounding: prune if currSum > target or currSum + remaining < target
    if currSum == target then
        return true
    if idx == n or currSum > target then
        return false
    if SubsetSumBacktrack(nums, n, idx + 1, currSum + nums[idx], target) then
        return true
    return SubsetSumBacktrack(nums, n, idx + 1, currSum, target)
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation (N-Queens Solution Counter & Subset Sum with Pruning)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/* Check column & diagonal conflict for queen at (row, col) */
bool is_safe(const int board[], int row, int col) {
    for (int i = 0; i < row; i++) {
        if (board[i] == col || abs(board[i] - col) == abs(i - row)) {
            return false;
        }
    }
    return true;
}

int count_n_queens(int board[], int row, int n) {
    if (row == n) return 1;
    int solutions = 0;
    for (int col = 0; col < n; col++) {
        if (is_safe(board, row, col)) {
            board[row] = col;                      /* CHOOSE */
            solutions += count_n_queens(board, row + 1, n); /* EXPLORE */
        }
    }
    return solutions;
}

/* Subset Sum Backtracking with Upper/Suffix Sum Pruning */
bool subset_sum_bt(const int w[], int n, int idx, int curr, int rem, int target) {
    if (curr == target) return true;
    if (idx == n || curr > target || curr + rem < target) return false; /* BOUND! */
    if (subset_sum_bt(w, n, idx + 1, curr + w[idx], rem - w[idx], target)) return true;
    return subset_sum_bt(w, n, idx + 1, curr, rem - w[idx], target);
}

int main(void) {
    int board[12];
    printf("4-Queens solutions = %d\\n", count_n_queens(board, 0, 4));
    printf("8-Queens solutions = %d\\n", count_n_queens(board, 0, 8));

    int weights[] = {5, 10, 12, 13, 15, 18};
    int total = 73;
    printf("Subset sum 30 exists? %s\\n",
           subset_sum_bt(weights, 6, 0, 0, total, 30) ? "Yes" : "No");
    return 0;
}
\`\`\`

---

### Python Implementation (N-Queens Counter, Rat in a Maze & LC Branch-and-Bound 0/1 Knapsack)

\`\`\`python
import heapq


def count_n_queens(n: int) -> int:
    """Counts all valid N-Queens configurations using O(1) diagonal/column sets."""
    cols: set[int] = set()
    pos_diag: set[int] = set()  # r + c
    neg_diag: set[int] = set()  # r - c
    total = 0

    def backtrack(r: int) -> None:
        nonlocal total
        if r == n:
            total += 1
            return
        for c in range(n):
            if c in cols or (r + c) in pos_diag or (r - c) in neg_diag:
                continue
            cols.add(c); pos_diag.add(r + c); neg_diag.add(r - c)
            backtrack(r + 1)
            cols.remove(c); pos_diag.remove(r + c); neg_diag.remove(r - c)

    backtrack(0)
    return total


def branch_and_bound_knapsack(W: int, wt: list[int], val: list[int]) -> int:
    """LC Branch-and-Bound for 0/1 Knapsack using fractional upper bounds."""
    items = sorted(zip(wt, val), key=lambda x: x[1] / x[0], reverse=True)
    n = len(items)

    def upper_bound(idx: int, curr_w: int, curr_v: int) -> float:
        if curr_w > W:
            return 0.0
        bound = float(curr_v)
        tot_w = curr_w
        while idx < n and tot_w + items[idx][0] <= W:
            tot_w += items[idx][0]
            bound += items[idx][1]
            idx += 1
        if idx < n:
            bound += (W - tot_w) * (items[idx][1] / items[idx][0])
        return bound

    best_profit = 0
    # Max-Heap via negative upper bound: (-bound, idx, curr_w, curr_v)
    pq = [(-upper_bound(0, 0, 0), 0, 0, 0)]

    while pq:
        neg_ub, idx, cw, cv = heapq.heappop(pq)
        if -neg_ub <= best_profit or idx >= n:
            continue
        w_i, v_i = items[idx]
        # Branch 1: Include item idx
        if cw + w_i <= W:
            if cv + v_i > best_profit:
                best_profit = cv + v_i
            ub_in = upper_bound(idx + 1, cw + w_i, cv + v_i)
            if ub_in > best_profit:
                heapq.heappush(pq, (-ub_in, idx + 1, cw + w_i, cv + v_i))
        # Branch 2: Exclude item idx
        ub_ex = upper_bound(idx + 1, cw, cv)
        if ub_ex > best_profit:
            heapq.heappush(pq, (-ub_ex, idx + 1, cw, cv))

    return best_profit


if __name__ == "__main__":
    print(f"4-Queens={count_n_queens(4)}, 8-Queens={count_n_queens(8)}")
    print("B&B 0/1 Knapsack:", branch_and_bound_knapsack(50, [10, 20, 30], [60, 100, 120]))
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Topic-wise GATE CS questions and algorithm paradigm notes.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community explanations for paradigm-matching and constraint search questions.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "bt-gate-2015-match",
      question:
        "Match the algorithms to their design paradigms:\nP. Prim's   Q. Floyd-Warshall   R. Merge Sort   S. Hamiltonian circuit\nParadigms: (i) Backtracking  (ii) Greedy  (iii) Dynamic programming  (iv) Divide & conquer",
      options: [
        "P-iii, Q-ii, R-iv, S-i",
        "P-i, Q-ii, R-iv, S-iii",
        "P-ii, Q-iii, R-iv, S-i",
        "P-ii, Q-i, R-iii, S-iv",
      ],
      correctAnswer: 2,
      explanation:
        "Prim's = Greedy (ii), Floyd-Warshall = DP (iii), Merge Sort = Divide & Conquer (iv), and Hamiltonian circuit = Backtracking (i).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2015",
      topicTag: "Algorithm Paradigms",
    },
    {
      id: "bt-ugcnet-2023-match",
      question:
        "Match List-I with List-II:\nA. 8-Queens problem  B. Closest pair of points  C. String Edit problem  D. Fractional Knapsack\nList-II: I. Divide & conquer  II. DP  III. Greedy  IV. Backtracking",
      options: [
        "A-I, B-II, C-III, D-IV",
        "A-I, B-IV, C-II, D-III",
        "A-IV, B-I, C-II, D-III",
        "A-II, B-III, C-IV, D-I",
      ],
      correctAnswer: 2,
      explanation:
        "8-Queens uses Backtracking (IV), Closest pair uses Divide & Conquer (I), Edit distance uses DP (II), and Fractional Knapsack uses Greedy (III).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET 2023",
      topicTag: "Backtracking vs D&C/DP/Greedy",
    },
    {
      id: "bt-ugcnet-jan2026-match",
      question:
        "Match algorithm design techniques with problems:\nA. Dynamic programming  B. Greedy  C. Backtracking  D. Branch and bound\nList-II: I. Floyd-Warshall  II. Huffman coding  III. Hamiltonian cycle  IV. TSP using lower bound",
      options: [
        "A-II, B-III, C-IV, D-I",
        "A-IV, B-III, C-II, D-I",
        "A-I, B-II, C-III, D-IV",
        "A-III, B-IV, C-I, D-II",
      ],
      correctAnswer: 2,
      explanation:
        "Floyd-Warshall = DP (I), Huffman coding = Greedy (II), Hamiltonian cycle = Backtracking (III), and TSP via lower-bound pruning = Branch and bound (IV).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Jan 2026",
      topicTag: "Branch & Bound / Backtracking",
    },
  ],
};
