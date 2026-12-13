# Multi-Language Algorithm Templates & Performance Guide
# 多语言算法模板库（JS · Go · Rust）与性能避坑指南

> Zero-dependency, battle-tested data structures and algorithms written for **JavaScript (V8)**, **Go**, and **Rust (2024 edition)**. Every template is verified by CI (`npm test` + `rustc --test`).

## 1. Template Catalog / 模板目录

### JavaScript (`templates/*.js`) — Verified by [`templates.test.js`](./templates.test.js)

| File | Contents | Complexity | Common LeetCode Patterns |
| :--- | :--- | :--- | :--- |
| [heap.js](./heap.js) | `BinaryHeap` (Min/Max/Custom PQ) | $O(\log n)$ push/pop | Top-K, Dijkstra, Greedy Scheduling, Median Stream |
| [dsu.js](./dsu.js) | `DSU` (`Int32Array` Union-Find) | $O(\alpha(n))$ | Connected Components, Kruskal MST, Equivalence |
| [fenwick.js](./fenwick.js) | `FenwickTree` (BIT + `lowerBound`) | $O(\log n)$ | Inversion Count, Prefix Sum Updates, Order Statistics |
| [segtree.js](./segtree.js) | `SegmentTree` + `LazySegmentTree` | $O(\log n)$ | Range Min/Max/Sum, Range Add Updates |
| [trie.js](./trie.js) | `Trie` + `BinaryTrie` (31-bit XOR) | $O(L)$ / $O(31)$ | Prefix Matching, Dictionary Search, Max XOR Pair |
| [string.js](./string.js) | `kmpSearch`, `zFunction`, `RollingHash` | $O(n + m)$ | Substring Search, Border/Period, String Equality |
| [graph.js](./graph.js) | `dijkstra`, `topoSort`, `tarjanBridges`, `BinaryLiftingLCA` | $O(E \log V)$ / $O(V + E)$ | Shortest Path, DAG Order, Critical Edges, Tree LCA |
| [math.js](./math.js) | `modPow`, `sievePrimes`, `Combinatorics`, `gcd`, `lcm` | $O(\log e)$ / $O(n \log \log n)$ | Modular Inverse, Primes, $C(n, r) \bmod (10^9+7)$ |
| [binary-search.js](./binary-search.js) | `lowerBound`, `upperBound`, `firstTrue`, `lastTrue` | $O(\log n)$ | Binary Search on Answer, Range Bounds |
| [monotonic.js](./monotonic.js) | `nextGreaterIndices`, `slidingWindowMax` | $O(n)$ | Monotonic Stack, Monotonic Deque |

### Go (`templates/go/`)

| File | Contents |
| :--- | :--- |
| [go/templates.go](./go/templates.go) | Generic `Heap[T]` (`container/heap`), `DSU`, `Fenwick` (BIT), `ModPow`, `SievePrimes`, `KMPSearch` |

### Rust (`templates/rust/`) — Verified by `rustc --edition=2024 --test`

| File | Contents |
| :--- | :--- |
| [rust/templates.rs](./rust/templates.rs) | `Dsu`, `Fenwick` (BIT), generic iterative `SegTree<T, F>`, `dijkstra`, `mod_pow`, `sieve_primes`, `kmp_search` |

---

## 2. Tri-Language Pitfalls Comparison / 三语言刷题高频避坑对照

| Trap | JavaScript (V8) | Go | Rust |
| :--- | :--- | :--- | :--- |
| **Integer overflow (`10^9+7`)** | `(a * b) % MOD` loses precision (`> 2^53`); use `BigInt` | `int` is 64-bit on 64-bit platforms; use `int64` explicitly for portability | `i32` overflows silently in release or panics in debug; cast to `i64` before multiply |
| **Bitwise truncation** | `| 0`, `>> 1`, `<< 1` truncate to signed 32-bit! Use `Math.floor(x / 2)` for `> 2^31` | Native 64-bit shifts on `int64` | Explicit `i32`/`i64`/`usize`; watch `usize` underflow on `0 - 1` |
| **Sorting numbers** | Always pass `(a, b) => a - b` (bare `.sort()` sorts strings!) | `slices.Sort(a)` or `sort.Ints(a)` | `nums.sort_unstable()` (faster than stable `sort()`) |
| **BFS Queue** | Never `queue.shift()` ($O(n)$); use a `head` index pointer | Slice with `q = q[1:]` (watch underlying memory) or ring buffer | `VecDeque::pop_front()` ($O(1)$) |
| **Priority Queue** | No stdlib heap — use `BinaryHeap` in [`heap.js`](./heap.js) | Implement `container/heap` — see [`go/templates.go`](./go/templates.go) | `std::collections::BinaryHeap` (max-heap; wrap in `Reverse(...)` for min-heap) |
| **Memory & Cache** | Flatten 2D DP into `Int32Array(n * m)` for 3–5x V8 speedup | Pre-allocate slices with `make([]int, 0, n)` | Use `Vec::with_capacity(n)` and flat `vec![0; n * m]` |
