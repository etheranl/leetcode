# JavaScript Algorithm Templates & V8 Performance Guide
# JavaScript 算法模板库与 V8 性能避坑指南

> Zero-dependency, battle-tested data structures and algorithms written specifically for **Node.js / V8 / LeetCode JavaScript**. Every template is verified by [`templates.test.js`](./templates.test.js) (`npm test`).

## 1. Template Catalog / 模板目录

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

---

## 2. JavaScript-Specific Pitfalls & V8 Optimization Rules / JS 刷题避坑与 V8 提速清单

### 1) Modular Multiplication Overflow (`10^9 + 7`) / 模乘精度溢出
In JavaScript, `Number.MAX_SAFE_INTEGER` is $2^{53} - 1 \approx 9 \times 10^{15}$, while $(10^9 + 7)^2 \approx 10^{18} > 2^{53}$!
```js
// WRONG: silently loses low bits when a, b ~ 1e9!
const prod = (a * b) % 1000000007;

// RIGHT: use BigInt for modular multiplication
const MOD = 1000000007n;
const prod = Number((BigInt(a) * BigInt(b)) % MOD);
```

### 2) 32-bit Bitwise Overflow Trap / 32 位位运算截断陷阱
All bitwise operators (`| 0`, `>> 1`, `<< 1`, `^`, `&`) truncate operands to **signed 32-bit integers** ($[-2^{31}, 2^{31} - 1]$).
```js
// WRONG when mid > 2^31 - 1 (e.g., binary search up to 10^14):
const mid = (l + r) >> 1;

// RIGHT: safe up to 2^53 - 1
const mid = l + Math.floor((r - l) / 2);
```
Similarly, for negative floor division: `-3 | 0` or `(-3 / 2) | 0` yields `-1` (truncates toward 0), whereas Python's `-3 // 2` is `-2` (`Math.floor(-3 / 2)`).

### 3) `Array.prototype.sort()` Sorts Lexicographically by Default / 默认按字典序排序
```js
[10, 2, 1].sort();                 // [1, 10, 2]  <-- BUG!
[10, 2, 1].sort((a, b) => a - b);  // [1, 2, 10]  <-- CORRECT
```

### 4) Never Use `Array.prototype.shift()` in BFS / BFS 队列禁止用 `shift()`
`queue.shift()` is $O(n)$, turning an $O(V + E)$ BFS into $O(V^2)$ and causing TLE! Use a head index pointer instead:
```js
const queue = [start];
for (let head = 0; head < queue.length; head++) {
  const cur = queue[head];
  // ...
}
```

### 5) Use `TypedArray` (`Int32Array` / `Float64Array` / `Uint8Array`) for DP & Grids / 用定型数组提速
- Zero-initialized automatically (`new Int32Array(n)`), packed unboxed memory, zero GC overhead.
- A 2D DP table `dp[i][j]` of size $n \times m$ can be flattened into `new Int32Array(n * m)` accessed via `dp[i * m + j]` — often **3–5x faster** in V8 than nested JS arrays.
- For large 64-bit sums where values stay below $2^{53}$, `Float64Array` stores exact integers up to $9 \times 10^{15}$; above $2^{53}$, use `BigInt64Array`.

### 6) Avoid Raw Object `{}` as Dynamic Hash Map for Arbitrary Keys / 哈希表优先选 `Map`
- Plain objects coerce keys to strings, suffer from prototype keys (`constructor`, `toString`), and transition V8 hidden classes into slow dictionary mode under frequent insertions/deletions.
- Prefer `Map` / `Set` for dynamic keys, or a fixed-size `Int32Array` when the key domain is small (e.g., `26` lowercase letters or `0..10^5`).
