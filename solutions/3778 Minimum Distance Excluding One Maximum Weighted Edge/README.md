# [3778. 排除一个最大权重边的最小距离 (Minimum Distance Excluding One Maximum Weighted Edge) 🔒](https://leetcode.cn/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/) | 源码：[JavaScript](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.js) · [Go](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.go) · [Rust](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.rs)

## 题目描述

<p>给定一个正整数&nbsp;<code>n</code>&nbsp;和一个二维整数数组&nbsp;<code>edges</code>，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code>。</p>

<p>有一个 <strong>带权连通</strong> 简单无向图，包含 <code>n</code> 个节点，下标从 <code>0</code> 到 <code>n - 1</code>。每条边 <code>[u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 和节点&nbsp;<code>v<sub>i</sub></code> 之间有一条 <strong>正</strong> 权边 <code>w<sub>i</sub></code>。</p>

<p>路径的 <strong>开销</strong> 是路径中边的权重之 <strong>和</strong>，<strong>排除</strong> 权重 <strong>最大</strong> 的那条边。如果路径中有多个权重最大的边，<strong>只</strong> 排除 <strong>第一个</strong> 这样的边。</p>

<p>返回一个整数表示从节点 <code>0</code> 到节点 <code>n - 1</code>&nbsp;的 <strong>最小</strong> 开销。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, edges = [[0,1,2],[1,2,7],[2,3,7],[3,4,4]]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 到节点 4 只有一条路径： <code>0 -&gt; 1 -&gt; 2 -&gt; 3 -&gt; 4</code>.</p>

<p>路径上边的权重是 2，7，7 和 4。</p>

<p>排除第一条权重最大的边，即&nbsp;<code>1 -&gt; 2</code>，路径的开销是&nbsp;<code>2 + 7 + 4 = 13</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1,1],[1,2,1],[0,2,50000]]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 到 2 有两条路径：</p>

<ul>
	<li><code>0 -&gt; 1 -&gt; 2</code></li>
</ul>

<p>路径上边的权重是 1 和 1。</p>

<p>排除第一条权重最大的边，即&nbsp;<code>0 -&gt; 1</code>，路径的开销是&nbsp;<code>1</code>。</p>

<ul>
	<li><code>0 -&gt; 2</code></li>
</ul>

<p>这条路径上唯一的边权重是1。</p>

<p>排除第一条权重最大的边，即&nbsp;<code>0 -&gt; 2</code>，路径的开销是&nbsp;<code>0</code>。</p>

<p>最小的开销是&nbsp;<code>min(1, 0) = 0</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>n - 1 &lt;= edges.length &lt;= 10<sup>9</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li><code>[u<sub>i</sub>, v<sub>i</sub>] != [u<sub>j</sub>, v<sub>j</sub>]</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 5 * 10<sup>4</sup></code></li>
	<li>图是连通的。</li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 路径代价是边权和去掉一条最大边，等价于有一次机会把某条边权当作 $0$。在状态中增加「是否已使用这次机会」，对 $(\textit{node},\textit{used})$ 做 Dijkstra 即可。

题目实际上等价于从节点 $0$ 到节点 $n-1$ 寻找一条路径，可以有一次机会将经过的某条边的权重视为 $0$，使得路径权重和最小。

我们首先将 $\textit{edges}$ 转化为邻接表 $g$，其中 $g[u]$ 存储所有与节点 $u$ 相连的边 $(v, w)$，表示节点 $u$ 与节点 $v$ 之间有一条权重为 $w$ 的边。

接下来，我们使用 Dijkstra 算法来寻找最短路径。我们定义一个二维数组 $\textit{dist}$，其中 $\textit{dist}[u][0]$ 表示从节点 $0$ 到节点 $u$ 的路径权重和的最小值，且没有使用将某条边权重视为 $0$ 的机会； $\textit{dist}[u][1]$ 表示从节点 $0$ 到节点 $u$ 的路径权重和的最小值，且已经使用了将某条边权重视为 $0$ 的机会。

我们使用一个优先队列 $pq$ 来存储待处理的节点，初始时将 $(0, 0, 0)$ 入队，表示从节点 $0$ 出发，当前路径权重和为 $0$，且没有使用机会。

在每次迭代中，我们从优先队列中取出路径权重和最小的节点 $(\textit{cur}, u, \textit{used})$。如果当前路径权重和 $\textit{cur}$ 大于 $\textit{dist}[u][\textit{used}]$，则跳过该节点。

如果当前节点 $u$ 是节点 $n-1$ 且已经使用了机会 $\textit{used} = 1$，则返回当前路径权重和 $\textit{cur}$。

对于节点 $u$ 的每一条边 $(v, w)$，我们计算不使用机会的情况下到达节点 $v$ 的路径权重和 $\textit{nxt} = \textit{cur} + w$。如果 $\textit{nxt} < \textit{dist}[v][\textit{used}]$，则更新 $\textit{dist}[v][\textit{used}]$ 并将 $(\textit{nxt}, v, \textit{used})$ 入队。

如果当前还没有使用机会 $\textit{used} = 0$，则计算使用机会的情况下到达节点 $v$ 的路径权重和 $\textit{nxt} = \textit{cur}$。如果 $\textit{nxt} < \textit{dist}[v][1]$，则更新 $\textit{dist}[v][1]$ 并将 $(\textit{nxt}, v, 1)$ 入队。

遍历结束后，返回 $\textit{dist}[n-1][1]$ 即为答案。

时间复杂度 $O(m \log n)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: Dijkstra's Algorithm

> **Thinking**
>
> The cost of a path is its weight sum after dropping one heaviest edge, i.e. we may treat one edge as weight $0$. Extending the state with a used/unused bit, Dijkstra on $(\textit{node},\textit{used})$ computes the minimum.

The problem is essentially equivalent to finding a path from node $0$ to node $n-1$, where we have one opportunity to treat the weight of a traversed edge as $0$, in order to minimize the sum of path weights.

We first convert $\textit{edges}$ into an adjacency list $g$, where $g[u]$ stores all edges $(v, w)$ connected to node $u$, indicating that there is an edge with weight $w$ between node $u$ and node $v$.

Next, we use Dijkstra's algorithm to find the shortest path. We define a 2D array $\textit{dist}$, where $\textit{dist}[u][0]$ represents the minimum sum of path weights from node $0$ to node $u$ without using the opportunity to treat an edge weight as $0$; $\textit{dist}[u][1]$ represents the minimum sum of path weights from node $0$ to node $u$ having already used the opportunity to treat an edge weight as $0$.

We use a priority queue $pq$ to store pending nodes. Initially, we enqueue $(0, 0, 0)$, indicating that we start from node $0$, with a current path weight sum of $0$, and haven't used the opportunity.

In each iteration, we dequeue the node $(\textit{cur}, u, \textit{used})$ with the minimum path weight sum from the priority queue. If the current path weight sum $\textit{cur}$ is greater than $\textit{dist}[u][\textit{used}]$, we skip this node.

If the current node $u$ is node $n-1$ and we have already used the opportunity $\textit{used} = 1$, we return the current path weight sum $\textit{cur}$.

For each edge $(v, w)$ of node $u$, we calculate the path weight sum to reach node $v$ without using the opportunity: $\textit{nxt} = \textit{cur} + w$. If $\textit{nxt} < \textit{dist}[v][\textit{used}]$, we update $\textit{dist}[v][\textit{used}]$ and enqueue $(\textit{nxt}, v, \textit{used})$.

If we haven't used the opportunity yet $\textit{used} = 0$, we calculate the path weight sum to reach node $v$ when using the opportunity: $\textit{nxt} = \textit{cur}$. If $\textit{nxt} < \textit{dist}[v][1]$, we update $\textit{dist}[v][1]$ and enqueue $(\textit{nxt}, v, 1)$.

After the traversal ends, we return $\textit{dist}[n-1][1]$ as the answer.

The time complexity is $O(m \log n)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与带权边 edges"]) --> A["建邻接表 g，设 dist[node][0/1] 为未用/已用免权"]
    A --> B["dist[0][0] = 0 入最小堆 pq"]
    B --> C{"最小堆 pq 非空?"}
    C -->|"是"| D["弹出最短状态 (d, u, used)，跳过过时状态"]
    D --> E["松弛邻边 v: 不免权到 (v, used)，used==0 时可免权到 (v, 1)"]
    E --> C
    C -->|"否"| Z(["返回到达终点的 min(dist[n-1][0], dist[n-1][1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3778 Minimum Distance Excluding One Maximum Weighted Edge.js](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/
 */

function minCostExcludingMax(n, edges) {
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
    const INF = Infinity;
    const dist = Array.from({
        length: n
    }, ()=>[
            INF,
            INF
        ]);
    dist[0][0] = 0;
    const pq = new _PQ((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    pq.enqueue([
        0,
        0,
        0
    ]);
    while(pq.size() > 0){
        const [cur, u, used] = pq.dequeue();
        if (cur > dist[u][used]) {
            continue;
        }
        if (u === n - 1 && used === 1) {
            return cur;
        }
        for (const [v, w] of g[u]){
            const nxt1 = cur + w;
            if (nxt1 < dist[v][used]) {
                dist[v][used] = nxt1;
                pq.enqueue([
                    nxt1,
                    v,
                    used
                ]);
            }
            if (used === 0) {
                const nxt2 = cur;
                if (nxt2 < dist[v][1]) {
                    dist[v][1] = nxt2;
                    pq.enqueue([
                        nxt2,
                        v,
                        1
                    ]);
                }
            }
        }
    }
    return dist[n - 1][1];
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

> 源码：[3778 Minimum Distance Excluding One Maximum Weighted Edge.go](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.go)

```go
// @desc see:https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/

func minCostExcludingMax(n int, edges [][]int) int64 {
	g := make([][]edge, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], edge{v, w})
		g[v] = append(g[v], edge{u, w})
	}

	inf := int64(math.MaxInt64 / 4)
	dist := make([][2]int64, n)
	for i := 0; i < n; i++ {
		dist[i][0] = inf
		dist[i][1] = inf
	}
	dist[0][0] = 0

	pq := hp{{0, 0, 0}}
	for len(pq) > 0 {
		t := heap.Pop(&pq).(state)
		cur, u, used := t.cur, t.u, t.used
		if cur > dist[u][used] {
			continue
		}
		if u == n-1 && used == 1 {
			return cur
		}
		for _, ed := range g[u] {
			v, w := ed.to, int64(ed.w)

			nxt := cur + w
			if nxt < dist[v][used] {
				dist[v][used] = nxt
				heap.Push(&pq, state{nxt, v, used})
			}

			if used == 0 {
				nxt = cur
				if nxt < dist[v][1] {
					dist[v][1] = nxt
					heap.Push(&pq, state{nxt, v, 1})
				}
			}
		}
	}
	return dist[n-1][1]
}

type edge struct {
	to int
	w  int
}

type state struct {
	cur  int64
	u    int
	used int
}

type hp []state

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].cur < h[j].cur }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(x any)        { *h = append(*h, x.(state)) }
func (h *hp) Pop() (x any)      { a := *h; x = a[len(a)-1]; *h = a[:len(a)-1]; return }
```

### Rust

> 源码：[3778 Minimum Distance Excluding One Maximum Weighted Edge.rs](./3778%20Minimum%20Distance%20Excluding%20One%20Maximum%20Weighted%20Edge.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost_excluding_max(n: i32, edges: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;

        let mut g: Vec<Vec<(usize, i64)>> = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let inf: i64 = i64::MAX / 4;
        let mut dist = vec![[inf; 2]; n];
        dist[0][0] = 0;

        // (cur_cost, node, used)
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0_i64, 0_usize, 0_usize)));

        while let Some(Reverse((cur, u, used))) = pq.pop() {
            if cur > dist[u][used] {
                continue;
            }

            if u == n - 1 && used == 1 {
                return cur;
            }

            for &(v, w) in &g[u] {
                // normal edge
                let nxt = cur + w;
                if nxt < dist[v][used] {
                    dist[v][used] = nxt;
                    pq.push(Reverse((nxt, v, used)));
                }

                // skip max edge (only once)
                if used == 0 {
                    let nxt = cur;
                    if nxt < dist[v][1] {
                        dist[v][1] = nxt;
                        pq.push(Reverse((nxt, v, 1)));
                    }
                }
            }
        }

        dist[n - 1][1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3778](https://leetcode.cn/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/) · [LeetCode #3778](https://leetcode.com/problems/minimum-distance-excluding-one-maximum-weighted-edge/description/)。
