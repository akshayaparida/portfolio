import type { PyqDiagramId } from "@/components/PyqDiagrams";

export interface CurajPyqTable {
  headers: string[];
  rows: string[][];
}

export interface CurajPyqQuestion {
  id: string;
  qCode: string;
  title: string;
  sources: string[];
  badge?: string;
  prompts: string[];
  diagramId?: PyqDiagramId;
  table?: CurajPyqTable;
  matrixBox?: string;
  codeSnippet?: string;
  verifiedAnswer: string;
}

export interface CurajPyqSection {
  id: string;
  unitLabel: string;
  subtitle: string;
  isWarning?: boolean;
  warningText?: string;
  questions: CurajPyqQuestion[];
}

export interface CurajPyqCourseBank {
  courseCode: string;
  courseSlug: string;
  shortLabel: string;
  courseTitle: string;
  papersReviewed: string[];
  overviewSummary: string;
  sections: CurajPyqSection[];
}

export const curajPyqBanks: CurajPyqCourseBank[] = [
  // ==========================================================
  // 1. ARTIFICIAL INTELLIGENCE (6.0CSC01 / CSC-401 / CSC-407)
  // ==========================================================
  {
    courseCode: "6.0CSC01",
    courseSlug: "ai",
    shortLabel: "AI (6.0CSC01)",
    courseTitle: "Introduction to Artificial Intelligence",
    papersReviewed: [
      "6.0CSC01 CIA I (Sept 2026, 20m)",
      "MAI-411 CIA I (Dec 2024, 20m)",
      "CSC-401 CIA II (Nov 2025, 20m)",
      "CSC-401 ESE (Dec 2024, 60m)",
      "M.Sc. 3-Hr Paper (Q1–Q4, 60m)",
      "CSC-407 AI Lab ESE (60m)",
    ],
    overviewSummary:
      "Every AI PYQ from all 6 CURAJ exam papers grouped by official 6.0CSC01 Units 1–6 plus the Core Knowledge Representation & Logic unit.",
    sections: [
      {
        id: "ai-unit-1",
        unitLabel:
          "UNIT 1 — Introduction, Intelligent Agents, State Space & Uninformed Search",
        subtitle:
          "Turing Test, AI Technique, Production Systems, Water Jug, Missionaries & Cannibals, BFS, DFS, DFID, and UCS.",
        questions: [
          {
            id: "ai-u1-1",
            qCode: "U1.1",
            title:
              "AI Definition, AI Technique, Intelligent Agents & Task Domains",
            badge: "Repeats 3x",
            sources: ["Sept 26 Q1 [4]", "MAI-411 Q1 [4]", "ESE Q5"],
            prompts: [
              'What is "Artificial Intelligence" and "Artificial Technique"? Briefly explain how AI Technique can be represented, and list out task/application domains of AI.',
              "Define Task domain of AI, Intelligent Agents, and AI Technique.",
            ],
            verifiedAnswer:
              "AI builds rational agents that perceive and act intelligently. AI Technique organizes messy, voluminous, changing knowledge using search & heuristics. Agents act autonomously via PEAS (Simple Reflex, Model-Based, Goal-Based, Utility-Based, Learning). Domains: Mundane (Vision, NLP, Robotics), Formal (Games, Theorem Proving), Expert (Medical, Finance).",
          },
          {
            id: "ai-u1-2",
            qCode: "U1.2",
            title: "Water Jug Problem (5-Gallon & 3-Gallon → 4 Gallons)",
            badge: "Repeats 2x",
            sources: ["Sept 26 Q2 [8]", "M.Sc. 3-Hr Q4 [15]"],
            prompts: [
              "Given an unmarked 5-gallon jug and 3-gallon jug plus a water pump, how do you get exact 4 gallons of water in the 5-gallon jug? Describe the state space (and implement in Python for the 3-Hr paper).",
            ],
            verifiedAnswer:
              "State space (x, y) with 0 ≤ x ≤ 5, 0 ≤ y ≤ 3; Start (0, 0), Goal (4, y). Optimal 6-step path: (0,0) → (5,0) → (2,3) → (2,0) → (0,2) → (5,2) → (4,3).",
          },
          {
            id: "ai-u1-3",
            qCode: "U1.3",
            title: "10-City Courier Graph (Alphabetical BFS vs DFS Trace)",
            sources: ["CIA I Sept 2026 Q3 [8]"],
            prompts: [
              "A courier operates in 10 cities A..J (A = start, J = goal). Neighbours are explored alphabetically and marked visited when added to queue/stack: (a) Apply BFS; (b) Apply DFS; (c) Compare shortest route, time/space complexity, completeness, and optimality.",
            ],
            diagramId: "ai-courier-10",
            verifiedAnswer:
              "BFS visits A, B, C, D, E, F, G, H, I, J; shortest path A → C → G → J (3 edges), Complete & Optimal, Space O(b^d). DFS visits A, B, E, I, H, D, J; path A → B → E → I → J (4 edges), Space O(b·m).",
          },
          {
            id: "ai-u1-4",
            qCode: "U1.4",
            title:
              "Production Systems, Evaluation Criteria & Blind Search Comparisons",
            sources: [
              "ESE Q1 OR(a)",
              "ESE Q3(a) [3]",
              "ESE Q4 OR(b) [6]",
              "ESE Q6 [10]",
            ],
            prompts: [
              "What is a production system? Explain with an example and characteristics. [ESE Q1 OR(a)]",
              "Mention the four criteria for evaluating a search strategy. [ESE Q3(a) — 3m]",
              "Write DFS algorithm (merits/demerits), differentiate DFS vs DFID, and give DFID time & space complexity. [ESE Q4 OR(b) — 6m]",
              "Differentiate: (i) Uniform Cost Search vs Branch-and-Bound; (ii) BFS vs DFS. [ESE Q6 — 10m]",
            ],
            verifiedAnswer:
              "4 Evaluation Criteria: Completeness, Optimality, Time Complexity, Space Complexity. DFID gets BFS completeness & optimality in DFS O(b·d) memory and O(b^d) time. UCS expands lowest g(n) without an upper bound; Branch-and-Bound tracks best goal bound so far and prunes worse partial paths.",
          },
          {
            id: "ai-u1-5",
            qCode: "U1.5",
            title:
              "Directed DFS Graph, Cycle Detection & Missionaries–Cannibals (BFS)",
            sources: ["CSC-407 AI Lab ESE Q4 [15]"],
            prompts: [
              "Using the directed graph below: (a) Are there any cycles present? (b) Trace DFS to reach goal J. (c) If goal state is F, would DFS find it?",
              "OR: Perform the Missionaries and Cannibals problem (3M, 3C, 2-person boat) using BFS.",
            ],
            diagramId: "ai-dfs-cycle",
            verifiedAnswer:
              "(a) Yes — cycles S → C → F → S and D → G → H → D. (b) Graph DFS (with visited set) backtracks out of A→D→G→H and finds J via S → B → E → J. (c) Without cycle checking, tree DFS gets stuck forever in D → G → H → D and misses F; with a visited set, yes (S → C → F). Missionaries & Cannibals BFS: 11 boat crossings from (3,3,L) to (0,0,R).",
          },
        ],
      },
      {
        id: "ai-unit-2",
        unitLabel:
          "UNIT 2 — Informed Search, A*, Local Search & Means-End Analysis",
        subtitle:
          "Highest-weight unit across CIAs, ESE, and AI Lab: MEA, Hill Climbing, 8-Puzzle, Simulated Annealing, A*, and Optimality Proof.",
        questions: [
          {
            id: "ai-u2-1",
            qCode: "U2.1",
            title:
              "Means-End Analysis, Hill Climbing, 8-Puzzle & Simulated Annealing",
            sources: ["CIA II Q1 [4]", "ESE Q1 [10]", "ESE Q6 OR(a)"],
            prompts: [
              '"Means-End Analysis is a mixture of forward and backward solving strategies." Comment with algorithm and suitable example.',
              "What is Hill Climbing? Explain local maxima. Solve 8-puzzle using Hill Climbing: Start [1,2,3 / 8,5,6 / 4,7,_] → Goal [1,2,3 / 4,5,6 / 7,8,_].",
              "Define Simulated Annealing.",
            ],
            verifiedAnswer:
              "8-puzzle Start Manhattan distance h2 = 2(tile 8) + 0(5) + 1(4) + 1(7) = 4 (Goal = 0). Hill Climbing halts on Local Maxima, Plateaus, and Ridges; Simulated Annealing escapes local peaks via downhill acceptance probability e^(-ΔE/T).",
          },
          {
            id: "ai-u2-2",
            qCode: "U2.2",
            title:
              "Best-First Search, A* Algorithm & Optimality Conditions / Proof",
            badge: "Repeats 3x",
            sources: ["CIA II Q2,Q3 [10]", "ESE Q2", "ESE Q2 OR(a) [5]"],
            prompts: [
              'Write A* algorithm to describe "Best first search" with advantages over Greedy Best-First Search (pros & cons).',
              "In what circumstances will A* give an optimal solution, and prove the optimality of A*?",
            ],
            verifiedAnswer:
              "A* expands lowest f(n) = g(n) + h(n). Optimal on tree search when h is admissible (h(n) ≤ h*(n)) and on graph search when h is consistent (h(u) ≤ c(u,v) + h(v)). Proof by contradiction: if suboptimal goal G2 were popped before optimal goal G*, some frontier ancestor n on optimal path satisfies f(n) = g(n)+h(n) ≤ g*(n)+h*(n) = C* < f(G2), contradicting priority queue order.",
          },
          {
            id: "ai-u2-3",
            qCode: "U2.3",
            title:
              "Weighted S → G Graph Search (A*/AO*) & 12-Node BFS / A* Trace",
            sources: ["M.Sc. 3-Hr Paper Q2 [15] & Q3 [15]"],
            prompts: [
              "Apply A* / AO* on the 7-node weighted graph from S(h=7) to G(h=0).",
              "Consider the 12-node search graph S(1)..G(0): (a) Apply unweighted BFS to find the shortest hop path; (b) Apply A* search to analyse for the best goal state.",
            ],
            diagramId: "ai-weighted-sg",
            verifiedAnswer:
              "7-Node S → G Graph: A* expands S, D, B, E, C, G → optimal path S → D → B → E → G (total cost = 7). 12-Node Graph (shown below in U2.3b): BFS visits S, A, B, C, D, E, F, H, I, G (shortest hops: S → C → E → G); A* finds minimum cost path S → A → D → H → I → G (cost = 14); note h(I)=11 > 3 is non-admissible!",
          },
          {
            id: "ai-u2-3b",
            qCode: "U2.3b",
            title: "12-Node Search Graph Diagram (M.Sc. 3-Hr Q3)",
            sources: ["M.Sc. 3-Hr Paper Q3 [15]"],
            prompts: [
              "S is the start node and G is the goal state (heuristic h shown inside parentheses on each node; edge weights on arrows):",
            ],
            diagramId: "ai-12node",
            verifiedAnswer:
              "BFS shortest hops: S → C → E → G (3 edges). A* optimal weighted path: S → A → D → H → I → G (cost = 4 + 5 + 1 + 1 + 3 = 14).",
          },
          {
            id: "ai-u2-4",
            qCode: "U2.4",
            title:
              "Admissibility vs Consistency Heuristic Test (5-Node Undirected Graph)",
            sources: ["CSC-407 AI Lab ESE Q2 [15]"],
            prompts: [
              "Undirected graph with Goal = F: edges A–B(69), A–E(135), B–D(75), D–E(165), D–F(180), E–F(80). Given heuristics for (A, B, D, E, F): h1 = {200, 247, 162, 72, 0} and h2 = {205, 270, 175, 82, 0}. Check admissibility and consistency.",
            ],
            verifiedAnswer:
              "True shortest distances h* = {A:215, B:255, D:180, E:80, F:0}. h1 is Admissible (all values ≤ h*) but NOT Consistent (h1(B)=247 > 75 + h1(D)=237). h2 is Neither (overestimates B: 270 > 255 and E: 82 > 80).",
          },
        ],
      },
      {
        id: "ai-unit-3",
        unitLabel: "UNIT 3 — Adversarial Search & Game Playing",
        subtitle:
          "Minimax values, Alpha-Beta pruning (α ≥ β cutoffs), optimal move ordering, and search enhancements.",
        questions: [
          {
            id: "ai-u3-1",
            qCode: "U3.1",
            title:
              "Adversarial Search vs Game Playing & Minimax Performance Modifications",
            sources: ["CIA II Nov 2025 Q4 [3] & Q5 [3]"],
            prompts: [
              "Differentiate between adversarial search and game playing in AI. [3m]",
              "In addition to Alpha-Beta pruning, what modifications to Minimax can improve performance? [3m]",
            ],
            verifiedAnswer:
              "Adversarial search models conflicting utility trees; game playing adds depth cutoffs & evaluation heuristics for real-time play. Extra speedups: Move Ordering / Killer Heuristic, Transposition Tables, Iterative Deepening, Quiescence Search, Null-Move Pruning.",
          },
          {
            id: "ai-u3-2",
            qCode: "U3.2",
            title: "All 3 CURAJ Minimax & Alpha-Beta Game Trees",
            badge: "Guaranteed Numerical",
            sources: ["ESE Q3(b) [7]", "M.Sc. Q1 [15]", "AI Lab Q3 [15]"],
            prompts: [
              "1. ESE Q3(b) [7m]: Root MAX → Left MIN { E(MAX):[Min(4,3,8), Min(2,1)], F(MAX):[Min(4,2,3)], G(MAX):[Min(6,4), 7, Min(5,2)] }; Right MIN { H(MAX):[Min(1,9,0)], I(MAX):[Min(4,3), 0], J(MAX):[Min(2,8,4), Min(3,7), Min(5,4,1)] }.",
              "2. M.Sc. Q1 [15m]: Tree A(MAX) → B(MIN)[E(MAX)[9, M(MIN)[1,2]], 7], C(MIN)[5,3], D(MIN)[I(MAX)[N(MIN)[1,5,9], 2], 6, K(MAX)[8,3,9]]. Find Minimax + best-case Alpha-Beta move ordering.",
              "3. Lab Q3 [15m]: MAX → MIN[MAX(3,5), MAX(1,5,7), MAX(3,8,2,5)], MIN[MAX(7,6), MAX(2,9,4), MAX(3,8,7,4)], MIN[MAX(4,3), MAX(5,6,9), MAX(9,8,9)].",
            ],
            verifiedAnswer:
              "(1) ESE Q3(b): max(min(3,2,7), min(0,3,3)) = max(2, 0) = 2 (right MIN branch prunes once β = 0 ≤ α = 2). (2) M.Sc. Q1: max(min(9,7), min(5,3), min(2,6,9)) = max(7, 3, 2) = 7. (3) Lab Q3: max(min(5,7,8), min(7,9,8), min(4,9,9)) = max(5, 7, 4) = 5.",
          },
        ],
      },
      {
        id: "ai-unit-4",
        unitLabel:
          "UNIT 4 + AI LAB — Constraint Satisfaction Problems (CSP) & Prolog",
        subtitle:
          "MRV & LCV heuristics, Cryptarithmetic CSPs, and recursive Prolog rules.",
        questions: [
          {
            id: "ai-u4-1",
            qCode: "U4.1",
            title: "Why Choose MRV & LCV Heuristics in CSP Backtracking?",
            sources: ["ESE Dec 2024 Q1 OR(b)"],
            prompts: [
              "Why choose MRV (Most Constrained Variable / Minimum Remaining Values) and LCV (Least Constraining Value) heuristics in CSP search?",
            ],
            verifiedAnswer:
              "MRV picks which variable next (fewest legal options left = fail-first, shrinks tree immediately). LCV picks which value next (leaves maximum choices available for neighbours to avoid backtracking).",
          },
          {
            id: "ai-u4-2",
            qCode: "U4.2",
            title: "Cryptarithmetic CSP: CROSS + ROADS = DANGER",
            badge: "Important Numerical",
            sources: ["ESE Dec 2024 Q6 OR(b) [6]"],
            prompts: [
              "Solve the Cryptarithmetic constraint satisfaction puzzle where every distinct letter maps to a unique digit 0..9 (no leading zeros): CROSS + ROADS = DANGER.",
            ],
            verifiedAnswer:
              "Leading carry forces D = 1 → Unique solution: 96233 + 62513 = 158746 (C=9, R=6, O=2, S=3, A=5, D=1, N=8, G=7, E=4).",
          },
          {
            id: "ai-u4-3",
            qCode: "U4.3",
            title: "Recursive Prolog Programming (Farmyard Puzzle & Exponent)",
            sources: ["CSC-407 AI Lab ESE Q1 [15]"],
            prompts: [
              "(a) Farmyard chickens (2 feet) & rabbits (4 feet): total M heads and N feet — solve in Prolog for M=2, N=6 and total 40 animals. (b) Write recursive Prolog code to compute exponent X^Y.",
            ],
            codeSnippet: `solve(M, N, C, R) :-
    R is (N - 2*M) // 2,
    C is M - R,
    C >= 0, R >= 0,
    2*C + 4*R =:= N.

pow(_, 0, 1).
pow(X, Y, P) :- Y > 0, Y1 is Y - 1, pow(X, Y1, P1), P is X * P1.`,
            verifiedAnswer:
              "For M = 2, N = 6 → R = (6 − 4)/2 = 1 rabbit, C = 1 chicken.",
          },
        ],
      },
      {
        id: "ai-unit-5",
        unitLabel:
          "UNIT 5 — AI Planning, PDDL & GraphPlan (0 Direct PYQs — Syllabus Gap)",
        subtitle:
          "New 6.0CSC01 10-hour syllabus unit not yet tested in older CSC-401/MAI-411 papers.",
        isWarning: true,
        warningText:
          "High-Risk Unexamined Unit: Cover (1) Classical STRIPS state/action representation, (2) PDDL syntax (:objects, :init, :goal, :action with :parameters, :precondition, :effect), (3) Forward (progression) vs Backward (regression) planning, and (4) Planning Graph mutexes in GraphPlan.",
        questions: [],
      },
      {
        id: "ai-unit-6",
        unitLabel:
          "UNIT 6 — Probabilistic & Evidential Reasoning (Bayes & Dempster–Shafer)",
        subtitle:
          "10-mark ESE numericals on Bayes' base-rate trap, Bayesian Belief Networks, and Dempster–Shafer theory.",
        questions: [
          {
            id: "ai-u6-1",
            qCode: "U6.1",
            title: "Bayes' Theorem: Positive Mammogram Base-Rate Numerical",
            badge: "10-Mark Numerical",
            sources: ["ESE Dec 2024 Q4 [10]"],
            prompts: [
              "What is the probability a woman has breast cancer if she has a positive mammogram, given: (i) 1% of women over 50 have breast cancer; (ii) 90% with cancer test positive; (iii) 8% healthy have false positives?",
            ],
            verifiedAnswer:
              "P(Cancer | +) = (0.01 × 0.90) / (0.01 × 0.90 + 0.99 × 0.08) = 0.009 / 0.0882 = 10.20%.",
          },
          {
            id: "ai-u6-2",
            qCode: "U6.2",
            title:
              "Bayesian Belief Networks (DAG + Conditional Probability Tables)",
            sources: ["ESE Dec 2024 Q6 OR(a)"],
            prompts: [
              "Define Bayesian Network and explain how conditional independence & CPTs simplify joint distributions.",
            ],
            verifiedAnswer:
              "A Directed Acyclic Graph (DAG) where nodes represent random variables, edges represent causal dependence, and each node stores P(Xi | Parents(Xi)), factoring P(X1..Xn) = ∏ P(Xi | Parents(Xi)).",
          },
          {
            id: "ai-u6-3",
            qCode: "U6.3",
            title: "Dempster–Shafer Theory: Locked-Room Murder Mass Table",
            badge: "10-Mark Numerical",
            sources: ["ESE Dec 2024 Q5 OR [10]"],
            prompts: [
              "4 people (B, J, S, K) in a locked room; K is murdered (1 killer ∈ {B, J, S}). Mass table: m(∅)=0, m({B})=0.1, m({J})=0.2, m({S})=0.1, m({B,J})=0.1, m({B,S})=0.1, m({S,J})=0.3, m({B,J,S})=0.1. Discuss Dempster–Shafer theory (Belief & Plausibility).",
            ],
            verifiedAnswer:
              "Bel({B})=0.10, Pl({B})=0.40 | Bel({J})=0.20, Pl({J})=0.70 | Bel({S})=0.10, Pl({S})=0.60 | Bel({B,J})=0.40, Pl=0.90 | Bel({S,J})=0.60, Pl=0.90 | Bel({B,S})=0.30, Pl=0.80.",
          },
        ],
      },
      {
        id: "ai-kr-unit",
        unitLabel: "CORE KNOWLEDGE REPRESENTATION & LOGIC UNIT (MAI-411 + ESE)",
        subtitle:
          "Full 20-mark MAI-411 CIA I plus 9 marks in CSC-401 ESE: KR Issues, Logic Types, Semantic Networks, and Frames.",
        questions: [
          {
            id: "ai-kr-1",
            qCode: "KR.1–5",
            title:
              "Knowledge Representation, Logic Types, Frames & Semantic Networks",
            sources: [
              "MAI-411 CIA I [20]",
              "ESE Q2 OR(b) [5]",
              "ESE Q4 OR(a) [4]",
            ],
            prompts: [
              "1. Explain approaches & issues in Knowledge Representation (representational adequacy, inferential adequacy, inferential efficiency, acquisitional efficiency). [ESE Q4 OR(a) — 4m]",
              "2. Differentiate Declarative vs Procedural knowledge in AI. [MAI-411 Q4 — 3m]",
              "3. What is the role of logic in KR, and what are the main types of logic used (Propositional, FOL, Modal/Fuzzy/Temporal)? [MAI-411 Q3 — 4m]",
              "4. How do frame-based systems represent knowledge (slots, fillers, facets, defaults), and what are their pros & cons? [MAI-411 Q2 — 4m]",
              '5. Define Semantic Network with pros/cons [MAI-411 Q5 — 5m], compare Frame vs Semantic Net, and draw Semantic Nets for: (i) "Merry gave the green flowered to her favourite cousin." (ii) "John is a programmer or Merry is a lawyer." [ESE Q2 OR(b) — 5m]',
            ],
            verifiedAnswer:
              "Semantic Nets represent concepts & labeled relationships (is-a, agent, recipient, object) visually; Frames organize structured Slot:Filler records supporting defaults & inheritance (like OOP classes). FOL Resolution converts KB to CNF and refutes ¬Goal until reaching the empty clause □.",
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 2. ADVANCED ALGORITHMS (6.0CSC02 / CSC-404)
  // ==========================================================
  {
    courseCode: "6.0CSC02",
    courseSlug: "advanced-algorithms",
    shortLabel: "Algorithms (6.0CSC02)",
    courseTitle: "Advanced Algorithms",
    papersReviewed: [
      "CIA I Nov 2023",
      "CIA II Dec 2023",
      "CSC-404 ESE 2023–24 (60m)",
      "CSC-404 ESE 2024–25 (60m)",
      "6.0CSC02 CIA I Sept 2026 (20m)",
    ],
    overviewSummary:
      "Topic-wise question bank from all 5 CURAJ Algorithms exams with exact graphs, DP/B&B matrices, repeat badges, and verified recurrence/numerical answers.",
    sections: [
      {
        id: "algo-sec-1",
        unitLabel:
          "UNIT 1 — Asymptotic Notations, Complexity & Recurrence Relations",
        subtitle:
          "Fixed ESE Q4 slot: O vs o, Θ/Ω/O definitions, Iteration, Substitution, and Master Theorem.",
        questions: [
          {
            id: "algo-q1-1",
            qCode: "Q1.1–Q1.2",
            title:
              "Algorithm Characteristics, Time/Space Complexity, Binary Search & Merging",
            badge: "Repeats 3x",
            sources: [
              "CIA I 2023",
              "ESE 2023–24 Q1(a)",
              "ESE 2024–25 Q1",
              "Sept 26 Q1",
            ],
            prompts: [
              "What is an algorithm? Explain its characteristics and worst-case time complexity.",
              "Define time and space complexity, best-case & worst-case complexity for Binary Search.",
              "Find the number of comparisons required for merging two sorted lists of sizes m and n.",
            ],
            verifiedAnswer:
              "Binary Search: Best Θ(1), Worst Θ(log n). Merging two sorted lists of sizes m, n: Best-case = min(m, n) comparisons; Worst-case = m + n − 1 comparisons.",
          },
          {
            id: "algo-q1-3",
            qCode: "Q1.3",
            title:
              "Asymptotic Notations: Big-O, Omega (Ω), Theta (Θ) & small-o",
            badge: "Fixed Q4 Theory",
            sources: ["ESE 2023–24 Q4(a) [5]", "ESE 2024–25 Q4 [5]"],
            prompts: [
              "Differentiate between Big-Oh (O) and small-oh (o) complexity notations using suitable examples.",
              "Give formal definitions for Theta (Θ), Omega (Ω), and Big-Oh (O).",
            ],
            verifiedAnswer:
              "Big-O allows equality of growth rate (e.g. n² = O(n²)), whereas small-o requires strictly slower growth for every constant c > 0 (n = o(n²), but n² ≠ o(n²)).",
          },
          {
            id: "algo-q1-4",
            qCode: "Q1.4–Q1.5",
            title:
              "Recurrences: Iteration, Substitution & Master Theorem Methods",
            badge: "Repeats in CIA & ESE",
            sources: ["CIA II 2023 Q1 [5]", "ESE 2023–24 Q4", "ESE 2024–25 Q4"],
            prompts: [
              "Iteration Method: (1) T(n) = n + 3T(n/4)   (2) T(n) = a (n=1), T(n) = 2T(n/2) + cn (n>1).",
              "Master Method: Solve T(n) = 8T(n/2) + cn² [ESE 23–24] and T(n) = 9T(n/3) + n [ESE 24–25].",
              "Define recurrence equation and explain Substitution Method with an example.",
            ],
            verifiedAnswer:
              "T(n)=n+3T(n/4) → Θ(n) (Master Case 3, n^log4(3) ≈ n^0.792 < n). T(n)=2T(n/2)+cn → a·n + cn·log2(n) = Θ(n log n). Master: 8T(n/2)+cn² → Case 1: Θ(n³); 9T(n/3)+n → Case 1: Θ(n²).",
          },
        ],
      },
      {
        id: "algo-sec-2",
        unitLabel: "UNIT 1 / 2 — Divide & Conquer, Sorting & Greedy Method",
        subtitle:
          "Quick Sort best case, Counting Sort trace, Huffman Coding (repeated 4x), Fractional Knapsack, and Kruskal's MST.",
        questions: [
          {
            id: "algo-q2-1",
            qCode: "Q2.1–Q2.2",
            title: "Quick Sort Best-Case & Counting Sort Trace",
            badge: "Repeats 3x",
            sources: [
              "ESE 2023–24 Q1 OR",
              "ESE 2024–25 Q1 OR & Q6",
              "Sept 26 Q2",
            ],
            prompts: [
              "Discuss Divide & Conquer steps, show Quick Sort on an example, and derive & solve its best-case recurrence.",
              "Write Counting Sort algorithm, its complexity, why it isn't always used, and trace on A = [6, 0, 2, 0, 1, 3, 4, 6, 1, 3, 2].",
            ],
            verifiedAnswer:
              "Quick Sort balanced partition: T(n) = 2T(n/2) + Θ(n) → Θ(n log n). Counting Sort sorted output: [0, 0, 1, 1, 2, 2, 3, 3, 4, 6, 6]; Time/Space Θ(n + k), impractical when key range k ≫ n or keys are non-integers.",
          },
          {
            id: "algo-q3-1",
            qCode: "Q3.1",
            title:
              "Optimal Huffman Coding & Decode Tree (All 3 Exam Instances)",
            badge: "Repeats 4x",
            sources: [
              "ESE 23–24 [5]",
              "CIA II 23 [5]",
              "ESE 24–25 [10]",
              "Sept 26 Q3 [5]",
            ],
            prompts: [
              "Instance A [ESE 23–24]: Symbols a..g with frequencies (2, 4, 6, 8, 10, 12, 16).",
              "Instance B [CIA II 23]: Messages m1..m6 with frequencies (45, 13, 12, 16, 9, 5).",
              "Instance C [ESE 24–25 & Sept 26]: Messages m1..m7 with frequencies (4, 5, 7, 8, 10, 12, 20).",
            ],
            verifiedAnswer:
              "Total weighted path length (WPL): Instance A = 152 bits | Instance B = 224 bits | Instance C = 175 bits. Complexity: O(n log n) using a min-heap.",
          },
          {
            id: "algo-q3-2",
            qCode: "Q3.2",
            title: "Fractional Knapsack Problem",
            sources: ["ESE 2023–24 Q1 OR(b) [5]"],
            prompts: [
              "Find an optimal solution to Fractional Knapsack with n = 5, capacity m = 60, profits (30, 20, 100, 90, 160), weights (5, 10, 20, 30, 40).",
            ],
            verifiedAnswer:
              "Profit/weight ratios = (6, 2, 5, 3, 4) → pick Item 1 (5/5, p=30), Item 3 (20/20, p=100), Item 5 (35/40, p=140). Maximum Profit = 270.",
          },
          {
            id: "algo-q3-3",
            qCode: "Q3.3",
            title: "Minimum Spanning Tree using Kruskal's Algorithm",
            sources: ["CIA II Dec 2023 Q3 [6]"],
            prompts: [
              "Define spanning tree and find the minimum cost spanning tree of the 7-vertex undirected weighted graph below using Kruskal's algorithm:",
            ],
            diagramId: "algo-kruskal",
            verifiedAnswer:
              "Selected edges in order: (1,2):1, (2,3):2, (4,5):3, (6,7):3, (1,4):4, (4,7):4 → Total MST Cost = 17.",
          },
        ],
      },
      {
        id: "algo-sec-3",
        unitLabel:
          "UNIT 3 — Dynamic Programming, Backtracking & Branch-and-Bound",
        subtitle:
          "Floyd–Warshall APSP, Matrix Chain Multiplication, Multistage Graph, 4-Queens, Sum of Subsets, Job Assignment & 0/1 Knapsack B&B.",
        questions: [
          {
            id: "algo-q4-1",
            qCode: "Q4.1–Q4.2",
            title: "DP vs Greedy & Floyd–Warshall All-Pairs Shortest Paths",
            sources: ["CIA II 23 Q4 [4]", "ESE 2023–24 Q2 [10]"],
            prompts: [
              "How is Dynamic Programming different from Greedy? State APSP and apply Floyd–Warshall on the 4-vertex directed graph below showing all intermediate D(k) matrices:",
            ],
            diagramId: "algo-floyd",
            verifiedAnswer:
              "Final D(4) rows: [0, 5, 15, 10], [20, 0, 10, 5], [30, 35, 0, 15], [15, 20, 5, 0]. Time: Θ(V³).",
          },
          {
            id: "algo-q4-3",
            qCode: "Q4.3",
            title: "Matrix Chain Multiplication (DP)",
            sources: ["ESE 2023–24 Q2 OR [10]"],
            prompts: [
              "Given five matrices A1..A5 of dimensions 4×10, 10×3, 3×12, 12×20, 20×7, compute the minimum scalar multiplications and optimal parenthesization using DP.",
            ],
            verifiedAnswer:
              "Minimum scalar multiplications = 1344; Optimal parenthesization: ((A1 × A2) × ((A3 × A4) × A5)).",
          },
          {
            id: "algo-q4-4",
            qCode: "Q4.4",
            title: "Multistage Graph (Forward DP Approach)",
            sources: ["ESE 2024–25 Q2 [10]"],
            prompts: [
              "Write the forward DP recurrence for Multistage Graph and find the minimum-cost path from s (1) to t (9) below:",
            ],
            diagramId: "algo-multistage",
            verifiedAnswer:
              "Minimum cost = 15 along path 1 → 4 → 5 → 8 → 9 (edge costs: 3 + 5 + 5 + 2 = 15).",
          },
          {
            id: "algo-q5-1",
            qCode: "Q5.1–Q5.2",
            title:
              "Backtracking Terms, 4-Queens & Sum of Subsets (w={5,18,15,13,12,10}, m=30)",
            sources: [
              "CIA I 23 Q4 [5]",
              "ESE 23–24 Q3 [10]",
              "ESE 24–25 Q2 OR [10]",
            ],
            prompts: [
              "Explain Bounding function, State space tree, Live node, E-node. Solve 4-Queens using Backtracking.",
              "Apply backtracking to Sum of Subsets for n=6, w={5, 18, 15, 13, 12, 10}, target m=30.",
            ],
            verifiedAnswer:
              "4-Queens column vectors: (2, 4, 1, 3) and (3, 1, 4, 2). Sum of Subsets (m=30): {5, 15, 10}, {5, 13, 12}, {18, 12}. Worst-case time: O(2^n).",
          },
          {
            id: "algo-q5-3",
            qCode: "Q5.3–Q5.4",
            title: "Job Assignment & 0/1 Knapsack using Branch-and-Bound",
            sources: ["ESE 2023–24 Q3 OR [10]", "ESE 2024–25 Q3 OR [10]"],
            prompts: [
              "Differentiate Backtracking vs Branch & Bound. Solve the 4×4 Job Assignment matrix via Branch & Bound & draw its state-space tree:",
              "Also solve 0/1 Knapsack via Branch & Bound for capacity m = 10: (w, p) = {(4,40), (7,42), (5,25), (3,12)}.",
            ],
            table: {
              headers: ["Person", "Job 1", "Job 2", "Job 3", "Job 4"],
              rows: [
                ["A", "9", "2", "7", "8"],
                ["B", "6", "4", "3", "7"],
                ["C", "5", "8", "1", "8"],
                ["D", "7", "6", "9", "4"],
              ],
            },
            verifiedAnswer:
              "Job Assignment optimal cost = 13: A→Job2 (2), B→Job1 (6), C→Job3 (1), D→Job4 (4). 0/1 Knapsack B&B (m=10): pick Item 1 (w=4,p=40) + Item 3 (w=5,p=25) → Weight 9 ≤ 10, Max Profit = 65.",
          },
        ],
      },
      {
        id: "algo-sec-4",
        unitLabel:
          "UNITS 4–5 — String Matching, Randomized & Approximation Algorithms",
        subtitle:
          "Naïve & Rabin–Karp, Nondeterministic Search, Randomized Primality/QuickSort, Set Cover, Vertex Cover & Metric TSP.",
        questions: [
          {
            id: "algo-q6-1",
            qCode: "Q6.1–Q6.2",
            title: "Naïve & Rabin–Karp String Matching",
            sources: ["ESE 2023–24 Q5 OR [10]", "ESE 2024–25 Q3 [10]"],
            prompts: [
              "Explain Naïve String Matching with an example.",
              "Explain Rabin–Karp rolling-hash string matching and state its worst-case running time.",
            ],
            verifiedAnswer:
              "Rabin–Karp average O(n + m), worst case Θ((n − m + 1)·m) due to spurious hash collisions.",
          },
          {
            id: "algo-q7-1",
            qCode: "Q7.1–Q7.3",
            title:
              "Decision vs Counting, Nondeterministic Search, Primality Testing & Randomized QuickSort",
            badge: "Repeats 3x",
            sources: [
              "CIA I 23 Q2,Q3",
              "Sept 26 Q4",
              "ESE 23–24 Q5",
              "ESE 24–25 Q5 & OR",
            ],
            prompts: [
              "Differentiate Decision vs Counting problems; write & analyse Nondeterministic Linear Search.",
              "Differentiate Deterministic vs Nondeterministic, and Sherwood vs Numerical Probabilistic algorithms. Write Randomized Primality Testing.",
              "Explain Randomized Quick Sort and determine its expected complexity.",
            ],
            verifiedAnswer:
              "Nondeterministic Linear Search uses Choice(1..n), Success(), Failure() in O(1) nondeterministic time. Randomized QuickSort expected time = Θ(n log n).",
          },
          {
            id: "algo-q8-1",
            qCode: "Q8.1",
            title: "Greedy Weighted Set-Cover Problem",
            sources: ["ESE 2023–24 Q6 [10]"],
            prompts: [
              "U = {1..9}, S = {{1,5,6}, {1,2,5,7}, {1,2,4}, {3,5,6,9}, {1,5,7,8,9}, {2,4,6,8}, {1,3,7}}, and cost(Si) = sum of squares of elements in Si. Find the greedy approximate cover & total cost.",
            ],
            verifiedAnswer:
              "Greedy minimizes cost(Si)/|Si ∩ U_rem|, picking {1,2,4} (21), {1,3,7} (59), {1,5,6} (62), {1,5,7,8,9} (220) → Total Cost = 362.",
          },
          {
            id: "algo-q8-2",
            qCode: "Q8.2",
            title: "Vertex Cover 2-Approximation Algorithm",
            sources: ["ESE 2023–24 Q6 OR [10]"],
            prompts: [
              "Why do we need approximation algorithms? Find an approximate Vertex Cover for the 7-vertex graph below:",
            ],
            diagramId: "algo-vertex-cover",
            verifiedAnswer:
              "Picking arbitrary uncovered matching edges such as (1,2), (3,4), (5,7) gives cover {1, 2, 3, 4, 5, 7} (size 6 ≤ 2×OPT; true minimum vertex cover size is 4).",
          },
          {
            id: "algo-q8-3",
            qCode: "Q8.3",
            title: "Metric Travelling Salesman Problem (2-Approximation)",
            sources: ["ESE 2024–25 Q6 OR [10]"],
            prompts: [
              "Find an approximate TSP tour using the MST-preorder 2-approximation algorithm for the 5×5 distance matrix below:",
            ],
            matrixBox: ` 0   5   7   9   3
 5   0   4  12   6
 7   4   0  10   3
 9  12  10   0   8
 3   6   3   8   0`,
            verifiedAnswer:
              "MST edges from vertex 1: (1,5):3, (5,3):3, (3,2):4, (5,4):8 (MST = 18). Preorder tour 1 → 5 → 3 → 2 → 4 → 1 gives total tour cost = 3 + 3 + 4 + 12 + 9 = 31.",
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 3. PYTHON PROGRAMMING (6.0CSC03 / CSC-405)
  // ==========================================================
  {
    courseCode: "6.0CSC03",
    courseSlug: "python",
    shortLabel: "Python (6.0CSC03)",
    courseTitle: "Advanced Python Programming",
    papersReviewed: [
      "CSC-405 ESE (2025–26, 60m)",
      "CSC-405 Mid-Term (Sept 2025, 20m)",
      "6.0CSC03 CIA II (20m)",
    ],
    overviewSummary:
      "Every Python ESE, Mid-Term, and CIA II theory question, MCQ, and coding practical grouped by official 6.0CSC03 Units 1–6 with runnable solutions.",
    sections: [
      {
        id: "py-unit-1",
        unitLabel:
          "UNIT 1 — Python Fundamentals, Flow Control, Functions & Data Structures",
        subtitle:
          "Covers mutable/immutable types, operators, input/casting, while/nested loops, lambda, lists, tuples, sets, dicts (60m total weight across ESE & CIA I).",
        questions: [
          {
            id: "py-u1-1",
            qCode: "U1.1",
            title:
              "Mutable vs Immutable Data Types, Modes, Variables & input() Casting",
            badge: "Repeats 2x",
            sources: ["ESE Q1 & OR [10]", "Mid-Term Q1 [3] & Q4 [3]"],
            prompts: [
              "Compare mutable vs immutable data types with 4 examples showing effects on assignment & function arguments.",
              "Write a Python program to swap two variables without a temporary variable.",
              "List programming modes (interactive vs script) and explain converting input() values to int, float, and list.",
              "Differentiate implicit vs explicit type casting with a program.",
            ],
            codeSnippet: `a, b = b, a  # tuple unpacking swap without temp variable
nums = list(map(int, input("Enter numbers: ").split()))`,
            verifiedAnswer:
              "Immutable: int, float, str, tuple (reassignment creates a new object). Mutable: list, dict, set (in-place changes affect shared references).",
          },
          {
            id: "py-u1-2",
            qCode: "U1.2",
            title:
              "Operators, Decision Control (if/elif), Vowel Check & Loop Patterns",
            sources: ["ESE Q2 & OR [10]", "Mid-Term Q2,Q3,Q5,Q6 [14]"],
            prompts: [
              "Differentiate membership (in, not in) vs identity (is, is not) operators with examples.",
              "Explain if, if-else, elif structures and check vowel vs consonant using nested if statements.",
              "Calculate sum of digits using a while loop [Mid-Term Q3].",
              "Print patterns: (i) 1 / 1 2 / 1 2 3 / 1 2 3 4 [Mid-Term Q6] and (ii) 5 / 5 4 / ... / 5 4 3 2 1 using a while loop [ESE Q2 OR(b)].",
            ],
            codeSnippet: `i = 5
while i >= 1:
    j = 5
    while j >= i:
        print(j, end=" ")
        j -= 1
    print()
    i -= 1`,
            verifiedAnswer:
              "`is` compares object identity (`id(x) == id(y)`), while `==` compares value; `in` checks sequence/collection membership.",
          },
          {
            id: "py-u1-3",
            qCode: "U1.3",
            title:
              "Default Arguments, Vowel Counter, Lambda Functions & Bank Interest",
            sources: ["ESE Q3 & Q3 OR [10]"],
            prompts: [
              "Explain default arguments showing calls with and without defaults; write a function to count vowels in a string.",
              "OR: Explain lambda functions with applications; write a user-defined function for bank simple interest (12% senior citizens, 10% others).",
            ],
            codeSnippet: `def count_vowels(s: str) -> int:
    return sum(ch in "aeiouAEIOU" for ch in s)

def simple_interest(p: float, t: float, senior: bool = False) -> float:
    rate = 12 if senior else 10
    return (p * rate * t) / 100`,
            verifiedAnswer:
              "Default parameter values evaluate once at function definition; lambda creates single-expression anonymous functions useful inside map(), filter(), and sorted(key=...).",
          },
          {
            id: "py-u1-4",
            qCode: "U1.4",
            title:
              "Lists, Tuples (Slicing & Operations), Sets & Dictionary Methods",
            sources: ["ESE Q4 & Q4 OR [10]"],
            prompts: [
              "Describe positive & negative indexing/slicing in lists and tuples; explain sets with union (|), intersection (&), difference (-), and symmetric difference (^).",
              "OR: Compare lists vs tuples + tuple concatenation, slicing, comparisons, unpacking; explain any 3 dictionary methods with examples.",
            ],
            verifiedAnswer:
              "Negative index -1 accesses last element; `t[::-1]` reverses a sequence. Common dict methods: `get(key, default)`, `items()`, `update()`, `pop()`.",
          },
        ],
      },
      {
        id: "py-unit-2",
        unitLabel: "UNIT 2 — Object-Oriented Programming in Python",
        subtitle:
          "Classes, objects, attributes, methods, __init__ constructors (plus Inheritance/Polymorphism gap alert).",
        isWarning: true,
        warningText:
          "6.0CSC03 Syllabus Gap: Past ESE papers only asked basic classes and __init__(). Also revise single/multiple Inheritance + super(), Method Overriding (Polymorphism), private attributes (__name), and dunder methods (__str__, __add__).",
        questions: [
          {
            id: "py-u2-1",
            qCode: "U2.1",
            title: "Constructors (__init__) & Core OOP Principles",
            sources: ["CSC-405 ESE Q5(b) & Q5 OR(b) [10]"],
            prompts: [
              "What are constructors in Python classes? Explain __init__() and write a program initializing object data.",
              "OR: Explain Object-Oriented Programming in Python: class, object, attributes, and methods with examples.",
            ],
            codeSnippet: `class Student:
    def __init__(self, roll_no: int, name: str):
        self.roll_no = roll_no
        self.name = name

    def display(self) -> None:
        print(f"Roll: {self.roll_no}, Name: {self.name}")`,
            verifiedAnswer:
              "`__init__(self, ...)` initializes a newly created instance automatically upon object instantiation.",
          },
        ],
      },
      {
        id: "py-unit-3",
        unitLabel: "UNIT 3 — File Handling & Exception Handling",
        subtitle:
          "Access modes, memory-safe line iteration, FileNotFoundError handling, and record storage.",
        questions: [
          {
            id: "py-u3-1",
            qCode: "U3.1",
            title:
              "File Access Modes, Line-by-Line Iteration & employee.txt Practical",
            badge: "ESE + CIA II",
            sources: ["ESE Q5 OR(a) [5]", "6.0CSC03 CIA II Q3 [1], Q6 [5]"],
            prompts: [
              "Discuss file access modes (r, w, a, r+, w+, rb, wb) with examples. [ESE Q5 OR(a) — 5m]",
              "MCQ [CIA II Q3]: Best way to read a file line by line without loading the whole file into memory?",
              "Practical [CIA II Q6]: Manage ID, Name, Salary of ≥ 5 employees in employee.txt; read & display all; handle FileNotFoundError; print record count.",
            ],
            codeSnippet: `try:
    with open("employee.txt", "r") as f:
        records = [line.strip() for line in f if line.strip()]
    for r in records:
        print(r)
    print("Total employees:", len(records))
except FileNotFoundError:
    print("employee.txt does not exist yet.")`,
            verifiedAnswer:
              "CIA II Q3 MCQ Answer: (b) Use a `for line in f:` loop directly over the file object (lazy streaming). Also revise try-except-else-finally and custom Exception subclasses.",
          },
        ],
      },
      {
        id: "py-unit-4",
        unitLabel: "UNIT 4 — Modules, Packages & Standard Library",
        subtitle:
          "Custom multi-module packages (__init__.py) and statistics_module.py practical.",
        questions: [
          {
            id: "py-u4-1",
            qCode: "U4.1",
            title: "Custom Packages & statistics_module.py with math.sqrt()",
            sources: ["ESE Q5(a) [5]", "6.0CSC03 CIA II Q8 [5]"],
            prompts: [
              "What are Python packages? Explain creating a custom package with multiple modules and demonstrate imports. [ESE Q5(a) — 5m]",
              "Create statistics_module.py (sum, average, max, min) and main.py to import it, read a user list, display results, and call math.sqrt(sum). [CIA II Q8 — 5m]",
            ],
            codeSnippet: `# statistics_module.py
def calc_sum(nums): return sum(nums)
def calc_avg(nums): return sum(nums) / len(nums)

# main.py
import math, statistics_module as sm
vals = list(map(float, input("Enter numbers: ").split()))
s = sm.calc_sum(vals)
print(s, sm.calc_avg(vals), max(vals), min(vals), math.sqrt(s))`,
            verifiedAnswer:
              "A package is a directory containing `__init__.py` and submodule `.py` files, preventing naming collisions via dot-qualified namespaces.",
          },
        ],
      },
      {
        id: "py-unit-5",
        unitLabel:
          "UNIT 5 — Relational Database Connectivity (sqlite3) & Tkinter GUI",
        subtitle:
          "SQL CRUD statements, sqlite3 Student DB, Tkinter mainloop(), callbacks, and Entry/Label greeting.",
        questions: [
          {
            id: "py-u5-1",
            qCode: "U5.1",
            title: "sqlite3 Student Record Management & SQL UPDATE MCQ",
            badge: "Important Practical",
            sources: ["6.0CSC03 CIA II Q2 [1], Q7 [5]"],
            prompts: [
              "MCQ [Q2]: Update Marks = 90 for Roll_No = 105 without modifying other rows.",
              "Practical [Q7]: Create college.db & table Student(Roll_No, Name, Marks), insert ≥ 5 students, retrieve all, display those with Marks > 70.",
            ],
            codeSnippet: `import sqlite3
with sqlite3.connect("college.db") as con:
    cur = con.cursor()
    cur.execute("CREATE TABLE IF NOT EXISTS Student(Roll_No INT PRIMARY KEY, Name TEXT, Marks REAL)")
    cur.executemany("INSERT OR REPLACE INTO Student VALUES(?,?,?)", [(101, "Asha", 84), (105, "Ravi", 90)])
    print(cur.execute("SELECT * FROM Student WHERE Marks > 70").fetchall())`,
            verifiedAnswer:
              "CIA II Q2 MCQ Answer: (b) `UPDATE Student SET Marks=90 WHERE Roll_No=105`.",
          },
          {
            id: "py-u5-2",
            qCode: "U5.2",
            title: "Tkinter mainloop(), Callback Functions & Greeting App",
            sources: ["ESE Q6(b), Q6 OR(a) [10]", "6.0CSC03 CIA II Q4 [1]"],
            prompts: [
              "Discuss the significance of mainloop() in Tkinter and why it is required in GUI development.",
              "MCQ [Q4]: Approach to associate a Submit button click with a function in Tkinter?",
              "Practical: Write a Tkinter program taking a user's name in Entry and displaying a greeting in a Label on button click.",
            ],
            codeSnippet: `import tkinter as tk
root = tk.Tk()
entry = tk.Entry(root); entry.pack()
lbl = tk.Label(root); lbl.pack()
tk.Button(root, text="Greet", command=lambda: lbl.config(text=f"Hello, {entry.get()}!")).pack()
root.mainloop()`,
            verifiedAnswer:
              "CIA II Q4 MCQ Answer: (a) Define a callback function (attached via `command=fn`, or bind an event via `.bind()`). `mainloop()` runs the infinite GUI event loop listening for user actions.",
          },
        ],
      },
      {
        id: "py-unit-6",
        unitLabel: "UNIT 6 — Data Analysis, Visualization & Machine Learning",
        subtitle:
          "Matplotlib scatter & multi-line plots, ML classification & missing-value MCQs (+ NumPy/Pandas/Seaborn/Sklearn gap note).",
        isWarning: true,
        warningText:
          "6.0CSC03 Syllabus Gap: Also revise NumPy array vectorization, Pandas DataFrame operations (read_csv, fillna, groupby), Seaborn statistical plots, and basic Scikit-Learn train_test_split classification.",
        questions: [
          {
            id: "py-u6-1",
            qCode: "U6.1",
            title: "Matplotlib Visualizations & Data/ML MCQs",
            sources: [
              "ESE Q6(a), Q6 OR(b) [10]",
              "6.0CSC03 CIA II Q1 [1], Q5 [1]",
            ],
            prompts: [
              "Explain Matplotlib and write a program to plot a simple scatter plot [5m].",
              "OR: Plot two lines x=[1,2,3,4,5], y1=[2,4,6,8,10], y2=[1,3,5,7,9] with axis labels, title, and legend [5m].",
              "MCQs [CIA II Q1, Q5]: (Q1) Predict student pass/fail from attendance & marks; (Q5) Best way to handle missing marks before statistical analysis.",
            ],
            codeSnippet: `import matplotlib.pyplot as plt
x, y1, y2 = [1, 2, 3, 4, 5], [2, 4, 6, 8, 10], [1, 3, 5, 7, 9]
plt.plot(x, y1, label="y1")
plt.plot(x, y2, label="y2")
plt.xlabel("X Axis"); plt.ylabel("Y Axis")
plt.title("Line Comparison"); plt.legend(); plt.show()`,
            verifiedAnswer:
              "CIA II Q1: (c) Classification using an ML algorithm. CIA II Q5: (b) Identify missing values and apply appropriate treatment (imputation/cleaning).",
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 4. PROFESSIONAL COMMUNICATION (6.0CSC04 / CSC-406)
  // ==========================================================
  {
    courseCode: "6.0CSC04",
    courseSlug: "professional-communication",
    shortLabel: "PC (6.0CSC04)",
    courseTitle: "Professional Communication",
    papersReviewed: [
      "CSC-406 ESE (Dec 2025, 60 Marks, Q1–Q6)",
      "6.0CSC04 CIA I (Sept 2026)",
    ],
    overviewSummary:
      "Complete End-Semester Examination questions from CSC-406 (Dec 2025, 60 Marks, all Q1–Q6 with OR choices) mapped with concise exam-ready answer points.",
    sections: [
      {
        id: "pc-ese-q1-q3",
        unitLabel:
          "ORAL, LISTENING, GRAMMAR & PRESENTATION SKILLS (CSC-406 ESE Q1–Q3)",
        subtitle:
          "Active listening & barriers, report format, phrases, speaking barriers, presentation planning, and paragraph writing.",
        questions: [
          {
            id: "pc-q1",
            qCode: "Q1 [10m]",
            title: "Active Listening & Barriers OR Report Format with Example",
            sources: ["CSC-406 ESE Dec 2025 Q1"],
            prompts: [
              "(a) What is Active Listening? Discuss the barriers of active listening and how to overcome those barriers.",
              "OR (b) What is the format of a report? Give an example.",
            ],
            verifiedAnswer:
              "Active Listening: attentive, empathetic listening with verbal/non-verbal feedback and paraphrasing. Barriers: physical noise, distractions, bias/prejudgment, information overload, interrupting. Formal Report Format: Title Page → Abstract/Executive Summary → Table of Contents → Introduction → Methodology/Findings → Conclusion → Recommendations → References.",
          },
          {
            id: "pc-q2",
            qCode: "Q2 [10m]",
            title: "Phrase & Its Types OR 10+ Barriers of Speaking",
            sources: ["CSC-406 ESE Dec 2025 Q2"],
            prompts: [
              "(a) What is a Phrase? Write its types with an example.",
              "OR (b) What are the barriers of speaking? Mention at least ten points to highlight the same.",
            ],
            verifiedAnswer:
              "Phrase: group of words acting as a single grammatical unit without a finite verb or subject-predicate pair (Noun Phrase, Verb Phrase, Adjective Phrase, Adverbial Phrase, Prepositional Phrase). 10 Speaking Barriers: stage fright/glossophobia, poor preparation, fast/monotonous pace, mumbling/poor articulation, jargon overload, language barrier, cultural mismatch, distracting body language, noisy environment, lack of audience empathy.",
          },
          {
            id: "pc-q3",
            qCode: "Q3 [10m]",
            title:
              "Planning a Successful Presentation OR Paragraph Writing Principles",
            sources: ["CSC-406 ESE Dec 2025 Q3"],
            prompts: [
              "(a) What steps can be taken for planning and preparing a successful presentation? Explain in detail with an example.",
              "OR (b) What is paragraph writing? Explain the principles of paragraph writing with an example.",
            ],
            verifiedAnswer:
              "Presentation Steps: Audience analysis → Define purpose/central objective → Structure (Hook + Intro, 3 Core Points, Conclusion/CTA) → Visual aids (clean slides, low text) → Rehearsal & timing → Q&A prep. Paragraph Principles: Unity (one central idea), Coherence (logical transitions), Topic Sentence + Supporting Evidence + Concluding tie-back.",
          },
        ],
      },
      {
        id: "pc-ese-q4-q6",
        unitLabel:
          "GROUP DISCUSSION, GRAMMAR (CLAUSES/TENSES) & WRITING SKILLS (Q4–Q6)",
        subtitle:
          "Group discussion PREP/REP techniques, Tenses & Clauses, Creative Writing, and Technical vs Formal Writing.",
        questions: [
          {
            id: "pc-q4",
            qCode: "Q4 [10m]",
            title: "Group Discussion Techniques OR Tenses with Subtypes",
            sources: ["CSC-406 ESE Dec 2025 Q4"],
            prompts: [
              "(a) Explain Group Discussion with its techniques.",
              "OR (b) What do you know about Tense? Discuss its types and subtypes in detail with an example.",
            ],
            verifiedAnswer:
              "GD Techniques: PREP (Point → Reason → Example → Point), STAR, active initiation without dominating, polite interruption/agreement, synthesizing points to close. 3 Main Tenses × 4 Subtypes (Simple, Continuous, Perfect, Perfect Continuous = 12 forms).",
          },
          {
            id: "pc-q5",
            qCode: "Q5 [10m]",
            title: "Clause & Types OR Creative Writing Qualities",
            sources: ["CSC-406 ESE Dec 2025 Q5"],
            prompts: [
              "(a) What is a Clause? Write its types with an example.",
              "OR (b) What is Creative Writing? What qualities should one have for Creative Writing?",
            ],
            verifiedAnswer:
              "Clause: grammatical unit containing both a subject and finite predicate verb. Types: Independent (Main) Clause vs Dependent (Subordinate — Noun, Adjective/Relative, Adverbial clauses). Creative Writing qualities: originality, vivid imagery, emotional resonance, narrative structure, authentic voice, strong vocabulary.",
          },
          {
            id: "pc-q6",
            qCode: "Q6 [10m]",
            title: "Tenses Detailed OR Writing Skills & Types",
            sources: ["CSC-406 ESE Dec 2025 Q6"],
            prompts: [
              "(a) What is tense? Discuss its types and subtypes in detail with an example.",
              "OR (b) Explain Writing Skills and its types in detail.",
            ],
            verifiedAnswer:
              "4 Major Writing Types: Expository (explains facts/technical concepts), Persuasive (argues a viewpoint), Descriptive (sensory details), Narrative (storytelling/chronology), plus Technical & Business Correspondence (reports, emails, memos, proposals).",
          },
        ],
      },
    ],
  },
];
