import { LearningModule } from "@/types/learning";

export const stringAlgorithmsModule: LearningModule = {
  id: "09-string-algorithms",
  title: "10. String Matching & Pattern Algorithms",
  description:
    "Naive string matching (O(nm)), Knuth-Morris-Pratt (KMP) with LPS / prefix function (Theta(n + m)), Rabin-Karp rolling hash & spurious hits, Boyer-Moore & Z-Algorithm, pseudocode, C & Python implementations, and UGC NET PYQs + CLRS drills",
  status: "completed",
  tags: [
    "Algorithms",
    "String Matching",
    "KMP",
    "Rabin-Karp",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# String Matching & Pattern Algorithms

Given a text $T[0..n-1]$ and a pattern $P[0..m-1]$ ($m \\le n$), **String Matching** finds all valid shifts $s$ where $T[s..s+m-1] = P[0..m-1]$. While naive comparison takes $O(nm)$ worst-case time, **Knuth–Morris–Pratt (KMP)** and the **Z-Algorithm** guarantee linear $\\Theta(n + m)$ worst-case performance.

---

## 1. String Anatomy & Why Naive Matching Rewinds (O(nm))

- **Prefix** of $S$: any substring starting at index $0$, $S[0..k]$.
- **Suffix** of $S$: any substring ending at index $|S| - 1$, $S[k..|S|-1]$.
- **Proper Prefix / Suffix:** Strictly shorter than $S$ itself (neither empty-trivial mismatch nor equal to all of $S$).

\`\`\`text
Naive Matcher Trap (Text T = "AAAAAAAAAB", Pattern P = "AAAB"):
Shift 0: A A A B  -> 3 matches + 1 mismatch at index 3, rewinds i!
Shift 1:   A A A B
Shift 2:     A A A B
Worst-case comparisons: (n - m + 1) * m = Theta(n * m)
\`\`\`

---

## 2. Knuth–Morris–Pratt (KMP): O(n + m) Worst Case

### 2.1 The Golden Rule of KMP
**Text pointer \`i\` NEVER moves backward!** Once $T[i]$ is scanned, KMP never compares backward in $T$—splitting total cost cleanly into $\\Theta(m)$ preprocessing + $\\Theta(n)$ matching.

### 2.2 Constructing the LPS / Failure Function (pi)
\`lps[i]\` stores the length of the **longest proper prefix** of $P[0..i]$ that is also a **suffix** of $P[0..i]$:

\`\`\`text
Example (CLRS Pattern): P = "A B A B A C A"
Index i:      0   1   2   3   4   5   6
Pattern:      A   B   A   B   A   C   A
LPS (pi[i]):  0   0   1   2   3   0   1

Why?
- i = 2 ("ABA"):     prefix "A" == suffix "A"       -> 1
- i = 3 ("ABAB"):    prefix "AB" == suffix "AB"     -> 2
- i = 4 ("ABABA"):   prefix "ABA" == suffix "ABA"   -> 3
- i = 5 ("ABABAC"):  no match                       -> 0
- i = 6 ("ABABACA"): prefix "A" == suffix "A"       -> 1
\`\`\`

When a mismatch occurs at pattern index \`j > 0\` against \`T[i]\`, instead of shifting pattern by $1$ and rewinding \`i\`, KMP sets **$j \\leftarrow \\text{lps}[j - 1]$** while keeping \`i\` fixed!

---

## 3. Rabin–Karp Rolling Hash & Spurious Hits

Rabin–Karp converts strings of length $m$ over alphabet size $d$ into base-$d$ integers modulo a prime $q$:
$$H(P) = \\left( \\sum_{k=0}^{m-1} P[k] \\cdot d^{m-1-k} \\right) \\bmod q$$

### Sliding Window in O(1) Arithmetic
To move from window $T[s..s+m-1]$ to $T[s+1..s+m]$ (precomputing $h = d^{m-1} \\bmod q$):
$$H_{\\text{next}} = \\Big( d \\cdot (H_{\\text{curr}} - T[s] \\cdot h) + T[s + m] \\Big) \\bmod q$$

\`\`\`text
Base d = 10, P = "26", q = 11 -> H(P) = 26 mod 11 = 4
Text T = "3141592653589793" (2-digit windows mod 11):
- "31" mod 11 = 9
- "14" mod 11 = 3
- "41" mod 11 = 8
- "15" mod 11 = 4  <-- SPURIOUS HIT! (Hash == 4, but "15" != "26")
- "59" mod 11 = 4  <-- SPURIOUS HIT! (Hash == 4, but "59" != "26")
- "92" mod 11 = 4  <-- SPURIOUS HIT! (Hash == 4, but "92" != "26")
- "26" mod 11 = 4  <-- VALID MATCH!
Remaining windows "65"(10), "53"(9), "35"(2), "58"(3), "89"(1), "97"(9), "79"(2), "93"(5)
\`\`\`

> [!NOTE]
> **Spurious Hits vs. Worst Case:** Whenever $H(T_{\\text{window}}) = H(P)$, Rabin–Karp must spend $O(m)$ verifying characters explicitly. If every window produces a hash collision (or match), worst-case degrades to $O(nm)$, though average runtime with a good prime $q$ is **$O(n + m)$**.

---

## 4. Algorithmic Comparison Table

| Algorithm | Preprocess | Match (Avg) | Match (Worst) | Aux Space | Primary Strength |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Naive Matcher** | $0$ | $O(n)$ | **$O(nm)$** | $O(1)$ | Simple, zero extra memory |
| **Rabin–Karp** | $\\Theta(m)$ | **$O(n + m)$** | $O(nm)$ | $O(1)$ | Multi-pattern search, plagiarism / 2D matching |
| **KMP** | $\\Theta(m)$ | $\\Theta(n)$ | **$\\Theta(n + m)$** | $\\Theta(m)$ | Guaranteed linear worst case; \`i\` never rewinds |
| **Z-Algorithm** | $\\Theta(n+m)$ | $\\Theta(n+m)$ | **$\\Theta(n + m)$** | $\\Theta(n+m)$ | Direct prefix-length array over \`P + "$" + T\` |
| **Boyer–Moore** | $\\Theta(m + \\Sigma)$ | Sublinear $O(n/m)$ | $O(nm)$ | $\\Theta(m + \\Sigma)$ | Right-to-left skipping (used in \`grep\`) |

---

### Immediate Real PYQ & Exam Drills — String Matching

#### PYQ 1 — UGC NET CS (Paper II)
> Match **List-I** with **List-II**:
> - **A.** Dijkstra's Algorithm
> - **B.** Huffman Coding
> - **C.** KMP String Matching
> - **D.** Ford–Fulkerson
> - **List-II:** I. GPS route finding   II. Data compression   III. Text editor search function   IV. Network bandwidth optimization
> - (A) A-II, B-IV, C-I, D-III
> - (B) A-I, B-II, C-III, D-IV
> - (C) A-IV, B-II, C-III, D-I
> - (D) A-IV, B-III, C-II, D-I

> [!ANSWER]
> **Answer:** **(B) A-I, B-II, C-III, D-IV**
>
> **Reasoning:** Dijkstra finds shortest paths for GPS routing (I); Huffman builds prefix codes for lossless data compression (II); KMP executes linear-time pattern search in text editors (III); Ford–Fulkerson solves maximum flow in networks (IV).

#### Drill 2 — KMP Prefix Array (CLRS Standard)
> Compute the KMP LPS ($\\pi$) array for the pattern $P = \\text{"ABABACA"}$ (0-indexed). What is the sum of all entries in the LPS array?
> - (A) $5$
> - (B) $7$
> - (C) $8$
> - (D) $10$

> [!ANSWER]
> **Answer:** **(B) $7$**
>
> **Reasoning:** The 0-indexed LPS values for \`"A B A B A C A"\` are \`[0, 0, 1, 2, 3, 0, 1]\`. Summing them yields $0 + 0 + 1 + 2 + 3 + 0 + 1 = \\mathbf{7}$.

#### Drill 3 — Rabin–Karp Spurious Hits (CLRS Ch. 32 Classic)
> Using Rabin–Karp modulo $q = 11$ (base $d = 10$), how many **spurious hits** occur while searching for pattern $P = 26$ in text $T = 3141592653589793$?
> - (A) $1$
> - (B) $2$
> - (C) $3$
> - (D) $4$

> [!ANSWER]
> **Answer:** **(C) $3$**
>
> **Reasoning:** $26 \\bmod 11 = 4$. Among all $15$ two-digit windows in $T$, four windows have value $\\equiv 4 \\pmod{11}$: \`15\`, \`59\`, \`92\`, and \`26\`. Since \`26\` is the valid match, the remaining **3** (\`15, 59, 92\`) are spurious hits!

> [!BLOG]
> **Blog Deep-Dive — Why KMP Construction Is Always $O(m)$ Even With Nested Fallback Loops**
>
> Students often look at \`while (len != 0) len = lps[len - 1]\` inside KMP's loop and worry it looks quadratic like $O(m^2)$. Here is the quick amortized proof:
> - Every iteration of \`if (pat[i] == pat[len]) { len++; i++; }\` increases \`len\` by **at most $+1$** (at most $m - 1$ times total!).
> - Every fallback step \`len = lps[len - 1]\` strictly **decreases \`len\`** by at least $1$ (since \`lps[k] <= k\`).
> - Since \`len\` starts at $0$ and never drops below $0$, the total number of decreases across the *entire* algorithm cannot exceed the total increases ($< m$)! Hence LPS construction runs in strictly **$\\Theta(m)$** amortized (and worst-case) time!

---

## 5. Algorithm Pseudocode

\`\`\`text
ALGORITHM ComputeLPS(P, m)
    // Computes KMP failure function lps[0..m-1] in Theta(m)
    lps <- array of m zeros
    len <- 0; i <- 1
    while i < m do
        if P[i] == P[len] then
            len <- len + 1
            lps[i] <- len
            i <- i + 1
        else if len != 0 then
            len <- lps[len - 1]
        else
            lps[i] <- 0
            i <- i + 1
    return lps

ALGORITHM KMPSearch(T, P, n, m)
    // Finds all shifts in Theta(n + m) without ever decrementing i
    lps <- ComputeLPS(P, m)
    i <- 0; j <- 0
    while i < n do
        if P[j] == T[i] then
            i <- i + 1; j <- j + 1
        if j == m then
            report match at (i - j)
            j <- lps[j - 1]
        else if i < n and P[j] != T[i] then
            if j != 0 then j <- lps[j - 1]
            else i <- i + 1
\`\`\`

---

## 6. Code Implementations (C and Python Only)

### C Implementation (KMP + Rabin–Karp Rolling Hash)

\`\`\`c
#include <stdio.h>
#include <string.h>
#include <stdlib.h>

/* Build KMP LPS / Prefix array in Theta(m) */
void compute_lps(const char *pat, int m, int lps[]) {
    int len = 0, i = 1;
    lps[0] = 0;
    while (i < m) {
        if (pat[i] == pat[len]) {
            lps[i++] = ++len;
        } else if (len != 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
}

/* KMP Search: Theta(n + m) worst-case */
void kmp_search(const char *pat, const char *txt) {
    int m = (int)strlen(pat);
    int n = (int)strlen(txt);
    int *lps = (int *)malloc((size_t)m * sizeof(int));
    compute_lps(pat, m, lps);

    int i = 0, j = 0;
    while (i < n) {
        if (pat[j] == txt[i]) {
            i++; j++;
        }
        if (j == m) {
            printf("[KMP] Match at index %d\\n", i - j);
            j = lps[j - 1];
        } else if (i < n && pat[j] != txt[i]) {
            if (j != 0) j = lps[j - 1];
            else i++;
        }
    }
    free(lps);
}

/* Rabin-Karp Rolling Hash with explicit verification against spurious hits */
void rabin_karp(const char *pat, const char *txt, int d, int q) {
    int m = (int)strlen(pat);
    int n = (int)strlen(txt);
    int p_hash = 0, t_hash = 0, h = 1;

    for (int i = 0; i < m - 1; i++) h = (h * d) % q;
    for (int i = 0; i < m; i++) {
        p_hash = (d * p_hash + pat[i]) % q;
        t_hash = (d * t_hash + txt[i]) % q;
    }

    int spurious = 0;
    for (int s = 0; s <= n - m; s++) {
        if (p_hash == t_hash) {
            if (strncmp(txt + s, pat, (size_t)m) == 0) {
                printf("[Rabin-Karp] Valid match at index %d\\n", s);
            } else {
                spurious++;
            }
        }
        if (s < n - m) {
            t_hash = (d * (t_hash - txt[s] * h) + txt[s + m]) % q;
            if (t_hash < 0) t_hash += q;
        }
    }
    printf("[Rabin-Karp] Spurious hits (mod %d) = %d\\n", q, spurious);
}

int main(void) {
    const char *pat = "ABABACA";
    int lps[7];
    compute_lps(pat, 7, lps);
    printf("LPS('ABABACA'): ");
    for (int i = 0; i < 7; i++) printf("%d ", lps[i]);
    printf("\\n");

    kmp_search("ABAB", "ABABACABAB");
    rabin_karp("26", "3141592653589793", 10, 11);
    return 0;
}
\`\`\`

---

### Python Implementation (KMP, Rabin–Karp & Z-Algorithm)

\`\`\`python
def compute_lps(pattern: str) -> list[int]:
    """KMP prefix/failure table in Theta(m)."""
    lps = [0] * len(pattern)
    length = 0
    i = 1
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length != 0:
            length = lps[length - 1]
        else:
            lps[i] = 0
            i += 1
    return lps


def kmp_search(text: str, pattern: str) -> list[int]:
    """Returns all starting indices of pattern in text in Theta(n + m)."""
    if not pattern:
        return []
    lps = compute_lps(pattern)
    matches: list[int] = []
    i = j = 0
    while i < len(text):
        if pattern[j] == text[i]:
            i += 1
            j += 1
        if j == len(pattern):
            matches.append(i - j)
            j = lps[j - 1]
        elif i < len(text) and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    return matches


def z_algorithm(pattern: str, text: str) -> list[int]:
    """Linear O(n + m) Z-array pattern matcher using '$' sentinel."""
    concat = f"{pattern}\${text}"
    n = len(concat)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        if i <= right:
            z[i] = min(right - i + 1, z[i - left])
        while i + z[i] < n and concat[z[i]] == concat[i + z[i]]:
            z[i] += 1
        if i + z[i] - 1 > right:
            left, right = i, i + z[i] - 1
    m = len(pattern)
    return [i - m - 1 for i in range(m + 1, n) if z[i] == m]


if __name__ == "__main__":
    print("LPS('ABABACA'):", compute_lps("ABABACA"))
    print("KMP matches:", kmp_search("ABABACABAB", "ABAB"))
    print("Z-algo matches:", z_algorithm("ABAB", "ABABACABAB"))
\`\`\`

---

## 7. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete GATE CS algorithm roadmap and notes.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community algorithm proofs and string-matching notes.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "str-ugcnet-match",
      question:
        "Match List-I (Algorithms) with List-II (Applications):\nA. Dijkstra's  B. Huffman Coding  C. KMP string matching  D. Ford-Fulkerson\nI. GPS routing   II. Data compression   III. Text editor search   IV. Network bandwidth optimization",
      options: [
        "A-II, B-IV, C-I, D-III",
        "A-I, B-II, C-III, D-IV",
        "A-IV, B-II, C-III, D-I",
        "A-IV, B-III, C-II, D-I",
      ],
      correctAnswer: 1,
      explanation:
        "Dijkstra solves GPS shortest paths (I), Huffman solves data compression (II), KMP powers linear text search (III), and Ford-Fulkerson maximizes network flow (IV).",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET Paper II",
      topicTag: "String Matching",
    },
    {
      id: "str-clrs-lps",
      question:
        'For the pattern P = "ABABACA" (0-indexed), what is the sum of all entries in its KMP LPS (prefix/failure) array?',
      options: ["5", "7", "8", "10"],
      correctAnswer: 1,
      explanation:
        'LPS values for "ABABACA" are [0, 0, 1, 2, 3, 0, 1], whose sum is 0 + 0 + 1 + 2 + 3 + 0 + 1 = 7.',
      difficulty: "medium",
      type: "MCQ",
      topicTag: "KMP Algorithm",
    },
    {
      id: "str-clrs-rk-spurious",
      question:
        "Using Rabin-Karp modulo q = 11 (base 10) for pattern P = 26 and text T = 3141592653589793, how many spurious hits occur?",
      options: ["1", "2", "3", "4"],
      correctAnswer: 2,
      explanation:
        "26 mod 11 = 4. The windows congruent to 4 mod 11 are 15, 59, 92, and 26. Subtracting the valid match (26) leaves 3 spurious hits.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Rabin-Karp",
    },
  ],
};
