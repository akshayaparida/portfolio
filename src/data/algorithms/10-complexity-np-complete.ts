import { LearningModule } from "@/types/learning";

export const complexityNpCompleteModule: LearningModule = {
  id: "10-complexity-np-complete",
  title: "11. NP-Completeness & Complexity Classes",
  description:
    "P, NP, Co-NP, NP-Hard & NP-Complete classes, polynomial-time reductions, Cook-Levin theorem, Karp's 21 problems, pseudo-polynomial vs polynomial time, 2-approximation for Vertex Cover, pseudocode, C & Python implementations, and 6 verified GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "NP-Completeness",
    "Complexity Classes",
    "Reductions",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# NP-Completeness, Reductions & Intractability

In **PracticePaper.in GATE CS** and **UGC NET Paper II (Theory of Computation & Algorithms)**, complexity theory tests **exact set inclusions** ($P \\subseteq NP$, $\\text{NPC} = NP \\cap \\text{NP-Hard}$), **polynomial-time reduction direction** ($A \\le_p B$), **pseudo-polynomial traps** (0/1 Knapsack & Subset Sum), and **classic P vs NP-Complete boundaries** (2-SAT vs 3-SAT, Eulerian vs Hamiltonian).

---

## 1. Decision Problems, DTM vs NTM & Polynomial Time

1. **Decision vs. Optimization Problems:**
   - *Optimization:* "Find the **minimum** vertex cover in graph $G$." (Belongs to NPO / NP-Hard, **not** strictly in NP).
   - *Decision:* "Does $G$ have a vertex cover of size **$\\le k$**?" (Yes/No output — NP-Completeness is strictly defined for **decision problems**).
2. **Deterministic (DTM) vs. Nondeterministic (NTM) Turing Machine:**
   - **DTM:** Unique next transition at each step. Solves **Class P** in $O(n^k)$ time.
   - **NTM:** Can guess a polynomial-length certificate (witness) and verify it deterministically in $O(n^k)$ time.
3. **Tractable vs. Intractable:**
   - **Polynomial ($O(n^k)$):** Considered tractable/efficient ($n, n^2, n^3$).
   - **Exponential ($O(2^n), O(n!)$):** Considered intractable as $n$ grows.

---

## 2. The Complexity Universe: P, NP, Co-NP, NP-Hard & NP-Complete

\`\`\`text
                  Complexity Universe (Assuming P != NP)
    +-------------------------------------------------------------+
    |                         NP-HARD                             |
    |  (Halting Problem, TSP Optimization, Circuit Minimization)  |
    |                                                             |
    |          +--------------------------------------+           |
    |          |                 NP                   |           |
    |          |    +---------------------------+     |           |
    |          |    |        NP-COMPLETE        |     |           |
    |          |    | (3-SAT, Clique, SubSetSum)|     |           |
    |          |    +---------------------------+     |           |
    |          |                                      |           |
    |          |         +---------------+            |           |
    |          |         |       P       |            |           |
    |          |         | (Sort, 2-SAT, |            |           |
    |          |         |  Euler, MST)  |            |           |
    |          |         +---------------+            |           |
    |          +--------------------------------------+           |
    +-------------------------------------------------------------+
\`\`\`

- **Class $P$:** Decision problems **solvable** in polynomial time by a DTM.
- **Class $NP$:** Decision problems **verifiable** in polynomial time by a DTM given a polynomial-size certificate. Every problem in $NP$ is **decidable** (brute-force over all certificates takes exponential time, never undecidable).
- **Class $\\text{Co-NP}$:** Complements of problems in $NP$ ("NO" instances have polynomial-time verifiable certificates, e.g., Tautology / Unsatisfiability).
- **NP-Hard:** A problem $H$ such that $\\forall L \\in NP, \\; L \\le_p H$. $H$ does **not** have to be in $NP$ (e.g., the **Halting Problem** is NP-Hard and undecidable!).
- **NP-Complete (NPC):** $X \\in NP \\;\\land\\; X \\in \\text{NP-Hard}$. If **any** NPC problem is solved in polynomial time, then **$P = NP$**.

---

## 3. Polynomial-Time Reductions

If $A$ reduces to $B$ in polynomial time (**$A \\le_p B$**), there exists a polynomial-time computable function $f$ such that $x \\in A \\iff f(x) \\in B$. Meaning: **$B$ is at least as hard as $A$**.

\`\`\`text
   Input x for A  ---> [ Poly-Time Transform f(x) ] ---> Input f(x) for B
                                                               |
                                                        [ Solver for B ]
                                                               |
   Answer for A   <-------------------------------------  Yes / No
\`\`\`

### Exam Deduction Rules (Zero-Mistake Matrix)
- **Easiness flows backward:** If $A \\le_p B$ and $B \\in P \\implies A \\in P$.
- **Hardness flows forward:** If $A \\le_p B$ and $A \\in \\text{NP-Hard} \\implies B \\in \\text{NP-Hard}$.
- **To prove a new problem $Y$ is NP-Complete:**
  1. Show **$Y \\in NP$** (give a poly-time verifier).
  2. Pick a **known** NPC problem $X$ and reduce **$X \\le_p Y$** (NOT $Y \\le_p X$!).
- **Classic Traps:**
  - $A \\le_p B$ and $A \\in P$ tells us **nothing** about $B$.
  - $A \\le_p B$ and $B \\in \\text{NPC}$ tells us **nothing** about $A$ (except $A \\in NP$ if $B \\in NP$).

---

## 4. Cook–Levin Theorem, Karp's Chain & P vs NPC Boundaries

### Cook–Levin Theorem (1971)
**Boolean Satisfiability (SAT)** was the **first** problem proven NP-Complete from first principles by encoding any NTM computation tableau into a polynomial-size Boolean formula.

### Standard Reduction Chain
$$\\text{Circuit-SAT} \\le_p \\text{SAT} \\le_p \\text{3-SAT} \\le_p \\text{Clique} \\le_p \\text{Independent Set} \\le_p \\text{Vertex Cover} \\le_p \\text{Hamiltonian Cycle} \\le_p \\text{TSP (Decision)}$$

| Problem | Description | Complexity Status |
| :--- | :--- | :--- |
| **2-SAT (2CNFSAT)** | At most 2 literals per clause | **In P** ($O(V + E)$ via Implication Graph SCCs) |
| **3-SAT** | 3 literals per clause | **NP-Complete** |
| **Eulerian Tour** | Traverse every edge once | **In P** ($O(V + E)$ degree check) |
| **Hamiltonian Cycle** | Visit every vertex once | **NP-Complete** |
| **Shortest Simple Path** | Min-weight path (no neg cycles) | **In P** (Dijkstra / Bellman–Ford) |
| **Longest Simple Path** | Max-weight simple path | **NP-Complete** |
| **Subset Sum / 0-1 Knapsack** | Decision version with target $W$ | **NP-Complete** ($O(nW)$ is pseudo-polynomial!) |
| **Halting Problem** | Does program $M$ halt on $w$? | **Undecidable** (NP-Hard, NOT in NP) |

---

### Immediate Real GATE CS & UGC NET PYQs — Complexity Classes

#### PYQ 1 — GATE CSE 2006
> Let $S$ be an NP-complete problem and $Q$ and $R$ be two other problems not known to be in NP. $Q$ is polynomial-time reducible to $S$ ($Q \\le_p S$) and $S$ is polynomial-time reducible to $R$ ($S \\le_p R$). Which one of the following statements is true?
> - (A) $R$ is NP-complete
> - (B) $R$ is NP-hard
> - (C) $Q$ is NP-complete
> - (D) $Q$ is NP-hard

> [!ANSWER]
> **Answer:** **(B) $R$ is NP-hard**
>
> **Reasoning:** Since $S$ is NP-complete (hence NP-hard) and $S \\le_p R$, hardness flows forward: $R$ is **NP-hard**. However, $R$ is *not known to be in NP*, so we cannot conclude $R$ is NP-complete. Meanwhile, $Q \\le_p S$ tells us $Q$ is no harder than $S$, which implies neither NP-completeness nor NP-hardness for $Q$.

#### PYQ 2 — GATE CSE 2009
> Let $X$ be a problem that belongs to the class NP. Then which one of the following is TRUE?
> - (A) There is no polynomial time algorithm for $X$.
> - (B) If $X$ can be solved deterministically in polynomial time, then $P = NP$.
> - (C) If $X$ is NP-hard, then it is NP-complete.
> - (D) $X$ may be undecidable.

> [!ANSWER]
> **Answer:** **(C) If $X$ is NP-hard, then it is NP-complete.**
>
> **Reasoning:** By definition, $\\text{NP-Complete} = \\text{NP} \\cap \\text{NP-Hard}$. Since $X \\in \\text{NP}$ is given, adding $X \\in \\text{NP-Hard}$ makes $X$ NP-complete. (A) fails because $P \\subseteq NP$; (B) fails unless $X$ is NP-hard; (D) fails because every problem in $NP$ is decidable.

#### PYQ 3 — GATE CSE 2014 (Set 3)
> Consider the decision problem \`2CNFSAT\` defined as $\\{\\Phi \\mid \\Phi \\text{ is a satisfiable propositional formula in CNF with at most two literals per clause}\\}$. The decision problem \`2CNFSAT\` is:
> - (A) NP-Complete
> - (B) solvable in polynomial time by reduction to directed graph reachability
> - (C) solvable in constant time since any input instance is satisfiable
> - (D) NP-hard, but not NP-complete

> [!ANSWER]
> **Answer:** **(B) solvable in polynomial time by reduction to directed graph reachability**
>
> **Reasoning:** Each clause $(a \\lor b)$ is equivalent to two implications $(\\neg a \\to b)$ and $(\\neg b \\to a)$. Building this implication graph and checking Strongly Connected Components (Tarjan/Kosaraju) solves 2-SAT in linear $O(V + E)$ time.

#### PYQ 4 — GATE CSE 2015 (Set 2)
> Consider two decision problems $Q_1, Q_2$ such that $Q_1$ reduces in polynomial time to 3-SAT and 3-SAT reduces in polynomial time to $Q_2$. Then which one of the following is consistent with the above statement?
> - (A) $Q_1$ is in NP, $Q_2$ is NP-hard
> - (B) $Q_2$ is in NP, $Q_1$ is NP-hard
> - (C) Both $Q_1$ and $Q_2$ are in NP
> - (D) Both $Q_1$ and $Q_2$ are NP-hard

> [!ANSWER]
> **Answer:** **(A) $Q_1$ is in NP, $Q_2$ is NP-hard**
>
> **Reasoning:** $Q_1 \\le_p \\text{3-SAT}$ and $\\text{3-SAT} \\in \\text{NP}$ means $Q_1$ can be reduced to an NP problem in polynomial time, so $Q_1 \\in \\text{NP}$. $\\text{3-SAT} \\le_p Q_2$ pushes hardness forward, so $Q_2$ is **NP-hard** (not necessarily in NP).

#### PYQ 5 — UGC NET CS (October 2022, Paper II)
> Consider the following statements regarding approximation algorithms:
> - **Statement I:** Vertex-cover is a polynomial-time 2-approximation algorithm.
> - **Statement II:** TSP-tour is a polynomial-time 3-approximation algorithm for the travelling salesman problem with the triangle inequality.
> - (A) Statement I is true and Statement II is false
> - (B) Statement I and Statement II are true
> - (C) Statement I is false and Statement II is true
> - (D) Statement I and Statement II are false

> [!ANSWER]
> **Answer:** **(B) Statement I and Statement II are true**
>
> **Reasoning:** Picking both endpoints of arbitrary maximal-matching edges yields a **2-approximation** for Minimum Vertex Cover in $O(V + E)$ time. For Metric TSP (with triangle inequality), the MST-doubling algorithm already guarantees a **2-approximation** (and Christofides gives $1.5$-approximation), which trivially satisfies being within a factor of $3$ of optimal in polynomial time.

#### PYQ 6 — UGC NET CS (June 2023 / Jan 2025)
> Consider the following statements:
> - **A.** If some NP-complete problem can be solved in polynomial time, then $P = NP$.
> - **B.** All NP-complete problems are NP-hard problems.
> - **C.** If an NP-hard problem can be solved in polynomial time, then all NP-complete problems can be solved in polynomial time.
> - **D.** The Hamiltonian Circuit problem is not NP-complete.
> - (A) A, B and C only
> - (B) B, C and D only
> - (C) C, D and A only
> - (D) D, A and B only

> [!ANSWER]
> **Answer:** **(A) A, B and C only**
>
> **Reasoning:** A, B, and C are direct consequences of the definitions of NP-Complete and NP-Hard. Statement D is false because Hamiltonian Circuit is one of Karp's classic 21 NP-Complete problems.

> [!BLOG]
> **Blog Deep-Dive — Why $O(nW)$ Subset Sum / 0-1 Knapsack Does NOT Mean $P = NP$**
>
> In binary, representing target sum $W$ takes $b = \\lceil \\log_2 W \\rceil$ bits, so $W = 2^b$. An algorithm running in $O(nW) = O(n \\cdot 2^b)$ is **exponential in the input bit-length $b$**! This is called **pseudo-polynomial time** (weakly NP-complete), whereas true polynomial time must be $O((n + \\log W)^k)$.

---

## 5. Algorithm Pseudocode (Verifiers & 2-Approximation)

\`\`\`text
ALGORITHM Verify_Vertex_Cover(E, candidate, k):
    IF |candidate| > k: RETURN FALSE
    coverSet <- hash_set(candidate)
    FOR each edge (u, v) in E:
        IF u NOT IN coverSet AND v NOT IN coverSet:
            RETURN FALSE
    RETURN TRUE    // Runs in O(|V| + |E|) polynomial time!

ALGORITHM Approx_Vertex_Cover_2(V, E):
    C <- empty set
    E_prime <- E
    WHILE E_prime is not empty:
        Pick an arbitrary edge (u, v) from E_prime
        C <- C union {u, v}
        Remove from E_prime every edge incident to u or v
    RETURN C       // Guaranteed |C| <= 2 * |OPT|
\`\`\`

---

## 6. Code Implementations (C and Python Only)

### C Implementation (Subset Sum Certificate Verifier in Polynomial Time)

\`\`\`c
#include <stdio.h>
#include <stdbool.h>

bool verifySubsetSum(const int originalSet[], int setSize,
                     const int candidate[], int candSize, int target) {
    long long sum = 0;

    for (int i = 0; i < candSize; i++) {
        bool exists = false;
        for (int j = 0; j < setSize; j++) {
            if (originalSet[j] == candidate[i]) {
                exists = true;
                break;
            }
        }
        if (!exists) return false;
        sum += candidate[i];
    }
    return sum == target;
}

int main(void) {
    int set[] = {3, 34, 4, 12, 5, 2};
    int cert[] = {4, 5};
    printf("Certificate valid for target 9: %s\\n",
           verifySubsetSum(set, 6, cert, 2, 9) ? "YES" : "NO");
    return 0;
}
\`\`\`

### Python Implementation (3-SAT Verifier + 2-Approx Vertex Cover)

\`\`\`python
from typing import Dict, List, Set, Tuple


def verify_3sat(clauses: List[List[int]], assignment: Dict[int, bool]) -> bool:
    for clause in clauses:
        if not any(
            (assignment.get(abs(lit), False) if lit > 0 else not assignment.get(abs(lit), False))
            for lit in clause
        ):
            return False
    return True


def approx_vertex_cover(edges: List[Tuple[int, int]]) -> Set[int]:
    cover: Set[int] = set()
    remaining = list(edges)
    while remaining:
        u, v = remaining[0]
        cover.update((u, v))
        remaining = [(a, b) for (a, b) in remaining if a not in (u, v) and b not in (u, v)]
    return cover


if __name__ == "__main__":
    clauses = [[1, -2, 3], [-1, 2, 3]]
    print("3-SAT verified:", verify_3sat(clauses, {1: True, 2: False, 3: True}))
    print("2-Approx Vertex Cover:", approx_vertex_cover([(0, 1), (1, 2), (2, 3), (3, 0)]))
\`\`\`

---

## 7. Recommended Blogs & Deeper Reading

- **[PracticePaper.in — GATE CSE Algorithms Hub](https://practicepaper.in/gate-cse/algorithm)** — Complete GATE CS algorithm roadmap and complexity notes.
- **[GATE Overflow — P, NP, NP-Complete, NP-Hard Archive](https://gatecse.in/p-np-np-complete-np-hard/)** — Curated community discussions on GATE reduction traps.
`,
  subModules: [],
  practiceQuiz: [
    {
      id: "npc-gate2006-reduction",
      question:
        "Let S be an NP-complete problem and Q and R be two other problems not known to be in NP. Q is polynomial-time reducible to S (Q <=p S) and S is polynomial-time reducible to R (S <=p R). Which one of the following statements is true?",
      options: [
        "R is NP-complete",
        "R is NP-hard",
        "Q is NP-complete",
        "Q is NP-hard",
      ],
      correctAnswer: 1,
      explanation:
        "Since S is NP-complete (hence NP-hard) and S <=p R, R is NP-hard. Because R is not known to be in NP, we cannot conclude R is NP-complete.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE 2006",
      topicTag: "NP-Completeness",
    },
    {
      id: "npc-gate2009-np-hard",
      question:
        "Let X be a problem that belongs to the class NP. Then which one of the following is TRUE?",
      options: [
        "There is no polynomial time algorithm for X.",
        "If X can be solved deterministically in polynomial time, then P = NP.",
        "If X is NP-hard, then it is NP-complete.",
        "X may be undecidable.",
      ],
      correctAnswer: 2,
      explanation:
        "By definition, a problem is NP-complete iff it is in NP and is NP-hard. Since X is in NP, if X is also NP-hard, it is NP-complete.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE 2009",
      topicTag: "Complexity Classes",
    },
    {
      id: "npc-gate2014-2cnfsat",
      question:
        "The decision problem 2CNFSAT (satisfiable CNF formula with at most two literals per clause) is:",
      options: [
        "NP-Complete",
        "solvable in polynomial time by reduction to directed graph reachability",
        "solvable in constant time since any input instance is satisfiable",
        "NP-hard, but not NP-complete",
      ],
      correctAnswer: 1,
      explanation:
        "2-SAT reduces to finding Strongly Connected Components (reachability) in an implication graph in O(V + E) polynomial time.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE 2014",
      topicTag: "2-SAT",
    },
    {
      id: "npc-gate2015-q1q2",
      question:
        "Consider two decision problems Q1, Q2 such that Q1 reduces in polynomial time to 3-SAT and 3-SAT reduces in polynomial time to Q2. Which one is consistent with the above statement?",
      options: [
        "Q1 is in NP, Q2 is NP-hard",
        "Q2 is in NP, Q1 is NP-hard",
        "Both Q1 and Q2 are in NP",
        "Both Q1 and Q2 are NP-hard",
      ],
      correctAnswer: 0,
      explanation:
        "Q1 <=p 3-SAT implies Q1 is in NP (since 3-SAT is in NP). 3-SAT <=p Q2 implies Q2 is NP-hard.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE 2015",
      topicTag: "Reductions",
    },
    {
      id: "npc-ugcnet2022-approx",
      question:
        "Statement I: Vertex-cover is a polynomial-time 2-approximation algorithm.\nStatement II: TSP-tour is a polynomial-time 3-approximation algorithm for the travelling salesman problem with the triangle inequality.\nWhich is correct?",
      options: [
        "Statement I is true and Statement II is false",
        "Statement I and Statement II are true",
        "Statement I is false and Statement II is true",
        "Statement I and Statement II are false",
      ],
      correctAnswer: 1,
      explanation:
        "Greedy maximal-matching Vertex Cover gives a 2-approximation, and Metric TSP has a polynomial-time 2-approximation (hence <= 3-approximation) via MST doubling.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "UGC NET Oct 2022",
      topicTag: "Approximation",
    },
    {
      id: "npc-ugcnet2023-statements",
      question:
        "Which statements are true?\nA. If some NP-complete problem can be solved in polynomial time, then P = NP.\nB. All NP-complete problems are NP-hard problems.\nC. If an NP-hard problem can be solved in polynomial time, then all NP-complete problems can be solved in polynomial time.\nD. The Hamiltonian Circuit problem is not NP-complete.",
      options: [
        "A, B and C only",
        "B, C and D only",
        "C, D and A only",
        "D, A and B only",
      ],
      correctAnswer: 0,
      explanation:
        "A, B, and C are true by definition; D is false because Hamiltonian Circuit is a classic NP-complete problem.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "UGC NET 2023",
      topicTag: "NP-Completeness",
    },
  ],
};
