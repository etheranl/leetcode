# [3112. 访问消失节点的最少时间 (Minimum Time to Visit Disappearing Nodes)](https://leetcode.cn/problems/minimum-time-to-visit-disappearing-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-visit-disappearing-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/) | 源码：[JavaScript](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.js) · [Go](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.go) · [Rust](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.rs)

## 题目描述

<p>给你一个二维数组 <code>edges</code>&nbsp;表示一个 <code>n</code>&nbsp;个点的无向图，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, length<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和节点&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条需要&nbsp;<code>length<sub>i</sub></code>&nbsp;单位时间通过的无向边。</p>

<p>同时给你一个数组&nbsp;<code>disappear</code>&nbsp;，其中&nbsp;<code>disappear[i]</code>&nbsp;表示节点 <code>i</code>&nbsp;从图中消失的时间点，在那一刻及以后，你无法再访问这个节点。</p>

<p><strong>注意</strong>，图有可能一开始是不连通的，两个节点之间也可能有多条边。</p>

<p>请你返回数组&nbsp;<code>answer</code>&nbsp;，<code>answer[i]</code>&nbsp;表示从节点 <code>0</code>&nbsp;到节点 <code>i</code>&nbsp;需要的 <strong>最少</strong>&nbsp;单位时间。如果从节点 <code>0</code>&nbsp;出发 <strong>无法</strong> 到达节点 <code>i</code>&nbsp;，那么 <code>answer[i]</code>&nbsp;为 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img 10px="" alt="" padding:="" src="./images/example1.png" style="width: 350px; height: 210px;" /></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p style=""><span class="example-io"><b>输入：</b></span><span class="example-io" style="font-size: 0.85rem; font-family: Menlo, sans-serif;">n = 3, edges = [[0,1,2],[1,2,1],[0,2,4]], disappear = [1,1,5]</span></p>

<p style=""><span class="example-io"><b>输出：</b></span><span class="example-io" style="font-size: 0.85rem; font-family: Menlo, sans-serif;">[0,-1,4]</span></p>

<p style="font-size: 0.875rem;"><strong>解释：</strong></p>

<p style="font-size: 0.875rem;">我们从节点 0 出发，目的是用最少的时间在其他节点消失之前到达它们。</p>

<ul style="font-size: 0.875rem;">
	<li>对于节点 0 ，我们不需要任何时间，因为它就是我们的起点。</li>
	<li>对于节点 1 ，我们需要至少 2 单位时间，通过&nbsp;<code>edges[0]</code>&nbsp;到达。但当我们到达的时候，它已经消失了，所以我们无法到达它。</li>
	<li>对于节点 2 ，我们需要至少 4 单位时间，通过&nbsp;<code>edges[2]</code>&nbsp;到达。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img 10px="" alt="" padding:="" src="./images/example2.png" style="width: 350px; height: 210px;" /></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p style=""><span class="example-io"><b>输入：</b></span><span class="example-io" style="font-size: 0.85rem; font-family: Menlo, sans-serif;">n = 3, edges = [[0,1,2],[1,2,1],[0,2,4]], disappear = [1,3,5]</span></p>

<p style=""><span class="example-io"><b>输出：</b></span><span class="example-io" style="font-size: 0.85rem; font-family: Menlo, sans-serif;">[0,2,3]</span></p>

<p style="font-size: 0.875rem;"><strong>解释：</strong></p>

<p style="font-size: 0.875rem;">我们从节点 0 出发，目的是用最少的时间在其他节点消失之前到达它们。</p>

<ul style="font-size: 0.875rem;">
	<li>对于节点 0 ，我们不需要任何时间，因为它就是我们的起点。</li>
	<li>对于节点 1 ，我们需要至少 2 单位时间，通过&nbsp;<code>edges[0]</code>&nbsp;到达。</li>
	<li>对于节点 2&nbsp;，我们需要至少 3&nbsp;单位时间，通过&nbsp;<code>edges[0]</code>&nbsp;和 <code>edges[1]</code>&nbsp;到达。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><span class="example-io"><b>输入：</b>n = 2, edges = [[0,1,1]], disappear = [1,1]</span></p>

<p><span class="example-io"><b>输出：</b>[0,-1]</span></p>

<p><strong>解释：</strong></p>

<p>当我们到达节点 1 的时候，它恰好消失，所以我们无法到达节点 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, length<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= length<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>disappear.length == n</code></li>
	<li><code>1 &lt;= disappear[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：堆优化的 Dijkstra

> **思考**
>
> 节点会在给定时刻消失，到达时间必须严格早于消失时刻。朴素对每个节点单独搜路会重复松弛同一条边。
>
> 这仍是单源最短路：边权非负，只需在松弛时额外要求 $\textit{dist}[u]+w < \textit{disappear}[v]$。不满足则该边不可用。
>
> 因此建无向图后用堆优化 Dijkstra 从 $0$ 出发更新 $\textit{dist}$，最后将 $\textit{dist}[i]<\textit{disappear}[i]$ 的距离留下，否则记为 $-1$。

我们先创建一个邻接表 $g$，用于存储图的边。然后创建一个数组 $\textit{dist}$，用于存储从节点 $0$ 到其他节点的最短距离。初始化 $\textit{dist}[0] = 0$，其余节点的距离初始化为无穷大。

然后，我们使用 Dijkstra 算法计算从节点 $0$ 到其他节点的最短距离。具体步骤如下：

1. 创建一个优先队列 $pq$，用于存储节点的距离和节点编号，初始时将节点 $0$ 加入队列，距离为 $0$。
2. 从队列中取出一个节点 $u$，如果 $u$ 的距离 $du$ 大于 $\textit{dist}[u]$，说明 $u$ 已经被更新过了，直接跳过。
3. 遍历节点 $u$ 的所有邻居节点 $v$，如果 $\textit{dist}[v] > \textit{dist}[u] + w$ 且 $\textit{dist}[u] + w < \textit{disappear}[v]$，则更新 $\textit{dist}[v] = \textit{dist}[u] + w$，并将节点 $v$ 加入队列。
4. 重复步骤 2 和步骤 3，直到队列为空。

最后，我们遍历 $\textit{dist}$ 数组，如果 $\textit{dist}[i] < \textit{disappear}[i]$，则 $\textit{answer}[i] = \textit{dist}[i]$，否则 $\textit{answer}[i] = -1$。

时间复杂度 $O(m \log m)$，空间复杂度 $O(m)$。其中 $m$ 是边的数量。

## Solution Explanation (English)

### Solution 1: Heap-Optimized Dijkstra

> **Thinking**
>
> Nodes vanish at given times, so an arrival must be strictly earlier. Searching separately from the source to each node repeats the same relaxations.
>
> The problem remains single-source shortest paths with nonnegative weights, plus the extra constraint $\textit{dist}[u]+w < \textit{disappear}[v]$ when relaxing $v$.
>
> Build the undirected graph and run heap Dijkstra from $0$. Keep $\textit{dist}[i]$ when it is smaller than $\textit{disappear}[i]$, otherwise report $-1$.

First, we create an adjacency list $g$ to store the edges of the graph. Then, we create an array $\textit{dist}$ to store the shortest distances from node $0$ to other nodes. Initialize $\textit{dist}[0] = 0$, and the distances for the rest of the nodes are initialized to infinity.

Next, we use the Dijkstra algorithm to calculate the shortest distances from node $0$ to other nodes. The specific steps are as follows:

1. Create a priority queue $pq$ to store the distances and node numbers. Initially, add node $0$ to the queue with a distance of $0$.
2. Remove a node $u$ from the queue. If the distance $du$ of $u$ is greater than $\textit{dist}[u]$, it means $u$ has already been updated, so we skip it directly.
3. Iterate through all neighbor nodes $v$ of node $u$. If $\textit{dist}[v] > \textit{dist}[u] + w$ and $\textit{dist}[u] + w < \textit{disappear}[v]$, then update $\textit{dist}[v] = \textit{dist}[u] + w$ and add node $v$ to the queue.
4. Repeat steps 2 and 3 until the queue is empty.

Finally, we iterate through the $\textit{dist}$ array. If $\textit{dist}[i] < \textit{disappear}[i]$, then $\textit{answer}[i] = \textit{dist}[i]$; otherwise, $\textit{answer}[i] = -1$.

The time complexity is $O(m \log m)$, and the space complexity is $O(m)$, where $m$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图 edges 与消失时刻 disappear"]) --> A["建邻接表并用小根堆从节点 0 跑 Dijkstra"]
    A --> B["弹出当前最短距离节点 u"]
    B --> C["枚举邻居 (v, w) 计算新时间 d = dist[u] + w"]
    C --> D{"d 小于 dist[v] 且 d 小于 disappear[v]?"}
    D -->|"是"| E["更新 dist[v] = d 并入堆"]
    D -->|"否"| F["跳过该边"]
    E --> G["不可达节点置为 -1"]
    F --> G
    G --> Z(["返回各节点最短到达时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3112 Minimum Time to Visit Disappearing Nodes.js](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} disappear
 * @return {number[]}
 */
function minimumTime(n, edges, disappear) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, w] of edges){
        g[u].push([
            v,
            w
        ]);
        g[v].push([
            u,
            w
        ]);
    }
    const dist = Array.from({
        length: n
    }, ()=>Infinity);
    dist[0] = 0;
    const pq = new _PQ({
        compare: (a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]
    });
    pq.enqueue([
        0,
        0
    ]);
    while(pq.size() > 0){
        const [du, u] = pq.dequeue();
        if (du > dist[u]) {
            continue;
        }
        for (const [v, w] of g[u]){
            if (dist[v] > dist[u] + w && dist[u] + w < disappear[v]) {
                dist[v] = dist[u] + w;
                pq.enqueue([
                    dist[v],
                    v
                ]);
            }
        }
    }
    return dist.map((a, i)=>a < disappear[i] ? a : -1);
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

> 源码：[3112 Minimum Time to Visit Disappearing Nodes.go](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/

func minimumTime(n int, edges [][]int, disappear []int) []int {
	g := make([][]pair, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], pair{v, w})
		g[v] = append(g[v], pair{u, w})
	}

	dist := make([]int, n)
	for i := range dist {
		dist[i] = 1 << 30
	}
	dist[0] = 0

	pq := hp{{0, 0}}

	for len(pq) > 0 {
		du, u := pq[0].dis, pq[0].u
		heap.Pop(&pq)

		if du > dist[u] {
			continue
		}

		for _, nxt := range g[u] {
			v, w := nxt.dis, nxt.u
			if dist[v] > dist[u]+w && dist[u]+w < disappear[v] {
				dist[v] = dist[u] + w
				heap.Push(&pq, pair{dist[v], v})
			}
		}
	}

	ans := make([]int, n)
	for i := 0; i < n; i++ {
		if dist[i] < disappear[i] {
			ans[i] = dist[i]
		} else {
			ans[i] = -1
		}
	}

	return ans
}

type pair struct{ dis, u int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].dis < h[j].dis }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[3112 Minimum Time to Visit Disappearing Nodes.rs](./3112%20Minimum%20Time%20to%20Visit%20Disappearing%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn minimum_time(n: i32, edges: Vec<Vec<i32>>, disappear: Vec<i32>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut dist = vec![i32::MAX; n];
        dist[0] = 0;
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0usize)));

        while let Some(Reverse((du, u))) = pq.pop() {
            if du > dist[u] {
                continue;
            }
            for &(v, w) in &g[u] {
                let nd = du + w;
                if nd < dist[v] && nd < disappear[v] {
                    dist[v] = nd;
                    pq.push(Reverse((nd, v)));
                }
            }
        }

        (0..n)
            .map(|i| if dist[i] < disappear[i] { dist[i] } else { -1 })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3112](https://leetcode.cn/problems/minimum-time-to-visit-disappearing-nodes/description/) · [LeetCode #3112](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/)。
