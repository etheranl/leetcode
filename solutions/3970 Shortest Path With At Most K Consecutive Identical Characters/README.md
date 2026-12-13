# [3970. 最多 K 个连续相同字符的最短路径 (Shortest Path With At Most K Consecutive Identical Characters)](https://leetcode.cn/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`字符串`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/) | 源码：[JavaScript](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.js) · [Go](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.go) · [Rust](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.rs)

## 题目描述

<p data-end="261" data-start="134">给你一个整数 <code>n</code>，表示一个<strong>&nbsp;有向加权</strong>&nbsp;图中的节点数量，节点编号从 0 到 <code>n - 1</code>。该图由二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 指向节点 <code>v<sub>i</sub></code>、权重为 <code>w<sub>i</sub></code> 的有向边。</p>

<p>另给定一个长度为 <code>n</code> 的字符串 <code>labels</code>，其中 <code>labels[i]</code> 是分配给节点 <code>i</code> 的字符，以及一个整数 <code>k</code>。</p>

<p>返回一条从节点 0 到节点 <code>n - 1</code> 的路径的<strong>&nbsp;最小</strong><strong>总边权</strong>&nbsp;，并要求该路径上所有节点标签按顺序<strong>&nbsp;拼接</strong>&nbsp;后，最多包含 <code>k</code> 个<strong>&nbsp;连续相同</strong>&nbsp;字符。如果不存在有效路径，返回 <code>-1</code>。</p>

<p><strong>注意：</strong>节点和边可能会被重复访问。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,3]], labels = "aab", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 到节点 2 的最优有效路径如下：</p>

<ul>
	<li>使用 <code>edges[2] = [0, 2, 3]</code> 到达节点 2，边权 <code>w<sub>i</sub> = 3</code>。</li>
</ul>

<p>对应的标签拼接结果为 <code>"ab"</code>，满足最多有 <code>k = 1</code> 个连续相同字符。因此答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,3]], labels = "aab", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 到节点 2 的最优有效路径如下：</p>

<ul>
	<li>使用 <code>edges[0] = [0, 1, 1]</code> 到达节点 1，边权 <code>w<sub>i</sub> = 1</code>。</li>
	<li>使用 <code>edges[1] = [1, 2, 1]</code> 到达节点 2，边权 <code>w<sub>i</sub> = 1</code>。</li>
</ul>

<p>对应的标签拼接结果为 <code>"aab"</code>，满足最多有 <code>k = 2</code> 个连续相同字符。因此答案为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1]], labels = "aaa", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在从节点 0 到节点 2 的有效路径，使其满足最多有 <code>k = 2</code> 个连续相同字符。因此答案为 <code>-1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == labels.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>labels</code> 由小写英文字母组成</li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 边权非负，从节点 $0$ 走到 $n-1$ 的最短路可以直接用 Dijkstra，但拼接后的标签里连续相同字符不能超过 $k$ 个。无约束最短路可能正好走出超限的连续段，而更贵的路却能靠中途换标签把连续段打断； $n$ 与边数都到 $5 \times 10^4$，枚举路径不可行。
>
> 到达同一节点时，结尾这段连续长度不同，后面还能再接几个相同标签也就不同，因此每个节点不能只保留一个距离。连续段只取决于当前标签和已经连续的个数：下一节点标签相同则加一，否则重置为 $1$，超过 $k$ 即丢弃，起点自身算作连续 $1$ 个。
>
> 状态取 $(u, \textit{cur})$， $\textit{dist}[u][\textit{cur}]$ 为到达该状态的最小边权和。边权非负，用小根堆按距离扩展，终点第一次出堆即为答案。

令 $\textit{dist}[u][\textit{cur}]$ 表示从节点 $0$ 到达节点 $u$、且以 $\textit{labels}[u]$ 结尾的连续相同字符个数为 $\textit{cur}$ 时的最小总边权。

把 $\textit{edges}$ 建成邻接表。起点标签构成长度为 $1$ 的连续段，故 $\textit{dist}[0][1] = 0$，并将 $(0, 0, 1)$ 压入小根堆，三元组依次为当前距离、节点编号与连续长度。

每次取出距离最小的 $(d, u, \textit{cur})$。若 $u = n - 1$，非负边权下这就是到达终点的最优解，返回 $d$。若 $d > \textit{dist}[u][\textit{cur}]$，该状态已经过期，跳过。

否则枚举 $u$ 的出边 $(v, w)$。下一连续长度为：标签不同时 $\textit{nxt} = 1$，相同时 $\textit{nxt} = \textit{cur} + 1$。新距离 $nd = d + w$。仅当 $\textit{nxt} \le k$ 且 $nd < \textit{dist}[v][\textit{nxt}]$ 时更新 $\textit{dist}$ 并入堆。

堆空仍未到达终点则返回 $-1$。

时间复杂度 $O(k(n + m) \log (nk))$，空间复杂度 $O(nk + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: Dijkstra

> **Thinking**
>
> Edge weights are nonnegative, so a shortest path from node $0$ to $n - 1$ is a Dijkstra problem, except the concatenated labels may contain at most $k$ identical characters in a row. The unconstrained shortest path can be exactly the one that overruns a run, while a costlier path stays valid by changing labels along the way. With $n$ and the number of edges both up to $5 \times 10^4$, enumerating paths is not viable.
>
> Reaching the same node with different trailing run lengths leaves different room for another identical label, so one distance per node drops legal transitions. The run depends only on the current label and how long it has already lasted: the next label increments it when equal and resets it to $1$ otherwise, states past $k$ are dropped, and the start label itself counts as a run of $1$.
>
> The state is $(u, \textit{cur})$, and $\textit{dist}[u][\textit{cur}]$ stores the minimum edge-weight sum to reach it. Nonnegative weights let a binary heap expand states by distance, and the first time the destination leaves the heap is the answer.

Let $\textit{dist}[u][\textit{cur}]$ be the minimum total edge weight of a path from node $0$ to node $u$ whose trailing run of identical labels has length $\textit{cur}$.

Build an adjacency list from $\textit{edges}$. The start label is a run of length $1$, so $\textit{dist}[0][1] = 0$. Push $(0, 0, 1)$ into a min-heap. The triple is the distance, the node, and the run length.

Pop the triple $(d, u, \textit{cur})$ with the smallest distance. If $u = n - 1$, nonnegative weights make this the best way to reach the destination, so return $d$. If $d > \textit{dist}[u][\textit{cur}]$, the state is stale and is skipped.

Otherwise scan each outgoing edge $(v, w)$. The next run length is $\textit{nxt} = 1$ when the labels differ and $\textit{nxt} = \textit{cur} + 1$ when they match. The new distance is $nd = d + w$. Update $\textit{dist}[v][\textit{nxt}]$ and push the state only when $\textit{nxt} \le k$ and $nd < \textit{dist}[v][\textit{nxt}]$.

If the heap empties before the destination is reached, return $-1$.

The time complexity is $O(k(n + m) \log (nk))$, and the space complexity is $O(nk + m)$, where $n$ and $m$ are the number of nodes and edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入带标签有向图、edges 与 k"]) --> A["扩展状态为 (节点 u, 末尾连续同字符长度 c)"]
    A --> B["初始化最小堆并将起点 (0, 1) 入堆"]
    B --> C["弹出当前最短路径状态 (d, u, c)"]
    C --> D["遍历出边 (u, v, w) 计算新连续长度 nc"]
    D --> E{"nc ≤ k 且新距离更小?"}
    E -->|"是"| F["松弛 dist[v][nc] 并入堆"]
    E -->|"否"| C
    F --> C
    C -->|"首次到达终点或堆空"| Z(["返回终点各状态最小距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3970 Shortest Path With At Most K Consecutive Identical Characters.js](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} labels
 * @param {number} k
 * @return {number}
 */
function shortestPath(n, edges, labels, k) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, w] of edges){
        g[u].push([
            v,
            w
        ]);
    }
    const dist = Array.from({
        length: n
    }, ()=>new Array(k + 1).fill(Infinity));
    dist[0][1] = 0;
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        0,
        1
    ]);
    while(!pq.isEmpty()){
        const [d, u, cur] = pq.dequeue();
        if (u === n - 1) {
            return d;
        }
        if (d > dist[u][cur]) {
            continue;
        }
        for (const [v, w] of g[u]){
            const nxt = labels[v] !== labels[u] ? 1 : cur + 1;
            const nd = d + w;
            if (nxt <= k && nd < dist[v][nxt]) {
                dist[v][nxt] = nd;
                pq.enqueue([
                    nd,
                    v,
                    nxt
                ]);
            }
        }
    }
    return -1;
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[3970 Shortest Path With At Most K Consecutive Identical Characters.go](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/

func shortestPath(n int, edges [][]int, labels string, k int) int {
	g := make([][][2]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], [2]int{e[1], e[2]})
	}

	const inf = int(^uint(0) >> 1)
	dist := make([][]int, n)
	for i := range dist {
		dist[i] = make([]int, k+1)
		for j := range dist[i] {
			dist[i][j] = inf
		}
	}

	dist[0][1] = 0
	pq := &hp{{0, 0, 1}}
	heap.Init(pq)

	for pq.Len() > 0 {
		p := heap.Pop(pq).(tuple)
		d, u, cur := p.d, p.u, p.cur

		if u == n-1 {
			return d
		}
		if d > dist[u][cur] {
			continue
		}

		for _, e := range g[u] {
			v, w := e[0], e[1]
			nxt := cur + 1
			if labels[v] != labels[u] {
				nxt = 1
			}
			nd := d + w
			if nxt <= k && nd < dist[v][nxt] {
				dist[v][nxt] = nd
				heap.Push(pq, tuple{nd, v, nxt})
			}
		}
	}
	return -1
}

type tuple struct {
	d, u, cur int
}

type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].d < h[j].d }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any {
	a := *h
	v := a[len(a)-1]
	*h = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[3970 Shortest Path With At Most K Consecutive Identical Characters.rs](./3970%20Shortest%20Path%20With%20At%20Most%20K%20Consecutive%20Identical%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    distance: u32,
    node: (u16, u8),
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    pub fn shortest_path(n: i32, edges: Vec<Vec<i32>>, labels: String, k: i32) -> i32 {
        let n = n.cast_unsigned() as usize;
        let labels = labels.as_bytes();
        let k = k.cast_unsigned() as usize;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to, weight] = <[_; 3]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

            graph[from as usize].push((to, weight));
        }

        let target = n as u16 - 1;
        let mut distances = vec![u32::MAX; k * n].into_boxed_slice();

        distances[0] = 0;

        let mut queue = BinaryHeap::new();

        let mut item = Item {
            distance: 0,
            node: (0, 0),
        };

        loop {
            if item.node.0 == target {
                return item.distance.cast_signed();
            }

            let label = labels[item.node.0 as usize];

            for &(neighbor, weight) in &graph[item.node.0 as usize] {
                let neighbor = neighbor as usize;
                let neighbor_label = labels[neighbor];

                if neighbor_label != label || item.node.1 + 1 < k as u8 {
                    let candidate_distance = item.distance + weight;
                    let next_length = if neighbor_label == label { item.node.1 + 1 } else { 0 };
                    let distance = &mut distances[k * neighbor + usize::from(next_length)];

                    if candidate_distance < *distance {
                        *distance = candidate_distance;

                        queue.push(Item {
                            distance: candidate_distance,
                            node: (neighbor as u16, next_length),
                        });
                    }
                }
            }

            loop {
                if let Some(next_item) = queue.pop() {
                    if next_item.distance
                        == distances[k * usize::from(next_item.node.0) + usize::from(next_item.node.1)]
                    {
                        item = next_item;

                        break;
                    }
                } else {
                    return -1;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3970](https://leetcode.cn/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/) · [LeetCode #3970](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/description/)。
