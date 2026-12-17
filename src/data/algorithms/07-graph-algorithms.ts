import { LearningModule } from "@/types/learning";

export const graphAlgorithmsModule: LearningModule = {
  id: "07-graph-algorithms",
  title: "7. Graph Algorithms (MST, Shortest Paths & Traversals)",
  description:
    "Graph Traversals (BFS, DFS edge classification, Kahn & DFS Topological Sort, SCCs), Minimum Spanning Trees (Kruskal, Prim, Cut & Cycle properties), Shortest Paths (Dijkstra, Bellman-Ford, Floyd-Warshall), pseudocode, C & Python implementations, and verified GATE CS & UGC NET PYQs",
  status: "completed",
  tags: [
    "Algorithms",
    "Graph Algorithms",
    "MST",
    "Shortest Path",
    "BFS & DFS",
    "GATE CS",
    "UGC NET",
    "C",
    "Python",
  ],
  detailedContent: `# Graph Algorithms: MST, Shortest Paths & Traversals

This module covers the three core PracticePaper & UGC NET graph pillars: **Graph Traversals** (BFS, DFS, Topological Sort), **Minimum Spanning Trees** (Kruskal, Prim, Cut & Cycle theorems), and **Shortest Paths** (Dijkstra, Bellman–Ford, Floyd–Warshall) — with **C & Python implementations** and **verified GATE CS & UGC NET PYQs**.

---

## 1. Graph Traversals: BFS, DFS & Topological Sort

### 1.1 Breadth-First Search (BFS) vs. Depth-First Search (DFS)

| Feature | **BFS (Queue — FIFO)** | **DFS (Stack / Recursion — LIFO)** |
| :--- | :--- | :--- |
| **Exploration** | Level-by-level concentric waves | Deepest branch first, then backtrack |
| **Time / Space** | $\\Theta(V + E)$ (adj list), $O(V)$ space | $\\Theta(V + E)$ (adj list), $O(V)$ stack |
| **Shortest Path?** | **Yes** — unweighted shortest paths from source | **No** (can find long detours first) |
| **Best Uses** | Unweighted shortest path, bipartite check, Kahn's topo sort | Cycle detection, Topological Sort, SCC (Kosaraju/Tarjan), Bridges & Articulation Points |

### 1.2 DFS Timestamps & Directed Edge Classification (GATE Classic)
Track **discovery time** $d[u]$ (when \`u\` turns Gray) and **finish time** $f[u]$ (when \`u\` turns Black). Any directed edge $(u, v)$ falls into one of 4 types:

| Edge Type | When Seen During DFS from \`u\` | Timestamp / Property | Meaning |
| :--- | :--- | :--- | :--- |
| **Tree Edge** | \`v\` is unvisited (White) | $d[u] < d[v] < f[v] < f[u]$ | Part of DFS spanning forest |
| **Back Edge** | \`v\` is active ancestor on stack (Gray) | **$d[v] < d[u] < f[u] < f[v]$** | **CYCLE EXISTS iff $\\ge 1$ Back Edge!** |
| **Forward Edge** | \`v\` is completed descendant (Black) | $d[u] < d[v] < f[v] < f[u]$ | Descendant already explored via another path |
| **Cross Edge** | \`v\` is completed & neither ancestor/descendant | $d[v] < f[v] < d[u] < f[u]$ | Points across unrelated DFS subtrees |

*(Note: An **undirected** graph DFS only has **Tree Edges** and **Back Edges** — never Forward or Cross edges!)*

### 1.3 Topological Sort (DAGs Only) & SCCs
- **Topological Ordering:** Linear ordering where every directed edge $u \\to v$ places $u$ before $v$. Exists **iff** the graph is a **DAG** (no directed cycles).
  - **Kahn's Algorithm (BFS):** Repeatedly dequeue nodes with \`inDegree == 0\` and decrement neighbors. If \`count < V\`, a cycle exists!
  - **DFS Method:** Push vertex onto stack upon **finishing** ($f[u]$ descending).
- **Kosaraju's SCCs:** $2$ DFS passes ($G$ by decreasing $f[u]$, then transpose $G^T$) in **$\\Theta(V + E)$**.

---

### Immediate Real PYQ — Graph Traversal (BFS)

#### PYQ 1 — GATE CSE 2014 (Set 2)
> Consider the tree arcs of a **BFS traversal** from a source node $W$ in an unweighted, connected, undirected graph. The tree $T$ formed by the tree arcs is a data structure for computing:
> - (A) the shortest path between every pair of vertices
> - (B) the shortest path from $W$ to every vertex in the graph
> - (C) the shortest paths from $W$ to only those nodes that are leaves of $T$
> - (D) the longest path in the graph

> [!ANSWER]
> **Answer:** **(B) the shortest path from $W$ to every vertex in the graph**
>
> **Reasoning:** BFS explores vertices in strictly non-decreasing distance from source $W$ (level $0, 1, 2, \\dots$). Each tree arc adds $+1$ hop along a minimum-edge path from root $W$ to **every** vertex in $T$, giving a Single-Source Shortest Path tree (not All-Pairs, since distances between two leaves may have cross-edges shorter than going through $W$).

---

## 2. Minimum Spanning Trees (MST): Kruskal & Prim

For a connected, weighted, undirected graph $G = (V, E)$, a spanning tree connects all $V$ vertices with $|V| - 1$ edges and zero cycles. An **MST** minimizes $\\sum w(e)$.

| Algorithm | Strategy | Data Structure | Time Complexity | Best When Graph Is |
| :--- | :--- | :--- | :--- | :--- |
| **Kruskal's** | Sort all edges; greedily add smallest edge not creating a cycle | **Disjoint Set Union (Union-Find)** | $O(E \\log E) = O(E \\log V)$ | **Sparse** ($E \\approx V$) |
| **Prim's** | Grow single tree from arbitrary root; greedily pick min cut edge | **Binary Min-Heap** (or Fib Heap) | $O((V + E) \\log V)$ | **Dense** (use Fib heap $O(E + V \\log V)$ or matrix $O(V^2)$) |

### Two Fundamental MST Theorems (Tested Every Year!)
1. **Cut Property:** For *any* partition $(S, V - S)$ of vertices, if edge $e$ has the **unique minimum weight** crossing the cut, then $e$ **MUST belong to every MST** of $G$.
2. **Cycle Property:** For *any* cycle $C$ in $G$, if edge $e$ has the **strictly maximum weight** in $C$, then $e$ **cannot belong to any MST**.
3. **Unique MST Guarantee:** If all edge weights are **distinct**, $G$ has a **unique MST**! *(Caution: The global maximum edge $e_{\\max}$ CAN be in the MST if it is a **bridge**—not part of any cycle!)*

---

### Immediate Real PYQs — Minimum Spanning Tree

#### PYQ 2 — GATE CSE 2000
> Let $G$ be an undirected connected graph with **distinct edge weights**. Let $e_{\\max}$ be the edge with maximum weight and $e_{\\min}$ be the edge with minimum weight. Which of the following statements is **FALSE**?
> - (A) Every minimum spanning tree of $G$ must contain $e_{\\min}$
> - (B) If $e_{\\max}$ is in a minimum spanning tree, then its removal must disconnect $G$
> - (C) No minimum spanning tree contains $e_{\\max}$
> - (D) $G$ has a unique minimum spanning tree

> [!ANSWER]
> **Answer:** **(C) No minimum spanning tree contains $e_{\\max}$**
>
> **Reasoning:**
> - If $G$ is a tree (or $e_{\\max}$ is a bridge connecting two components), every spanning tree **must** include $e_{\\max}$ to keep $G$ connected! Thus **(C) is FALSE**, while (B) explains why (an MST includes $e_{\\max}$ iff $e_{\\max}$ belongs to no cycle, i.e., is a bridge whose removal disconnects $G$).
> - By distinct weights, $e_{\\min}$ is the unique min edge on its cut (A true), and the MST is unique (D true).

#### PYQ 3 — GATE CSE 2017 (Set 1)
> Let $G = (V, E)$ be any connected undirected edge-weighted graph. The weights of the edges in $E$ are **positive and distinct**. Consider:
> - **I.** Minimum Spanning Tree of $G$ is always unique.
> - **II.** Shortest path between any two vertices of $G$ is always unique.
> Which of the above statements is/are necessarily true?
> - (A) I only
> - (B) II only
> - (C) Both I and II
> - (D) Neither I nor II

> [!ANSWER]
> **Answer:** **(A) I only**
>
> **Reasoning:**
> - **I is True:** Distinct edge weights guarantee a unique MST.
> - **II is False:** Two distinct paths can have the **exact same sum** even with distinct positive edge weights! Counterexample: a triangle with weights $1, 2, 3$ gives paths $A \\to C$ of weight $3$ and $A \\to B \\to C$ of weight $1 + 2 = 3$!

#### PYQ 4 — GATE CSE 2018
> Let $G$ be any connected, weighted, undirected graph.
> - **I.** $G$ has a unique minimum spanning tree, if no two edges of $G$ have the same weight.
> - **II.** $G$ has a unique minimum spanning tree, if, for every cut of $G$, there is a unique minimum-weight edge crossing the cut.
> Which of the above two statements is/are TRUE?
> - (A) I only
> - (B) II only
> - (C) Both I and II
> - (D) Neither I nor II

> [!ANSWER]
> **Answer:** **(C) Both I and II**
>
> **Reasoning:** Distinct edge weights guarantee unique min edges across every cut, and by the Cut Property every unique min cut edge must belong to *all* MSTs, forcing a single unique MST in both I and II.

#### PYQ 5 — GATE CSE 2021
> Let $G$ be a connected undirected weighted graph. Consider:
> - **S1:** There exists a minimum weight edge in $G$ which is present in **every** minimum spanning tree of $G$.
> - **S2:** If every edge in $G$ has distinct weight, then $G$ has a unique minimum spanning tree.
> Which option is correct?
> - (A) Both S1 and S2 are true
> - (B) S1 is true and S2 is false
> - (C) S1 is false and S2 is true
> - (D) Both S1 and S2 are false

> [!ANSWER]
> **Answer:** **(C) S1 is false and S2 is true**
>
> **Reasoning:** Look closely at **S1** when duplicate weights exist: in a triangle where all 3 edges have weight $1$, **every** edge is a minimum-weight edge, yet MST #1 omits $e_1$, MST #2 omits $e_2$, and MST #3 omits $e_3$—so **no single edge is present in every MST!** S2 holds cleanly by distinctness.

> [!BLOG]
> **Blog Deep-Dive — Four Fast Counterexamples for Graph Property Questions**
>
> Keep these 3-node counterexamples in your pocket for GATE MST/SP statements:
> 1. **All-1 Triangle ($w = 1, 1, 1$):** Disproves *"some min edge is in every MST"* (**GATE 2021 S1**!). Three different 2-edge trees share zero common single edge across all three!
> 2. **$(1, 2, 3)$ Triangle:** Edge weights are **positive and distinct**, yet $1 + 2 = 3$ produces **two equal shortest paths** (**GATE 2017 II**!).
> 3. **2-Edge Path $A - B - C$ ($w = 1, 100$):** $e_{\\max} = 100$ IS inside the unique MST because it is a bridge (**GATE 2000 (C)**!).

---

## 3. Shortest Path Algorithms: Dijkstra, Bellman–Ford & Floyd–Warshall

| Algorithm | Problem Solved | Paradigm | Negative Edges? | Neg Cycle Detection? | Time Complexity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BFS** | Unweighted SSSP | Traversal (Queue) | N/A | N/A | $O(V + E)$ |
| **DAG Relaxation** | DAG SSSP (any weights!) | Topological DP | **Yes** | No cycles in DAG | $O(V + E)$ |
| **Dijkstra's** | Non-negative SSSP | **Greedy** (Min-Heap) | **NO** (Greedy fails!) | No | $O((V + E) \\log V)$ (Fib: $O(E + V \\log V)$) |
| **Bellman–Ford** | General SSSP | **DP** ($V - 1$ edge passes) | **Yes** | **Yes** ($V$-th pass) | $O(V \\cdot E)$ |
| **Floyd–Warshall** | All-Pairs Shortest Path | **DP** ($k = 1..V$ intermediates) | **Yes** | Diagonal \`d[i][i] < 0\` | $O(V^3)$ |

> [!WARNING]
> **Why Dijkstra Fails on Negative Edges:** Once Dijkstra pops \`u\` from its min-heap, it locks \`dist[u]\` forever assuming no future path can ever shrink it. A negative edge along another longer-looking route can later produce a smaller total sum! **Bellman–Ford** fixes this by relaxing *all* $E$ edges **$V - 1$ times** (longest simple path has $\\le V - 1$ edges).

---

### Immediate Real PYQs — Shortest Paths & Graph Complexity

#### PYQ 6 — GATE CSE 2016 (Set 2)
> The **Floyd–Warshall algorithm** for all-pair shortest paths computation is based on:
> - (A) Greedy paradigm
> - (B) Divide-and-Conquer paradigm
> - (C) Dynamic Programming paradigm
> - (D) Neither Greedy nor Divide-and-Conquer nor Dynamic Programming paradigm

> [!ANSWER]
> **Answer:** **(C) Dynamic Programming paradigm**
>
> **Reasoning:** Floyd–Warshall computes $D^{(k)}[i][j] = \\min(D^{(k-1)}[i][j],\\; D^{(k-1)}[i][k] + D^{(k-1)}[k][j])$, reusing overlapping optimal subpaths restricted to intermediate vertices $\\{1, \\dots, k\\}$ — classic bottom-up Dynamic Programming in $O(V^3)$.

#### PYQ 7 — GATE CSE 2023 (MSQ)
> Which of the following statements is/are **INCORRECT** about the OSPF (Open Shortest Path First) routing protocol used in the Internet?
> - (A) OSPF implements Bellman–Ford algorithm to find shortest paths
> - (B) OSPF uses Dijkstra's shortest path algorithm to implement least-cost path routing
> - (C) OSPF is used as an inter-domain routing protocol
> - (D) OSPF implements hierarchical routing

> [!ANSWER]
> **Answer:** **(A) and (C) are INCORRECT** *(MSQ)*
>
> **Reasoning:** OSPF is an **intra-domain** (Interior Gateway) link-state protocol using **Dijkstra's** algorithm with hierarchical areas — so (B) and (D) are correct, while (A) wrongly names Bellman–Ford (used by RIP distance-vector) and (C) wrongly calls it inter-domain (BGP is inter-domain).

#### PYQ 8 — UGC NET CS (Dec 2025 / Jan 2026 Exam)
> Arrange the following algorithms from the **most efficient to least efficient** based on their time complexity:
> - **A.** Kruskal's Algorithm
> - **B.** Breadth-First Search (BFS)
> - **C.** Bellman–Ford Algorithm
> - **D.** Dijkstra's Algorithm (Fibonacci heap)
> - **E.** Edmonds–Karp Algorithm
> - (A) B, D, A, E, C
> - (B) E, C, A, D, B
> - (C) B, D, A, C, E
> - (D) B, C, A, E, D

> [!ANSWER]
> **Answer:** **(C) B, D, A, C, E**
>
> **Reasoning (Strictly Increasing Complexity):**
> - **B (BFS):** $O(V + E)$
> - **D (Dijkstra w/ Fibonacci heap):** $O(E + V \\log V)$
> - **A (Kruskal):** $O(E \\log V)$ / $O(E \\log E)$
> - **C (Bellman–Ford):** $O(V \\cdot E)$
> - **E (Edmonds–Karp Max-Flow):** $O(V \\cdot E^2)$

> [!BLOG]
> **Blog Deep-Dive — Dijkstra ($O(E + V \\log V)$) vs. Bellman–Ford ($O(VE)$) vs. Floyd–Warshall ($O(V^3)$)**
>
> Notice how **UGC NET Dec 2025** compared Dijkstra ($O(E + V \\log V)$) ahead of Kruskal ($O(E \\log V)$):
> - With a **Fibonacci heap**, \`decrease-key\` takes **$O(1)$ amortized** while \`extract-min\` ($V$ times) costs **$O(\\log V)$**, giving **$O(E + V \\log V)$** (strictly faster than Kruskal's $O(E \\log V)$ edge sort!).
> - With a standard **binary min-heap**, Dijkstra runs in **$O((V + E) \\log V)$** (same asymptotic tier as Prim's!).
> - Why doesn't Dijkstra work for **All-Pairs Shortest Path** directly? Running Bellman–Ford $V$ times costs $O(V^2 E) = O(V^4)$ on dense graphs, whereas **Floyd–Warshall** achieves **$O(V^3)$** cleanly even with negative edges (no negative cycles)!

---

## 4. Algorithm Pseudocode

\`\`\`text
ALGORITHM KahnTopologicalSort(V, adj)
    // Time: Theta(V + E), Detects directed cycles cleanly
    compute inDegree[0..V-1]
    Q <- empty FIFO queue
    for u <- 0 to V - 1 do
        if inDegree[u] == 0 then enqueue(Q, u)
    order <- empty list
    while Q is not empty do
        u <- dequeue(Q)
        append u to order
        for each v in adj[u] do
            inDegree[v] <- inDegree[v] - 1
            if inDegree[v] == 0 then enqueue(Q, v)
    if length(order) < V then report "Cycle detected (not a DAG)"
    return order

ALGORITHM KruskalMST(V, edges)
    // Time: O(E log E), Uses Disjoint Set Union (Path Compression + Rank)
    sort edges ascending by weight
    initialize DSU parent[i] <- i for i = 0..V-1
    mstWeight <- 0
    for each (u, v, w) in edges do
        if find(u) != find(v) then
            union(u, v)
            mstWeight <- mstWeight + w
    return mstWeight

ALGORITHM Dijkstra(V, adj, src)
    // Time: O((V + E) log V) with Binary Min-Heap; requires non-negative weights
    dist[0..V-1] <- INF; dist[src] <- 0
    PQ <- MinHeap containing (0, src)
    while PQ is not empty do
        (d, u) <- extractMin(PQ)
        if d > dist[u] then continue       // stale heap entry
        for each (v, w) in adj[u] do
            if dist[u] + w < dist[v] then
                dist[v] <- dist[u] + w
                insert(PQ, (dist[v], v))
    return dist
\`\`\`

---

## 5. Code Implementations (C and Python Only)

### C Implementation (Kruskal's MST with DSU & Dijkstra's Algorithm)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

/* ---- Kruskal's MST using Disjoint Set Union (Path Compression + Union by Rank) ---- */
typedef struct {
    int u, v, w;
} Edge;

static int cmp_edge_asc(const void *a, const void *b) {
    const Edge *x = (const Edge *)a;
    const Edge *y = (const Edge *)b;
    return (x->w > y->w) - (x->w < y->w);
}

int find_set(int parent[], int x) {
    if (parent[x] != x) parent[x] = find_set(parent, parent[x]);
    return parent[x];
}

void union_sets(int parent[], int rank[], int a, int b) {
    a = find_set(parent, a);
    b = find_set(parent, b);
    if (a == b) return;
    if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
    parent[b] = a;
    if (rank[a] == rank[b]) rank[a]++;
}

int kruskal_mst(int V, Edge edges[], int E) {
    qsort(edges, (size_t)E, sizeof(Edge), cmp_edge_asc);
    int *parent = (int *)malloc((size_t)V * sizeof(int));
    int *rank = (int *)calloc((size_t)V, sizeof(int));
    for (int i = 0; i < V; i++) parent[i] = i;

    int total = 0, used = 0;
    for (int i = 0; i < E && used < V - 1; i++) {
        if (find_set(parent, edges[i].u) != find_set(parent, edges[i].v)) {
            union_sets(parent, rank, edges[i].u, edges[i].v);
            total += edges[i].w;
            used++;
        }
    }
    free(parent);
    free(rank);
    return total;
}

/* ---- Dijkstra's SSSP (Dense Adjacency Matrix: O(V^2)) ---- */
void dijkstra_matrix(int V, const int graph[][5], int src, int dist[]) {
    bool visited[5] = {false};
    for (int i = 0; i < V; i++) dist[i] = INT_MAX;
    dist[src] = 0;

    for (int count = 0; count < V - 1; count++) {
        int u = -1, min_d = INT_MAX;
        for (int v = 0; v < V; v++) {
            if (!visited[v] && dist[v] < min_d) {
                min_d = dist[v];
                u = v;
            }
        }
        if (u == -1) break;
        visited[u] = true;

        for (int v = 0; v < V; v++) {
            if (!visited[v] && graph[u][v] > 0 && dist[u] != INT_MAX
                && dist[u] + graph[u][v] < dist[v]) {
                dist[v] = dist[u] + graph[u][v];
            }
        }
    }
}

int main(void) {
    Edge edges[] = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}, {2, 3, 8}};
    printf("Kruskal MST weight = %d\\n", kruskal_mst(4, edges, 5));

    int graph[5][5] = {
        {0, 4, 1, 0, 0},
        {4, 0, 2, 5, 0},
        {1, 2, 0, 8, 10},
        {0, 5, 8, 0, 2},
        {0, 0, 10, 2, 0}
    };
    int dist[5];
    dijkstra_matrix(5, graph, 0, dist);
    printf("Dijkstra shortest distances from 0: ");
    for (int i = 0; i < 5; i++) printf("%d ", dist[i]);
    printf("\\n");
    return 0;
}
\`\`\`

---

### Python Implementation (BFS, Kahn's Topo Sort, Dijkstra & Bellman–Ford)

\`\`\`python
from collections import deque
import heapq


def bfs_shortest_hops(V: int, adj: dict[int, list[int]], src: int) -> list[int]:
    """Unweighted single-source shortest path distances via BFS: Theta(V + E)."""
    dist = [-1] * V
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj.get(u, []):
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist


def topological_sort_kahn(V: int, adj: dict[int, list[int]]) -> list[int]:
    """Kahn's BFS Topological Sort (returns [] if directed cycle exists)."""
    indegree = [0] * V
    for u in range(V):
        for v in adj.get(u, []):
            indegree[v] += 1

    q = deque(i for i in range(V) if indegree[i] == 0)
    order: list[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj.get(u, []):
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return order if len(order) == V else []


def dijkstra_heap(V: int, adj: dict[int, list[tuple[int, int]]], src: int) -> list[float]:
    """Non-negative SSSP via Binary Min-Heap: O((V + E) log V)."""
    dist = [float("inf")] * V
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj.get(u, []):
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist


def bellman_ford(V: int, edges: list[tuple[int, int, int]], src: int) -> tuple[bool, list[float]]:
    """General SSSP handling negative weights & negative-cycle check: O(V * E)."""
    dist = [float("inf")] * V
    dist[src] = 0
    for _ in range(V - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break

    for u, v, w in edges:
        if dist[u] != float("inf") and dist[u] + w < dist[v]:
            return False, dist  # Negative cycle detected!
    return True, dist


if __name__ == "__main__":
    dag = {0: [1, 2], 1: [3], 2: [3], 3: []}
    print("BFS hops from 0:", bfs_shortest_hops(4, dag, 0))
    print("Kahn Topological Order:", topological_sort_kahn(4, dag))

    weighted_adj = {0: [(1, 4), (2, 1)], 2: [(1, 2), (3, 8)], 1: [(3, 5)], 3: []}
    print("Dijkstra distances:", dijkstra_heap(4, weighted_adj, 0))

    neg_edges = [(0, 1, 4), (0, 2, 5), (1, 2, -2), (2, 3, 3)]
    ok, bf_dist = bellman_ford(4, neg_edges, 0)
    print(f"Bellman-Ford valid={ok}, dist={bf_dist}")
\`\`\`

---

## 6. Recommended Blogs & Deeper Reading (PracticePaper Graph Hubs)

- **[PracticePaper.in — Minimum Spanning Tree (MST) PYQs](https://practicepaper.in/gate-cse/minimum-spanning-tree)** — Solved GATE CSE PYQs on Kruskal, Prim, Cut/Cycle properties, and uniqueness.
- **[PracticePaper.in — Shortest Path Algorithms PYQs](https://practicepaper.in/gate-cse/shortest-path)** — Solved GATE CSE PYQs on Dijkstra, Bellman–Ford, Floyd–Warshall, and negative weights.
- **[PracticePaper.in — Graph Traversal PYQs](https://practicepaper.in/gate-cse/graph-traversal)** — Solved GATE CSE PYQs on BFS, DFS edge classification, Topological Sort, and SCCs.
- **[GATE Overflow — Previous Years Archive](https://gateoverflow.in/previous-years)** — Community counterexamples and proofs for graph algorithms.
`,
  subModules: [],
  resources: [
    {
      title: "PracticePaper.in: Minimum Spanning Tree PYQs",
      url: "https://practicepaper.in/gate-cse/minimum-spanning-tree",
      type: "article",
    },
    {
      title: "PracticePaper.in: Shortest Path Algorithms PYQs",
      url: "https://practicepaper.in/gate-cse/shortest-path",
      type: "article",
    },
    {
      title: "PracticePaper.in: Graph Traversal PYQs",
      url: "https://practicepaper.in/gate-cse/graph-traversal",
      type: "article",
    },
  ],
  practiceQuiz: [
    {
      id: "graph-gate-2014-bfs",
      question:
        "Consider the tree arcs of a BFS traversal from a source node W in an unweighted, connected, undirected graph. The tree T formed by the tree arcs computes:",
      options: [
        "Shortest path between every pair of vertices",
        "Shortest path from W to every vertex in the graph",
        "Shortest paths from W only to leaves of T",
        "Longest path in the graph",
      ],
      correctAnswer: 1,
      explanation:
        "BFS visits vertices in increasing hop distance from W, so tree edges in T form a single-source shortest path tree from W to all vertices.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2014 Set 2",
      topicTag: "Graph Traversal",
    },
    {
      id: "graph-gate-2000-mst",
      question:
        "Let G be an undirected connected graph with distinct edge weights. Let e_max and e_min be maximum and minimum weight edges. Which statement is FALSE?",
      options: [
        "Every MST of G must contain e_min",
        "If e_max is in an MST, removing it disconnects G",
        "No minimum spanning tree contains e_max",
        "G has a unique minimum spanning tree",
      ],
      correctAnswer: 2,
      explanation:
        "If e_max is a bridge (not part of any cycle), every spanning tree must contain e_max to keep G connected. Hence 'No MST contains e_max' is false.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2000",
      topicTag: "Minimum Spanning Tree",
    },
    {
      id: "graph-gate-2017-unique",
      question:
        "G = (V, E) is connected undirected with positive distinct edge weights.\nI. MST of G is always unique.\nII. Shortest path between any two vertices of G is always unique.",
      options: ["I only", "II only", "Both I and II", "Neither I nor II"],
      correctAnswer: 0,
      explanation:
        "Distinct edge weights force a unique MST (I true), but distinct sums can still tie (triangle 1, 2, 3 gives two weight-3 paths), so II is false.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2017 Set 1",
      topicTag: "MST & Shortest Path",
    },
    {
      id: "graph-gate-2018-mst-cut",
      question:
        "Let G be a connected weighted undirected graph.\nI. G has a unique MST if no two edges share the same weight.\nII. G has a unique MST if every cut has a unique minimum-weight crossing edge.\nWhich is/are TRUE?",
      options: ["I only", "II only", "Both I and II", "Neither I nor II"],
      correctAnswer: 2,
      explanation:
        "Distinct weights imply unique cut-minimum edges, and the Cut Property forces every unique min cut edge into all MSTs, making both I and II true.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2018",
      topicTag: "MST Cut Property",
    },
    {
      id: "graph-gate-2021-mst",
      question:
        "G is a connected undirected weighted graph.\nS1: Some minimum-weight edge in G is present in EVERY MST of G.\nS2: If every edge has distinct weight, G has a unique MST.",
      options: [
        "Both S1 and S2 are true",
        "S1 is true and S2 is false",
        "S1 is false and S2 is true",
        "Both S1 and S2 are false",
      ],
      correctAnswer: 2,
      explanation:
        "Counterexample to S1: a triangle with edge weights {1, 1, 1} has 3 MSTs sharing no common single edge. S2 is true by distinctness.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2021",
      topicTag: "Minimum Spanning Tree",
    },
    {
      id: "graph-gate-2016-fw",
      question:
        "The Floyd–Warshall algorithm for all-pair shortest paths computation is based on:",
      options: [
        "Greedy paradigm",
        "Divide-and-Conquer paradigm",
        "Dynamic Programming paradigm",
        "None of the above",
      ],
      correctAnswer: 2,
      explanation:
        "Floyd-Warshall iteratively updates optimal subpaths using intermediate vertices k = 1..V via Dynamic Programming.",
      difficulty: "easy",
      type: "MCQ",
      gateYear: "GATE CSE 2016 Set 2",
      topicTag: "Shortest Path / DP",
    },
    {
      id: "graph-gate-2023-ospf",
      question:
        "Which statements are INCORRECT about Internet's OSPF routing protocol?\nA. Implements Bellman-Ford   B. Uses Dijkstra   C. Is inter-domain   D. Implements hierarchical routing",
      options: ["B and D only", "A and C only", "A and B only", "C and D only"],
      correctAnswer: 1,
      explanation:
        "OSPF is an intra-domain link-state routing protocol using Dijkstra's algorithm and hierarchical areas. Claims A (Bellman-Ford) and C (inter-domain) are incorrect.",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "GATE CSE 2023 MSQ",
      topicTag: "Shortest Path",
    },
    {
      id: "graph-ugcnet-dec2025-order",
      question:
        "Arrange from MOST efficient to LEAST efficient:\nA. Kruskal's  B. BFS  C. Bellman-Ford  D. Dijkstra (Fib heap)  E. Edmonds-Karp",
      options: [
        "B, D, A, E, C",
        "E, C, A, D, B",
        "B, D, A, C, E",
        "B, C, A, E, D",
      ],
      correctAnswer: 2,
      explanation:
        "Increasing complexity order: BFS O(V+E) < Dijkstra O(E+V log V) < Kruskal O(E log V) < Bellman-Ford O(VE) < Edmonds-Karp O(VE²).",
      difficulty: "medium",
      type: "MCQ",
      gateYear: "UGC NET Dec 2025",
      topicTag: "Graph Time Complexity",
    },
  ],
};
