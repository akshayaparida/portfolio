import { LearningModule } from "@/types/learning";

export const divideAndConquerModule: LearningModule = {
  id: "04-divide-and-conquer",
  title: "3. Divide and Conquer Paradigm",
  description:
    "Divide-Conquer-Combine framework, Binary Search & Min-Max Tournament (3n/2 - 2 comparisons), Merge Sort void merges & Inversion Count, Karatsuba & Strassen's multiplication, Maximum Subarray, pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Divide and Conquer",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Divide and Conquer Paradigm

**Divide and Conquer (D&C)** solves a problem of size $n$ by breaking it into smaller **independent** subproblems of the same structure, solving them recursively, and combining their outputs. Notice how directly this applies Section 2 (**Recurrence Relations**) — nearly every classic D&C running time comes straight from Master Theorem or a Recursion Tree!

---

## 1. The 3-Step Blueprint & D&C vs. DP

\`\`\`text
                        [ Problem: Size n ]
                                 |
                  DIVIDE (into a subproblems of size n/b)
                   /                           \\
        [ Subproblem n/b ]              [ Subproblem n/b ]
                |                               |
          CONQUER (recurse)               CONQUER (recurse)
                |                               |
          [ Solution 1 ]                  [ Solution 2 ]
                   \\                           /
                    COMBINE (merge work f(n))
                                 |
                       [ Final Solution ]
\`\`\`

1. **Divide:** Split the input into $a$ disjoint subproblems of size $n/b$.
2. **Conquer:** Solve each subproblem recursively (stopping at a constant-time base case like $n \\le 1$).
3. **Combine:** Merge the subproblem solutions in $f(n)$ work to form the final answer.

### Divide & Conquer vs. Dynamic Programming

| Dimension | **Divide and Conquer** | **Dynamic Programming** |
| :--- | :--- | :--- |
| **Subproblem Overlap** | **Disjoint & Independent** (no reuse) | **Overlapping** (same subproblem solved repeatedly) |
| **Caching** | Not needed | Memoization / Tabulation table required |
| **Recurrence Style** | $T(n) = a\\,T(n/b) + f(n)$ | DAG shortest/longest state transitions |
| **Classic Examples** | Merge Sort, Quick Sort, Binary Search, Strassen, Karatsuba | 0/1 Knapsack, LCS, Matrix Chain Multiplication |

---

## 2. Canonical D&C Complexity Cheat Table

| Algorithm | Subproblems & Combine | Recurrence $T(n)$ | Time Complexity | Naive Alternative |
| :--- | :--- | :--- | :--- | :--- |
| **Binary Search** | $1$ half kept, $O(1)$ test | $T(n/2) + O(1)$ | $\\Theta(\\log n)$ | $\\Theta(n)$ Linear Search |
| **Fast Power $x^n$** | Compute $x^{\\lfloor n/2 \\rfloor}$ once! | $T(n/2) + O(1)$ | $\\Theta(\\log n)$ | $\\Theta(n)$ multiplications |
| **Min & Max Tournament** | Pairwise + recursive split | $2T(n/2) + 2$ | $\\lceil \\frac{3n}{2} \\rceil - 2$ comps | $2n - 2$ comparisons |
| **Merge Sort / Inversion Count** | $2$ halves + $O(n)$ merge | $2T(n/2) + \\Theta(n)$ | $\\Theta(n \\log n)$ | $\\Theta(n^2)$ Bubble/Insertion |
| **Maximum Subarray (D&C)** | Left + Right + $O(n)$ crossing | $2T(n/2) + \\Theta(n)$ | $\\Theta(n \\log n)$ | $\\Theta(n)$ via Kadane DP |
| **Karatsuba Multiplication** | **3** half-size products instead of 4 | $3T(n/2) + \\Theta(n)$ | $\\Theta(n^{\\log_2 3}) \\approx n^{1.585}$ | $\\Theta(n^2)$ schoolbook |
| **Strassen's Matrix Multiply** | **7** submatrix products + **18** adds | $7T(n/2) + \\Theta(n^2)$ | $\\Theta(n^{\\log_2 7}) \\approx n^{2.807}$ | $\\Theta(n^3)$ 8-mult cubic |
| **Closest Pair of Points** | Left + Right + $O(n)$ sorted strip | $2T(n/2) + \\Theta(n)$ | $\\Theta(n \\log n)$ | $\\Theta(n^2)$ all pairs |

> [!WARNING]
> **D&C Data-Movement Trap:** Binary search cuts **comparisons** cleanly, *not* memory shifts! If an algorithm still shifts $\\Theta(n)$ elements per step (like Binary-Search Insertion Sort), its total runtime remains $\\Theta(n^2)$.

---

### Immediate Real PYQs — D&C Fundamentals & Complexities

#### PYQ 1 — GATE CSE 2003
> The usual $\\Theta(n^2)$ implementation of Insertion Sort to sort an array uses linear search to identify the position where an element is to be inserted into the already sorted part of the array. If instead, we use **binary search** to identify the position, the worst-case running time will:
> - (A) Remain $\\Theta(n^2)$
> - (B) Become $\\Theta(n(\\log n)^2)$
> - (C) Become $\\Theta(n \\log n)$
> - (D) Become $\\Theta(n)$

> [!ANSWER]
> **Answer:** **(A) Remain $\\Theta(n^2)$**
>
> **Reasoning:**
> - Binary search finds the insertion index for element $k$ in $O(\\log k)$ comparisons (total $\\sum_{k=1}^n \\log k = \\Theta(n \\log n)$ comparisons).
> - However, inserting into an **array** still requires shifting elements right by 1 position! On a reverse-sorted array, shifts cost $1 + 2 + \\dots + (n - 1) = \\Theta(n^2)$, so overall worst-case runtime remains $\\Theta(n^2)$.

#### PYQ 2 — UGC NET CS (Paper II)
> Match **List-I** with **List-II**:
>
> | List-I (Algorithm / Operation) | List-II (Worst-Case Time) |
> | :--- | :--- |
> | **A.** Merge Sort | **I.** $n^2$ |
> | **B.** Binary Search | **II.** $n \\log n$ |
> | **C.** Quick Sort | **III.** $n$ |
> | **D.** Search in an unsorted array | **IV.** $\\log n$ |
>
> - (A) A-I, B-IV, C-II, D-III
> - (B) A-I, B-II, C-III, D-IV
> - (C) A-II, B-I, C-III, D-IV
> - (D) A-II, B-IV, C-I, D-III

> [!ANSWER]
> **Answer:** **(D) A-II, B-IV, C-I, D-III**
>
> **Reasoning:**
> - Merge Sort guarantees $\\Theta(n \\log n)$ (**II**).
> - Binary Search on a sorted array runs in $\\Theta(\\log n)$ (**IV**).
> - Quick Sort degrades to $\\Theta(n^2)$ on worst-case unbalanced partitions (**I**).
> - Searching an unsorted array scans sequentially in $\\Theta(n)$ (**III**).

---

## 3. Core D&C Algorithms in Depth (Exam Favorites)

### 3.1 Simultaneous Min & Max (Tournament D&C)
Finding **only** Min takes $n - 1$ comparisons; finding Min and Max **independently** takes $(n - 1) + (n - 1) = 2n - 2$ comparisons. Can Divide & Conquer do better?

- **Idea:** Process elements in **pairs** (or split in half recursively). Compare each pair $(a, b)$ once ($1$ comparison) to get a **winner** (larger) and **loser** (smaller).
  - Only compare winners with current \`max\` ($1$ comparison).
  - Only compare losers with current \`min\` ($1$ comparison).
- **Exact Worst-Case Count:** **$3$ comparisons per $2$ elements**!
  - Even $n$: $1 + 3\\left(\\frac{n - 2}{2}\\right) = \\frac{3n}{2} - 2$.
  - Odd $n$: $0 + 3\\left(\\frac{n - 1}{2}\\right) = \\frac{3n - 3}{2} = \\lfloor \\frac{3n}{2} \\rfloor - 2$ *(Wait: for odd $n$, $\\frac{3(n-1)}{2}$ matches $\\lceil \\frac{3n}{2} \\rceil - 2$: check $n=5 \\implies 6 = 8 - 2$)*.
  - Compactly: **$\\lceil \\frac{3n}{2} \\rceil - 2$ comparisons**, saving **25%** over naive $2n - 2$!

### 3.2 Merge Sort, Void Merges & Inversion Count
During Merge Sort's \`combine\` phase on sorted left subarray $L[\\text{left}..\\text{mid}]$ and sorted right subarray $R[\\text{mid}+1..\\text{right}]$:
- **Inversion Count:** An inversion is any pair $(i, j)$ with $i < j$ and $A[i] > A[j]$. Whenever $R[j] < L[i]$, since $L$ is already sorted, **every remaining element $L[i], L[i+1], \\dots, L[\\text{mid}]$ forms an inversion with $R[j]$**, adding **$\\text{mid} - i + 1$** in $O(1)$! Total time drops from $O(n^2)$ to $\\Theta(n \\log n)$.
- **Void Merge Operations:** A merge of $L$ and $R$ is *void* if the output equals $L$ directly followed by $R$ — i.e., **$\\max(L) \\le \\min(R)$**! Checking this single condition enables early-exit optimizations (like TimSort).

### 3.3 Strassen's Matrix Multiplication & Karatsuba
- **Karatsuba ($n$-bit integers):** Naive splits $x = x_1 2^{n/2} + x_0, y = y_1 2^{n/2} + y_0$ into **4** half-size products ($T(n) = 4T(n/2)+O(n) \\implies O(n^2)$). Using $(x_1 + x_0)(y_1 + y_0) - x_1 y_1 - x_0 y_0 = x_1 y_0 + x_0 y_1$, Karatsuba needs only **3** recursive multiplications:
  $$T(n) = 3T(n/2) + \\Theta(n) \\implies \\Theta(n^{\\log_2 3}) \\approx \\Theta(n^{1.585})$$
- **Strassen ($n \\times n$ matrices):** Reduces $2 \\times 2$ block multiplications from **8** to **7** using **18 matrix additions/subtractions** ($T(n) = 7T(n/2) + \\Theta(n^2) \\implies \\Theta(n^{\\log_2 7}) \\approx \\Theta(n^{2.807})$).

---

### Immediate Real PYQs — Min-Max, Merge Sort, Selection & Strassen

#### PYQ 3 — GATE CSE 2021 (Set 1)
> Let $P$ be an array containing $n$ integers. Let $t$ be the lowest upper bound on the number of comparisons of the array elements, required to find the minimum and maximum values in an arbitrary array of $n$ elements. Which one of the following choices is correct?
> - (A) $t > 2n - 2$
> - (B) $t > 3\\lceil n/2 \\rceil$ and $t \\le 2n - 2$
> - (C) $t > n$ and $t \\le 3\\lceil n/2 \\rceil$
> - (D) $t > \\lceil \\log_2(n) \\rceil$ and $t \\le n$

> [!ANSWER]
> **Answer:** **(C) $t > n$ and $t \\le 3\\lceil n/2 \\rceil$**
>
> **Reasoning:**
> - Information-theoretic / adversary lower bound requires **at least $\\lceil 3n/2 \\rceil - 2$ comparisons** (strictly more than $n$ for $n \\ge 5$).
> - The tournament / D&C pairing algorithm achieves $\\lceil 3n/2 \\rceil - 2 \\le 3\\lceil n/2 \\rceil$, matching **(C)**.

#### PYQ 4 — GATE CSE 2019 (Set 1)
> There are $n$ unsorted arrays: $A_1, A_2, \\dots, A_n$. Assume that $n$ is odd. Each of $A_1, A_2, \\dots, A_n$ contains $n$ distinct elements. There are no common elements between any two arrays. The worst-case time complexity of computing the **median of the medians** of $A_1, A_2, \\dots, A_n$ is:
> - (A) $O(n)$
> - (B) $O(n \\log n)$
> - (C) $O(n^2)$
> - (D) $\\Omega(n^2 \\log n)$

> [!ANSWER]
> **Answer:** **(C) $O(n^2)$**
>
> **Reasoning:**
> - Using deterministic D&C selection (**Median of Medians / BFPRT**), finding the exact median of **one** unsorted $n$-element array takes **$O(n)$ worst-case time** (no sorting needed!).
> - Repeating this across all $n$ arrays costs $n \\times O(n) = O(n^2)$, yielding an array $M$ of $n$ medians.
> - Finding the median of $M$ takes one more $O(n)$ selection call. Total worst-case time $= O(n^2) + O(n) = O(n^2)$.

> [!BLOG]
> **Blog Deep-Dive — Why BFPRT Median-of-Medians Runs in $O(n)$ Instead of $O(n \\log n)$**
>
> Many students pick (D) $\\Omega(n^2 \\log n)$ thinking you must **sort** each array of size $n$ in $O(n \\log n)$ to find its median!
> - **Key D&C insight (Blum–Floyd–Pratt–Rivest–Tarjan, 1973):** Finding the $k$-th smallest element does **not** require sorting both sides of a partition—you only recurse into **one** side!
> - By grouping elements into chunks of 5 and picking the median of chunk medians as the pivot, at least $30\\%$ of elements are guaranteed to fall on each side of the pivot, yielding the recurrence:
>   $$T(n) \\le T(n/5) + T(7n/10) + O(n)$$
> - Since $\\frac{1}{5} + \\frac{7}{10} = \\frac{9}{10} < 1$, Section 3's **Akra–Bazzi / Recursion Tree** rule proves $T(n) = O(n)$ worst-case! Running that $O(n)$ selector on $n$ arrays totals $O(n^2)$.

#### PYQ 5 — GATE CSE 2026 (Set 2, NAT)
> Consider an array $A = [10, 7, 8, 19, 41, 35, 25, 31]$. Suppose the merge sort algorithm is executed on array $A$ to sort it in increasing order. The merge sort algorithm will carry out a total of $7$ merge operations. A merge operation on sorted left array $L$ and sorted right array $R$ is said to be *void* if the output of the merge operation is the elements of array $L$ followed by the elements of array $R$. The number of *void* merge operations among these $7$ merge operations is \\_\\_\\_\\_\\_\\_.

> [!ANSWER]
> **Answer:** **3**
>
> **Reasoning (Full 7-Merge Trace):**
> A merge of $L$ and $R$ is **void** iff $\\max(L) \\le \\min(R)$:
> 1. Merge $[10]$ & $[7]$ $\\to [7, 10]$ (not void: $10 > 7$)
> 2. Merge $[8]$ & $[19]$ $\\to [8, 19]$ (**Void #1:** $8 \\le 19$)
> 3. Merge $[7, 10]$ & $[8, 19]$ $\\to [7, 8, 10, 19]$ (not void: $10 > 8$)
> 4. Merge $[41]$ & $[35]$ $\\to [35, 41]$ (not void: $41 > 35$)
> 5. Merge $[25]$ & $[31]$ $\\to [25, 31]$ (**Void #2:** $25 \\le 31$)
> 6. Merge $[35, 41]$ & $[25, 31]$ $\\to [25, 31, 35, 41]$ (not void: $41 > 25$)
> 7. Merge $[7, 8, 10, 19]$ & $[25, 31, 35, 41]$ $\\to$ **Void #3:** $\\max(L) = 19 \\le 25 = \\min(R)$!
> Total void merges $= \\mathbf{3}$.

> [!BLOG]
> **Blog Deep-Dive — Tracing Void Merges & Binary Power Halving Traps**
>
> Notice how bottom-up vs. top-down Merge Sort performs the **exact same 7 pairwise/block merges** on an 8-element power-of-2 array:
> - Look first at every adjacent leaf pair $(10,7), (8,19), (41,35), (25,31)$: $(8,19)$ and $(25,31)$ are already in order (**2 void merges** at level 1).
> - Then check the final top-level split: the **entire left half** has max $19$, while the **entire right half** starts at $\\min = 25$! Since $19 \\le 25$, the final merge simply concatenates $L$ followed by $R$ (**void merge #3**).
> - For Strassen vs. Karatsuba exam questions, memorize the exact constant pairs: **Karatsuba = 3 mults ($O(n^{1.585})$)**; **Strassen = 7 mults + 18 adds/subs ($O(n^{2.807})$)**.

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM FastPower(x, n)
    // Time: Theta(log n), Auxiliary Stack Space: O(log n)
    if n == 0 then
        return 1
    half <- FastPower(x, floor(n / 2))
    if n mod 2 == 0 then
        return half * half
    else
        return half * half * x

ALGORITHM FindMinMaxDC(A, low, high)
    // Tournament Divide & Conquer -> ceil(3n/2) - 2 comparisons
    if low == high then
        return (A[low], A[low])
    if high == low + 1 then
        if A[low] < A[high] then
            return (A[low], A[high])
        return (A[high], A[low])
    mid <- low + floor((high - low) / 2)
    (minL, maxL) <- FindMinMaxDC(A, low, mid)
    (minR, maxR) <- FindMinMaxDC(A, mid + 1, high)
    return (min(minL, minR), max(maxL, maxR))

ALGORITHM MergeAndCount(A, temp, left, mid, right)
    // Inversion Count via Modified Merge Sort -> Theta(n log n)
    i <- left; j <- mid + 1; k <- left; inv <- 0
    while i <= mid and j <= right do
        if A[i] <= A[j] then
            temp[k] <- A[i]; i <- i + 1
        else
            temp[k] <- A[j]; j <- j + 1
            inv <- inv + (mid - i + 1)
        k <- k + 1
    copy remaining elements from left/right halves into A
    return inv
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation (Min-Max Tournament, Fast Power & Inversion Count)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int min_val;
    int max_val;
} MinMax;

/* Fast modular / integer exponentiation: Theta(log n) */
long long fast_power(long long base, long long exp) {
    if (exp == 0) return 1;
    long long half = fast_power(base, exp / 2);
    if (exp % 2 == 0) return half * half;
    return half * half * base;
}

/* Divide & Conquer Min-Max Tournament: at most ceil(3n/2) - 2 comparisons */
MinMax find_min_max(const int arr[], int low, int high) {
    MinMax res;
    if (low == high) {
        res.min_val = arr[low];
        res.max_val = arr[low];
        return res;
    }
    if (high == low + 1) {
        if (arr[low] < arr[high]) {
            res.min_val = arr[low];
            res.max_val = arr[high];
        } else {
            res.min_val = arr[high];
            res.max_val = arr[low];
        }
        return res;
    }
    int mid = low + (high - low) / 2;
    MinMax left = find_min_max(arr, low, mid);
    MinMax right = find_min_max(arr, mid + 1, high);
    res.min_val = (left.min_val < right.min_val) ? left.min_val : right.min_val;
    res.max_val = (left.max_val > right.max_val) ? left.max_val : right.max_val;
    return res;
}

/* Modified Merge Sort for Inversion Count (long long avoids 32-bit overflow) */
long long merge_and_count(int arr[], int temp[], int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    long long inv_count = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
            inv_count += (mid - i + 1);
        }
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (i = left; i <= right; i++) arr[i] = temp[i];

    return inv_count;
}

long long count_inversions(int arr[], int temp[], int left, int right) {
    long long inv_count = 0;
    if (left < right) {
        int mid = left + (right - left) / 2;
        inv_count += count_inversions(arr, temp, left, mid);
        inv_count += count_inversions(arr, temp, mid + 1, right);
        inv_count += merge_and_count(arr, temp, left, mid, right);
    }
    return inv_count;
}

int main(void) {
    int gate2026[] = {10, 7, 8, 19, 41, 35, 25, 31};
    int n = 8;
    MinMax mm = find_min_max(gate2026, 0, n - 1);
    printf("Min = %d, Max = %d\\n", mm.min_val, mm.max_val);

    int temp[8];
    printf("Inversion Count = %lld\\n", count_inversions(gate2026, temp, 0, n - 1));
    printf("2^20 = %lld\\n", fast_power(2, 20));
    return 0;
}
\`\`\`

---

### Python Implementation

\`\`\`python
def fast_power(base: int, exp: int) -> int:
    """Binary exponentiation: Theta(log exp) multiplications."""
    if exp == 0:
        return 1
    half = fast_power(base, exp // 2)
    return half * half if exp % 2 == 0 else half * half * base


def find_min_max(arr: list[int], low: int, high: int) -> tuple[int, int]:
    """D&C Tournament Min-Max using at most ceil(3n/2) - 2 comparisons."""
    if low == high:
        return arr[low], arr[low]
    if high == low + 1:
        return (arr[low], arr[high]) if arr[low] < arr[high] else (arr[high], arr[low])

    mid = low + (high - low) // 2
    min_l, max_l = find_min_max(arr, low, mid)
    min_r, max_r = find_min_max(arr, mid + 1, high)
    return min(min_l, min_r), max(max_l, max_r)


def merge_sort_analysis(arr: list[int]) -> tuple[list[int], int, int]:
    """
    Returns (sorted_arr, inversion_count, void_merge_count).
    Demonstrates GATE CSE 2026 Set 2 void merges where max(L) <= min(R).
    """
    if len(arr) <= 1:
        return arr[:], 0, 0

    mid = len(arr) // 2
    left, inv_l, void_l = merge_sort_analysis(arr[:mid])
    right, inv_r, void_r = merge_sort_analysis(arr[mid:])

    is_void = 1 if left[-1] <= right[0] else 0
    merged: list[int] = []
    i = j = split_inv = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            split_inv += len(left) - i
            j += 1

    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged, inv_l + inv_r + split_inv, void_l + void_r + is_void


if __name__ == "__main__":
    gate_2026 = [10, 7, 8, 19, 41, 35, 25, 31]
    print("Min/Max:", find_min_max(gate_2026, 0, len(gate_2026) - 1))
    sorted_a, inversions, void_merges = merge_sort_analysis(gate_2026)
    print(f"Sorted: {sorted_a}, Inversions: {inversions}, Void Merges (GATE 2026): {void_merges}")
    print("fast_power(2, 20):", fast_power(2, 20))
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Divide and Conquer PYQs](https://practicepaper.in/gate-cse/divide-and-conquer)** — Topic-wise solved GATE PYQs on Merge Sort, Binary Search, Min-Max, Selection, and Strassen's algorithm.
- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete GATE CS algorithm topic index and practice sets.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community discussions, adversary lower-bound proofs, and edge-case walkthroughs.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "dc-gate-2003-ins-bs",
      question:
        "If linear search in Insertion Sort is replaced by binary search to find the insertion position in the sorted prefix, the worst-case running time will:",
      options: [
        "Remain Θ(n²)",
        "Become Θ(n (log n)²)",
        "Become Θ(n log n)",
        "Become Θ(n)",
      ],
      correctAnswer: 0,
      explanation:
        "Binary search reduces comparisons to O(n log n), but shifting array elements right in the worst case still takes Θ(n²) time, so total worst-case running time remains Θ(n²).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2003",
      topicTag: "Divide & Conquer Traps",
    },
    {
      id: "dc-ugcnet-match",
      question:
        "Match List-I with List-II:\nA. Merge Sort   B. Binary Search   C. Quick Sort (Worst Case)   D. Search in unsorted array\nList-II: I. n²   II. n log n   III. n   IV. log n",
      options: [
        "A-I, B-IV, C-II, D-III",
        "A-I, B-II, C-III, D-IV",
        "A-II, B-I, C-III, D-IV",
        "A-II, B-IV, C-I, D-III",
      ],
      correctAnswer: 3,
      explanation:
        "Merge Sort = O(n log n) [II], Binary Search = O(log n) [IV], Quick Sort worst case = O(n²) [I], and unsorted array linear search = O(n) [III].",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Time Complexity",
    },
    {
      id: "dc-gate-2021-minmax",
      question:
        "Let P be an array containing n integers. Let t be the lowest upper bound on the number of element comparisons required to find the minimum and maximum values in an arbitrary array of n elements. Which one is correct?",
      options: [
        "t > 2n - 2",
        "t > 3⌈n/2⌉ and t ≤ 2n - 2",
        "t > n and t ≤ 3⌈n/2⌉",
        "t > ⌈log₂ n⌉ and t ≤ n",
      ],
      correctAnswer: 2,
      explanation:
        "Tournament Divide & Conquer finds both min and max in ⌈3n/2⌉ - 2 comparisons, which is strictly greater than n (for n ≥ 5) and at most 3⌈n/2⌉.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2021 Set 1",
      topicTag: "Min-Max Tournament",
    },
    {
      id: "dc-gate-2019-medians",
      question:
        "There are n unsorted arrays A₁, A₂, ..., Aₙ (n odd), each containing n distinct elements with no common elements between any two arrays. What is the worst-case time complexity of computing the median of the medians?",
      options: ["O(n)", "O(n log n)", "O(n²)", "Ω(n² log n)"],
      correctAnswer: 2,
      explanation:
        "Deterministic Median-of-Medians (BFPRT) finds each array's median in O(n) worst-case time. Repeating for n arrays takes O(n²) plus O(n) for the final median = O(n²).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2019 Set 1",
      topicTag: "Linear Selection / BFPRT",
    },
    {
      id: "dc-gate-2026-void",
      question:
        "Merge Sort runs on A = [10, 7, 8, 19, 41, 35, 25, 31], carrying out 7 merges. A merge of sorted L and R is 'void' if the output is simply L followed by R. How many merges are void?",
      options: ["1", "2", "3", "4"],
      correctAnswer: 2,
      explanation:
        "Void merges satisfy max(L) ≤ min(R): [8]&[19], [25]&[31], and the final top-level merge [7,8,10,19]&[25,31,35,41]. Thus 3 merges are void.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2026 Set 2",
      topicTag: "Merge Sort",
    },
  ],
};
