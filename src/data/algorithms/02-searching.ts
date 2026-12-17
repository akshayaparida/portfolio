import { LearningModule } from "@/types/learning";

export const searchingAlgorithmsModule: LearningModule = {
  id: "02-searching",
  title: "5. Searching & Binary Search Variations",
  description:
    "Linear Search, Binary Search & loop invariants, Decision-Tree average/worst comparisons, Binary Search on Linked Lists trap, Ternary Search on unimodal arrays, Lower/Upper Bounds, Rotated Sorted Array & Peak Finding, pseudocode, C & Python implementations, and verified GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Searching",
    "Binary Search",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Searching & Binary Search Variations

Searching asks whether a target key exists inside a collection—and more importantly in **GATE CS** and **UGC NET**, **how many comparisons** it costs under array vs. linked-list vs. decision-tree models, plus how **Binary Search generalizes to any monotonic predicate**.

---

## 1. Linear vs. Binary vs. Ternary Search

### 1.1 Intuition: Why Binary Search Eliminates Half Every Step
- **Linear Search:** Checks $A[0], A[1], \\dots$ sequentially. Works on **unsorted arrays** and **linked lists**, taking $T(n) = T(n-1) + O(1) = \\Theta(n)$ worst case (average $\\frac{n+1}{2}$ for successful search).
- **Binary Search:** Requires a **monotonic/sorted array** with **$O(1)$ random access**. Comparing against \`mid\` discards half the search space every step:
  $$T(n) = T(n/2) + c = \\Theta(\\log_2 n)$$
  For $n = 1{,}000{,}000$, Linear Search makes up to **$1{,}000{,}000$ checks**, whereas Binary Search needs at most **$\\lfloor \\log_2(1{,}000{,}000) \\rfloor + 1 = 20$ checks**!

\`\`\`text
Step 0 (Size n):   [----------------------- n -----------------------]
Step 1 (Size n/2): [----------- Discarded -----------][----- n/2 -----]
Step 2 (Size n/4):                                    [ n/4 ][ Discard ]
...
Final step k:      [ 1 ] -> Found or Not Found!   (<= floor(log2 n) + 1 checks)
\`\`\`

### 1.2 Master Searching Comparison Table

| Algorithm | Prerequisite | Data Structure | Recurrence | Worst Comparisons | Best / Worst Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Linear Search** | None | Array or Linked List | $T(n-1)+1$ | $n$ | $O(1)$ / $\\Theta(n)$ | $O(1)$ |
| **Binary Search (Iter)** | Sorted / Monotonic | Array ($O(1)$ access) | $T(n/2)+c$ | $\\lfloor \\log_2 n \\rfloor + 1$ | $O(1)$ / $\\Theta(\\log n)$ | **$O(1)$** |
| **Binary Search (Rec)** | Sorted / Monotonic | Array ($O(1)$ access) | $T(n/2)+c$ | $\\lfloor \\log_2 n \\rfloor + 1$ | $O(1)$ / $\\Theta(\\log n)$ | $O(\\log n)$ stack |
| **Sorted Linked List Binary Search** | Sorted | Singly Linked List | $T(n/2)+\\Theta(n)$ | $\\Theta(\\log n)$ comps, **$\\Theta(n)$ traversal** | $O(n)$ / **$\\Theta(n)$** | $O(1)$ |
| **Ternary Search** | Sorted or Unimodal | Array | $T(n/3)+2$ | $2\\log_3 n \\approx 1.26\\log_2 n$ | $O(1)$ / $\\Theta(\\log_3 n)$ | $O(1)$ |

> [!WARNING]
> **Two Classic Exam Traps:**
> 1. **Overflow Bug:** Never write \`mid = (low + high) / 2\` — when \`low + high > INT_MAX\` ($2^{31}-1$), signed overflow wraps \`mid\` negative! Always write **\`mid = low + (high - low) / 2\`**.
> 2. **Sorted Linked List Trap:** Finding the midpoint of a singly linked list of length $k$ takes $\\Theta(k)$ pointer hops, turning the recurrence into $T(n) = T(n/2) + \\Theta(n) = \\Theta(n)$ (by Master Theorem Case 3)! So binary search does **not** beat linear search on a standard linked list unless skip pointers (Skip List) are added.

---

### Immediate Real PYQs — Binary Search Foundations & Recurrence

#### PYQ 1 — GATE CSE 1994
> The recurrence relation that arises in relation to the complexity of the binary search algorithm is:
> - (A) $T(n) = 2T(n/2) + c$, where $c$ is a constant
> - (B) $T(n) = T(n/2) + c$, where $c$ is a constant
> - (C) $T(n) = T(n/2) + \\log n$
> - (D) $T(n) = T(n/2) + n$

> [!ANSWER]
> **Answer:** **(B) $T(n) = T(n/2) + c$**
>
> **Reasoning:** At each step, Binary Search performs $O(1)$ work ($c$) to inspect the midpoint and recurses on only **1 half** of size $n/2$ (unlike Merge Sort's $2T(n/2) + n$).

#### PYQ 2 — GATE CSE 2021 (Set 2)
> What is the worst-case number of arithmetic operations performed by recursive binary search on a sorted array of size $n$?
> - (A) $\\Theta(\\sqrt{n})$
> - (B) $\\Theta(\\log_2(n))$
> - (C) $\\Theta(n^2)$
> - (D) $\\Theta(n)$

> [!ANSWER]
> **Answer:** **(B) $\\Theta(\\log_2(n))$**
>
> **Reasoning:** Each recursive frame computes \`mid = low + (high - low) / 2\` ($O(1)$ arithmetic operations) and halves the search interval, giving $T(n) = T(n/2) + O(1) = \\Theta(\\log_2 n)$ by Master Theorem Case 2.

---

## 2. Exact Comparison Counts (Decision Tree Analysis)

To compute exact **worst-case** and **average-case** comparisons in Binary Search on $n$ elements, model the algorithm as a **Binary Search Tree / Decision Tree** where:
- Level $1$ (root = middle element): $1$ node checked in **$1$ comparison**
- Level $2$: up to $2$ nodes checked in **$2$ comparisons**
- Level $k$: up to $2^{k-1}$ nodes checked in **$k$ comparisons**

1. **Worst-Case Maximum Comparisons:** $\\lfloor \\log_2 n \\rfloor + 1 = \\lceil \\log_2(n + 1) \\rceil$ (e.g., for $n = 1000$, $\\lfloor \\log_2 1000 \\rfloor + 1 = 9 + 1 = \\mathbf{10}$).
2. **Average Successful Comparisons ($n$ equally likely targets):** Sum \`(level * nodes at level)\` across levels $1, 2, \\dots$ and divide by $n$!

---

### Immediate Real PYQs — Decision Tree & BST Search Comparisons

#### PYQ 3 — ISRO CS 2014 (Classic GATE / NET Pattern)
> Suppose there are $11$ items in sorted order in an array. How many searches (comparisons) are required **on average**, if binary search is employed and all searches are **successful**?
> - (A) $3.00$
> - (B) $3.46$
> - (C) $2.81$
> - (D) $3.33$

> [!ANSWER]
> **Answer:** **(A) $3.00$**
>
> **Reasoning:** Build the 11-node binary search comparison tree level by level:
> - Level 1 ($1$ item): $1 \\times 1 = 1$
> - Level 2 ($2$ items): $2 \\times 2 = 4$
> - Level 3 ($4$ items): $3 \\times 4 = 12$
> - Level 4 (remaining $11 - 7 = 4$ items): $4 \\times 4 = 16$
> - **Total** $= 1 + 4 + 12 + 16 = 33 \\implies \\text{Average} = \\frac{33}{11} = \\mathbf{3.00}$.

#### PYQ 4 — GATE CSE 2022 (NAT)
> Suppose a **binary search tree** with $1000$ distinct elements is also a **complete binary tree**. The tree is stored using the array representation of binary heap trees (0-indexed). What is the index storing the **3rd largest element** of the tree?

> [!ANSWER]
> **Answer:** **509**
>
> **Reasoning (0-Indexed Complete Binary Tree + BST Order):**
> - A complete binary tree of height $9$ fills levels $0 \\dots 8$ completely with $2^9 - 1 = 511$ nodes at indices **$0 \\dots 510$**.
> - The remaining $1000 - 511 = 489$ nodes occupy level $9$ at indices **$511 \\dots 999$**.
> - Node $999$ has parent $\\lfloor (999 - 1)/2 \\rfloor = 499$, meaning nodes **$500 \\dots 510$** on level $8$ have **no children** (they are leaves at the far right of level 8).
> - Look at the rightmost subtree rooted at index $254$ (whose left child is $2(254)+1 = 509$ and right child is $2(254)+2 = 510$):
>   Since both $509$ and $510$ are leaves, reverse in-order visits: **largest = $510$**, **2nd largest = $254$**, **3rd largest = $509$**!

> [!BLOG]
> **Blog Deep-Dive — Binary vs. Ternary Search & Why 1-Comparison Loops Win**
>
> A natural follow-up question in interviews and exams: *"If dividing by 3 shrinks the array faster ($\\log_3 n < \\log_2 n$), why doesn't Ternary Search beat Binary Search on sorted arrays?"*
> - Check exact comparison counts per iteration:
>   - **Binary Search:** Performs **$1$ (three-way) or $\\approx 1$–$2$ key checks** to cut size to $n/2$: worst cost $\\approx \\log_2 n$.
>   - **Ternary Search:** Must evaluate **both** $\\text{mid}_1$ and $\\text{mid}_2$ on every step ($2$ comparisons) to cut size to $n/3$: worst cost $\\approx 2 \\log_3 n = \\frac{2}{\\log_2 3} \\log_2 n \\approx \\mathbf{1.262 \\log_2 n}$!
> - Ternary search actually does **26% more comparisons** on a sorted array! Its real superpower is finding the minimum/maximum of a **unimodal function** (where slopes have no binary comparison unless you probe two points or check derivatives).

---

## 3. High-Yield Binary Search Variations

\`\`\`text
Target = 4 in Sorted Array: [1, 2, 4, 4, 4, 7, 9]
                             0  1  2  3  4  5  6

1. Lower Bound (>= 4):       index 2   (first element >= 4)
2. Upper Bound (> 4):        index 5   (first element > 4, i.e., value 7)
3. First Occurrence (= 4):   index 2   (= lower_bound if present)
4. Last Occurrence (= 4):    index 4   (= upper_bound - 1 if present)
5. Frequency Count:          upper_bound - lower_bound = 5 - 2 = 3!
\`\`\`

1. **Lower & Upper Bound Invariant:** Maintain half-open interval \`[low, high)\` starting at \`low = 0, high = n\`. While \`low < high\`:
   - \`lower_bound\`: if \`arr[mid] >= target\` then \`high = mid\` else \`low = mid + 1\`.
   - \`upper_bound\`: if \`arr[mid] > target\` then \`high = mid\` else \`low = mid + 1\`.
   At termination, \`low == high\` is the exact insertion boundary!
2. **Search in a Rotated Sorted Array ($O(\\log n)$):**
   In any rotated array like \`[4, 5, 6, 7, 0, 1, 2]\`, splitting at \`mid\` guarantees **at least one half is strictly sorted**:
   - If \`arr[low] <= arr[mid]\`: left half \`[low..mid]\` is sorted — check if \`target\` lies in \`[arr[low], arr[mid])\`.
   - Otherwise: right half \`[mid..high]\` is sorted — check if \`target\` lies in \`(arr[mid], arr[high]]\`.
3. **Peak Element Finding ($O(\\log n)$ on Unsorted Array):**
   If \`arr[mid] < arr[mid + 1]\`, we sit on a rising slope so a peak is **guaranteed** in \`[mid + 1, high]\`; else a peak exists in \`[low, mid]\`.
4. **Binary Search on Answer Space:**
   Whenever a decision predicate \`canFinish(capacity)\` switches monotonically from \`false ... false, true ... true\`, binary search over \`[minAns, maxAns]\` finds the minimum feasible answer in $O(\\log(\\text{Range}) \\cdot \\text{verifyCost})$.

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM BinarySearch(A, n, target)
    // Time: Theta(log n), Space: O(1)
    low <- 0; high <- n - 1
    while low <= high do
        mid <- low + floor((high - low) / 2)
        if A[mid] == target then
            return mid
        else if A[mid] < target then
            low <- mid + 1
        else
            high <- mid - 1
    return -1

ALGORITHM LowerBound(A, n, target)
    // First index i in [0..n] such that A[i] >= target
    low <- 0; high <- n
    while low < high do
        mid <- low + floor((high - low) / 2)
        if A[mid] >= target then
            high <- mid
        else
            low <- mid + 1
    return low

ALGORITHM SearchRotated(A, n, target)
    // At least one half around mid is guaranteed sorted
    low <- 0; high <- n - 1
    while low <= high do
        mid <- low + floor((high - low) / 2)
        if A[mid] == target then
            return mid
        if A[low] <= A[mid] then
            if A[low] <= target and target < A[mid] then
                high <- mid - 1
            else
                low <- mid + 1
        else
            if A[mid] < target and target <= A[high] then
                low <- mid + 1
            else
                high <- mid - 1
    return -1
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation

\`\`\`c
#include <stdio.h>

/* Classic Binary Search: Theta(log n) time, O(1) space */
int binary_search(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2; /* overflow-safe */
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

/* Lower Bound (first index with arr[idx] >= target): Theta(log n) */
int lower_bound(const int arr[], int n, int target) {
    int low = 0, high = n;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] >= target) high = mid;
        else low = mid + 1;
    }
    return low;
}

/* Upper Bound (first index with arr[idx] > target): Theta(log n) */
int upper_bound(const int arr[], int n, int target) {
    int low = 0, high = n;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] > target) high = mid;
        else low = mid + 1;
    }
    return low;
}

/* Search in Rotated Sorted Array (distinct elements): Theta(log n) */
int search_rotated(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;

        if (arr[low] <= arr[mid]) {
            if (target >= arr[low] && target < arr[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (target > arr[mid] && target <= arr[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}

/* Find a Peak Element index where arr[i] >= neighbors: O(log n) */
int find_peak(const int arr[], int n) {
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] > arr[mid + 1]) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int sorted[] = {1, 2, 4, 4, 4, 7, 9};
    int lb = lower_bound(sorted, 7, 4);
    int ub = upper_bound(sorted, 7, 4);
    printf("First 4 at %d, Count of 4 = %d\\n", lb, ub - lb);

    int rotated[] = {4, 5, 6, 7, 0, 1, 2};
    printf("Target 0 in rotated array at index %d\\n", search_rotated(rotated, 7, 0));

    int mountain[] = {1, 3, 8, 12, 4, 2};
    printf("Peak index = %d (value = %d)\\n", find_peak(mountain, 6), mountain[find_peak(mountain, 6)]);
    return 0;
}
\`\`\`

---

### Python Implementation

\`\`\`python
import bisect


def binary_search(arr: list[int], target: int) -> int:
    """Iterative Binary Search: Theta(log n) time, O(1) space."""
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1


def search_rotated(nums: list[int], target: int) -> int:
    """Search target in rotated sorted array of distinct elements in O(log n)."""
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1


def find_peak_element(nums: list[int]) -> int:
    """Find a peak element index (slope-based monotonic invariant) in O(log n)."""
    low, high = 0, len(nums) - 1
    while low < high:
        mid = low + (high - low) // 2
        if nums[mid] > nums[mid + 1]:
            high = mid
        else:
            low = mid + 1
    return low


if __name__ == "__main__":
    sorted_arr = [1, 2, 4, 4, 4, 7, 9]
    first_4 = bisect.bisect_left(sorted_arr, 4)
    after_4 = bisect.bisect_right(sorted_arr, 4)
    print(f"Lower bound of 4 = {first_4}, Frequency = {after_4 - first_4}")
    print("Search rotated 0:", search_rotated([4, 5, 6, 7, 0, 1, 2], 0))
    print("Peak element idx:", find_peak_element([1, 3, 8, 12, 4, 2]))
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete topic-wise GATE CSE algorithms index and PYQs.
- **[PracticePaper.in — Divide & Conquer (incl. Binary Search PYQs)](https://practicepaper.in/gate-cse/divide-and-conquer)** — Solved GATE PYQs on binary search and halving algorithms.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community proofs for comparison counts and complete BST index problems.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "search-gate-1994-rec",
      question:
        "The recurrence relation that arises in relation to the complexity of the binary search algorithm is:",
      options: [
        "T(n) = 2T(n/2) + c",
        "T(n) = T(n/2) + c",
        "T(n) = T(n/2) + log n",
        "T(n) = T(n/2) + n",
      ],
      correctAnswer: 1,
      explanation:
        "Binary search does O(1) comparison work at mid and recurses on just one half of size n/2, giving T(n) = T(n/2) + c.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 1994",
      topicTag: "Binary Search Recurrence",
    },
    {
      id: "search-gate-2021-ops",
      question:
        "What is the worst-case number of arithmetic operations performed by recursive binary search on a sorted array of size n?",
      options: ["Θ(√n)", "Θ(log₂ n)", "Θ(n²)", "Θ(n)"],
      correctAnswer: 1,
      explanation:
        "Recursive binary search executes at most floor(log₂ n) + 1 recursive calls, each doing constant arithmetic work, so worst-case arithmetic operations = Θ(log₂ n).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2021 Set 2",
      topicTag: "Binary Search",
    },
    {
      id: "search-isro-2014-avg",
      question:
        "Suppose there are 11 items in sorted order in an array. How many comparisons are required on average if binary search is employed and all searches are successful?",
      options: ["3.00", "3.46", "2.81", "3.33"],
      correctAnswer: 0,
      explanation:
        "In the 11-node binary search comparison tree: 1(1) + 2(2) + 3(4) + 4(4) = 33 total comparisons across 11 keys, giving average = 33 / 11 = 3.00.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "ISRO CS 2014 / NET Pattern",
      topicTag: "Decision Tree Average",
    },
    {
      id: "search-gate-2022-bst-heap",
      question:
        "Suppose a binary search tree with 1000 distinct elements is also a complete binary tree stored using 0-indexed binary heap array representation. What index stores the 3rd largest element?",
      options: ["254", "508", "509", "510"],
      correctAnswer: 2,
      explanation:
        "Levels 0..8 fill indices 0..510; indices 511..999 sit on level 9 whose rightmost parent is 499. Thus 500..510 are leaves. Rightmost subtree is (254 with children 509, 510): largest is 510, 2nd largest is 254, 3rd largest is 509.",
      difficulty: "hard",
      type: "MCQ",
      gateYear: "GATE CSE 2022 NAT",
      topicTag: "Complete BST Search",
    },
  ],
};
