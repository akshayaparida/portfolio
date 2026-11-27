import { LearningModule } from "@/types/learning";

export interface LabProgramSpec {
  id: string;
  lab: string;
  qNumber: string;
  title: string;
  question: string;
  summary: string;
  timeBest: string;
  timeAverage: string;
  timeWorst: string;
  spaceComplexity: string;
  complexityNotes: string[];
  algorithmSteps: string[];
  cCode: string;
}

export const cia2LabProgramSpecs: LabProgramSpec[] = [
  {
    id: "algo-lab01-q1",
    lab: "LAB 01",
    qNumber: "LAB 01 - Q1",
    title: "Sorting Algorithms and Performance Analysis",
    question:
      "Read random numbers from files and compare the execution time of Bubble Sort without Flag, Bubble Sort with Flag, Bubble Sort with Flag on a Sorted Array, Selection Sort, and Insertion Sort for input sizes of 10,000, 20,000, 50,000, 100,000, 150,000, 200,000, and 250,000 elements. Generate random input files and sorted array files for comparison.",
    summary:
      "File-backed empirical benchmark harness in C comparing five O(n^2) sorting variants across 10K to 250K elements, demonstrating early-exit O(n) gains on sorted inputs and lower swap overhead in Insertion/Selection Sort.",
    timeBest: "$\\Omega(n)$ (Flagged Bubble / Insertion)",
    timeAverage: "$\\Theta(n^2)$",
    timeWorst: "$O(n^2)$",
    spaceComplexity: "$O(n)$ file buffer / $O(1)$ in-place sort",
    complexityNotes: [
      "Bubble Sort without Flag: Always executes $n(n-1)/2$ comparisons — Best = Average = Worst = $\\Theta(n^2)$.",
      "Bubble Sort with Flag: Terminates after the first pass with zero swaps — Best = $\\Omega(n)$ on sorted input; Average/Worst = $\\Theta(n^2)$.",
      "Selection Sort: Performs $n(n-1)/2$ comparisons regardless of order, at most $n-1$ swaps — Best = Average = Worst = $\\Theta(n^2)$.",
      "Insertion Sort: Best = $\\Omega(n)$ on sorted input; Average/Worst = $\\Theta(n^2)$, fastest in practice among quadratic sorts due to low constant factors and fewer writes.",
      "Space Complexity: $O(1)$ auxiliary sorting space (in-place); $O(n)$ heap buffer to load the file array of size $n$.",
    ],
    algorithmSteps: [
      "1. For each size n in {10000, 20000, 50000, 100000, 150000, 200000, 250000}:",
      "   a. Generate a random-number file rand_<n>.txt using rand() and a sorted file sorted_<n>.txt (0..n-1).",
      "2. Read the dataset of n integers from file into dynamic array arr[0..n-1].",
      "3. Copy arr into a working buffer before each sort and measure elapsed CPU time using clock():",
      "   - Bubble Sort without Flag: Run passes i = 0..n-2; inner j = 0..n-i-2; swap if A[j] > A[j+1].",
      "   - Bubble Sort with Flag: Track swapped = 0 per pass; break immediately if swapped == 0.",
      "   - Bubble Sort with Flag (Sorted Input): Run flagged Bubble Sort on sorted_<n>.txt (exits in 1 pass).",
      "   - Selection Sort: For i = 0..n-2, find min_idx in i..n-1 and swap A[i] with A[min_idx].",
      "   - Insertion Sort: For i = 1..n-1, shift elements > key right and insert key = A[i].",
      "4. Print execution times in seconds: (double)(end - start) / CLOCKS_PER_SEC.",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

void generate_files(int n, const char *rand_file, const char *sorted_file) {
    FILE *fr = fopen(rand_file, "w");
    FILE *fs = fopen(sorted_file, "w");
    if (!fr || !fs) {
        if (fr) fclose(fr);
        if (fs) fclose(fs);
        return;
    }
    for (int i = 0; i < n; i++) {
        fprintf(fr, "%d\n", rand() % 1000000);
        fprintf(fs, "%d\n", i);
    }
    fclose(fr);
    fclose(fs);
}

int read_array(const char *filename, int arr[], int n) {
    FILE *fp = fopen(filename, "r");
    if (!fp) return 0;
    for (int i = 0; i < n; i++) {
        if (fscanf(fp, "%d", &arr[i]) != 1) {
            fclose(fp);
            return 0;
        }
    }
    fclose(fp);
    return 1;
}

void bubble_sort_no_flag(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
}

void bubble_sort_with_flag(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

void selection_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[min_idx]) min_idx = j;
        }
        if (min_idx != i) {
            int t = a[i]; a[i] = a[min_idx]; a[min_idx] = t;
        }
    }
}

void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

double benchmark(void (*sort_fn)(int[], int), const int src[], int work[], int n) {
    memcpy(work, src, (size_t)n * sizeof(int));
    clock_t start = clock();
    sort_fn(work, n);
    clock_t end = clock();
    return (double)(end - start) / CLOCKS_PER_SEC;
}

int main(void) {
    int sizes[] = {10000, 20000, 50000, 100000, 150000, 200000, 250000};
    int num_sizes = sizeof(sizes) / sizeof(sizes[0]);
    srand((unsigned)time(NULL));

    printf("%-8s | %-10s | %-10s | %-12s | %-10s | %-10s\n",
           "Size", "BubbleNoF", "BubbleFlag", "FlagSorted", "Selection", "Insertion");

    for (int idx = 0; idx < num_sizes; idx++) {
        int n = sizes[idx];
        char rfile[64], sfile[64];
        snprintf(rfile, sizeof(rfile), "rand_%d.txt", n);
        snprintf(sfile, sizeof(sfile), "sorted_%d.txt", n);
        generate_files(n, rfile, sfile);

        int *orig = malloc((size_t)n * sizeof(int));
        int *sorted_src = malloc((size_t)n * sizeof(int));
        int *work = malloc((size_t)n * sizeof(int));
        if (!orig || !sorted_src || !work) {
            free(orig); free(sorted_src); free(work);
            return 1;
        }

        if (read_array(rfile, orig, n) && read_array(sfile, sorted_src, n)) {
            double t1 = benchmark(bubble_sort_no_flag, orig, work, n);
            double t2 = benchmark(bubble_sort_with_flag, orig, work, n);
            double t3 = benchmark(bubble_sort_with_flag, sorted_src, work, n);
            double t4 = benchmark(selection_sort, orig, work, n);
            double t5 = benchmark(insertion_sort, orig, work, n);
            printf("%-8d | %-10.3f | %-10.3f | %-12.3f | %-10.3f | %-10.3f\n",
                   n, t1, t2, t3, t4, t5);
        }

        free(orig); free(sorted_src); free(work);
    }
    return 0;
}`,
  },
  {
    id: "algo-lab02-q2",
    lab: "LAB 02",
    qNumber: "LAB 02 - Q2",
    title: "Binary Search",
    question:
      "Implement the Binary Search algorithm to search for a given element in a sorted array.",
    summary:
      "Divide-and-Conquer search on a sorted array halving the search space each step via overflow-safe mid = low + (high - low) / 2 in O(log n) time.",
    timeBest: "$\\Omega(1)$",
    timeAverage: "$\\Theta(\\log n)$",
    timeWorst: "$O(\\log n)$",
    spaceComplexity: "$O(1)$ iterative / $O(\\log n)$ recursive",
    complexityNotes: [
      "Recurrence: $T(n) = T(n/2) + c \\implies T(n) = \\Theta(\\log_2 n)$ by Master Theorem Case 2 ($a=1, b=2, f(n)=\\Theta(1)$).",
      "Best Case: $\\Omega(1)$ when target is at the initial middle index.",
      "Space Complexity: $O(1)$ auxiliary space for iterative version; $O(\\log n)$ call stack for recursive version.",
    ],
    algorithmSteps: [
      "1. Initialize low = 0 and high = n - 1.",
      "2. Repeat while low <= high:",
      "   a. Compute mid = low + (high - low) / 2.",
      "   b. If A[mid] == key, return mid (element found).",
      "   c. Else if A[mid] < key, set low = mid + 1 (search right half).",
      "   d. Else set high = mid - 1 (search left half).",
      "3. Return -1 if loop terminates without finding key.",
    ],
    cCode: String.raw`#include <stdio.h>

int binary_search(const int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key)
            return mid;
        else if (arr[mid] < key)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;
}

int main(void) {
    int arr[] = {5, 12, 18, 24, 37, 45, 62, 79, 91};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key = 45;

    int idx = binary_search(arr, n, key);
    if (idx != -1)
        printf("Element %d found at index %d\n", key, idx);
    else
        printf("Element %d not found\n", key);
    return 0;
}`,
  },
  {
    id: "algo-lab03-q3",
    lab: "LAB 03",
    qNumber: "LAB 03 - Q3",
    title: "Quick Sort",
    question:
      "Implement the Quick Sort algorithm to sort an array of elements in ascending order.",
    summary:
      "In-place Divide-and-Conquer sorting using Lomuto partition around a pivot element, achieving O(n log n) best/average time and O(n^2) worst-case time.",
    timeBest: "$\\Omega(n \\log n)$",
    timeAverage: "$\\Theta(n \\log n)$",
    timeWorst: "$O(n^2)$",
    spaceComplexity: "$O(\\log n)$ avg stack / $O(n)$ worst stack",
    complexityNotes: [
      "Best/Average Case: Balanced splits yield $T(n) = 2T(n/2) + \\Theta(n) \\implies \\Theta(n \\log n)$.",
      "Worst Case: Already sorted or reverse-sorted input with last-element pivot gives $T(n) = T(n-1) + \\Theta(n) \\implies \\Theta(n^2)$.",
      "Space Complexity: In-place array partitioning ($O(1)$ extra heap); recursion stack uses $O(\\log n)$ average and $O(n)$ worst-case depth.",
    ],
    algorithmSteps: [
      "1. If low < high:",
      "   a. Call p = Partition(A, low, high):",
      "      - Choose pivot = A[high], set i = low - 1.",
      "      - For j = low to high - 1: if A[j] <= pivot, increment i and swap A[i], A[j].",
      "      - Swap A[i + 1] and A[high]; return i + 1.",
      "   b. Recursively call QuickSort(A, low, p - 1).",
      "   c. Recursively call QuickSort(A, p + 1, high).",
    ],
    cCode: String.raw`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}

int partition(int arr[], int low, int high) {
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
        int p = partition(arr, low, high);
        quick_sort(arr, low, p - 1);
        quick_sort(arr, p + 1, high);
    }
}

int main(void) {
    int arr[] = {38, 27, 43, 3, 9, 82, 10};
    int n = sizeof(arr) / sizeof(arr[0]);

    quick_sort(arr, 0, n - 1);
    printf("Sorted array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}`,
  },
  {
    id: "algo-lab04-q4",
    lab: "LAB 04",
    qNumber: "LAB 04 - Q4",
    title: "Merge Sort",
    question:
      "Implement the Merge Sort algorithm using the divide-and-conquer approach to sort an array.",
    summary:
      "Stable Divide-and-Conquer sorting that splits the array into halves and performs linear 2-way merging in guaranteed Theta(n log n) time across all inputs.",
    timeBest: "$\\Omega(n \\log n)$",
    timeAverage: "$\\Theta(n \\log n)$",
    timeWorst: "$O(n \\log n)$",
    spaceComplexity: "$O(n)$ auxiliary buffer + $O(\\log n)$ stack",
    complexityNotes: [
      "Recurrence: $T(n) = 2T(n/2) + \\Theta(n) \\implies \\Theta(n \\log n)$ in best, average, and worst cases (input-insensitive splits).",
      "Space Complexity: Temporary merge buffer uses $\\Theta(n)$ auxiliary space; recursion stack depth is $\\Theta(\\log n)$, giving total $O(n)$ space.",
      "Stability: Preserves relative order of equal keys via A[i] <= B[j] comparison.",
    ],
    algorithmSteps: [
      "1. Base Case: If low >= high, return.",
      "2. Divide: Compute mid = low + (high - low) / 2.",
      "3. Conquer: Recursively call MergeSort(A, low, mid) and MergeSort(A, mid + 1, high).",
      "4. Combine (Merge):",
      "   a. Allocate temporary array temp[0..high-low].",
      "   b. Use pointers i = low, j = mid + 1 to copy smaller element A[i] or A[j] into temp.",
      "   c. Copy remaining elements of left or right half, then copy temp back to A[low..high].",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

void merge(int arr[], int low, int mid, int high) {
    int size = high - low + 1;
    int *temp = (int *)malloc((size_t)size * sizeof(int));
    if (!temp) return;

    int i = low, j = mid + 1, k = 0;
    while (i <= mid && j <= high) {
        if (arr[i] <= arr[j])
            temp[k++] = arr[i++];
        else
            temp[k++] = arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= high) temp[k++] = arr[j++];

    for (i = 0; i < size; i++) {
        arr[low + i] = temp[i];
    }
    free(temp);
}

void merge_sort(int arr[], int low, int high) {
    if (low < high) {
        int mid = low + (high - low) / 2;
        merge_sort(arr, low, mid);
        merge_sort(arr, mid + 1, high);
        merge(arr, low, mid, high);
    }
}

int main(void) {
    int arr[] = {38, 27, 43, 3, 9, 82, 10};
    int n = sizeof(arr) / sizeof(arr[0]);

    merge_sort(arr, 0, n - 1);
    printf("Sorted array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}`,
  },
  {
    id: "algo-lab05-q5",
    lab: "LAB 05",
    qNumber: "LAB 05 - Q5",
    title: "Counting Sort",
    question:
      "Implement Counting Sort to sort an array of integers using frequency counting.",
    summary:
      "Non-comparison integer sorting algorithm using frequency histograms and prefix sums to place elements in linear O(n + k) time and maintain stability.",
    timeBest: "$\\Omega(n + k)$",
    timeAverage: "$\\Theta(n + k)$",
    timeWorst: "$O(n + k)$",
    spaceComplexity: "$O(n + k)$",
    complexityNotes: [
      "Time Complexity: Finding max ($O(n)$), zeroing & building count array ($O(n + k)$), prefix sums ($O(k)$), and stable output placement ($O(n)$) sum to $\\Theta(n + k)$, where $k = \\max(A)$.",
      "Linear Time Condition: Runs in $O(n)$ whenever key range $k = O(n)$.",
      "Space Complexity: $O(k)$ for the count array plus $O(n)$ for the output array = $O(n + k)$.",
    ],
    algorithmSteps: [
      "1. Find the maximum value k in non-negative input array A[0..n-1].",
      "2. Allocate count[0..k] initialized to 0, and output[0..n-1].",
      "3. Frequency Pass: For i = 0..n-1, increment count[A[i]].",
      "4. Prefix Sum Pass: For v = 1..k, set count[v] += count[v - 1] (stores final 1-based positions).",
      "5. Stable Output Pass: Traverse i from n - 1 down to 0:",
      "   - Place output[count[A[i]] - 1] = A[i] and decrement count[A[i]].",
      "6. Copy output[0..n-1] back to A[0..n-1].",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

void counting_sort(int arr[], int n) {
    if (n <= 1) return;
    int max_val = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max_val) max_val = arr[i];
    }

    int *count = (int *)calloc((size_t)(max_val + 1), sizeof(int));
    int *output = (int *)malloc((size_t)n * sizeof(int));
    if (!count || !output) {
        free(count); free(output);
        return;
    }

    for (int i = 0; i < n; i++) count[arr[i]]++;
    for (int v = 1; v <= max_val; v++) count[v] += count[v - 1];

    /* Traverse right-to-left to preserve stability */
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    for (int i = 0; i < n; i++) arr[i] = output[i];
    free(count);
    free(output);
}

int main(void) {
    int arr[] = {4, 2, 2, 8, 3, 3, 1, 0, 5};
    int n = sizeof(arr) / sizeof(arr[0]);

    counting_sort(arr, n);
    printf("Sorted array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}`,
  },
  {
    id: "algo-lab06-q6",
    lab: "LAB 06",
    qNumber: "LAB 06 - Q6",
    title: "Randomized Primality Test (Miller-Rabin)",
    question:
      "Implement a randomized primality testing algorithm to determine whether a given integer is prime.",
    summary:
      "Monte Carlo Miller-Rabin primality test using repeated modular exponentiation over random bases, bounding composite error probability below 4^(-k).",
    timeBest: "$\\Omega(\\log n)$ (early composite witness / small n)",
    timeAverage: "$O(k \\log^3 n)$ bit ops ($O(k \\log n)$ mod-mults)",
    timeWorst: "$O(k \\log^3 n)$",
    spaceComplexity: "$O(1)$",
    complexityNotes: [
      "Each of the $k$ random trials performs modular exponentiation requiring $O(\\log n)$ modular multiplications.",
      "Using binary modular multiplication avoids 64-bit overflow and takes $O(\\log n)$ steps per product (or $O(\\log^2 n)$ bit-complexity), yielding $O(k \\log^3 n)$ total bit operations.",
      "Error Probability: At most $(1/4)^k$ false-positive rate for composite inputs (unlike Fermat's test, Miller-Rabin is not fooled by Carmichael numbers like 561).",
      "Space Complexity: $O(1)$ auxiliary memory.",
    ],
    algorithmSteps: [
      "1. Handle trivial cases: return false for n < 2, true for n == 2 or 3, false if n % 2 == 0.",
      "2. Factor n - 1 = d * 2^s with d odd by repeatedly dividing n - 1 by 2.",
      "3. Repeat k times (witness trials):",
      "   a. Pick a random base a in [2, n - 2].",
      "   b. Compute x = (a^d) mod n via modular exponentiation.",
      "   c. If x == 1 or x == n - 1, continue to next witness.",
      "   d. Repeat s - 1 times: x = (x * x) mod n; if x == n - 1, pass this trial.",
      "   e. If n - 1 is never reached, return Composite (false).",
      "4. If all k witnesses pass, return Probably Prime (true).",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <time.h>

/* Overflow-safe (a * b) % mod */
uint64_t mul_mod(uint64_t a, uint64_t b, uint64_t mod) {
    uint64_t res = 0;
    a %= mod;
    while (b > 0) {
        if (b & 1ULL) res = (res + a) % mod;
        a = (a * 2ULL) % mod;
        b >>= 1;
    }
    return res;
}

uint64_t pow_mod(uint64_t base, uint64_t exp, uint64_t mod) {
    uint64_t res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1ULL) res = mul_mod(res, base, mod);
        base = mul_mod(base, base, mod);
        exp >>= 1;
    }
    return res;
}

int is_prime_miller_rabin(uint64_t n, int k) {
    if (n < 2) return 0;
    if (n == 2 || n == 3) return 1;
    if (n % 2 == 0) return 0;

    uint64_t d = n - 1;
    int s = 0;
    while ((d & 1ULL) == 0) {
        d >>= 1;
        s++;
    }

    for (int i = 0; i < k; i++) {
        uint64_t a = 2ULL + (uint64_t)rand() % (n - 3ULL);
        uint64_t x = pow_mod(a, d, n);
        if (x == 1 || x == n - 1) continue;

        int passed = 0;
        for (int r = 1; r < s; r++) {
            x = mul_mod(x, x, n);
            if (x == n - 1) {
                passed = 1;
                break;
            }
        }
        if (!passed) return 0; /* Definitely composite */
    }
    return 1; /* Probably prime */
}

int main(void) {
    srand((unsigned)time(NULL));
    uint64_t tests[] = {17, 561, 1000000007ULL, 999999937ULL, 1024};
    int k = 10;

    for (int i = 0; i < 5; i++) {
        uint64_t n = tests[i];
        printf("%llu -> %s\n", (unsigned long long)n,
               is_prime_miller_rabin(n, k) ? "Probably Prime" : "Composite");
    }
    return 0;
}`,
  },
  {
    id: "algo-lab07-q7",
    lab: "LAB 07",
    qNumber: "LAB 07 - Q7",
    title: "Randomized Quick Sort",
    question:
      "Implement Randomized Quick Sort by selecting the pivot randomly during the sorting process.",
    summary:
      "Las Vegas randomized QuickSort choosing a uniform random pivot at each recursive call to guarantee expected O(n log n) performance on all inputs.",
    timeBest: "$\\Omega(n \\log n)$",
    timeAverage: "$\\Theta(n \\log n)$ (expected on any input)",
    timeWorst: "$O(n^2)$ (vanishingly rare)",
    spaceComplexity: "$O(\\log n)$ expected stack / $O(n)$ worst",
    complexityNotes: [
      "Expected Time Complexity: $\\mathbb{E}[T(n)] = O(n \\log n)$ regardless of whether the input is sorted, reverse-sorted, or adversarial, because random pivot selection prevents systematic bad splits.",
      "Worst-Case Time: Still $O(n^2)$ theoretically if the RNG hits min/max every time (probability $2^{n-1}/n!$).",
      "Space Complexity: In-place sorting with $O(\\log n)$ expected recursion stack depth.",
    ],
    algorithmSteps: [
      "1. If low < high:",
      "   a. Generate random index r = low + rand() % (high - low + 1).",
      "   b. Swap A[r] with A[high] so the random element becomes the pivot.",
      "   c. Call standard Lomuto Partition(A, low, high) to place pivot at index p.",
      "   d. Recursively sort A[low..p-1] and A[p+1..high].",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <time.h>

void swap(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}

int partition(int arr[], int low, int high) {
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

int randomized_partition(int arr[], int low, int high) {
    int rand_idx = low + rand() % (high - low + 1);
    swap(&arr[rand_idx], &arr[high]);
    return partition(arr, low, high);
}

void randomized_quick_sort(int arr[], int low, int high) {
    if (low < high) {
        int p = randomized_partition(arr, low, high);
        randomized_quick_sort(arr, low, p - 1);
        randomized_quick_sort(arr, p + 1, high);
    }
}

int main(void) {
    srand((unsigned)time(NULL));
    int arr[] = {1, 2, 3, 4, 5, 6, 7, 8}; /* Adversarial sorted input */
    int n = sizeof(arr) / sizeof(arr[0]);

    randomized_quick_sort(arr, 0, n - 1);
    printf("Sorted array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}`,
  },
  {
    id: "algo-lab08-q8",
    lab: "LAB 08",
    qNumber: "LAB 08 - Q8",
    title: "Linear Search",
    question: "Implement Linear Search to find a given element in an array.",
    summary:
      "Deterministic sequential search inspecting elements from index 0 to n - 1 on any unsorted or sorted array in O(n) worst-case time.",
    timeBest: "$\\Omega(1)$",
    timeAverage: "$\\Theta(n)$",
    timeWorst: "$O(n)$",
    spaceComplexity: "$O(1)$",
    complexityNotes: [
      "Best Case: $\\Omega(1)$ when target is at index 0.",
      "Average Case: $(n+1)/2$ comparisons on a successful search $\\implies \\Theta(n)$.",
      "Worst Case: $n$ comparisons when target is at index $n-1$ or absent $\\implies O(n)$.",
      "Space Complexity: $O(1)$ auxiliary memory.",
    ],
    algorithmSteps: [
      "1. For i = 0 to n - 1:",
      "   - If A[i] == key, return i.",
      "2. If loop finishes without a match, return -1.",
    ],
    cCode: String.raw`#include <stdio.h>

int linear_search(const int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) return i;
    }
    return -1;
}

int main(void) {
    int arr[] = {14, 7, 29, 3, 42, 18};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key = 42;

    int idx = linear_search(arr, n, key);
    if (idx != -1)
        printf("Found %d at index %d\n", key, idx);
    else
        printf("%d not found\n", key);
    return 0;
}`,
  },
  {
    id: "algo-lab08-q9",
    lab: "LAB 08",
    qNumber: "LAB 08 - Q9",
    title: "Non-Deterministic Linear Search",
    question:
      "Implement a non-deterministic version of Linear Search to identify a target element in an array.",
    summary:
      "Theoretical nondeterministic guess-and-verify search model (Choice(0, n-1) + O(1) check) simulated in C, proving Linear Search verifies in O(1) nondeterministic time.",
    timeBest: "$O(1)$ (nondeterministic)",
    timeAverage: "$O(1)$ (nondeterministic)",
    timeWorst: "$O(1)$ (nondeterministic) / $O(n)$ deterministic sim",
    spaceComplexity: "$O(1)$",
    complexityNotes: [
      "Nondeterministic Complexity: Choice(0, n - 1) takes $O(1)$ in the nondeterministic RAM model, and verifying A[j] == key takes $O(1)$, so total nondeterministic time is $O(1)$.",
      "Deterministic Simulation on Classical Hardware: Since physical C CPUs are deterministic, simulating Choice() explores branches sequentially ($O(n)$) or randomly until verified.",
      "Space Complexity: $O(1)$ auxiliary space.",
    ],
    algorithmSteps: [
      "1. Guess Phase (Nondeterministic): j = Choice(0, n - 1) selects a candidate index in O(1) theoretical time.",
      "2. Verify Phase (Deterministic): If A[j] == key, output j and call Success().",
      "3. Otherwise call Failure() (branch terminates; overall algorithm succeeds if ANY computation branch succeeds).",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <time.h>

/* Models Choice(0, n-1) on a deterministic CPU */
int choice(int low, int high) {
    return low + rand() % (high - low + 1);
}

/* Single nondeterministic guess-and-verify step: O(1) per branch */
int nd_linear_search_branch(const int arr[], int n, int key, int *guessed_idx) {
    int j = choice(0, n - 1); /* Choice phase: O(1) */
    *guessed_idx = j;
    if (arr[j] == key)        /* Verification phase: O(1) */
        return 1;             /* Success() */
    return 0;                 /* Failure() */
}

/* Deterministic driver exploring branches to demonstrate success if key exists */
int simulate_nd_search(const int arr[], int n, int key) {
    for (int attempt = 1; attempt <= 5 * n; attempt++) {
        int idx = -1;
        if (nd_linear_search_branch(arr, n, key, &idx)) {
            printf("Success() on branch %d -> index %d (arr[%d] = %d)\n",
                   attempt, idx, idx, arr[idx]);
            return idx;
        }
    }
    printf("Failure(): no branch verified key %d\n", key);
    return -1;
}

int main(void) {
    srand((unsigned)time(NULL));
    int arr[] = {11, 25, 8, 42, 19, 63};
    int n = sizeof(arr) / sizeof(arr[0]);

    simulate_nd_search(arr, n, 42);
    return 0;
}`,
  },
  {
    id: "algo-lab09-q1",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q1",
    title: "Fractional Knapsack Using Greedy Method",
    question:
      "Implement the Fractional Knapsack problem using the Greedy approach to maximize the total profit within the given capacity.",
    summary:
      "Greedy optimization sorting items by profit-to-weight ratio descending and taking full items plus a fraction of the boundary item in O(n log n) time.",
    timeBest: "$\\Omega(n \\log n)$",
    timeAverage: "$\\Theta(n \\log n)$",
    timeWorst: "$O(n \\log n)$",
    spaceComplexity: "$O(1)$ auxiliary ($O(n)$ items)",
    complexityNotes: [
      "Time Complexity: Sorting $n$ items by value/weight ratio takes $O(n \\log n)$; the single greedy scan takes $O(n)$ $\\implies$ Total = $O(n \\log n)$.",
      "Space Complexity: $O(1)$ extra space beyond storing the $n$ item structs (or $O(n)$ if counting input array).",
      "Greedy Choice Property: Choosing the highest profit-per-unit-weight item is provably optimal when fractions are permitted.",
    ],
    algorithmSteps: [
      "1. For each item i, compute ratio[i] = profit[i] / weight[i].",
      "2. Sort all n items in descending order of ratio[i].",
      "3. Initialize total_profit = 0.0 and remaining_cap = W.",
      "4. For each sorted item i = 0..n-1:",
      "   a. If weight[i] <= remaining_cap: take 100% of item i; total_profit += profit[i]; remaining_cap -= weight[i].",
      "   b. Else: take fraction = remaining_cap / weight[i]; total_profit += profit[i] * fraction; break.",
      "5. Return total_profit.",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    double weight;
    double profit;
    double ratio;
} Item;

int cmp_ratio_desc(const void *a, const void *b) {
    const Item *x = (const Item *)a;
    const Item *y = (const Item *)b;
    if (y->ratio > x->ratio) return 1;
    if (y->ratio < x->ratio) return -1;
    return 0;
}

double fractional_knapsack(Item items[], int n, double capacity) {
    for (int i = 0; i < n; i++) {
        items[i].ratio = items[i].profit / items[i].weight;
    }
    qsort(items, (size_t)n, sizeof(Item), cmp_ratio_desc);

    double total_profit = 0.0;
    double rem = capacity;
    for (int i = 0; i < n && rem > 0; i++) {
        if (items[i].weight <= rem) {
            total_profit += items[i].profit;
            rem -= items[i].weight;
            printf("Take 100%% of Item %d (w=%.1f, p=%.1f)\n",
                   items[i].id, items[i].weight, items[i].profit);
        } else {
            double frac = rem / items[i].weight;
            total_profit += items[i].profit * frac;
            printf("Take %.2f%% of Item %d (w=%.1f, p=%.1f)\n",
                   frac * 100.0, items[i].id, rem, items[i].profit * frac);
            rem = 0;
        }
    }
    return total_profit;
}

int main(void) {
    Item items[] = {
        {1, 10, 60, 0}, {2, 20, 100, 0}, {3, 30, 120, 0}
    };
    int n = sizeof(items) / sizeof(items[0]);
    double max_profit = fractional_knapsack(items, n, 50.0);
    printf("Maximum Profit = %.2f\n", max_profit);
    return 0;
}`,
  },
  {
    id: "algo-lab10-q2",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q2",
    title: "Activity Selection Using Greedy Method",
    question:
      "Implement the Activity Selection problem to select the maximum number of mutually compatible activities.",
    summary:
      "Earliest-finish-time greedy interval scheduling selecting the maximum cardinality set of non-overlapping activities in O(n log n) time.",
    timeBest: "$O(n)$ (if sorted) / $\\Omega(n \\log n)$",
    timeAverage: "$\\Theta(n \\log n)$",
    timeWorst: "$O(n \\log n)$",
    spaceComplexity: "$O(1)$ auxiliary",
    complexityNotes: [
      "Time Complexity: Sorting activities by finish time takes $O(n \\log n)$; greedy linear scan takes $O(n)$ ($O(n)$ total if input is already sorted by finish time).",
      "Space Complexity: $O(1)$ extra space (in-place sort + constant pointers).",
      "Greedy Choice Proof: Picking the activity with earliest finish time leaves maximum remaining interval room for subsequent activities.",
    ],
    algorithmSteps: [
      "1. Sort all n activities in ascending order of finish time f[i].",
      "2. Select the first activity (index 0) and set last_finish = f[0].",
      "3. For i = 1 to n - 1:",
      "   - If start[i] >= last_finish: select activity i and update last_finish = finish[i].",
      "4. Output all selected activities and their count.",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    int start;
    int finish;
} Activity;

int cmp_finish_asc(const void *a, const void *b) {
    const Activity *x = (const Activity *)a;
    const Activity *y = (const Activity *)b;
    return (x->finish > y->finish) - (x->finish < y->finish);
}

void activity_selection(Activity act[], int n) {
    if (n <= 0) return;
    qsort(act, (size_t)n, sizeof(Activity), cmp_finish_asc);

    int last_finish = act[0].finish;
    int count = 1;
    printf("Selected: A%d (%d, %d)", act[0].id, act[0].start, act[0].finish);

    for (int i = 1; i < n; i++) {
        if (act[i].start >= last_finish) {
            printf(" -> A%d (%d, %d)", act[i].id, act[i].start, act[i].finish);
            last_finish = act[i].finish;
            count++;
        }
    }
    printf("\nTotal compatible activities = %d\n", count);
}

int main(void) {
    Activity act[] = {
        {1, 1, 4}, {2, 3, 5}, {3, 0, 6}, {4, 5, 7},
        {5, 3, 9}, {6, 5, 9}, {7, 6, 10}, {8, 8, 11}
    };
    int n = sizeof(act) / sizeof(act[0]);
    activity_selection(act, n);
    return 0;
}`,
  },
  {
    id: "algo-lab11-q3",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q3",
    title: "0/1 Knapsack Using Dynamic Programming",
    question:
      "Implement the 0/1 Knapsack problem using Dynamic Programming to maximize the total value without exceeding the capacity.",
    summary:
      "Bottom-up 2D Dynamic Programming table solving the pseudo-polynomial 0/1 Knapsack optimization problem in O(nW) time and space with item traceback.",
    timeBest: "$\\Theta(nW)$",
    timeAverage: "$\\Theta(nW)$",
    timeWorst: "$O(nW)$ (pseudo-polynomial)",
    spaceComplexity: "$O(nW)$ (or $O(W)$ with 1D rolling array)",
    complexityNotes: [
      "Time Complexity: Filling $(n+1) \\times (W+1)$ DP cells takes $O(1)$ per cell $\\implies \\Theta(nW)$. Pseudo-polynomial because $W$ can be exponential in bit-length $\\log_2 W$.",
      "Space Complexity: $O(nW)$ for the full 2D table (enabling item reconstruction); can be reduced to $O(W)$ if only the optimal value is needed.",
    ],
    algorithmSteps: [
      "1. Create table dp[0..n][0..W] initialized to 0 for row 0 and column 0.",
      "2. For i = 1 to n (item index i - 1):",
      "   For w = 1 to W:",
      "     - If wt[i-1] <= w:",
      "       dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]]).",
      "     - Else: dp[i][w] = dp[i-1][w].",
      "3. Optimal value is dp[n][W]. Backtrack from (n, W) to recover chosen items.",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

int max_int(int a, int b) { return a > b ? a : b; }

int knapsack_01_dp(const int wt[], const int val[], int n, int W) {
    int **dp = (int **)malloc((size_t)(n + 1) * sizeof(int *));
    for (int i = 0; i <= n; i++) {
        dp[i] = (int *)calloc((size_t)(W + 1), sizeof(int));
    }

    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= W; w++) {
            if (wt[i - 1] <= w) {
                dp[i][w] = max_int(dp[i - 1][w],
                                   val[i - 1] + dp[i - 1][w - wt[i - 1]]);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    int ans = dp[n][W];
    printf("Selected items (1-based): ");
    int w = W;
    for (int i = n; i > 0 && w > 0; i--) {
        if (dp[i][w] != dp[i - 1][w]) {
            printf("%d ", i);
            w -= wt[i - 1];
        }
    }
    printf("\n");

    for (int i = 0; i <= n; i++) free(dp[i]);
    free(dp);
    return ans;
}

int main(void) {
    int val[] = {60, 100, 120};
    int wt[]  = {10, 20, 30};
    int n = 3, W = 50;

    printf("Maximum 0/1 Knapsack Value = %d\n", knapsack_01_dp(wt, val, n, W));
    return 0;
}`,
  },
  {
    id: "algo-lab11-q4",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q4",
    title: "Sum of Subsets Using Backtracking",
    question:
      "Implement the Sum of Subsets problem using Backtracking to find subsets whose sum equals the given target.",
    summary:
      "State-space tree backtracking search on sorted weights with upper and lower bounding functions to prune infeasible branches early.",
    timeBest: "$\\Omega(n)$ (early solution / immediate bound)",
    timeAverage: "$O(2^n)$ (pruned in practice)",
    timeWorst: "$O(2^n)$",
    spaceComplexity: "$O(n)$ (recursion stack + inclusion vector)",
    complexityNotes: [
      "Worst-Case Time: State-space tree has up to $2^n$ nodes ($O(2^n)$) when enumerating all matching subsets.",
      "Bounding Pruning: Sorting weights ascending allows pruning whenever `curr_sum + w[idx] > target` or `curr_sum + rem_sum < target`.",
      "Space Complexity: $O(n)$ recursion stack depth and $O(n)$ selection vector `x[0..n-1]`.",
    ],
    algorithmSteps: [
      "1. Sort positive weights w[0..n-1] in ascending order; compute total_sum.",
      "2. Define backtrack(idx, curr_sum, rem_sum):",
      "   a. If curr_sum == target: print all elements with x[k] == 1 and return.",
      "   b. If idx >= n or curr_sum + rem_sum < target: return (prune).",
      "   c. Include w[idx]: if curr_sum + w[idx] <= target, set x[idx] = 1 and recurse(idx + 1, curr_sum + w[idx], rem_sum - w[idx]).",
      "   d. Exclude w[idx]: set x[idx] = 0 and recurse(idx + 1, curr_sum, rem_sum - w[idx]).",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>

int cmp_asc(const void *a, const void *b) {
    return (*(const int *)a > *(const int *)b) - (*(const int *)a < *(const int *)b);
}

void sum_of_subsets(const int w[], int x[], int n, int idx,
                    int curr_sum, int rem_sum, int target) {
    if (curr_sum == target) {
        printf("Subset: { ");
        for (int i = 0; i < idx; i++) {
            if (x[i]) printf("%d ", w[i]);
        }
        printf("}\n");
        return;
    }
    if (idx >= n || curr_sum + rem_sum < target) return;

    /* Left branch: include w[idx] if bounding condition holds */
    if (curr_sum + w[idx] <= target) {
        x[idx] = 1;
        sum_of_subsets(w, x, n, idx + 1, curr_sum + w[idx],
                       rem_sum - w[idx], target);
    }

    /* Right branch: exclude w[idx] */
    x[idx] = 0;
    if (curr_sum + (rem_sum - w[idx]) >= target) {
        sum_of_subsets(w, x, n, idx + 1, curr_sum,
                       rem_sum - w[idx], target);
    }
}

int main(void) {
    int w[] = {5, 10, 12, 13, 15, 18};
    int n = sizeof(w) / sizeof(w[0]);
    int target = 30;
    int x[6] = {0};

    qsort(w, (size_t)n, sizeof(int), cmp_asc);
    int total = 0;
    for (int i = 0; i < n; i++) total += w[i];

    sum_of_subsets(w, x, n, 0, 0, total, target);
    return 0;
}`,
  },
  {
    id: "algo-lab12-q5",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q5",
    title: "Non-Deterministic 0/1 Knapsack Decision Problem",
    question:
      "Implement the decision version of the 0/1 Knapsack problem to determine whether a subset satisfies the specified weight and profit constraints.",
    summary:
      "NP decision formulation of 0/1 Knapsack guessing a binary inclusion vector x[0..n-1] via Choice({0,1}) and verifying capacity W and target profit K in O(n) time.",
    timeBest: "$O(n)$ (nondeterministic)",
    timeAverage: "$O(n)$ (nondeterministic)",
    timeWorst: "$O(n)$ (nondeterministic) / $O(2^n)$ deterministic",
    spaceComplexity: "$O(n)$",
    complexityNotes: [
      "Nondeterministic Time: Guessing $n$ bits via `Choice({0, 1})` takes $O(n)$ steps, and computing `sum_w <= W` and `sum_p >= K` takes $O(n)$ deterministic verification time $\\implies O(n)$ total nondeterministic time, placing 0/1 Knapsack Decision in **NP** (specifically NP-Complete).",
      "Space Complexity: $O(n)$ for the guessed decision vector `x[0..n-1]`.",
    ],
    algorithmSteps: [
      "1. Given weights w[0..n-1], profits p[0..n-1], capacity W, and profit threshold K:",
      "2. Guess Phase: For i = 0 to n - 1, set x[i] = Choice({0, 1}).",
      "3. Verification Phase (O(n)):",
      "   a. Compute total_w = sum(w[i] * x[i]) and total_p = sum(p[i] * x[i]).",
      "   b. If total_w <= W AND total_p >= K, return Success() (YES).",
      "   c. Else return Failure() (NO).",
    ],
    cCode: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int choice_binary(void) {
    return rand() & 1;
}

/* Single nondeterministic guess + O(n) polynomial-time verifier */
int nd_knapsack_decision(const int w[], const int p[], int n,
                         int W, int K, int x[]) {
    int total_w = 0, total_p = 0;

    /* Guess phase: Choice({0, 1}) for each item */
    for (int i = 0; i < n; i++) {
        x[i] = choice_binary();
    }

    /* Deterministic verification phase: O(n) */
    for (int i = 0; i < n; i++) {
        if (x[i]) {
            total_w += w[i];
            total_p += p[i];
        }
    }
    return (total_w <= W && total_p >= K); /* Success() iff both hold */
}

int main(void) {
    srand((unsigned)time(NULL));
    int w[] = {10, 20, 30};
    int p[] = {60, 100, 120};
    int n = 3, W = 50, K = 200;
    int x[3] = {0};

    int found = 0;
    for (int trial = 1; trial <= 50; trial++) {
        if (nd_knapsack_decision(w, p, n, W, K, x)) {
            printf("YES (Trial %d): vector = [%d, %d, %d] satisfies W<=%d, P>=%d\n",
                   trial, x[0], x[1], x[2], W, K);
            found = 1;
            break;
        }
    }
    if (!found) printf("NO verifying certificate sampled in trials.\n");
    return 0;
}`,
  },
  {
    id: "algo-lab12-q6",
    lab: "LABS 09-12",
    qNumber: "LABS 09-12 - Q6",
    title: "Naive String-Matching Algorithm",
    question:
      "Implement the Naive String-Matching algorithm to find all occurrences of a pattern in a given text.",
    summary:
      "Sliding-window character-by-character pattern matcher testing all valid shifts s in 0..(n - m) with O((n - m + 1) * m) worst-case time and O(1) space.",
    timeBest: "$\\Omega(n)$ (mismatch on first char at each shift)",
    timeAverage: "$\\Theta(n)$ (on random text)",
    timeWorst: "$O((n - m + 1) \\cdot m) = O(nm)$",
    spaceComplexity: "$O(1)$",
    complexityNotes: [
      "Best Case: $\\Omega(n - m + 1) = \\Omega(n)$ when `P[0] != T[s]` at every shift.",
      "Worst Case: $O((n - m + 1)m) = O(nm)$ when text and pattern share repeated characters (e.g., `T = 'aaaa...a'`, `P = 'aaa...b'`).",
      "Space Complexity: $O(1)$ auxiliary memory (no preprocessing table needed unlike KMP).",
    ],
    algorithmSteps: [
      "1. Let n = strlen(text) and m = strlen(pattern).",
      "2. For each shift s = 0 to n - m:",
      "   a. Set j = 0.",
      "   b. While j < m and text[s + j] == pattern[j]: increment j.",
      "   c. If j == m, report valid pattern match at shift index s.",
    ],
    cCode: String.raw`#include <stdio.h>
#include <string.h>

void naive_string_match(const char *text, const char *pattern) {
    int n = (int)strlen(text);
    int m = (int)strlen(pattern);
    int matches = 0;

    if (m == 0 || m > n) {
        printf("No valid shifts.\n");
        return;
    }

    for (int s = 0; s <= n - m; s++) {
        int j = 0;
        while (j < m && text[s + j] == pattern[j]) {
            j++;
        }
        if (j == m) {
            printf("Pattern occurs at shift index %d\n", s);
            matches++;
        }
    }
    if (!matches) printf("Pattern not found.\n");
}

int main(void) {
    const char *text = "AABAACAADAABAABA";
    const char *pattern = "AABA";
    naive_string_match(text, pattern);
    return 0;
}`,
  },
];

function buildLabDetailedContent(): string {
  const header = `# 6.0CSC02: Advanced Algorithms — CIA-2 Lab Practical (Labs 01–12)

> **Central University of Rajasthan (CURAJ)**  
> **Course**: **6.0CSC02 Advanced Algorithms** (M.Sc. CS — Semester I)  
> **Assessment Scope**: **CIA-2 Lab Practical** — Complete Lab Programs, Algorithms, C Implementations & Complexity Analysis  
> **Source Lab Manual**: \`lab.pdf\` ([Download Original Lab PDF](/algo-lab-manual.pdf))  

---

## Master Complexity Reference (All 15 Lab Programs)

| Lab & Q# | Algorithm / Problem | Best Time | Average Time | Worst Time | Space Complexity |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **LAB 01 (Q1)** | Bubble Sort (No Flag) | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ aux |
| **LAB 01 (Q1)** | Bubble Sort (With Flag) | $\\Omega(n)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ aux |
| **LAB 01 (Q1)** | Selection Sort | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ aux |
| **LAB 01 (Q1)** | Insertion Sort | $\\Omega(n)$ | $\\Theta(n^2)$ | $\\Theta(n^2)$ | $O(1)$ aux |
| **LAB 02 (Q2)** | Binary Search | $\\Omega(1)$ | $\\Theta(\\log n)$ | $O(\\log n)$ | $O(1)$ iter / $O(\\log n)$ rec |
| **LAB 03 (Q3)** | Quick Sort | $\\Omega(n \\log n)$ | $\\Theta(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ avg / $O(n)$ worst |
| **LAB 04 (Q4)** | Merge Sort | $\\Omega(n \\log n)$ | $\\Theta(n \\log n)$ | $O(n \\log n)$ | $O(n)$ |
| **LAB 05 (Q5)** | Counting Sort | $\\Omega(n + k)$ | $\\Theta(n + k)$ | $O(n + k)$ | $O(n + k)$ |
| **LAB 06 (Q6)** | Randomized Primality (Miller-Rabin) | $\\Omega(\\log n)$ | $O(k \\log^3 n)$ | $O(k \\log^3 n)$ | $O(1)$ |
| **LAB 07 (Q7)** | Randomized Quick Sort | $\\Omega(n \\log n)$ | $\\Theta(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ exp |
| **LAB 08 (Q8)** | Linear Search | $\\Omega(1)$ | $\\Theta(n)$ | $O(n)$ | $O(1)$ |
| **LAB 08 (Q9)** | Non-Deterministic Linear Search | $O(1)$ ND | $O(1)$ ND | $O(1)$ ND | $O(1)$ |
| **LABS 09–12 (Q1)** | Fractional Knapsack (Greedy) | $\\Omega(n \\log n)$ | $\\Theta(n \\log n)$ | $O(n \\log n)$ | $O(1)$ aux |
| **LABS 09–12 (Q2)** | Activity Selection (Greedy) | $O(n)$ sorted | $\\Theta(n \\log n)$ | $O(n \\log n)$ | $O(1)$ aux |
| **LABS 09–12 (Q3)** | 0/1 Knapsack (Dynamic Programming) | $\\Theta(nW)$ | $\\Theta(nW)$ | $O(nW)$ | $O(nW)$ / $O(W)$ |
| **LABS 09–12 (Q4)** | Sum of Subsets (Backtracking) | $\\Omega(n)$ | $O(2^n)$ | $O(2^n)$ | $O(n)$ |
| **LABS 09–12 (Q5)** | Non-Deterministic 0/1 Knapsack Decision | $O(n)$ ND | $O(n)$ ND | $O(n)$ ND | $O(n)$ |
| **LABS 09–12 (Q6)** | Naive String-Matching | $\\Omega(n)$ | $\\Theta(n)$ | $O((n-m+1)m)$ | $O(1)$ |

---

## Lab 01 Empirical Benchmark Table (From Lab Manual)

| Algorithm | 10K | 20K | 50K | 100K | 150K | 200K | 250K |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bubble Sort without Flag** | 0.058 | 0.409 | 3.000 | 12.629 | 29.215 | 52.242 | 81.679 |
| **Bubble Sort with Flag** | 0.061 | 0.406 | 3.102 | 12.985 | 29.725 | 53.236 | 85.886 |
| **Bubble Sort with Flag (Sorted Array)** | 0.030 | 0.101 | 0.692 | 2.714 | 6.124 | 10.926 | 19.011 |
| **Selection Sort** | 0.024 | 0.112 | 0.715 | 2.727 | 6.210 | 10.850 | 17.038 |
| **Insertion Sort** | 0.033 | 0.141 | 0.691 | 2.084 | 4.529 | 7.747 | 11.846 |

*Note: Execution times are in seconds across random input files (and sorted array files for the flagged Bubble Sort comparison).*

---
`;

  const sections = cia2LabProgramSpecs
    .map((spec) => {
      const algoBlock = spec.algorithmSteps.join("\n");
      const notesBlock = spec.complexityNotes.map((n) => `- ${n}`).join("\n");

      return `## ${spec.qNumber}: ${spec.title}

> **Prescribed Question**:  
> *${spec.question}*

### Algorithm (Pseudocode)
\`\`\`text
${algoBlock}
\`\`\`

### C Implementation
\`\`\`c
${spec.cCode}
\`\`\`

### Time & Space Complexity

| Metric | Bound |
| :--- | :--- |
| **Best-Case Time** | ${spec.timeBest} |
| **Average-Case Time** | ${spec.timeAverage} |
| **Worst-Case Time** | ${spec.timeWorst} |
| **Space Complexity** | ${spec.spaceComplexity} |

${notesBlock}

---
`;
    })
    .join("\n");

  return header + "\n" + sections;
}

export const cia2LabPracticalModule: LearningModule = {
  id: "cia2-lab-practical",
  title: "CIA-2 Lab Practical: Complete Lab Programs (Labs 01–12)",
  description:
    "Complete CURAJ 6.0CSC02 Advanced Algorithms CIA-2 Lab Practical guide extracted from lab.pdf covering all 15 lab programs (Labs 01–12): Sorting Performance Benchmarks, Binary Search, Quick/Merge/Counting Sort, Randomized Primality & QuickSort, Deterministic & Non-Deterministic Search/Knapsack, Greedy Fractional Knapsack & Activity Selection, 0/1 Knapsack DP, Sum of Subsets Backtracking, and Naive String Matching — each with Algorithm, pure C code, and Time/Space Complexity.",
  status: "completed",
  tags: [
    "CURAJ MSc CS",
    "6.0CSC02",
    "CIA-2 Lab Practical",
    "C Language",
    "Sorting Benchmarks",
    "Divide and Conquer",
    "Randomized Algorithms",
    "Greedy & DP",
    "Backtracking",
    "Nondeterministic Algorithms",
    "String Matching",
  ],
  resources: [
    {
      title: "Original Advanced Algorithms Lab Manual PDF (lab.pdf)",
      url: "/algo-lab-manual.pdf",
      type: "documentation",
    },
  ],
  detailedContent: buildLabDetailedContent(),
  practiceQuiz: [
    {
      id: "cia2-lab-q1",
      question:
        "In Lab 01, why does Bubble Sort with Flag drop to O(n) on a sorted array while Selection Sort remains Theta(n^2)?",
      options: [
        "Selection Sort uses recursion stack frames",
        "Flagged Bubble Sort detects zero swaps in the first pass and breaks early, whereas Selection Sort still scans all remaining elements to find the minimum",
        "Bubble Sort uses Counting Sort internally on sorted arrays",
        "Selection Sort allocates an auxiliary O(n) buffer",
      ],
      correctAnswer: 1,
      explanation:
        "When an array is already sorted, Bubble Sort with Flag completes one full pass of n - 1 comparisons with swapped == 0 and terminates in O(n) time. Selection Sort has no early-exit condition and always runs n(n-1)/2 comparisons.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Lab 01 Sorting",
    },
    {
      id: "cia2-lab-q2",
      question:
        "What are the worst-case time and space complexities of Counting Sort on n non-negative integers up to maximum value k?",
      options: [
        "Time: O(n log n), Space: O(1)",
        "Time: O(n + k), Space: O(n + k)",
        "Time: O(nk), Space: O(k)",
        "Time: O(n^2), Space: O(n)",
      ],
      correctAnswer: 1,
      explanation:
        "Counting Sort allocates count[0..k] and output[0..n-1] (O(n + k) space) and makes linear passes over n elements and k buckets (O(n + k) time).",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Lab 05 Counting Sort",
    },
    {
      id: "cia2-lab-q3",
      question:
        "How does Randomized Quick Sort (Lab 07) eliminate the O(n^2) bottleneck on already-sorted arrays?",
      options: [
        "It switches to Merge Sort when the array is sorted",
        "It picks a uniform random pivot and swaps it into the pivot position, ensuring expected O(n log n) time on any input",
        "It computes the exact median in O(1) time",
        "It uses Counting Sort for partitioning",
      ],
      correctAnswer: 1,
      explanation:
        "By choosing a random pivot index in [low, high] before partitioning, no fixed input permutation (such as sorted or reverse-sorted) can consistently force skewed partitions, yielding expected O(n log n) time.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Lab 07 Randomized QuickSort",
    },
    {
      id: "cia2-lab-q4",
      question:
        "Why is the 0/1 Knapsack DP algorithm complexity O(nW) called pseudo-polynomial?",
      options: [
        "Because it is actually faster than O(n)",
        "Because W is numeric capacity whose value can be exponential in the number of bits log2(W) needed to represent it",
        "Because Dynamic Programming uses random numbers",
        "Because 0/1 Knapsack is solvable by Greedy in O(n log n)",
      ],
      correctAnswer: 1,
      explanation:
        "An input capacity W takes b = log2(W) bits to encode, so W = 2^b is exponential in input bit-length even though the runtime is polynomial in the numeric magnitude W.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Lab 11 0/1 Knapsack DP",
    },
    {
      id: "cia2-lab-q5",
      question:
        "What are the nondeterministic time complexities of Non-Deterministic Linear Search (Lab 08 Q9) and Non-Deterministic 0/1 Knapsack Decision (Lab 12 Q5)?",
      options: [
        "O(n) and O(2^n)",
        "O(log n) and O(nW)",
        "O(1) and O(n)",
        "O(n) and O(n log n)",
      ],
      correctAnswer: 2,
      explanation:
        "Nondeterministic Linear Search guesses 1 index in O(1) and verifies A[j] == key in O(1) -> O(1). Nondeterministic 0/1 Knapsack guesses an n-bit vector x[0..n-1] in O(n) and sums weights/profits in O(n) -> O(n).",
      difficulty: "hard",
      type: "MCQ",
      topicTag: "Nondeterministic Algorithms",
    },
    {
      id: "cia2-lab-q6",
      question:
        "What is the worst-case time complexity of Naive String-Matching when searching a pattern of length m in text of length n?",
      options: ["O(n + m)", "O(m log n)", "O((n - m + 1) * m)", "O(n^2 * m)"],
      correctAnswer: 2,
      explanation:
        "There are (n - m + 1) possible shifts s, and in the worst case each shift compares all m characters of the pattern before failing or matching, giving O((n - m + 1) * m).",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Lab 12 String Matching",
    },
  ],
};
