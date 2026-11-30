import { LearningModule } from "@/types/learning";

export const aiCodingPracticeModule: LearningModule = {
  id: "ai-coding-practice",
  title: "AI Coding Practice (Units 1–6 Python)",
  description:
    "Syllabus-aligned Python coding roadmap for CURAJ M.Sc. CS AI (6.0CSC01): 27 essential algorithms across Units 1–6 (including AO* and SEND+MORE=MONEY) with theory, step-by-step algorithm, runnable Python code, and sample output.",
  status: "in-progress",
  tags: [
    "CURAJ MSc CS",
    "Core 1: 6.0CSC01",
    "Python AI Coding",
    "CIA-1 & CIA-2",
    "UGC NET JRF",
  ],
  detailedContent: `# AI Coding Practice — CURAJ M.Sc. CS Syllabus (Units 1–6 in Python)

> **Course**: Introduction to Artificial Intelligence (**6.0CSC01**, CURAJ M.Sc. CS)  
> **Scope**: Strictly aligned to **Units 1–6** of your syllabus — no off-syllabus filler. Every problem includes **Theory & Complexity**, **Step-by-Step Algorithm**, **Runnable Standard-Library Python 3 Code**, and **Sample Output**.  
> **Related**: [Back to Unit 1 Notes](/curaj-msc-cs/ai/unit-1-uninformed-search)

---

## Master Practice Roadmap (Ordered by Syllabus & Exam Priority)

| # | Problem / Algorithm | Unit | Core Idea / Data Structure | Complexity / Key Property | Priority |
|:---:|:---|:---:|:---|:---|:---:|
| **1** | **Breadth-First Search (BFS)** | Unit 1 | Level-order graph search using FIFO \`deque\` | Time $O(V+E)$, Optimal (unit step cost) | ⭐⭐⭐⭐⭐ |
| **2** | **Depth-First Search (DFS) & DLS** | Unit 1 | Recursive / LIFO stack with depth limit | Space $O(bm)$, Incomplete if cyclic/infinite | ⭐⭐⭐⭐⭐ |
| **3** | **Iterative Deepening DFS (IDDFS)** | Unit 1 | Repeated DLS with depth $0, 1, 2, \\dots$ | Complete, Optimal (unit cost), Space $O(bd)$ | ⭐⭐⭐⭐⭐ |
| **4** | **Uniform Cost Search (UCS)** | Unit 1 | Min-heap (\`heapq\`) ordered by path cost $g(n)$ | Complete & Optimal for step cost $\\ge \\epsilon > 0$ | ⭐⭐⭐⭐⭐ |
| **5** | **Bidirectional BFS** | Unit 1 | Two simultaneous BFS frontiers meeting mid-way | Time & Space $O(b^{d/2})$ | ⭐⭐⭐⭐ |
| **6** | **Water Jug Problem (BFS)** | Unit 1 | State $(x, y)$ transitions on $(4L, 3L)$ jugs | Classic 8-rule state-space trace $\\to (2, 0)$ | ⭐⭐⭐⭐⭐ |
| **7** | **Missionaries & Cannibals (BFS)** | Unit 1 | State $(M, C, B)$ with $M \\ge C$ bank safety | 11-step shortest crossing solution | ⭐⭐⭐⭐⭐ |
| **8** | **8-Puzzle Solvability Check** | Unit 1 | Inversion-count parity in row-major order | Solvable iff inversions mod 2 matches goal | ⭐⭐⭐⭐ |
| **9** | **Greedy Best-First Search** | Unit 2 | Priority queue ordered strictly by $h(n)$ | Fast heuristic guidance, not optimal | ⭐⭐⭐⭐ |
| **10** | **A\\* Search (8-Puzzle + Grid)** | Unit 2 | $f(n)=g(n)+h(n)$ with Manhattan Distance | Optimal & optimally efficient if consistent | ⭐⭐⭐⭐⭐ |
| **11** | **Iterative Deepening A\\* (IDA\\*)** | Unit 2 | Depth-first pruning by $f$-cost threshold | Optimal, Linear space $O(bd)$ | ⭐⭐⭐⭐ |
| **12** | **AO\\* Search (AND-OR Graph)** | Unit 2 | Problem-reduction AND/OR tree with bottom-up revision | Handles decomposable subproblems | ⭐⭐⭐⭐⭐ |
| **13** | **Hill Climbing & Random-Restart** | Unit 2 | Steepest-ascent N-Queens conflict minimization | Fast local search; escapes local optima | ⭐⭐⭐⭐⭐ |
| **14** | **Simulated Annealing (SA)** | Unit 2 | Probabilistic worse move $e^{\\Delta E / T}$ + cooling | Escapes local maxima probabilistically | ⭐⭐⭐⭐ |
| **15** | **Genetic Algorithm (GA)** | Unit 2 | Population, fitness, crossover, mutation | Evolutionary global search (N-Queens) | ⭐⭐⭐⭐ |
| **16** | **Minimax (Tic-Tac-Toe AI)** | Unit 3 | Zero-sum optimal \`MAX\`/\`MIN\` game tree | Unbeatable optimal 2-player strategy | ⭐⭐⭐⭐⭐ |
| **17** | **Alpha-Beta Pruning** | Unit 3 | Cutoff branches when $\\alpha \\ge \\beta$ | Same result as Minimax; best case $O(b^{m/2})$ | ⭐⭐⭐⭐⭐ |
| **18** | **Expectiminimax (Chance Nodes)** | Unit 3 | \`MAX\`, \`MIN\`, and expected \`CHANCE\` nodes | Optimal policy for stochastic dice games | ⭐⭐⭐ |
| **19** | **CSP Backtracking + MRV + FC** | Unit 4 | Most Remaining Values + Forward Checking | Map Coloring / variable-domain pruning | ⭐⭐⭐⭐⭐ |
| **20** | **AC-3 Arc Consistency** | Unit 4 | Queue-based revision of directed arcs $(X_i, X_j)$ | Time $O(cd^3)$ domain reduction | ⭐⭐⭐⭐⭐ |
| **21** | **Cryptarithmetic (SEND + MORE = MONEY)** | Unit 4 | Column-wise CSP backtracking + carry propagation | Solves $9567 + 1085 = 10652$ in $< 1$ ms | ⭐⭐⭐⭐⭐ |
| **22** | **STRIPS Forward & Backward Planner** | Unit 5 | PDDL \`Preconditions\`, \`Add\`, \`Delete\` lists | Progression vs Regression in Blocks World | ⭐⭐⭐⭐ |
| **23** | **GraphPlan Layer & Mutex Builder** | Unit 5 | Alternating $P_i / A_i$ levels + mutex detection | Inconsistent Effects, Interference, Competing Needs | ⭐⭐⭐⭐ |
| **24** | **Bayes' Theorem & Naive Bayes** | Unit 6 | $P(H\\mid E)$ & conditional independence | Exact posterior classification + smoothing | ⭐⭐⭐⭐⭐ |
| **25** | **Bayesian Network Enumeration** | Unit 6 | DAG joint factorization & exact query | Burglary–Alarm–John–Mary inference | ⭐⭐⭐⭐⭐ |
| **26** | **HMM Viterbi Decoding** | Unit 6 | Dynamic programming max-probability state path | $O(T \\cdot S^2)$ optimal hidden sequence | ⭐⭐⭐⭐ |
| **27** | **Dempster-Shafer Combination** | Unit 6 | Belief, Plausibility & orthogonal sum $m_1 \\oplus m_2$ | Evidence combination with conflict $K$ | ⭐⭐⭐⭐ |

---

# Unit 1: Uninformed Search & State-Space Problems

---

## 1. Breadth-First Search (BFS) — Shortest Unweighted Path

### Theory
Breadth-First Search expands the shallowest unexpanded node first using a **FIFO queue**.
- **Completeness**: Yes (if branching factor $b$ is finite).
- **Optimality**: Yes, when all step costs are equal (e.g., $1$ per edge).
- **Complexity**: Time $O(b^d)$ on trees / $O(V + E)$ on graphs; Space $O(b^d)$ because every generated node stays in memory.

### Algorithm
1. Push \`start\` into a FIFO \`deque\` and add \`start\` to \`visited\`.
2. Pop node \`u\` from the front; if \`u == goal\`, reconstruct and return the path.
3. For each neighbor \`v\` of \`u\`: if \`v\` is not in \`visited\`, mark \`visited\`, record \`parent[v] = u\`, and append \`v\` to the queue.
4. Return \`None\` if the queue empties without reaching \`goal\`.

### Python Code
\`\`\`python
from collections import deque

def bfs_shortest_path(graph, start, goal):
    queue = deque([start])
    visited = {start}
    parent = {start: None}

    while queue:
        node = queue.popleft()
        if node == goal:
            path = []
            while node is not None:
                path.append(node)
                node = parent[node]
            return path[::-1]

        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                parent[neighbor] = node
                queue.append(neighbor)
    return None

graph = {
    "S": ["A", "B"],
    "A": ["C", "D"],
    "B": ["E", "G"],
    "C": [],
    "D": ["G"],
    "E": [],
    "G": [],
}
print("BFS Shortest Path:", bfs_shortest_path(graph, "S", "G"))
\`\`\`

**Sample Output**:
\`\`\`text
BFS Shortest Path: ['S', 'B', 'G']
\`\`\`

---

## 2. Depth-First Search (DFS) & Depth-Limited Search (DLS)

### Theory
DFS expands the deepest frontier node first using recursion or a **LIFO stack**. **Depth-Limited Search (DLS)** caps recursion at a fixed depth limit $l$ so it does not loop indefinitely along infinite paths.
- **Completeness**: No for raw DFS in infinite spaces; DLS is complete only if $l \\ge d$.
- **Optimality**: No (may return a deeper non-optimal path first).
- **Complexity**: Time $O(b^m)$ (or $O(b^l)$ for DLS); Space $O(bm)$ (linear in maximum depth!).

### Algorithm
1. Maintain current path \`path\` and current depth \`limit\`.
2. If \`node == goal\`, return \`path\`.
3. If \`limit == 0\`, return \`"cutoff"\`.
4. For each unvisited neighbor \`nxt\` in \`graph[node]\`, recursively call \`dls(nxt, goal, limit - 1)\` and track whether any branch hit cutoff.

### Python Code
\`\`\`python
def depth_limited_search(graph, node, goal, limit, path=None):
    if path is None:
        path = [node]
    if node == goal:
        return path
    if limit <= 0:
        return "cutoff"

    cutoff_occurred = False
    for neighbor in graph.get(node, []):
        if neighbor not in path:
            result = depth_limited_search(graph, neighbor, goal, limit - 1, path + [neighbor])
            if result == "cutoff":
                cutoff_occurred = True
            elif result is not None:
                return result
    return "cutoff" if cutoff_occurred else None

graph = {"S": ["A", "B"], "A": ["C", "D"], "B": ["E"], "C": ["G"], "D": [], "E": ["G"], "G": []}
print("DLS (limit=2):", depth_limited_search(graph, "S", "G", 2))
print("DLS (limit=3):", depth_limited_search(graph, "S", "G", 3))
\`\`\`

**Sample Output**:
\`\`\`text
DLS (limit=2): cutoff
DLS (limit=3): ['S', 'A', 'C', 'G']
\`\`\`

---

## 3. Iterative Deepening Depth-First Search (IDDFS / IDS)

### Theory
IDDFS runs Depth-Limited Search repeatedly for \`limit = 0, 1, 2, ...\` until the goal is found. Because the bottom level contains over half the tree's nodes for $b \\ge 2$, the repeated shallow searches add only a small constant overhead ($\\frac{b}{b-1}$).
- **Completeness**: Yes (finite $b$).
- **Optimality**: Yes (for unit step costs).
- **Complexity**: Time $O(b^d)$, Space $O(bd)$ — best of both BFS and DFS.

### Algorithm
1. Loop \`depth = 0, 1, 2, ..., max_depth\`.
2. Run \`dls(start, goal, depth)\`.
3. If the result is a path (not \`"cutoff"\` and not \`None\`), return \`(depth, result)\`.
4. If \`None\` (no cutoff occurred), the entire finite graph is exhausted; return \`None\`.

### Python Code
\`\`\`python
def dls(graph, node, goal, limit, path):
    if node == goal:
        return path
    if limit == 0:
        return "cutoff"
    cutoff = False
    for nxt in graph.get(node, []):
        if nxt not in path:
            res = dls(graph, nxt, goal, limit - 1, path + [nxt])
            if res == "cutoff":
                cutoff = True
            elif res is not None:
                return res
    return "cutoff" if cutoff else None

def iddfs(graph, start, goal, max_depth=20):
    for depth in range(max_depth + 1):
        res = dls(graph, start, goal, depth, [start])
        if res == "cutoff":
            continue
        return depth, res
    return None

graph = {"S": ["A", "B"], "A": ["C", "D"], "B": ["G"], "C": ["G"], "D": [], "G": []}
print("IDDFS Result (depth, path):", iddfs(graph, "S", "G"))
\`\`\`

**Sample Output**:
\`\`\`text
IDDFS Result (depth, path): (2, ['S', 'B', 'G'])
\`\`\`

---

## 4. Uniform Cost Search (UCS)

### Theory
UCS generalizes BFS to **weighted graphs** by expanding the node with the smallest cumulative path cost $g(n)$ using a min-priority queue (\`heapq\`). Unlike BFS, UCS checks the goal test **when popping** a node from the frontier, not when generating it, ensuring optimality.
- **Completeness & Optimality**: Yes, provided every edge cost $c(u, v) \\ge \\epsilon > 0$.
- **Complexity**: Time and Space $O\\left(b^{1 + \\lfloor C^* / \\epsilon \\rfloor}\\right)$.

### Algorithm
1. Push \`(0, start, [start])\` into min-heap \`pq\` and set \`best_cost = {start: 0}\`.
2. Pop minimum \`(cost, node, path)\`. If \`cost > best_cost[node]\`, skip stale heap entry.
3. If \`node == goal\`, return \`(cost, path)\`.
4. For each \`(neighbor, weight)\`: if \`cost + weight < best_cost.get(neighbor, inf)\`, update \`best_cost\` and push to \`pq\`.

### Python Code
\`\`\`python
import heapq

def uniform_cost_search(graph, start, goal):
    pq = [(0, start, [start])]
    best_cost = {start: 0}

    while pq:
        cost, node, path = heapq.heappop(pq)
        if cost > best_cost.get(node, float("inf")):
            continue
        if node == goal:
            return cost, path

        for neighbor, weight in graph.get(node, []):
            new_cost = cost + weight
            if new_cost < best_cost.get(neighbor, float("inf")):
                best_cost[neighbor] = new_cost
                heapq.heappush(pq, (new_cost, neighbor, path + [neighbor]))
    return float("inf"), None

weighted_graph = {
    "S": [("A", 1), ("B", 4)],
    "A": [("B", 2), ("C", 5)],
    "B": [("G", 1)],
    "C": [("G", 1)],
    "G": [],
}
print("UCS Optimal (cost, path):", uniform_cost_search(weighted_graph, "S", "G"))
\`\`\`

**Sample Output**:
\`\`\`text
UCS Optimal (cost, path): (4, ['S', 'A', 'B', 'G'])
\`\`\`

---

## 5. Bidirectional Search (Bidirectional BFS)

### Theory
Bidirectional Search simultaneously runs one BFS forward from \`start\` and one BFS backward from \`goal\` until their frontiers intersect.
- **Why it matters**: $b^{d/2} + b^{d/2} \\ll b^d$ (exponential speedup!).
- **Complexity**: Time $O(b^{d/2})$, Space $O(b^{d/2})$.

### Algorithm
1. Maintain two queues (\`q_fwd\`, \`q_bwd\`) and two parent maps (\`parent_fwd\`, \`parent_bwd\`).
2. Alternate expanding one level of the smaller frontier.
3. Whenever a node \`v\` appears in the opposite \`parent\` dictionary, merge forward path \`start -> v\` and reversed backward path \`v -> goal\`.

### Python Code
\`\`\`python
from collections import deque

def bidirectional_bfs(graph, start, goal):
    if start == goal:
        return [start]

    q_fwd, q_bwd = deque([start]), deque([goal])
    p_fwd, p_bwd = {start: None}, {goal: None}

    def reconstruct(meet):
        left, cur = [], meet
        while cur is not None:
            left.append(cur)
            cur = p_fwd[cur]
        right, cur = [], p_bwd[meet]
        while cur is not None:
            right.append(cur)
            cur = p_bwd[cur]
        return left[::-1] + right

    while q_fwd and q_bwd:
        for _ in range(len(q_fwd)):
            u = q_fwd.popleft()
            for v in graph.get(u, []):
                if v not in p_fwd:
                    p_fwd[v] = u
                    q_fwd.append(v)
                    if v in p_bwd:
                        return reconstruct(v)
        for _ in range(len(q_bwd)):
            u = q_bwd.popleft()
            for v in graph.get(u, []):
                if v not in p_bwd:
                    p_bwd[v] = u
                    q_bwd.append(v)
                    if v in p_fwd:
                        return reconstruct(v)
    return None

undirected = {
    0: [1, 2], 1: [0, 3], 2: [0, 4], 3: [1, 5],
    4: [2, 5], 5: [3, 4, 6], 6: [5],
}
print("Bidirectional Path:", bidirectional_bfs(undirected, 0, 6))
\`\`\`

**Sample Output**:
\`\`\`text
Bidirectional Path: [0, 1, 3, 5, 6]
\`\`\`

---

## 6. Water Jug Problem via BFS (Production Rules)

### Theory
Given a 4-liter jug ($X$) and a 3-liter jug ($Y$) with no measuring marks, reach exact target $(2, 0)$ (2 liters in the 4L jug). All 8 Rich & Knight production rules map each state $(x, y)$ to valid successor states; BFS finds the **minimum-step** solution.

### Algorithm
1. Start at \`(0, 0)\` in a FIFO \`deque\`, tracking \`visited\` states and action trace.
2. From state \`(x, y)\`, generate all valid transitions: Fill X, Fill Y, Empty X, Empty Y, Pour X $\\to$ Y, Pour Y $\\to$ X.
3. Stop as soon as \`x == target\` (or \`(x, y) == (target, 0)\`) and print the step-by-step action trace.

### Python Code
\`\`\`python
from collections import deque

def solve_water_jug(cap_x=4, cap_y=3, target_x=2):
    start = (0, 0)
    queue = deque([(start, [("Start", start)])])
    visited = {start}

    while queue:
        (x, y), trace = queue.popleft()
        if (x, y) == (target_x, 0):
            return trace

        pour_x_to_y = min(x, cap_y - y)
        pour_y_to_x = min(y, cap_x - x)
        moves = [
            ("Fill 4L Jug", (cap_x, y)),
            ("Fill 3L Jug", (x, cap_y)),
            ("Empty 4L Jug", (0, y)),
            ("Empty 3L Jug", (x, 0)),
            ("Pour 4L -> 3L", (x - pour_x_to_y, y + pour_x_to_y)),
            ("Pour 3L -> 4L", (x + pour_y_to_x, y - pour_y_to_x)),
        ]

        for rule, nxt in moves:
            if nxt not in visited:
                visited.add(nxt)
                queue.append((nxt, trace + [(rule, nxt)]))
    return None

for step, state in solve_water_jug():
    print(f"{step:15s} -> {state}")
\`\`\`

**Sample Output**:
\`\`\`text
Start           -> (0, 0)
Fill 3L Jug     -> (0, 3)
Pour 3L -> 4L   -> (3, 0)
Fill 3L Jug     -> (3, 3)
Pour 3L -> 4L   -> (4, 2)
Empty 4L Jug    -> (0, 2)
Pour 3L -> 4L   -> (2, 0)
\`\`\`

---

## 7. Missionaries & Cannibals Problem via BFS

### Theory
Three missionaries and three cannibals must cross a river using a boat holding at most 2 people. On **both banks**, whenever missionaries are present ($M > 0$), we must maintain $M \\ge C$. State representation: $(M_{\\text{left}}, C_{\\text{left}}, \\text{boat})$, where \`boat = 1\` (left bank) or \`0\` (right bank).

### Algorithm
1. Define \`is_valid(m, c)\`: check $0 \\le m, c \\le 3$ and both $(m == 0 \\text{ or } m \\ge c)$ and $((3-m) == 0 \\text{ or } (3-m) \\ge (3-c))$.
2. Run BFS from \`(3, 3, 1)\` trying boat loads \`[(1,0), (2,0), (0,1), (0,2), (1,1)]\`.
3. Stop at \`(0, 0, 0)\` and output the optimal **11-crossing** path.

### Python Code
\`\`\`python
from collections import deque

def solve_missionaries_cannibals():
    def is_valid(m, c):
        if not (0 <= m <= 3 and 0 <= c <= 3):
            return False
        m_right, c_right = 3 - m, 3 - c
        left_ok = (m == 0 or m >= c)
        right_ok = (m_right == 0 or m_right >= c_right)
        return left_ok and right_ok

    start, goal = (3, 3, 1), (0, 0, 0)
    moves = [(1, 0), (2, 0), (0, 1), (0, 2), (1, 1)]
    queue = deque([(start, [start])])
    visited = {start}

    while queue:
        (m, c, boat), path = queue.popleft()
        if (m, c, boat) == goal:
            return path

        direction = -1 if boat == 1 else 1
        for dm, dc in moves:
            nxt = (m + direction * dm, c + direction * dc, 1 - boat)
            if is_valid(nxt[0], nxt[1]) and nxt not in visited:
                visited.add(nxt)
                queue.append((nxt, path + [nxt]))
    return None

solution = solve_missionaries_cannibals()
print(f"Minimum crossings: {len(solution) - 1}")
print("Path:", solution)
\`\`\`

**Sample Output**:
\`\`\`text
Minimum crossings: 11
Path: [(3, 3, 1), (3, 1, 0), (3, 2, 1), (3, 0, 0), (3, 1, 1), (1, 1, 0), (2, 2, 1), (0, 2, 0), (0, 3, 1), (0, 1, 0), (1, 1, 1), (0, 0, 0)]
\`\`\`

---

## 8. 8-Puzzle Solvability Check (Inversion Parity)

### Theory
Before wasting time searching an unsolvable 8-Puzzle instance, check **inversion parity**. Flatten the $3 \\times 3$ board in row-major order (ignoring blank \`0\`). An inversion is any pair $(a_i, a_j)$ with $i < j$ and $a_i > a_j$. Because valid moves preserve inversion parity on $3 \\times 3$ boards, start and goal are mutually reachable iff \`inversions(start) % 2 == inversions(goal) % 2\`.

### Algorithm
1. Flatten both boards omitting \`0\`.
2. Count pairs $(i, j)$ with $i < j$ and \`arr[i] > arr[j]\`.
3. Compare \`inv_start % 2 == inv_goal % 2\`.

### Python Code
\`\`\`python
def count_inversions(board):
    tiles = [x for x in board if x != 0]
    inversions = 0
    for i in range(len(tiles)):
        for j in range(i + 1, len(tiles)):
            if tiles[i] > tiles[j]:
                inversions += 1
    return inversions

def is_solvable_8_puzzle(start, goal=(1, 2, 3, 4, 5, 6, 7, 8, 0)):
    return count_inversions(start) % 2 == count_inversions(goal) % 2

print("Board A solvable?", is_solvable_8_puzzle((1, 2, 3, 4, 5, 6, 7, 8, 0)))
print("Board B solvable?", is_solvable_8_puzzle((8, 1, 2, 0, 4, 3, 7, 6, 5)))
\`\`\`

**Sample Output**:
\`\`\`text
Board A solvable? True
Board B solvable? False
\`\`\`

---

# Unit 2: Informed Search & Local Search

---

## 9. Greedy Best-First Search

### Theory
Greedy Best-First Search always expands the node that *appears* closest to the goal using evaluation function $f(n) = h(n)$ alone, ignoring path cost $g(n)$.
- **Completeness**: No in tree search (loops); yes in finite graph search.
- **Optimality**: No (greedy choices can miss shorter paths).
- **Complexity**: Worst-case Time & Space $O(b^m)$, much faster in practice with a good heuristic.

### Algorithm
1. Push \`(h[start], start, [start])\` into a min-heap \`pq\`.
2. Pop minimum-\`h\` node; if \`node == goal\`, return \`path\`.
3. Mark \`visited\` and push all unvisited neighbors ordered by \`h[neighbor]\`.

### Python Code
\`\`\`python
import heapq

def greedy_best_first(graph, h, start, goal):
    pq = [(h[start], start, [start])]
    visited = set()

    while pq:
        _, node, path = heapq.heappop(pq)
        if node in visited:
            continue
        visited.add(node)
        if node == goal:
            return path
        for nxt in graph.get(node, []):
            if nxt not in visited:
                heapq.heappush(pq, (h[nxt], nxt, path + [nxt]))
    return None

graph = {"S": ["A", "B"], "A": ["C", "D"], "B": ["E", "G"], "C": [], "D": ["G"], "E": [], "G": []}
h = {"S": 6, "A": 4, "B": 2, "C": 3, "D": 1, "E": 5, "G": 0}
print("Greedy Best-First Path:", greedy_best_first(graph, h, "S", "G"))
\`\`\`

**Sample Output**:
\`\`\`text
Greedy Best-First Path: ['S', 'B', 'G']
\`\`\`

---

## 10. A\\* Search Algorithm (8-Puzzle with Manhattan Distance)

### Theory
$A^*$ combines actual backward cost $g(n)$ and estimated forward cost $h(n)$:
$$f(n) = g(n) + h(n)$$
For the **8-Puzzle**, **Manhattan Distance** $h(n) = \\sum_{\\text{tile} \\ne 0} |r - r_{\\text{goal}}| + |c - c_{\\text{goal}}|$ is **admissible** and **consistent**, guaranteeing $A^*$ returns the shortest move sequence without reopening closed states.

### Algorithm
1. Precompute goal coordinates for tiles \`1..8\`.
2. Push \`(h(start), 0, start, [])\` onto \`pq\` and record \`best_g[start] = 0\`.
3. Pop lowest \`f\`. If \`state == goal\`, return moves.
4. Slide blank \`0\` up/down/left/right; push neighbor if \`g + 1 < best_g.get(nxt, inf)\`.

### Python Code
\`\`\`python
import heapq

GOAL = (1, 2, 3, 4, 5, 6, 7, 8, 0)
GOAL_POS = {val: divmod(idx, 3) for idx, val in enumerate(GOAL)}

def manhattan(state):
    dist = 0
    for idx, tile in enumerate(state):
        if tile != 0:
            r, c = divmod(idx, 3)
            gr, gc = GOAL_POS[tile]
            dist += abs(r - gr) + abs(c - gc)
    return dist

def a_star_8_puzzle(start):
    pq = [(manhattan(start), 0, start, [])]
    best_g = {start: 0}
    dirs = [(-1, 0, "Up"), (1, 0, "Down"), (0, -1, "Left"), (0, 1, "Right")]

    while pq:
        _, g, state, moves = heapq.heappop(pq)
        if state == GOAL:
            return moves
        if g > best_g.get(state, float("inf")):
            continue

        z = state.index(0)
        zr, zc = divmod(z, 3)
        for dr, dc, label in dirs:
            nr, nc = zr + dr, zc + dc
            if 0 <= nr < 3 and 0 <= nc < 3:
                nz = nr * 3 + nc
                nxt = list(state)
                nxt[z], nxt[nz] = nxt[nz], nxt[z]
                nxt_t = tuple(nxt)
                if g + 1 < best_g.get(nxt_t, float("inf")):
                    best_g[nxt_t] = g + 1
                    heapq.heappush(pq, (g + 1 + manhattan(nxt_t), g + 1, nxt_t, moves + [label]))
    return None

start_board = (1, 2, 3, 4, 0, 6, 7, 5, 8)
print("A* Optimal Moves:", a_star_8_puzzle(start_board))
\`\`\`

**Sample Output**:
\`\`\`text
A* Optimal Moves: ['Down', 'Right']
\`\`\`

---

## 11. Iterative Deepening A\\* (IDA\\*)

### Theory
$IDA^*$ fixes $A^*$'s $O(b^d)$ memory bottleneck by performing depth-first search bounded by an **$f$-cost threshold** instead of depth limit. Whenever a node exceeds the current \`threshold\`, it is pruned and the smallest exceeding $f$-value becomes the next threshold.
- **Completeness & Optimality**: Yes (admissible $h$).
- **Complexity**: Space $O(bd)$ linear!

### Algorithm
1. Initialize \`threshold = h(start)\`.
2. Run recursive \`search(path, g, threshold)\`: if \`f = g + h(node) > threshold\`, return \`f\`. If \`node == goal\`, return \`FOUND\`.
3. Track the minimum \`f > threshold\` across pruned branches; update \`threshold\` and repeat until found or \`inf\`.

### Python Code
\`\`\`python
def ida_star(graph, h, start, goal):
    def search(path, g, threshold):
        node = path[-1]
        f = g + h[node]
        if f > threshold:
            return f, None
        if node == goal:
            return "FOUND", list(path)

        min_excess = float("inf")
        for nxt, weight in graph.get(node, []):
            if nxt not in path:
                path.append(nxt)
                status, sol = search(path, g + weight, threshold)
                if status == "FOUND":
                    return "FOUND", sol
                if status < min_excess:
                    min_excess = status
                path.pop()
        return min_excess, None

    threshold = h[start]
    path = [start]
    while True:
        status, sol = search(path, 0, threshold)
        if status == "FOUND":
            return threshold, sol
        if status == float("inf"):
            return None
        threshold = status

graph = {"S": [("A", 1), ("B", 4)], "A": [("C", 2), ("D", 5)], "B": [("G", 1)], "C": [("G", 3)], "D": [], "G": []}
h = {"S": 4, "A": 3, "B": 1, "C": 2, "D": 4, "G": 0}
print("IDA* (cost, path):", ida_star(graph, h, "S", "G"))
\`\`\`

**Sample Output**:
\`\`\`text
IDA* (cost, path): (5, ['S', 'B', 'G'])
\`\`\`

---

## 12. AO\* Search Algorithm (AND-OR Graph Problem Reduction)

### Theory
**AO\* (AND-OR A\*)** solves decomposable problems represented as an **AND-OR graph**:
- **OR arcs** represent alternative choices (cost = $\min$ over branches).
- **AND arcs** represent subproblems that must *all* be solved together (cost = $\sum$ of subproblem costs + edge costs).
AO\* alternates between top-down expansion along the current best marked subgraph and **bottom-up cost revision**, dynamically switching connectors whenever expanding a subgoal reveals higher true costs.

### Algorithm
1. Maintain heuristic cost \`h[node]\`, best hyperarc \`solution[node]\`, and \`status[node] = "SOLVED"\`.
2. Compute minimum hyperarc cost across OR/AND groups: \`sum(step_cost + h[c] for c in group)\`.
3. Top-down expand the best unmarked child group; when reaching leaf terminals, mark them \`SOLVED\`.
4. Propagate updated costs bottom-up; if all children in the best group are \`SOLVED\`, mark parent \`SOLVED\`.

### Python Code
\`\`\`python
def ao_star(graph, h, start, step_cost=1):
    status = {}
    solution = {}

    def min_cost_group(node):
        if not graph.get(node):
            return h[node], []
        best_cost, best_group = float("inf"), []
        for group in graph[node]:
            cost = sum(step_cost + h[child] for child in group)
            if cost < best_cost:
                best_cost, best_group = cost, group
        return best_cost, best_group

    def solve(node):
        if status.get(node) == "SOLVED":
            return
        if not graph.get(node):
            status[node] = "SOLVED"
            return

        _, best_group = min_cost_group(node)
        for child in best_group:
            solve(child)

        best_cost, best_group = min_cost_group(node)
        h[node] = best_cost
        solution[node] = best_group
        if all(status.get(c) == "SOLVED" for c in best_group):
            status[node] = "SOLVED"

    def extract_subgraph(node, out):
        if node in solution:
            out[node] = solution[node]
            for c in solution[node]:
                extract_subgraph(c, out)

    while status.get(start) != "SOLVED":
        solve(start)

    active = {}
    extract_subgraph(start, active)
    return h, active

# OR branch ['B'] looks cheapest initially (1+5=6), but expanding B raises h[B]=11,
# so AO* switches to AND branch ['C', 'D'] (total solved cost = 8)!
and_or_graph = {
    "A": [["B"], ["C", "D"]],
    "B": [["E"]],
    "C": [["G"]],
    "D": [["H"]],
}
heuristics = {"A": 0, "B": 5, "C": 4, "D": 3, "E": 10, "G": 2, "H": 2}
updated_h, sol_graph = ao_star(and_or_graph, heuristics, "A", step_cost=1)
print("Final Root Cost h[A]:", updated_h["A"])
print("Optimal AND-OR Solution Graph:", sol_graph)
\`\`\`

**Sample Output**:
\`\`\`text
Final Root Cost h[A]: 8
Optimal AND-OR Solution Graph: {'A': ['C', 'D'], 'C': ['G'], 'D': ['H']}
\`\`\`
---

## 13. Hill Climbing & Random-Restart (N-Queens)

### Theory
Hill Climbing iteratively moves to the neighbor state with the best objective value (minimum attacking queen pairs for **N-Queens**). Because pure hill climbing can stall at **local optima**, **Random-Restart Hill Climbing** restarts from a fresh random board until $0$ conflicts are found.

### Algorithm
1. Represent an $N$-Queens board as \`board[col] = row\` (one queen per column).
2. Define \`conflicts(board)\` = count of pairs sharing a row or diagonal.
3. Evaluate every single-queen column move; pick the best neighbor if strictly better, else restart randomly.

### Python Code
\`\`\`python
import random

def conflicts(board):
    n = len(board)
    count = 0
    for c1 in range(n):
        for c2 in range(c1 + 1, n):
            if board[c1] == board[c2] or abs(board[c1] - board[c2]) == abs(c1 - c2):
                count += 1
    return count

def hill_climbing_n_queens(n=8, max_restarts=100, seed=42):
    rng = random.Random(seed)
    for restart in range(max_restarts):
        board = [rng.randrange(n) for _ in range(n)]
        while True:
            cur_h = conflicts(board)
            if cur_h == 0:
                return board, restart
            best_h, best_move = cur_h, None
            for col in range(n):
                orig = board[col]
                for row in range(n):
                    if row == orig:
                        continue
                    board[col] = row
                    h = conflicts(board)
                    if h < best_h:
                        best_h, best_move = h, (col, row)
                board[col] = orig
            if best_move is None:
                break
            board[best_move[0]] = best_move[1]
    return None, max_restarts

sol, restarts = hill_climbing_n_queens(8)
print(f"8-Queens solved in {restarts} restart(s): {sol}, conflicts={conflicts(sol)}")
\`\`\`

**Sample Output**:
\`\`\`text
8-Queens solved in 1 restart(s): [6, 2, 7, 1, 4, 0, 5, 3], conflicts=0
\`\`\`

---

## 14. Simulated Annealing (Escaping Local Optima)

### Theory
Inspired by metallurgy, Simulated Annealing accepts improving moves unconditionally, and accepts worse moves ($\Delta E > 0$ for minimization) with **Boltzmann probability**:
$$P(\\text{accept}) = e^{-\\Delta E / T}$$
As temperature $T$ cools geometrically ($T \\leftarrow \\alpha T$), exploration shifts smoothly to exploitation.

### Algorithm
1. Start with random N-Queens state \`board\` and initial high temperature \`T\`.
2. Pick a random neighbor; compute $\\Delta E = h_{\\text{new}} - h_{\\text{cur}}$.
3. Accept if $\\Delta E \\le 0$ or \`random() < exp(-delta_e / T)\`; decay \`T *= cooling_rate\`.

### Python Code
\`\`\`python
import math
import random

def n_queens_conflicts(board):
    n = len(board)
    return sum(
        1
        for i in range(n)
        for j in range(i + 1, n)
        if board[i] == board[j] or abs(board[i] - board[j]) == abs(i - j)
    )

def simulated_annealing_queens(n=8, t_init=10.0, cooling=0.995, steps=10000, seed=7):
    rng = random.Random(seed)
    board = [rng.randrange(n) for _ in range(n)]
    cur_e = n_queens_conflicts(board)
    T = t_init

    for step in range(steps):
        if cur_e == 0 or T < 1e-6:
            break
        col = rng.randrange(n)
        new_row = rng.randrange(n)
        old_row = board[col]
        board[col] = new_row
        new_e = n_queens_conflicts(board)
        delta_e = new_e - cur_e

        if delta_e <= 0 or rng.random() < math.exp(-delta_e / T):
            cur_e = new_e
        else:
            board[col] = old_row
        T *= cooling
    return board, cur_e

sol, rem_conflicts = simulated_annealing_queens(8)
print(f"SA Board: {sol}, remaining conflicts: {rem_conflicts}")
\`\`\`

**Sample Output**:
\`\`\`text
SA Board: [2, 4, 1, 7, 0, 6, 3, 5], remaining conflicts: 0
\`\`\`

---

## 15. Genetic Algorithm (N-Queens Solver)

### Theory
Genetic Algorithms evolve a **population** of candidate chromosomes using biologically inspired operators: **Fitness evaluation**, **Tournament/Roulette selection**, **Single-point crossover**, and **Random mutation**.

### Algorithm
1. Initialize \`pop_size\` random N-Queens chromosomes.
2. Score fitness as $\\text{max\\_pairs} - \\text{conflicts}$ (maximum $28$ for $N=8$).
3. Repeat: select top parents, perform single-point crossover + mutation, keep elites, stop when max fitness is reached.

### Python Code
\`\`\`python
import random

def fitness(board):
    n = len(board)
    max_pairs = n * (n - 1) // 2
    attacks = sum(
        1
        for i in range(n)
        for j in range(i + 1, n)
        if board[i] == board[j] or abs(board[i] - board[j]) == abs(i - j)
    )
    return max_pairs - attacks

def genetic_n_queens(n=8, pop_size=80, max_gen=500, mut_rate=0.2, seed=11):
    rng = random.Random(seed)
    target = n * (n - 1) // 2
    pop = [[rng.randrange(n) for _ in range(n)] for _ in range(pop_size)]

    for gen in range(max_gen):
        pop.sort(key=fitness, reverse=True)
        if fitness(pop[0]) == target:
            return pop[0], gen
        next_pop = pop[:4]  # elitism
        while len(next_pop) < pop_size:
            p1 = max(rng.sample(pop, 4), key=fitness)
            p2 = max(rng.sample(pop, 4), key=fitness)
            cut = rng.randrange(1, n)
            child = p1[:cut] + p2[cut:]
            if rng.random() < mut_rate:
                child[rng.randrange(n)] = rng.randrange(n)
            next_pop.append(child)
        pop = next_pop
    return pop[0], max_gen

sol, gen = genetic_n_queens(8)
print(f"GA solved in generation {gen}: {sol}, fitness={fitness(sol)}/28")
\`\`\`

**Sample Output**:
\`\`\`text
GA solved in generation 86: [2, 4, 1, 7, 5, 3, 6, 0], fitness=28/28
\`\`\`

---

# Unit 3: Adversarial Search & Game Playing

---

## 16. Minimax Algorithm (Optimal Tic-Tac-Toe AI)

### Theory
Minimax models deterministic 2-player zero-sum games: \`MAX\` tries to maximize terminal utility ($+1$ win, $0$ draw, $-1$ loss) assuming \`MIN\` plays optimally to minimize it:
$$\\text{Minimax}(s) = \\begin{cases} \\text{Utility}(s) & \\text{if Terminal}(s) \\\\ \\max_{a} \\text{Minimax}(\\text{Result}(s, a)) & \\text{if Player}(s) = \\text{MAX} \\\\ \\min_{a} \\text{Minimax}(\\text{Result}(s, a)) & \\text{if Player}(s) = \\text{MIN} \\end{cases}$$

### Algorithm
1. Check terminal states (row/col/diagonal win or full board draw) and return utility.
2. If \`is_max\`, loop over empty cells as \`"X"\` and choose maximum recursive score.
3. Otherwise loop over empty cells as \`"O"\` and choose minimum recursive score.

### Python Code
\`\`\`python
WIN_LINES = [
    (0, 1, 2), (3, 4, 5), (6, 7, 8),
    (0, 3, 6), (1, 4, 7), (2, 5, 8),
    (0, 4, 8), (2, 4, 6),
]

def winner(board):
    for a, b, c in WIN_LINES:
        if board[a] != " " and board[a] == board[b] == board[c]:
            return board[a]
    return None

def minimax(board, is_max):
    w = winner(board)
    if w == "X":
        return 1
    if w == "O":
        return -1
    if " " not in board:
        return 0

    best = float("-inf") if is_max else float("inf")
    mark = "X" if is_max else "O"
    for idx in range(9):
        if board[idx] == " ":
            board[idx] = mark
            score = minimax(board, not is_max)
            board[idx] = " "
            best = max(best, score) if is_max else min(best, score)
    return best

def best_move_x(board):
    best_val, move = float("-inf"), -1
    for idx in range(9):
        if board[idx] == " ":
            board[idx] = "X"
            val = minimax(board, False)
            board[idx] = " "
            if val > best_val:
                best_val, move = val, idx
    return move, best_val

sample_board = ["X", "O", "X", " ", "O", " ", " ", " ", " "]
print("Best move for X (index, value):", best_move_x(sample_board))
\`\`\`

**Sample Output**:
\`\`\`text
Best move for X (index, value): (7, 0)
\`\`\`

---

## 17. Alpha-Beta Pruning on Game Trees

### Theory
Alpha-Beta Pruning computes the exact same minimax value while pruning branches that cannot affect the root choice:
- $\\alpha$: Best already explored option along path to root for \`MAX\` (initially $-\\infty$).
- $\\beta$: Best already explored option along path to root for \`MIN\` (initially $+\\infty$).
- **Cutoff condition**: Prune remaining siblings whenever $\\alpha \\ge \\beta$. Optimal move ordering lowers complexity from $O(b^m)$ to $O(b^{m/2})$.

### Algorithm
1. Pass \`(alpha, beta)\` down recursively; return leaf utility at terminal leaves.
2. In \`MAX\`, update \`val = max(val, child)\`, \`alpha = max(alpha, val)\`; break if \`alpha >= beta\`.
3. In \`MIN\`, update \`val = min(val, child)\`, \`beta = min(beta, val)\`; break if \`alpha >= beta\`.

### Python Code
\`\`\`python
def alphabeta(tree, node, alpha, beta, is_max, stats):
    if isinstance(tree[node], int):
        stats["leaves"] += 1
        return tree[node]

    if is_max:
        value = float("-inf")
        for child in tree[node]:
            value = max(value, alphabeta(tree, child, alpha, beta, False, stats))
            alpha = max(alpha, value)
            if alpha >= beta:
                stats["pruned"] += 1
                break
        return value
    else:
        value = float("inf")
        for child in tree[node]:
            value = min(value, alphabeta(tree, child, alpha, beta, True, stats))
            beta = min(beta, value)
            if alpha >= beta:
                stats["pruned"] += 1
                break
        return value

game_tree = {
    "Root": ["B", "C"],
    "B": ["D", "E"],
    "C": ["F", "G"],
    "D": 3, "E": 5, "F": 2, "G": 9,
}
stats = {"leaves": 0, "pruned": 0}
root_val = alphabeta(game_tree, "Root", float("-inf"), float("inf"), True, stats)
print(f"Optimal Root Value: {root_val}, Stats: {stats}")
\`\`\`

**Sample Output**:
\`\`\`text
Optimal Root Value: 3, Stats: {'leaves': 3, 'pruned': 1}
\`\`\`

---

## 18. Expectiminimax (Stochastic Games with Chance Nodes)

### Theory
For games involving randomness (dice rolls, card draws), **Expectiminimax** inserts **Chance nodes** between \`MAX\` and \`MIN\` layers and computes expected utility:
$$\\text{Expectiminimax}(\\text{chance}) = \\sum_{r} P(r) \\cdot \\text{Expectiminimax}(\\text{Result}(s, r))$$

### Algorithm
1. If terminal leaf, return numeric utility.
2. If node type is \`"MAX"\`, return maximum child score.
3. If \`"MIN"\`, return minimum child score.
4. If \`"CHANCE"\`, return weighted sum $\\sum p_i \\cdot \\text{val}(child_i)$.

### Python Code
\`\`\`python
def expectiminimax(node):
    kind = node["type"]
    if kind == "LEAF":
        return node["value"]
    if kind == "MAX":
        return max(expectiminimax(c) for c in node["children"])
    if kind == "MIN":
        return min(expectiminimax(c) for c in node["children"])
    if kind == "CHANCE":
        return sum(p * expectiminimax(c) for p, c in node["children"])
    raise ValueError(f"Unknown node type: {kind}")

stochastic_tree = {
    "type": "MAX",
    "children": [
        {
            "type": "CHANCE",
            "children": [
                (0.5, {"type": "LEAF", "value": 8}),
                (0.5, {"type": "LEAF", "value": 2}),
            ],
        },
        {
            "type": "CHANCE",
            "children": [
                (0.3, {"type": "LEAF", "value": 10}),
                (0.7, {"type": "LEAF", "value": 4}),
            ],
        },
    ],
}
print("Expectiminimax Optimal Value:", round(expectiminimax(stochastic_tree), 2))
\`\`\`

**Sample Output**:
\`\`\`text
Expectiminimax Optimal Value: 5.8
\`\`\`

---

# Unit 4: Constraint Satisfaction Problems (CSPs)

---

## 19. CSP Backtracking with MRV & Forward Checking (Map Coloring)

### Theory
A CSP $(X, D, C)$ assigns each variable $X_i$ a value from domain $D_i$ satisfying all constraints $C$.
- **Minimum Remaining Values (MRV)**: Pick the unassigned variable with the fewest legal values left (fail-first principle).
- **Forward Checking**: After assigning $X = v$, immediately prune $v$ from all unassigned neighbors' domains; backtrack early if any domain becomes empty.

### Algorithm
1. If \`len(assignment) == len(variables)\`, return \`assignment\`.
2. Select unassigned variable \`var\` minimizing \`len(domains[var])\` (MRV).
3. Try each \`val\` in \`domains[var]\`: copy domains, delete \`val\` from unassigned neighbors; if no neighbor domain becomes empty, recurse.

### Python Code
\`\`\`python
def solve_map_coloring(variables, neighbors, domains):
    def backtrack(assign, doms):
        if len(assign) == len(variables):
            return assign

        unassigned = [v for v in variables if v not in assign]
        var = min(unassigned, key=lambda v: len(doms[v]))  # MRV heuristic

        for val in doms[var]:
            if all(assign.get(nb) != val for nb in neighbors[var]):
                new_doms = {v: list(d) for v, d in doms.items()}
                consistent = True
                for nb in neighbors[var]:
                    if nb not in assign and val in new_doms[nb]:
                        new_doms[nb].remove(val)
                        if not new_doms[nb]:
                            consistent = False
                            break
                if consistent:
                    assign[var] = val
                    res = backtrack(assign, new_doms)
                    if res is not None:
                        return res
                    del assign[var]
        return None

    return backtrack({}, {v: list(d) for v, d in domains.items()})

regions = ["WA", "NT", "SA", "Q", "NSW", "V", "T"]
adj = {
    "WA": ["NT", "SA"], "NT": ["WA", "SA", "Q"],
    "SA": ["WA", "NT", "Q", "NSW", "V"], "Q": ["NT", "SA", "NSW"],
    "NSW": ["Q", "SA", "V"], "V": ["SA", "NSW"], "T": [],
}
colors = {r: ["Red", "Green", "Blue"] for r in regions}
print("Australia Coloring:", solve_map_coloring(regions, adj, colors))
\`\`\`

**Sample Output**:
\`\`\`text
Australia Coloring: {'WA': 'Red', 'NT': 'Green', 'SA': 'Blue', 'Q': 'Red', 'NSW': 'Green', 'V': 'Red', 'T': 'Red'}
\`\`\`

---

## 20. AC-3 (Arc Consistency) Constraint Propagation Algorithm

### Theory
A directed arc $(X_i, X_j)$ is **arc-consistent** if for every value $x \\in D_i$, there exists some value $y \\in D_j$ satisfying constraint $C(X_i, X_j)$. **AC-3** shrinks domains before or during search in $O(cd^3)$ time.

### Algorithm
1. Initialize a queue with all directed constraint arcs $(X_i, X_j)$.
2. Pop $(X_i, X_j)$ and run \`revise(X_i, X_j)\` to remove any $x \\in D_i$ with no valid $y \\in D_j$.
3. If $D_i$ shrinks to empty, return \`False\` (unsolvable); if $D_i$ shrank, push $(X_k, X_i)$ for all neighbors $X_k \\ne X_j$.

### Python Code
\`\`\`python
from collections import deque

def ac3(domains, neighbors, constraint=lambda x, y: x != y):
    queue = deque((xi, xj) for xi in neighbors for xj in neighbors[xi])

    def revise(xi, xj):
        revised = False
        for x in list(domains[xi]):
            if not any(constraint(x, y) for y in domains[xj]):
                domains[xi].remove(x)
                revised = True
        return revised

    while queue:
        xi, xj = queue.popleft()
        if revise(xi, xj):
            if not domains[xi]:
                return False
            for xk in neighbors[xi]:
                if xk != xj:
                    queue.append((xk, xi))
    return True

doms = {"A": [1, 2, 3], "B": [2], "C": [2, 3]}
nbrs = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}
ok = ac3(doms, nbrs)
print("Arc Consistent?", ok, "Pruned Domains:", doms)
\`\`\`

**Sample Output**:
\`\`\`text
Arc Consistent? True Pruned Domains: {'A': [1], 'B': [2], 'C': [3]}
\`\`\`

---

## 21. Cryptarithmetic Problem: SEND + MORE = MONEY (CSP Backtracking)

### Theory
A **Cryptarithmetic** puzzle maps distinct letters to distinct digits $\{0, 1, \dots, 9\}$ with leading letters non-zero ($S \ne 0, M \ne 0$) so the column-wise addition equation holds. Modeling **column-by-column addition with carry propagation** as a CSP shrinks the search space from $1.8 \times 10^6$ naive permutations down to just a handful of backtracks.

### Algorithm
1. Process columns from right to left: $(D+E=Y), (N+R=E), (E+O=N), (S+M=O), (c_4=M)$.
2. For each column, assign only the unassigned letters in that column while enforcing uniqueness via \`used[0..9]\` and \`S, M != 0\`.
3. Verify \`(col_sum) % 10 == result_digit\` immediately before advancing to \`col + 1\` with \`carry = col_sum // 10\`.

### Python Code
\`\`\`python
def solve_send_more_money():
    used = [False] * 10
    assign = {}
    cols = [("D", "E", "Y"), ("N", "R", "E"), ("E", "O", "N"), ("S", "M", "O")]

    def backtrack(col, carry):
        if col == 5:
            return carry == 0
        if col == 4:
            if assign["M"] == carry and assign["M"] != 0:
                return backtrack(5, 0)
            return False

        l1, l2, l3 = cols[col]
        needed = [ch for ch in (l1, l2, l3) if ch not in assign]

        def fill(idx):
            if idx == len(needed):
                total = assign[l1] + assign[l2] + carry
                if total % 10 == assign[l3]:
                    return backtrack(col + 1, total // 10)
                return False

            ch = needed[idx]
            start_d = 1 if ch in ("S", "M") else 0
            for d in range(start_d, 10):
                if not used[d]:
                    used[d] = True
                    assign[ch] = d
                    if fill(idx + 1):
                        return True
                    del assign[ch]
                    used[d] = False
            return False

        return fill(0)

    backtrack(0, 0)
    send = 1000 * assign["S"] + 100 * assign["E"] + 10 * assign["N"] + assign["D"]
    more = 1000 * assign["M"] + 100 * assign["O"] + 10 * assign["R"] + assign["E"]
    money = 10000 * assign["M"] + 1000 * assign["O"] + 100 * assign["N"] + 10 * assign["E"] + assign["Y"]
    return assign, send, more, money

sol, send, more, money = solve_send_more_money()
print(f"{send} + {more} = {money}")
print("Digit Assignment:", {k: sol[k] for k in "SENDMORY"})
\`\`\`

**Sample Output**:
\`\`\`text
9567 + 1085 = 10652
Digit Assignment: {'S': 9, 'E': 5, 'N': 6, 'D': 7, 'M': 1, 'O': 0, 'R': 8, 'Y': 2}
\`\`\`
---

# Unit 5: AI Planning & GraphPlan

---

## 22. STRIPS / PDDL Forward Progression & Backward Regression Planner

### Theory
In **STRIPS / PDDL planning**, states are sets of ground propositions (fluents), and each action has \`preconditions\`, \`add_list\`, and \`del_list\`.
- **Forward Progression**: Starts at $S_0$; applies actions whose \`preconditions\` $\\subseteq S$, producing $(S \\setminus \\text{del}) \\cup \\text{add}$ until $G \\subseteq S$.
- **Backward Regression**: Starts at goal $G$; regresses over relevant actions ($\text{add} \\cap G \\ne \\emptyset$ and $\\text{del} \\cap G = \\emptyset$), updating subgoal $(G \\setminus \\text{add}) \\cup \\text{pre}$ until $G \\subseteq S_0$.

### Algorithm
1. Represent states and goals as \`frozenset\`s so they are hashable in BFS \`visited\`.
2. Run progression BFS over applicable actions to find the shortest plan.
3. Also verify regression search over relevant non-clobbering actions backward from \`goal\`.

### Python Code
\`\`\`python
from collections import deque
from dataclasses import dataclass

@dataclass(frozen=True)
class Action:
    name: str
    pre: frozenset
    add: frozenset
    delete: frozenset

def forward_planner(init_state, goal, actions):
    q = deque([(init_state, [])])
    visited = {init_state}
    while q:
        state, plan = q.popleft()
        if goal.issubset(state):
            return plan
        for act in actions:
            if act.pre.issubset(state):
                nxt = (state - act.delete) | act.add
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, plan + [act.name]))
    return None

def backward_planner(init_state, goal, actions):
    q = deque([(goal, [])])
    visited = {goal}
    while q:
        subgoal, rev_plan = q.popleft()
        if subgoal.issubset(init_state):
            return rev_plan[::-1]
        for act in actions:
            if (act.add & subgoal) and not (act.delete & subgoal):
                prev_goal = (subgoal - act.add) | act.pre
                if prev_goal not in visited:
                    visited.add(prev_goal)
                    q.append((prev_goal, rev_plan + [act.name]))
    return None

init = frozenset({"At(C1,SFO)", "At(P1,SFO)"})
goal = frozenset({"At(C1,JFK)"})
acts = [
    Action("Load(C1,P1,SFO)", frozenset({"At(C1,SFO)", "At(P1,SFO)"}), frozenset({"In(C1,P1)"}), frozenset({"At(C1,SFO)"})),
    Action("Fly(P1,SFO,JFK)", frozenset({"At(P1,SFO)"}), frozenset({"At(P1,JFK)"}), frozenset({"At(P1,SFO)"})),
    Action("Unload(C1,P1,JFK)", frozenset({"In(C1,P1)", "At(P1,JFK)"}), frozenset({"At(C1,JFK)"}), frozenset({"In(C1,P1)"})),
]
print("Forward Plan :", forward_planner(init, goal, acts))
print("Backward Plan:", backward_planner(init, goal, acts))
\`\`\`

**Sample Output**:
\`\`\`text
Forward Plan : ['Load(C1,P1,SFO)', 'Fly(P1,SFO,JFK)', 'Unload(C1,P1,JFK)']
Backward Plan: ['Load(C1,P1,SFO)', 'Fly(P1,SFO,JFK)', 'Unload(C1,P1,JFK)']
\`\`\`

---

## 23. GraphPlan Planning Graph & Mutex Detection

### Theory
**GraphPlan** builds a leveled directed graph $P_0, A_0, P_1, A_1, \\dots$ where $P_i$ holds reachable propositions and $A_i$ holds applicable actions (including persistence \`No-op(p)\` actions). Two actions $a, b \\in A_i$ are **mutually exclusive (mutex)** if any holds:
1. **Inconsistent Effects**: One adds literal $p$ and the other deletes $p$.
2. **Interference**: One deletes a precondition of the other.
3. **Competing Needs**: Their preconditions are mutex in $P_i$.

### Algorithm
1. Generate \`No-op(p)\` for every $p \\in P_i$, plus all domain actions whose preconditions are pairwise non-mutex in $P_i$.
2. Compute pairwise action mutexes using the 3 conditions above.
3. Construct next proposition level $P_{i+1}$ from union of all add-lists, and mark two propositions mutex iff every pair of actions supporting them is mutex (Inconsistent Support).

### Python Code
\`\`\`python
def are_actions_mutex(a, b, prop_mutexes):
    if a == b:
        return False
    # 1. Inconsistent Effects
    if (a["add"] & b["del"]) or (b["add"] & a["del"]):
        return True
    # 2. Interference
    if (a["del"] & b["pre"]) or (b["del"] & a["pre"]):
        return True
    # 3. Competing Needs
    for p1 in a["pre"]:
        for p2 in b["pre"]:
            if frozenset((p1, p2)) in prop_mutexes:
                return True
    return False

p0 = {"Clean", "Dirty"}
prop_mutexes_0 = {frozenset(("Clean", "Dirty"))}
actions = [
    {"name": "Eat", "pre": {"Clean"}, "add": {"Full"}, "del": {"Clean"}},
    {"name": "NoOp(Clean)", "pre": {"Clean"}, "add": {"Clean"}, "del": set()},
    {"name": "Wash", "pre": {"Dirty"}, "add": {"Clean"}, "del": {"Dirty"}},
]

mutex_pairs = []
for i in range(len(actions)):
    for j in range(i + 1, len(actions)):
        if are_actions_mutex(actions[i], actions[j], prop_mutexes_0):
            mutex_pairs.append((actions[i]["name"], actions[j]["name"]))

print("Action Mutex Pairs at Level A0:", mutex_pairs)
\`\`\`

**Sample Output**:
\`\`\`text
Action Mutex Pairs at Level A0: [('Eat', 'NoOp(Clean)'), ('Eat', 'Wash'), ('NoOp(Clean)', 'Wash')]
\`\`\`

---

# Unit 6: Probabilistic Reasoning & Uncertainty

---

## 24. Bayes' Theorem & Naive Bayes Classifier

### Theory
Bayes' Rule updates prior belief $P(C)$ upon observing evidence $E = (x_1, \\dots, x_n)$:
$$P(C \\mid E) \\propto P(C) \\prod_{i=1}^n P(x_i \\mid C)$$
Applying **Laplace smoothing** ($+1$) avoids zero-probability collapse for unseen feature values.

### Algorithm
1. Count class frequencies $P(C)$ and per-class feature frequencies from training samples.
2. Compute smoothed conditional likelihood $P(x_i \\mid C) = \\frac{\\text{count}(x_i, C) + 1}{\\text{count}(C) + |V_i|}$.
3. Predict the class with highest log-posterior $\\log P(C) + \\sum \\log P(x_i \\mid C)$.

### Python Code
\`\`\`python
import math
from collections import Counter, defaultdict

class NaiveBayes:
    def fit(self, X, y):
        self.classes = set(y)
        self.class_counts = Counter(y)
        self.total = len(y)
        self.feat_counts = defaultdict(lambda: defaultdict(Counter))
        self.vocab = defaultdict(set)
        for row, label in zip(X, y):
            for idx, val in enumerate(row):
                self.feat_counts[label][idx][val] += 1
                self.vocab[idx].add(val)

    def predict(self, row):
        best_c, best_logp = None, float("-inf")
        for c in self.classes:
            logp = math.log(self.class_counts[c] / self.total)
            for idx, val in enumerate(row):
                num = self.feat_counts[c][idx][val] + 1
                den = self.class_counts[c] + len(self.vocab[idx])
                logp += math.log(num / den)
            if logp > best_logp:
                best_c, best_logp = c, logp
        return best_c

X_train = [("Sunny", "Hot"), ("Sunny", "Mild"), ("Overcast", "Cool"), ("Rain", "Cool"), ("Rain", "Mild")]
y_train = ["No", "No", "Yes", "Yes", "Yes"]
nb = NaiveBayes()
nb.fit(X_train, y_train)
print("Prediction for ('Rain', 'Mild'):", nb.predict(("Rain", "Mild")))
\`\`\`

**Sample Output**:
\`\`\`text
Prediction for ('Rain', 'Mild'): Yes
\`\`\`

---

## 25. Bayesian Belief Network (BBN) Exact Inference by Enumeration

### Theory
A Bayesian Belief Network is a Directed Acyclic Graph representing joint probability via conditional independence:
$$P(X_1, \\dots, X_n) = \\prod_{i=1}^n P(X_i \\mid \\text{Parents}(X_i))$$
Exact inference answers queries $P(Q \\mid \\mathbf{e})$ by summing out hidden variables ($\\text{Enumerate-All}$) and normalizing over $Q$.

### Algorithm
1. Topologically order variables: \`[Burglary, Earthquake, Alarm, JohnCalls, MaryCalls]\`.
2. In \`enumerate_all(vars, ev)\`: if head variable $Y$ is in \`ev\`, multiply $P(Y=ev[Y] \\mid \\text{parents}) \\times \\text{enumerate\\_all}(\\text{rest}, ev)$; else sum over $Y \\in \\{\\text{True}, \\text{False}\\}$.
3. Normalize $[P(Q=\\text{True}, e), P(Q=\\text{False}, e)]$.

### Python Code
\`\`\`python
BN = {
    "B": {"parents": [], "cpt": {(): 0.001}},
    "E": {"parents": [], "cpt": {(): 0.002}},
    "A": {
        "parents": ["B", "E"],
        "cpt": {(True, True): 0.95, (True, False): 0.94, (False, True): 0.29, (False, False): 0.001},
    },
    "J": {"parents": ["A"], "cpt": {(True,): 0.90, (False,): 0.05}},
    "M": {"parents": ["A"], "cpt": {(True,): 0.70, (False,): 0.01}},
}
ORDER = ["B", "E", "A", "J", "M"]

def prob(var, val, ev):
    p_true = BN[var]["cpt"][tuple(ev[p] for p in BN[var]["parents"])]
    return p_true if val else (1.0 - p_true)

def enumerate_all(vars_list, ev):
    if not vars_list:
        return 1.0
    Y, rest = vars_list[0], vars_list[1:]
    if Y in ev:
        return prob(Y, ev[Y], ev) * enumerate_all(rest, ev)
    return sum(prob(Y, y_val, ev) * enumerate_all(rest, {**ev, Y: y_val}) for y_val in (True, False))

def query_bn(q_var, ev):
    raw = {val: enumerate_all(ORDER, {**ev, q_var: val}) for val in (True, False)}
    total = raw[True] + raw[False]
    return {k: round(v / total, 4) for k, v in raw.items()}

print("P(Burglary | JohnCalls=T, MaryCalls=T):", query_bn("B", {"J": True, "M": True}))
\`\`\`

**Sample Output**:
\`\`\`text
P(Burglary | JohnCalls=T, MaryCalls=T): {True: 0.2842, False: 0.7158}
\`\`\`

---

## 26. Hidden Markov Model (HMM) — Viterbi Decoding

### Theory
An **HMM** models sequential temporal processes with hidden states $S_t$ and observations $O_t$. Given $(\\pi, A, B)$ — initial, transition, and emission matrices — the **Viterbi algorithm** finds the single most likely hidden state sequence $S_1^*, \\dots, S_T^*$ using dynamic programming in $O(T \\cdot |S|^2)$ time.

### Algorithm
1. Initialize $V_0[s] = \\pi[s] \\cdot B[s][O_0]$ for every state $s$.
2. For each step $t = 1 \\dots T-1$ and state $s$, compute $V_t[s] = \\max_{p} (V_{t-1}[p] \\cdot A[p][s]) \\cdot B[s][O_t]$ and store backpointer $p$.
3. Pick $\\arg\\max_s V_{T-1}[s]$ and backtrack to recover the optimal hidden state sequence.

### Python Code
\`\`\`python
def viterbi(obs, states, start_p, trans_p, emit_p):
    V = [{s: start_p[s] * emit_p[s][obs[0]] for s in states}]
    path = {s: [s] for s in states}

    for t in range(1, len(obs)):
        curr_V = {}
        new_path = {}
        for s in states:
            prob_prev, best_prev = max(
                (V[t - 1][p] * trans_p[p][s] * emit_p[s][obs[t]], p)
                for p in states
            )
            curr_V[s] = prob_prev
            new_path[s] = path[best_prev] + [s]
        V.append(curr_V)
        path = new_path

    best_prob, best_state = max((V[-1][s], s) for s in states)
    return round(best_prob, 6), path[best_state]

states = ("Rainy", "Sunny")
observations = ("walk", "shop", "clean")
start_p = {"Rainy": 0.6, "Sunny": 0.4}
trans_p = {"Rainy": {"Rainy": 0.7, "Sunny": 0.3}, "Sunny": {"Rainy": 0.4, "Sunny": 0.6}}
emit_p = {
    "Rainy": {"walk": 0.1, "shop": 0.4, "clean": 0.5},
    "Sunny": {"walk": 0.6, "shop": 0.3, "clean": 0.1},
}
print("Viterbi (prob, state_seq):", viterbi(observations, states, start_p, trans_p, emit_p))
\`\`\`

**Sample Output**:
\`\`\`text
Viterbi (prob, state_seq): (0.01344, ['Sunny', 'Rainy', 'Rainy'])
\`\`\`

---

## 27. Dempster-Shafer Theory: Belief, Plausibility & Rule of Combination

### Theory
Unlike classical probability, **Dempster-Shafer Theory** assigns mass $m(A)$ directly to **subsets** $A \\subseteq \\Theta$ (Frame of Discernment), modeling ignorance explicitly via $m(\\Theta)$:
- **Belief**: $Bel(A) = \\sum_{B \\subseteq A, B \\ne \\emptyset} m(B)$
- **Plausibility**: $Pl(A) = \\sum_{B \\cap A \\ne \\emptyset} m(B)$ (always $Bel(A) \\le P(A) \\le Pl(A)$)
- **Dempster's Rule of Combination**:
$$m_{12}(C) = \\frac{1}{1 - K} \\sum_{A \\cap B = C} m_1(A) \\cdot m_2(B), \\qquad K = \\sum_{A \\cap B = \\emptyset} m_1(A) \\cdot m_2(B)$$

### Algorithm
1. Represent focal elements as \`frozenset\`s mapped to masses.
2. Compute intersections $A \\cap B$ for all pairs $(A, B)$: accumulate $A \\cap B = \\emptyset$ into conflict $K$, and non-empty intersections into \`combined[C]\`.
3. Normalize \`combined\` by $1 - K$, then compute \`belief(H)\` and \`plausibility(H)\`.

### Python Code
\`\`\`python
from collections import defaultdict

def combine_masses(m1, m2):
    combined = defaultdict(float)
    conflict = 0.0
    for a, va in m1.items():
        for b, vb in m2.items():
            inter = a & b
            if not inter:
                conflict += va * vb
            else:
                combined[inter] += va * vb
    norm = 1.0 - conflict
    return {k: round(v / norm, 4) for k, v in combined.items()}, round(conflict, 4)

def belief_and_plausibility(m, hypothesis):
    bel = sum(v for s, v in m.items() if s and s.issubset(hypothesis))
    pl = sum(v for s, v in m.items() if s & hypothesis)
    return round(bel, 4), round(pl, 4)

H = frozenset({"FaultA"})
NotH = frozenset({"FaultB"})
Theta = frozenset({"FaultA", "FaultB"})

sensor1 = {H: 0.7, Theta: 0.3}
sensor2 = {H: 0.6, NotH: 0.2, Theta: 0.2}

m12, K = combine_masses(sensor1, sensor2)
bel, pl = belief_and_plausibility(m12, H)
print(f"Conflict K = {K}, Combined m12 = { {tuple(sorted(k)): v for k, v in m12.items()} }")
print(f"For FaultA -> Belief = {bel}, Plausibility = {pl}")
\`\`\`

**Sample Output**:
\`\`\`text
Conflict K = 0.14, Combined m12 = {('FaultA',): 0.8605, ('FaultB',): 0.0698, ('FaultA', 'FaultB'): 0.0698}
For FaultA -> Belief = 0.8605, Plausibility = 0.9303
\`\`\`
`,
};
