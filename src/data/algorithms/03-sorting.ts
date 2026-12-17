import { LearningModule } from "@/types/learning";

export const sortingAlgorithmsModule: LearningModule = {
  id: "03-sorting",
  title: "4. Sorting Algorithms & Lower Bounds",
  description:
    "Comparison sorts (Insertion, Selection, Bubble, Merge, Quick, Heap), Stability & In-Place properties, Decision Tree Ω(n log n) lower bound, Lomuto vs Hoare partitioning, Non-comparison sorts (Counting, Radix, Bucket), pseudocode, C & Python implementations, and real GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Sorting",
    "Lower Bounds",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Sorting Algorithms, Lower Bounds & Stability

Sorting is one of the highest-yield topics in **both GATE CS** and **UGC NET Paper II**. Exams repeatedly test **worst-case vs. average-case bounds**, **comparison vs. swap counts**, **stability**, **QuickSort partition mechanics**, the **$\\Omega(n \\log n)$ decision-tree lower bound**, and **linear-time integer sorting (Counting & Radix)**.

---

## 1. Key Classification: Stability, In-Place & Adaptiveness

### 1.1 Stability (Preserving Duplicate Key Order)
A sorting algorithm is **stable** if two records with **equal keys** keep the exact same relative order in the output that they had in the input:

\`\`\`text
Input:  [("Alice", 2), ("Bob", 1), ("Charlie", 2), ("David", 1)]
Sort stably by number:
Output: [("Bob", 1), ("David", 1), ("Alice", 2), ("Charlie", 2)]
        Bob stays before David; Alice stays before Charlie.
\`\`\`

- **Why stability matters:** Radix Sort relies directly on stability in its digit-by-digit inner Counting Sort! Database multi-column \`ORDER BY dept, salary\` also depends on stable sorting.
- **Stable Comparison Sorts:** Bubble Sort, Insertion Sort, Merge Sort (using \`L[i] <= R[j]\`), TimSort.
- **Unstable Sorts:** Selection Sort (long-distance swap skips equal keys), Quick Sort, Heap Sort, Shell Sort.

### 1.2 In-Place & Adaptive Behavior
- **In-Place:** Uses $O(1)$ extra heap arrays beyond input (recursive stack space $O(\\log n)$ is generally counted as in-place in GATE/UGC NET). *Merge Sort ($O(n)$ aux) and Counting/Radix ($O(n+k)$) are NOT in-place.*
- **Adaptive:** Runs faster on partially sorted inputs (e.g., **Insertion Sort** takes $O(n + I)$ where $I$ is the number of inversions $\\implies O(n)$ when sorted!). **Selection Sort** and **Merge Sort** are *non-adaptive* (Selection always executes $\\frac{n(n-1)}{2}$ comparisons).

---

## 2. Master Complexity & Property Table

| Algorithm | Best Time | Average Time | Worst Time | Aux Space | Worst Swaps | Stable? | In-Place? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort (flag)** | $\\Theta(n)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ | $\\Theta(n^2)$ | **Yes** | Yes |
| **Insertion Sort** | $\\Theta(n)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ | $\\Theta(n^2)$ | **Yes** | Yes |
| **Selection Sort** | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ | **$\\Theta(n)$** | **No** | Yes |
| **Merge Sort** | $\\Theta(n \\log n)$ | $\\Theta(n \\log n)$ | $\\Theta(n \\log n)$ | $O(n)$ | — | **Yes** | No |
| **Quick Sort** | $\\Theta(n \\log n)$ | $\\Theta(n \\log n)$ | $\\Theta(n^2)$ | $O(\\log n)$–$O(n)$ stack | $\\Theta(n^2)$ | **No** | Yes |
| **Heap Sort** | $\\Theta(n \\log n)$ | $\\Theta(n \\log n)$ | $\\Theta(n \\log n)$ | $O(1)$ | $O(n \\log n)$ | **No** | Yes |
| **Counting Sort** | $\\Theta(n+k)$ | $\\Theta(n+k)$ | $\\Theta(n+k)$ | $O(n+k)$ | — | **Yes** | No |
| **Radix Sort** | $\\Theta(d(n+k))$ | $\\Theta(d(n+k))$ | $\\Theta(d(n+k))$ | $O(n+k)$ | — | **Yes** | No |

> [!TIP]
> **Bubble Sort Optimization Guide:** Standard Bubble Sort makes $\\frac{n(n-1)}{2}$ comparisons unconditionally, while adding a \`swapped\` boolean stops early in $\\Theta(n)$ on sorted arrays. See the [Scaler Topics: Bubble Sort in C Guide](https://www.scaler.com/topics/c-bubble-sort/) for pass-by-pass C memory traces.

---

### Immediate Real PYQs — Stability & Fundamental Comparisons

#### PYQ 1 — GATE CSE 2009 / 2013
> What is the number of **swaps** required to sort $n$ elements using Selection Sort in the worst case?
> - (A) $\\Theta(n)$
> - (B) $\\Theta(n \\log n)$
> - (C) $\\Theta(n^2)$
> - (D) $\\Theta(n^2 \\log n)$

> [!ANSWER]
> **Answer:** **(A) $\\Theta(n)$**
>
> **Reasoning:**
> - Each of the $n - 1$ outer passes scans the unsorted suffix to find the minimum index and performs **at most 1 swap** at the end of the pass.
> - Comparisons are $\\Theta(n^2)$, **but data writes/swaps are strictly $O(n)$ ($\le n - 1$)** — making Selection Sort useful when writes to flash/EEPROM memory are expensive!

#### PYQ 2 — UGC NET CS (Aug 2024, Paper II)
> Select the sorting algorithms that are **stable**:
> - A. Quick Sort
> - B. Bubble Sort
> - C. Insertion Sort
> - D. Merge Sort
> - E. Shell Sort
> - Which subset is correct?
>   - (A) A, B, C and E only
>   - (B) A, D and E only
>   - (C) B, C and D only
>   - (D) B and E only

> [!ANSWER]
> **Answer:** **(C) B, C and D only (Bubble Sort, Insertion Sort, Merge Sort)**
>
> **Reasoning:**
> - Bubble Sort swaps only adjacent elements on strict inequality ($A[j] > A[j+1]$), Insertion Sort shifts on strict inequality ($A[j] > key$), and Merge Sort picks left-first on ties ($L[i] \\le R[j]$) — all three preserve duplicate order.
> - Quick Sort (non-adjacent pivot partition swaps) and Shell Sort ($h$-gapped jumps) both break equal-key relative order.

---

## 3. Comparison Lower Bound (Decision Tree Proof)

> [!IMPORTANT]
> **Why can NO comparison-based sort beat $\\Omega(n \\log n)$?**
> - Any deterministic comparison sort on $n$ distinct elements can be drawn as a **binary Decision Tree** where every internal node checks $A[i] \\le A[j]$ and every leaf outputs one valid permutation.
> - Since there are **$n!$ distinct permutations**, a binary decision tree of worst-case height $h$ must satisfy:
>   $$2^h \\ge n! \\implies h \\ge \\log_2(n!)$$
> - By Stirling's approximation ($\\ln n! \\approx n \\ln n - n$):
>   $$h \\ge \\sum_{i=1}^n \\log_2 i \\ge \\frac{n}{2}\\log_2\\left(\\frac{n}{2}\\right) = \\Omega(n \\log n)$$
> - **Crucial corollary:** Linear-time sorts (**Counting**, **Radix**, **Bucket**) break $\\Omega(n \\log n)$ ONLY because they inspect key values/digits directly rather than comparing pairs!

### Immediate Real PYQ — Decision Tree Height

#### PYQ 3 — UGC NET CS (Paper II)
> Any decision tree that sorts $n$ elements has height:
> - (A) $\\Omega(n)$
> - (B) $\\Omega(\\log n)$
> - (C) $\\Omega(n \\log n)$
> - (D) $\\Omega(n^2)$

> [!ANSWER]
> **Answer:** **(C) $\\Omega(n \\log n)$**
>
> **Reasoning:** At least $n!$ leaves are required in a binary decision tree of branching factor 2, forcing minimum height $\\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$.

---

## 4. Quick Sort Internals & Pivot Analysis (GATE Favorite)

### 4.1 Lomuto vs. Hoare Partitioning

| Feature | **Lomuto Partition** | **Hoare Partition** |
| :--- | :--- | :--- |
| **Pivot Choice** | Last element \`arr[high]\` | First \`arr[low]\` or mid element |
| **Pointer Scan** | 1 boundary \`i\`, 1 scanner \`j\` moving left-to-right | 2 pointers moving toward each other from both ends |
| **Swaps Count** | ~3x more swaps; swaps even on sorted suffixes | Fewer swaps overall (~$n/6$ on random data) |
| **Worst Case** | Already sorted, reverse sorted, or all-equal arrays $\\to O(n^2)$ | Splits $n$-equal array cleanly in half, **still $O(n^2)$ on sorted first-pivot!** |

### 4.2 Randomized vs. Median-Pivot Quick Sort
- **Deterministic first/last pivot:** Sorted/reverse-sorted input splits $(0, n-1)$ every step $\\implies T(n) = T(n-1) + \\Theta(n) = \\Theta(n^2)$.
- **Randomized Quick Sort:** Picking a random pivot achieves **$O(n \\log n)$ expected time**, yet **worst-case time remains $\\Theta(n^2)$** (the random coin *could* still pick min/max at every step!).
- **Exact Median Pivot (using $O(n)$ BFPRT):** Always splits $(n/2, n/2)$ $\\implies T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\log n)$ **worst-case!**

---

### Immediate Real PYQs — Quick Sort

#### PYQ 4 — GATE CSE 2014 (Set 1)
> Let $P$ be a QuickSort program to sort numbers in ascending order using the **first element as the pivot**. Let $t_1$ and $t_2$ be the number of comparisons made by $P$ for the inputs \`{1, 2, 3, 4, 5}\` and \`{4, 1, 5, 3, 2}\` respectively. Which one of the following holds?
> - (A) $t_1 = 5$
> - (B) $t_1 < t_2$
> - (C) $t_1 > t_2$
> - (D) $t_1 = t_2$

> [!ANSWER]
> **Answer:** **(C) $t_1 > t_2$**
>
> **Reasoning:**
> - With the first element as pivot on already-sorted \`{1, 2, 3, 4, 5}\`, every partition puts $0$ elements left and $k - 1$ right, hitting maximum comparisons: $4 + 3 + 2 + 1 = 10 = t_1$.
> - On \`{4, 1, 5, 3, 2}\`, pivot \`4\` splits into \`{1, 3, 2}\` and \`{5}\`, producing a much shallower tree with fewer comparisons ($t_2 < 10$). Hence $t_1 > t_2$.

#### PYQ 5 — GATE CSE 2001
> Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the **worst-case** complexity of sorting $n$ numbers using randomized quicksort?
> - (A) $O(n)$
> - (B) $O(n \\log n)$
> - (C) $O(n^2)$
> - (D) $O(n!)$

> [!ANSWER]
> **Answer:** **(C) $O(n^2)$**
>
> **Reasoning:** Randomization guarantees $O(n \\log n)$ **expected** runtime independent of input distribution, but in the worst case the RNG could still select an extreme element (min or max) on every call, yielding $O(n^2)$.

#### PYQ 6 — GATE CSE 2006
> Suppose we have an $O(n)$ time algorithm that finds the median of an unsorted array. Now consider a QuickSort implementation where we first find the median using the above algorithm, and then use the median as the pivot. What will be the **worst-case** time complexity of this modified QuickSort?
> - (A) $O(n)$
> - (B) $O(n \\log^2 n)$
> - (C) $O(n^2)$
> - (D) $O(n \\log n)$

> [!ANSWER]
> **Answer:** **(D) $O(n \\log n)$**
>
> **Reasoning:** Finding the exact median costs $O(n)$ and guarantees a $50\\%-50\\%$ split every call. The recurrence becomes $T(n) = 2T(n/2) + O(n) = \\Theta(n \\log n)$ in the worst case.

#### PYQ 7 — GATE CSE 2019 (NAT)
> An array of $25$ distinct elements is to be sorted using quicksort. Assume that the pivot element is chosen uniformly at random. The probability that the pivot element gets placed in the **worst possible location** in the first round of partitioning (rounded off to 2 decimal places) is \\_\\_\\_\\_\\_\\_.

> [!ANSWER]
> **Answer:** **0.08** ($\\frac{2}{25}$)
>
> **Reasoning:** In the first partitioning round over $25$ distinct values, the worst-case imbalance ($0$ and $24$ elements) happens iff the chosen pivot is either the **minimum** or the **maximum** ($2$ out of $25$ choices). Thus probability $= 2/25 = 0.08$.

> [!BLOG]
> **Blog Deep-Dive — QuickSort vs. HeapSort vs. Introsort in Production & Exams**
>
> Why do \`qsort\` / \`std::sort\` prefer QuickSort in RAM when Merge Sort and Heap Sort already guarantee $\\Theta(n \\log n)$ worst case?
> - **Cache Locality & Zero Extra RAM:** Heap Sort jumps across indices \`i -> 2i+1 -> 4i+3\` (terrible CPU cache misses!), while Merge Sort allocates $O(n)$ temporary memory.
> - **Introsort Solution:** C++ \`std::sort\` starts with Median-of-Three QuickSort and switches to **Heap Sort** only if recursion depth exceeds $2\\lfloor \\log_2 n \\rfloor$, getting QuickSort's cache speed AND $\\Theta(n \\log n)$ worst-case safety!
> - **Exam Tip:** Remember **Insertion Sort** beats both QuickSort and MergeSort for small subarrays ($n < 16$) or nearly sorted data because its low inner-loop overhead yields $O(n + I)$ steps!

---

## 5. Linear-Time Non-Comparison Sorts ($O(n + k)$)

1. **Counting Sort:** Counts frequencies in an auxiliary array of size $k$ (range of keys), builds prefix sums, and scans the input **right-to-left (in reverse)** to place duplicates in their original order (**preserving stability**!).
   - Time: $\\Theta(n + k)$, Space: $\\Theta(n + k)$. Great when $k = O(n)$; fails if $k = n^2$ or $2^n$.
2. **Radix Sort:** Sorts $d$-digit integers from **Least Significant Digit (LSD) to Most Significant Digit (MSD)** using a **stable** subroutine (Counting Sort) on each digit in base $k$.
   - Total time: **$\\Theta(d(n + k))$**! For $n$ numbers up to $n^3$ in base $n$, $d = 3$ and $k = n \\implies \\Theta(3(n + n)) = \\Theta(n)$ linear time!

### Immediate Real PYQ — Radix Sort

#### PYQ 8 — UGC NET CS (Paper II)
> If there are $n$ integers to sort, each integer has $d$ digits and each digit is in the set $\\{1, 2, \\dots, k\\}$, Radix Sort can sort the numbers in:
> - (A) $O(d \\cdot n \\cdot k)$
> - (B) $O(k^d)$
> - (C) $O((d + n)k)$
> - (D) $O(d(n + k))$

> [!ANSWER]
> **Answer:** **(D) $O(d(n + k))$**
>
> **Reasoning:** Radix Sort executes $d$ passes (one per digit from least to most significant), and each pass calls stable Counting Sort over $n$ elements with digit range $k$ taking $O(n + k)$ time $\\implies O(d(n + k))$.

> [!BLOG]
> **Blog Deep-Dive — Why Radix Sort Breaks If Its Inner Sort Is Unstable**
>
> Suppose we sort \`[21, 15, 11]\` using LSD Radix Sort (base 10):
> 1. **Pass 1 (units digit):** Order by \`1, 5, 1\` $\\to$ \`[21, 11, 15]\`. Notice \`21\` and \`11\` have equal units digit \`1\`.
> 2. **Pass 2 (tens digit):** \`11\` and \`15\` both have tens digit \`1\`. Because the tens pass MUST preserve the order decided in Pass 1 for \`11\` vs \`15\`, if the inner sort were **unstable** (e.g., QuickSort), it could scramble \`15\` ahead of \`11\`, producing \`[15, 11, 21]\` (wrong!).
> - That is why **reverse traversal** in Counting Sort (writing from \`n-1\` down to \`0\`) is non-negotiable inside Radix Sort!

---

## 6. Algorithm Pseudocode

\`\`\`text
ALGORITHM SelectionSort(A, n)
    // Theta(n^2) comparisons always; Theta(n) worst-case swaps; Unstable
    for i <- 0 to n - 2 do
        minIdx <- i
        for j <- i + 1 to n - 1 do
            if A[j] < A[minIdx] then
                minIdx <- j
        if minIdx != i then
            swap(A[i], A[minIdx])

ALGORITHM LomutoPartition(A, low, high)
    pivot <- A[high]
    i <- low - 1
    for j <- low to high - 1 do
        if A[j] <= pivot then
            i <- i + 1
            swap(A[i], A[j])
    swap(A[i + 1], A[high])
    return i + 1

ALGORITHM QuickSort(A, low, high)
    if low < high then
        p <- LomutoPartition(A, low, high)
        QuickSort(A, low, p - 1)
        QuickSort(A, p + 1, high)

ALGORITHM CountingSort(A, n, k)
    // Stable O(n + k) non-comparison sort for integers in 0..k
    count <- array of k + 1 zeros
    output <- array of size n
    for i <- 0 to n - 1 do
        count[A[i]] <- count[A[i]] + 1
    for v <- 1 to k do
        count[v] <- count[v] + count[v - 1]
    for i <- n - 1 downto 0 do        // Reverse order guarantees stability
        val <- A[i]
        output[count[val] - 1] <- val
        count[val] <- count[val] - 1
    return output
\`\`\`

---

## 7. Code Implementations (C and Python Only)

### C Implementation (Selection Sort, QuickSort & Merge Sort)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

static void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

/* Selection Sort: Theta(n^2) comparisons, at most n - 1 swaps (GATE 2009) */
void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        if (min_idx != i) {
            swap(&arr[i], &arr[min_idx]);
        }
    }
}

/* Lomuto Partition QuickSort: O(n log n) average, O(n^2) worst */
int lomuto_partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quick_sort(int arr[], int low, int high) {
    if (low < high) {
        int pi = lomuto_partition(arr, low, high);
        quick_sort(arr, low, pi - 1);
        quick_sort(arr, pi + 1, high);
    }
}

/* Stable Merge Sort: Theta(n log n) always, Theta(n) auxiliary space */
void merge(int arr[], int temp[], int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) { /* <= guarantees stability */
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
        }
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (i = left; i <= right; i++) arr[i] = temp[i];
}

void merge_sort(int arr[], int temp[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        merge_sort(arr, temp, left, mid);
        merge_sort(arr, temp, mid + 1, right);
        merge(arr, temp, left, mid, right);
    }
}

int main(void) {
    int data[] = {4, 1, 5, 3, 2};
    int n = 5;
    int temp[5];

    merge_sort(data, temp, 0, n - 1);
    printf("MergeSorted: ");
    for (int i = 0; i < n; i++) printf("%d ", data[i]);
    printf("\\n");

    int qs_data[] = {4, 1, 5, 3, 2};
    quick_sort(qs_data, 0, n - 1);
    printf("QuickSorted: ");
    for (int i = 0; i < n; i++) printf("%d ", qs_data[i]);
    printf("\\n");
    return 0;
}
\`\`\`

---

### Python Implementation (QuickSort, Stable Counting Sort & Radix Sort)

\`\`\`python
def quick_sort(arr: list[int], low: int = 0, high: int | None = None) -> list[int]:
    """In-place Lomuto QuickSort: O(n log n) average, O(n^2) worst."""
    if high is None:
        high = len(arr) - 1

    def partition(lo: int, hi: int) -> int:
        pivot = arr[hi]
        i = lo - 1
        for j in range(lo, hi):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
        return i + 1

    if low < high:
        p = partition(low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)
    return arr


def counting_sort_by_digit(arr: list[int], exp: int) -> list[int]:
    """Stable base-10 Counting Sort helper on digit (arr[i] // exp) % 10."""
    n = len(arr)
    output = [0] * n
    count = [0] * 10

    for num in arr:
        digit = (num // exp) % 10
        count[digit] += 1

    for i in range(1, 10):
        count[i] += count[i - 1]

    for num in reversed(arr):  # Reverse traversal ensures stability
        digit = (num // exp) % 10
        output[count[digit] - 1] = num
        count[digit] -= 1

    return output


def radix_sort(arr: list[int]) -> list[int]:
    """LSD Radix Sort in O(d * (n + 10)) linear time for non-negative integers."""
    if not arr:
        return []
    result = arr[:]
    max_val = max(result)
    exp = 1
    while max_val // exp > 0:
        result = counting_sort_by_digit(result, exp)
        exp *= 10
    return result


if __name__ == "__main__":
    nums = [170, 45, 75, 90, 802, 24, 2, 66]
    print("Radix Sorted:", radix_sort(nums))
    qs_nums = [4, 1, 5, 3, 2]
    print("Quick Sorted:", quick_sort(qs_nums))
\`\`\`

---

## 8. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Sorting PYQs](https://practicepaper.in/gate-cse/sorting)** — Curated topic-wise GATE CSE sorting questions with step-by-step explanations.
- **[Scaler Topics — Bubble Sort in C (Complete Guide)](https://www.scaler.com/topics/c-bubble-sort/)** — Flowcharts, pass-by-pass traces, and \`swapped\` flag optimization.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community comparison-count proofs and pivot probability threads.
`,
  subModules: [],
  resources: [
    {
      title: "PracticePaper.in: GATE CSE Sorting PYQs",
      url: "https://practicepaper.in/gate-cse/sorting",
      type: "article",
    },
    {
      title: "Scaler Topics: Bubble Sort in C (Complete Guide & Optimization)",
      url: "https://www.scaler.com/topics/c-bubble-sort/",
      type: "article",
    },
  ],
  practiceQuiz: [
    {
      id: "sort-gate-2009-swaps",
      question:
        "What is the number of swaps required to sort n elements using Selection Sort in the worst case?",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n² log n)"],
      correctAnswer: 0,
      explanation:
        "Selection Sort makes Θ(n²) comparisons, but at most one swap per pass across n - 1 passes, so worst-case swaps = Θ(n).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2009 / 2013",
      topicTag: "Selection Sort",
    },
    {
      id: "sort-ugcnet-aug2024-stable",
      question:
        "Which of the following sorting algorithms are inherently STABLE?\nA. Quick Sort  B. Bubble Sort  C. Insertion Sort  D. Merge Sort  E. Shell Sort",
      options: [
        "A, B, C and E only",
        "A, D and E only",
        "B, C and D only",
        "B and E only",
      ],
      correctAnswer: 2,
      explanation:
        "Bubble Sort, Insertion Sort, and Merge Sort preserve equal-key relative order when strict comparisons are used cleanly. Quick Sort and Shell Sort are unstable.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Aug 2024",
      topicTag: "Sorting Stability",
    },
    {
      id: "sort-ugcnet-decision-tree",
      question: "Any decision tree that sorts n distinct elements has height:",
      options: ["Ω(n)", "Ω(log n)", "Ω(n log n)", "Ω(n²)"],
      correctAnswer: 2,
      explanation:
        "A binary decision tree must have at least n! leaves to cover every permutation, giving height ≥ log₂(n!) = Ω(n log n).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Decision Tree Lower Bound",
    },
    {
      id: "sort-gate-2014-qs",
      question:
        "QuickSort uses the first element as pivot. Let t₁ and t₂ be the number of comparisons on inputs {1, 2, 3, 4, 5} and {4, 1, 5, 3, 2}. Which holds?",
      options: ["t₁ = 5", "t₁ < t₂", "t₁ > t₂", "t₁ = t₂"],
      correctAnswer: 2,
      explanation:
        "Sorted input {1,2,3,4,5} with first-element pivot triggers worst-case 0 vs n-1 splits with maximum comparisons (4+3+2+1 = 10), exceeding the balanced comparisons in {4,1,5,3,2}.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2014 Set 1",
      topicTag: "QuickSort",
    },
    {
      id: "sort-gate-2001-rand-qs",
      question:
        "What is the worst-case time complexity of sorting n numbers using Randomized QuickSort?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(n!)"],
      correctAnswer: 2,
      explanation:
        "Randomized QuickSort guarantees O(n log n) expected running time, but its worst-case complexity remains O(n²) if extreme pivots happen to be chosen repeatedly.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2001",
      topicTag: "Randomized QuickSort",
    },
    {
      id: "sort-gate-2006-median-qs",
      question:
        "If an O(n) exact-median algorithm is used to choose the pivot in QuickSort, what is the worst-case time complexity of this modified QuickSort?",
      options: ["O(n)", "O(n log² n)", "O(n²)", "O(n log n)"],
      correctAnswer: 3,
      explanation:
        "Choosing the exact median splits the array cleanly in half, yielding T(n) = 2T(n/2) + O(n) = O(n log n) worst-case time.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2006",
      topicTag: "QuickSort + Selection",
    },
    {
      id: "sort-gate-2019-prob",
      question:
        "An array of 25 distinct elements is sorted using randomized quicksort (pivot chosen uniformly at random). The probability that the pivot ends in a worst possible location in the first round is:",
      options: ["0.04", "0.08", "0.12", "0.20"],
      correctAnswer: 1,
      explanation:
        "Worst split (0 and 24) occurs iff the minimum or maximum element is picked as pivot: 2/25 = 0.08.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2019 NAT",
      topicTag: "Randomized QuickSort",
    },
    {
      id: "sort-ugcnet-radix",
      question:
        "If there are n integers to sort, each having d digits in {1, 2, ..., k}, Radix Sort sorts them in:",
      options: ["O(d · n · k)", "O(k^d)", "O((d + n)k)", "O(d(n + k))"],
      correctAnswer: 3,
      explanation:
        "Radix Sort executes d passes of stable Counting Sort over n elements with base k, taking O(d(n + k)) total time.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "Radix Sort",
    },
  ],
};
