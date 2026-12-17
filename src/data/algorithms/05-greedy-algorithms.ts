import { LearningModule } from "@/types/learning";

export const greedyAlgorithmsModule: LearningModule = {
  id: "05-greedy-algorithms",
  title: "6. Greedy Algorithms",
  description:
    "Greedy-choice property, optimal substructure, Exchange Argument proofs, Fractional Knapsack vs 0/1 Knapsack, Activity Selection, Job Sequencing with Deadlines, Huffman Coding & Optimal Merge Pattern (comparisons vs record movements), pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Greedy",
    "Huffman Coding",
    "Optimal Merge",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Greedy Algorithmic Paradigm

A **Greedy Algorithm** builds a solution piece-by-piece by always choosing the **locally best option right now** without looking ahead or backtracking. When Greedy applies, it runs fast (typically $O(n \\log n)$) — **but** when the Greedy-Choice property fails, it can miss the true global optimum completely.

---

## 1. Intuition: Cashier Coin Change & When Greedy Fails

\`\`\`text
US Coins {25, 10, 5, 1}: Make 43c with fewest coins.
Greedy takes: 25 + 10 + 5 + 1 + 1 + 1 = 6 coins. (Optimal!)

Custom Coins {25, 20, 10, 5, 1}: Make 40c with fewest coins.
Greedy takes: 25 + 10 + 5 = 3 coins.
True Optimal: 20 + 20      = 2 coins!   <-- GREEDY FAILED!
\`\`\`

> [!IMPORTANT]
> Because greedy decisions are irreversible, an optimization problem admits a Greedy solution **only if** it satisfies two conditions:
> 1. **Greedy-Choice Property:** Making the locally best choice leaves a subproblem whose optimal solution combines cleanly with that choice (proven via **Exchange Argument**).
> 2. **Optimal Substructure:** An optimal solution contains optimal solutions to its remaining subproblems.

### Paradigm Comparison: Greedy vs. Dynamic Programming vs. D&C

| Dimension | **Greedy** | **Dynamic Programming** | **Divide & Conquer** |
| :--- | :--- | :--- | :--- |
| **Decision Order** | Chooses locally best **before** recursing | Solves subproblems first, then picks best | Solves independent branches & merges |
| **Reconsideration?** | **Never backtracks** (1 choice path) | Evaluates all overlapping choices | No overlap between branches |
| **Auxiliary Table** | $O(1)$ extra DP state (uses sort/heap) | $O(n)$–$O(n^2)$ DP table | $O(\\log n)$ call stack |
| **Canonical Problems** | Fractional Knapsack, Activity Selection, Huffman, Optimal Merge, Kruskal, Prim, Dijkstra | 0/1 Knapsack, Coin Change (general), Bellman-Ford, LCS, MCM | Merge Sort, Quick Sort, Strassen, Karatsuba |

---

### Immediate Real PYQ — Recognizing Greedy Algorithms

#### PYQ 1 — UGC NET CS (June 2025, Paper II)
> Which of the following algorithms use the **Greedy strategy**?
> - **A.** Dijkstra's algorithm
> - **B.** Kruskal's algorithm
> - **C.** Huffman coding
> - **D.** Bellman-Ford algorithm
> - (A) A, B and D only
> - (B) A, B and C only
> - (C) C and D only
> - (D) A and D only

> [!ANSWER]
> **Answer:** **(B) A, B and C only**
>
> **Reasoning:**
> - **Dijkstra's** (minimum tentative distance vertex), **Kruskal's** (minimum weight non-cyclic edge), and **Huffman Coding** (two lowest-frequency subtrees) are classic Greedy algorithms.
> - **Bellman-Ford** relaxes all edges repeatedly over $V - 1$ phases using **Dynamic Programming** ($d_k[v] = \\min(d_{k-1}[v], d_{k-1}[u] + w(u, v))$).

---

## 2. Exchange Argument & Classic Greedy Problems

### How to Prove a Greedy Algorithm Works (Exchange Argument)
1. Let $G = \\{g_1, g_2, \\dots, g_k\\}$ be the greedy output, and let $OPT$ be any optimal solution.
2. Find the first index $i$ where $G$ and $OPT$ differ.
3. **Swap** $OPT$'s choice at $i$ for $g_i$ to construct $OPT'$, and prove $OPT'$ remains feasible and $\\text{score}(OPT')$ is at least as good as $OPT$. Repeating transforms $OPT$ into $G$.

### Summary of Core Greedy Algorithms

| Problem | Greedy Criterion | Optimal Complexity | Traps & Notes |
| :--- | :--- | :--- | :--- |
| **Fractional Knapsack** | Highest **value/weight ratio** $v_i / w_i$ descending | $O(n \\log n)$ | Fails on **0/1 Knapsack** (where items cannot split!) |
| **Activity Selection** | **Earliest finish time** $f_i$ ascending | $O(n \\log n)$ ($O(n)$ if pre-sorted) | Earliest *start* time and shortest *duration* both FAIL! |
| **Job Sequencing w/ Deadlines** | Highest **profit** $p_i$ descending; place in **latest free slot $\\le d_i$** | Naive $O(n^2)$; DSU $O(n \\alpha(n))$ | Placing early instead of as-late-as-possible blocks tighter jobs |
| **Huffman Coding** | Repeatedly merge **2 smallest frequencies** (Min-Heap) | $O(n \\log n)$ ($O(n)$ if pre-sorted) | Prefix-free variable code; total cost = sum of internal nodes |
| **Optimal Merge Pattern** | Repeatedly merge **2 shortest files/lists** (Min-Heap) | $O(n \\log n)$ | **Comparisons:** $\\sum(a+b-1)$ vs. **Moves:** $\\sum(a+b)$! |

### Counterexample Check: Activity Selection
Why does sorting by **earliest finish time** beat shortest duration or earliest start?
- Consider $A = [1, 9]$, $B = [8, 11]$, $C = [10, 20]$:
  - *Shortest duration* picks $B$ (length $3$), which overlaps both $A$ and $C \\implies$ only **1** activity!
  - *Earliest finish time* picks $A$ ($f_A = 9$) then $C$ ($s_C = 10 \\ge 9$) $\\implies$ **2** activities (optimal)!

---

## 3. Huffman Coding & Optimal Merge Pattern (High-Yield GATE Math)

Both **Huffman Coding** and **Optimal Merge Pattern** build the exact same optimal binary merge tree using a Min-Heap:
- Repeatedly pop the two smallest weights $x, y$ and push $x + y$ back into the heap.
- **Total Weighted External Path Cost** (bits needed for Huffman / total record moves for merging $n$ files of sizes $w_i$):
  $$\\text{Cost} = \\sum_{i=1}^{n} w_i \\cdot d_i = \\sum_{\\text{all } n-1 \\text{ internal nodes}} (x + y)$$

> [!TIP]
> **GATE Exam Speed Formula:** You do **NOT** even need to draw bitstrings ($0/1$) when only the **expected length** or **total movements** is asked—just sum the **$n - 1$ internal node sums** created during merges!
>
> **AND Watch the Subtle Difference Between:**
> - **Record Movements** to merge lists of sizes $m, n$: **$m + n$**
> - **Worst-Case Key Comparisons** to merge 2 sorted lists of sizes $m, n$: **$m + n - 1$**! (Subtract $1$ on each of the $k - 1$ merges!)

---

### Immediate Real PYQs — Huffman Coding & Optimal Merge

#### PYQ 2 — UGC NET CS (July 2016, Paper III)
> Consider a source with symbols $A, B, C, D$ with probabilities $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{8}$ respectively. What is the **average number of bits per symbol** for the Huffman code generated?
> - (A) $2$ bits per symbol
> - (B) $1.75$ bits per symbol
> - (C) $1.50$ bits per symbol
> - (D) $1.25$ bits per symbol

> [!ANSWER]
> **Answer:** **(B) $1.75$ bits per symbol**
>
> **Reasoning:**
> - Merge smallest two: $C(1/8) + D(1/8) = 1/4$.
> - Merge $1/4 + B(1/4) = 1/2$.
> - Merge $1/2 + A(1/2) = 1$.
> - Sum of internal nodes $= 0.25 + 0.50 + 1.00 = \\mathbf{1.75}$ bits/symbol (equivalently lengths $A:1, B:2, C:3, D:3 \\implies 1(0.5)+2(0.25)+3(0.125)+3(0.125) = 1.75$).

#### PYQ 3 — GATE CSE 2017 (Set 2, NAT)
> A message is made up entirely of characters from $X = \\{P, Q, R, S, T\\}$ with probabilities $P = 0.22,\\; Q = 0.34,\\; R = 0.17,\\; S = 0.19,\\; T = 0.08$. If a message of $100$ characters over $X$ is encoded using Huffman coding, what is the **expected length** of the encoded message in bits?

> [!ANSWER]
> **Answer:** **225** bits
>
> **Reasoning:** Scale probabilities to counts out of $100$: $\\{8, 17, 19, 22, 34\\}$:
> 1. Merge $8 + 17 = \\mathbf{25}$ $\\to$ heap $\\{19, 22, 25, 34\\}$
> 2. Merge $19 + 22 = \\mathbf{41}$ $\\to$ heap $\\{25, 34, 41\\}$
> 3. Merge $25 + 34 = \\mathbf{59}$ $\\to$ heap $\\{41, 59\\}$
> 4. Merge $41 + 59 = \\mathbf{100}$
> - Sum of all $4$ internal nodes $= 25 + 41 + 59 + 100 = \\mathbf{225}$ bits!

#### PYQ 4 — GATE CSE 1999 (Optimal Merge — Record Movements)
> The minimum number of **record movements** required to merge five files $A$ ($10$ records), $B$ ($20$ records), $C$ ($15$ records), $D$ ($5$ records), and $E$ ($25$ records) is:
> - (A) $165$
> - (B) $90$
> - (C) $75$
> - (D) $65$

> [!ANSWER]
> **Answer:** **(A) $165$**
>
> **Reasoning:** Min-heap initial sizes: $\\{5, 10, 15, 20, 25\\}$:
> 1. $5 + 10 = \\mathbf{15}$ (heap: $\\{15, 15, 20, 25\\}$)
> 2. $15 + 15 = \\mathbf{30}$ (heap: $\\{20, 25, 30\\}$)
> 3. $20 + 25 = \\mathbf{45}$ (heap: $\\{30, 45\\}$)
> 4. $30 + 45 = \\mathbf{75}$
> - Total record movements $= 15 + 30 + 45 + 75 = \\mathbf{165}$.

#### PYQ 5 — GATE CSE 2014 (Set 2, NAT — Optimal Merge Comparisons)
> Suppose $P, Q, R, S, T$ are sorted sequences having lengths $20, 24, 30, 35, 50$ respectively. They are to be merged into a single sequence by merging two sequences at a time. The number of **comparisons** needed in the worst case by the optimal algorithm is \\_\\_\\_\\_\\_\\_.

> [!ANSWER]
> **Answer:** **358**
>
> **Reasoning:** Merging two sorted sequences of lengths $m$ and $n$ requires $m + n - 1$ comparisons in the worst case (min-heap merges shortest pairs first):
> 1. Merge $20$ & $24 \\to 44$ ($44 - 1 = \\mathbf{43}$ comparisons). Remaining: $\\{30, 35, 44, 50\\}$
> 2. Merge $30$ & $35 \\to 65$ ($65 - 1 = \\mathbf{64}$ comparisons). Remaining: $\\{44, 50, 65\\}$
> 3. Merge $44$ & $50 \\to 94$ ($94 - 1 = \\mathbf{93}$ comparisons). Remaining: $\\{65, 94\\}$
> 4. Merge $65$ & $94 \\to 159$ ($159 - 1 = \\mathbf{158}$ comparisons).
> - Total worst-case comparisons $= 43 + 64 + 93 + 158 = \\mathbf{358}$!

> [!BLOG]
> **Blog Deep-Dive — Record Movements (GATE 1999) vs. Comparisons (GATE 2014): Don't Lose Easy Marks to Off-by-4!**
>
> Notice how **GATE 1999** asked for **record movements** ($165$), while **GATE 2014** asked for **worst-case comparisons** ($358$) on the exact same Optimal Merge tree!
> - Every single 2-way merge of sizes $a$ and $b$ moves all **$a + b$** elements into the output buffer, **but** once one list runs empty, the last remaining element is copied without any key comparison—meaning worst-case comparisons are **$a + b - 1$**!
> - Across $k$ initial lists, there are always **$k - 1$** binary merges. So:
>   $$\\text{Worst Comparisons} = \\text{Total Moves} - (k - 1)$$
>   Check GATE 2014: Total Moves $= 44 + 65 + 94 + 159 = 362$. Subtract $5 - 1 = 4 \\implies 362 - 4 = \\mathbf{358}$! Checking which metric the question asks saves a huge silly mistake!

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM FractionalKnapsack(items, W, n)
    // Sort items descending by value[i] / weight[i] -> O(n log n)
    sort items by (value / weight) descending
    totalVal <- 0
    for i <- 0 to n - 1 do
        if weight[i] <= W then
            W <- W - weight[i]
            totalVal <- totalVal + value[i]
        else
            totalVal <- totalVal + value[i] * (W / weight[i])
            break
    return totalVal

ALGORITHM ActivitySelection(activities, n)
    // Sort activities ascending by finish time -> O(n log n)
    sort activities by finish ascending
    count <- 1; lastFinish <- activities[0].finish
    for i <- 1 to n - 1 do
        if activities[i].start >= lastFinish then
            count <- count + 1
            lastFinish <- activities[i].finish
    return count

ALGORITHM OptimalMergeCost(sizes, n)
    // Build Min-Heap H from sizes -> O(n log n)
    H <- MinHeap(sizes)
    totalMoves <- 0
    while size(H) > 1 do
        a <- extractMin(H)
        b <- extractMin(H)
        merged <- a + b
        totalMoves <- totalMoves + merged
        insert(H, merged)
    return totalMoves   // Worst-case comparisons = totalMoves - (n - 1)
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation (Fractional Knapsack, Activity Selection & Job Sequencing)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int value;
    int weight;
} Item;

typedef struct {
    int start;
    int finish;
} Activity;

typedef struct {
    char id;
    int deadline;
    int profit;
} Job;

static int cmp_item_ratio_desc(const void *a, const void *b) {
    const Item *x = (const Item *)a;
    const Item *y = (const Item *)b;
    double r1 = (double)x->value / x->weight;
    double r2 = (double)y->value / y->weight;
    return (r2 > r1) - (r2 < r1);
}

/* Fractional Knapsack: O(n log n) */
double fractional_knapsack(int cap, Item items[], int n) {
    qsort(items, n, sizeof(Item), cmp_item_ratio_desc);
    double total = 0.0;
    for (int i = 0; i < n && cap > 0; i++) {
        if (items[i].weight <= cap) {
            cap -= items[i].weight;
            total += items[i].value;
        } else {
            total += items[i].value * ((double)cap / items[i].weight);
            cap = 0;
        }
    }
    return total;
}

static int cmp_activity_finish_asc(const void *a, const void *b) {
    const Activity *x = (const Activity *)a;
    const Activity *y = (const Activity *)b;
    return (x->finish > y->finish) - (x->finish < y->finish);
}

/* Activity Selection: O(n log n) */
int max_activities(Activity acts[], int n) {
    if (n <= 0) return 0;
    qsort(acts, n, sizeof(Activity), cmp_activity_finish_asc);
    int count = 1, last_finish = acts[0].finish;
    for (int i = 1; i < n; i++) {
        if (acts[i].start >= last_finish) {
            count++;
            last_finish = acts[i].finish;
        }
    }
    return count;
}

static int cmp_job_profit_desc(const void *a, const void *b) {
    const Job *x = (const Job *)a;
    const Job *y = (const Job *)b;
    return (y->profit > x->profit) - (y->profit < x->profit);
}

/* Job Sequencing with Deadlines: O(n^2) standard slot scan */
int job_sequencing(Job jobs[], int n, int *max_profit) {
    qsort(jobs, n, sizeof(Job), cmp_job_profit_desc);
    int max_d = 0;
    for (int i = 0; i < n; i++) {
        if (jobs[i].deadline > max_d) max_d = jobs[i].deadline;
    }

    int *slot = (int *)calloc((size_t)(max_d + 1), sizeof(int));
    int count = 0;
    *max_profit = 0;

    for (int i = 0; i < n; i++) {
        for (int t = jobs[i].deadline; t >= 1; t--) {
            if (!slot[t]) {
                slot[t] = 1;
                *max_profit += jobs[i].profit;
                count++;
                break;
            }
        }
    }
    free(slot);
    return count;
}

int main(void) {
    Item items[] = {{60, 10}, {100, 20}, {120, 30}};
    printf("Fractional Knapsack (W=50) = %.2f\\n", fractional_knapsack(50, items, 3));

    Activity acts[] = {{1, 9}, {8, 11}, {10, 20}};
    printf("Max non-overlapping activities = %d\\n", max_activities(acts, 3));

    Job jobs[] = {{'a', 2, 100}, {'b', 1, 19}, {'c', 2, 27}, {'d', 1, 25}, {'e', 3, 15}};
    int profit = 0;
    int done = job_sequencing(jobs, 5, &profit);
    printf("Jobs scheduled = %d, Max Profit = %d\\n", done, profit);
    return 0;
}
\`\`\`

---

### Python Implementation (Huffman Coding, Optimal Merge & Activity Selection)

\`\`\`python
import heapq


def optimal_merge(lengths: list[int]) -> tuple[int, int]:
    """
    Optimal Merge Pattern using a Min-Heap: O(n log n).
    Returns (min_record_movements, worst_case_comparisons).
    """
    if len(lengths) <= 1:
        return 0, 0
    heap = lengths[:]
    heapq.heapify(heap)
    total_moves = 0

    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        merged = a + b
        total_moves += merged
        heapq.heappush(heap, merged)

    worst_comparisons = total_moves - (len(lengths) - 1)
    return total_moves, worst_comparisons


def huffman_expected_cost(weights: list[int]) -> int:
    """Weighted external path cost equals sum of internal merge weights."""
    moves, _ = optimal_merge(weights)
    return moves


def activity_selection(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:
    """Sort by finish time ascending and pick compatible intervals: O(n log n)."""
    sorted_acts = sorted(intervals, key=lambda x: x[1])
    chosen: list[tuple[int, int]] = []
    last_finish = float("-inf")
    for start, finish in sorted_acts:
        if start >= last_finish:
            chosen.append((start, finish))
            last_finish = finish
    return chosen


if __name__ == "__main__":
    print("GATE 2017 Huffman 100-char bits:", huffman_expected_cost([22, 34, 17, 19, 8]))
    moves_99, _ = optimal_merge([10, 20, 15, 5, 25])
    _, comps_14 = optimal_merge([20, 24, 30, 35, 50])
    print(f"GATE 1999 moves = {moves_99}, GATE 2014 comparisons = {comps_14}")
    print("Activities chosen:", activity_selection([(1, 9), (8, 11), (10, 20)]))
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Greedy Technique PYQs](https://practicepaper.in/gate-cse/greedy)** — Topic-wise solved GATE CS greedy problems (Huffman, Optimal Merge, MST, Dijkstra, Knapsack).
- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete GATE CS algorithm roadmap and notes.
- **[Scaler Topics — Bubble Sort in C (Algorithm Trace Guide)](https://www.scaler.com/topics/c-bubble-sort/)** — Step-by-step C memory trace reference.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community exchange-argument proofs and Huffman / Optimal Merge derivations.
`,
  subModules: [],
  resources: [
    {
      title: "PracticePaper.in: GATE CSE Greedy Technique PYQs",
      url: "https://practicepaper.in/gate-cse/greedy",
      type: "article",
    },
    {
      title: "GATE Overflow: Previous Year Algorithms Archive",
      url: "https://gateoverflow.in/previous-years",
      type: "article",
    },
  ],
  practiceQuiz: [
    {
      id: "greedy-ugcnet-june2025",
      question:
        "Which of the following algorithms use the Greedy strategy?\nA. Dijkstra's algorithm   B. Kruskal's algorithm   C. Huffman coding   D. Bellman-Ford algorithm",
      options: [
        "A, B and D only",
        "A, B and C only",
        "C and D only",
        "A and D only",
      ],
      correctAnswer: 1,
      explanation:
        "Dijkstra's, Kruskal's, and Huffman coding all use greedy choices. Bellman-Ford uses Dynamic Programming to handle negative-weight edges across V - 1 relaxation phases.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET June 2025",
      topicTag: "Greedy Paradigm",
    },
    {
      id: "greedy-ugcnet-2016-huffman",
      question:
        "A source has symbols A, B, C, D with probabilities 1/2, 1/4, 1/8, 1/8 respectively. What is the average number of bits per symbol for the Huffman code?",
      options: ["2.00 bits", "1.75 bits", "1.50 bits", "1.25 bits"],
      correctAnswer: 1,
      explanation:
        "Lengths are 1, 2, 3, 3 respectively: 1(0.5) + 2(0.25) + 3(0.125) + 3(0.125) = 1.75 bits per symbol.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET July 2016",
      topicTag: "Huffman Coding",
    },
    {
      id: "greedy-gate-2017-huffman",
      question:
        "Characters P, Q, R, S, T have probabilities 0.22, 0.34, 0.17, 0.19, 0.08. For a 100-character message encoded via Huffman coding, the expected length in bits is:",
      options: ["215", "225", "235", "250"],
      correctAnswer: 1,
      explanation:
        "Scaled weights {8, 17, 19, 22, 34} merge via internal sums 25 + 41 + 59 + 100 = 225 bits.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2017 Set 2 NAT",
      topicTag: "Huffman Coding",
    },
    {
      id: "greedy-gate-1999-merge-moves",
      question:
        "What is the minimum number of record movements required to merge five files of sizes 10, 20, 15, 5, and 25 records?",
      options: ["165", "90", "75", "65"],
      correctAnswer: 0,
      explanation:
        "Always merge the two smallest sizes: (5+10)=15, (15+15)=30, (20+25)=45, (30+45)=75. Sum = 15 + 30 + 45 + 75 = 165 record movements.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 1999",
      topicTag: "Optimal Merge Pattern",
    },
    {
      id: "greedy-gate-2014-merge-comps",
      question:
        "Sorted sequences P, Q, R, S, T have lengths 20, 24, 30, 35, 50. Merging two sequences at a time, the minimum worst-case number of comparisons is:",
      options: ["354", "358", "362", "370"],
      correctAnswer: 1,
      explanation:
        "Internal merge sums = (20+24)=44, (30+35)=65, (44+50)=94, (65+94)=159 -> total moves = 362. Worst-case comparisons subtract 1 per merge across 4 merges: 362 - 4 = 358.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2014 Set 2 NAT",
      topicTag: "Optimal Merge Pattern",
    },
  ],
};
