# [2714. 找到 K 次跨越的最短路径 (Find Shortest Path with K Hops) 🔒](https://leetcode.cn/problems/find-shortest-path-with-k-hops/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-shortest-path-with-k-hops/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-shortest-path-with-k-hops/description/) | 源码：[JavaScript](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.js) · [Go](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.go) · [Rust](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.rs)

## 题目描述

<p>现给定一个正整数 n ，它表示一个<strong>&nbsp;索引从 0 开始的无向带权连接图</strong> 的节点数，以及一个&nbsp;<strong>索引从 0 开始的二维数组&nbsp;</strong><code>edges</code> ，其中 <code>edges[i] = [ui, vi, wi]</code> 表示节点 <code>ui</code> 和 <code>vi</code> 之间存在权重为 <code>wi</code> 的边。</p>

<p>还给定两个节点 <code>s</code> 和 <code>d</code> ，以及一个正整数 <code>k</code> ，你的任务是找到从 s 到 d 的 <strong>最短 </strong>路径，但你可以 <strong>最多</strong> 跨越 <code>k</code> 条边。换句话说，将 <strong>最多</strong> <code>k</code> 条边的权重设为 <code>0</code>，然后找到从 <code>s</code> 到 <code>d</code> 的 <strong>最短</strong> 路径。</p>

<p>返回满足给定条件的从 <code>s</code> 到 <code>d</code> 的 <strong>最短</strong> 路径的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 4, edges = [[0,1,4],[0,2,2],[2,3,6]], s = 1, d = 3, k = 2
<b>输出：</b>2
<b>解释：</b>在这个例子中，只有一条从节点1（绿色节点）到节点3（红色节点）的路径，即（1-&gt;0-&gt;2-&gt;3），其长度为4 + 2 + 6 = 12。现在我们可以将两条边的权重设为 0，即将蓝色边的权重设为 0，那么路径的长度就变为 0 + 2 + 0 = 2。可以证明 2 是我们在给定条件下能够达到的最小路径长度。
</pre>

<p><img alt="" src="./images/1.jpg" style="width: 170px; height: 171px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 7, edges = [[3,1,9],[3,2,4],[4,0,9],[0,5,6],[3,6,2],[6,0,4],[1,2,4]], s = 4, d = 1, k = 2
<b>输出：</b>6
<b>解释：</b>在这个例子中，有两条从节点4（绿色节点）到节点1（红色节点）的路径，分别是（4-&gt;0-&gt;6-&gt;3-&gt;2-&gt;1）和（4-&gt;0-&gt;6-&gt;3-&gt;1）。第一条路径的长度为 9 + 4 + 2 + 4 + 4 = 23，第二条路径的长度为 9 + 4 + 2 + 9 = 24。现在，如果我们将蓝色边的权重设为 0，那么最短路径的长度就变为 0 + 4 + 2 + 0 = 6。可以证明 6 是我们在给定条件下能够达到的最小路径长度。
</pre>

<p><img alt="" src="./images/2.jpg" style="width: 400px; height: 171px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 5, edges = [[0,4,2],[0,1,3],[0,2,1],[2,1,4],[1,3,4],[3,4,7]], s = 2, d = 3, k = 1
<b>输出：</b>3
<b>解释：</b>在这个例子中，从节点2（绿色节点）到节点3（红色节点）有4条路径，分别是（2-&gt;1-&gt;3）、（2-&gt;0-&gt;1-&gt;3）、（2-&gt;1-&gt;0-&gt;4-&gt;3）和（2-&gt;0-&gt;4-&gt;3）。前两条路径的长度为4 + 4 = 1 + 3 + 4 = 8，第三条路径的长度为4 + 3 + 2 + 7 = 16，最后一条路径的长度为1 + 2 + 7 = 10。现在，如果我们将蓝色边的权重设为 0，那么最短路径的长度就为1 + 2 + 0 = 3。可以证明在给定条件下，3 是我们能够达到的最小路径长度。
</pre>

<p><img alt="" src="./images/3.jpg" style="width: 300px; height: 296px;" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 500</code></li>
	<li><code>n - 1 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i].length = 3</code></li>
	<li><code>0 &lt;= edges[i][0], edges[i][1] &lt;= n - 1</code></li>
	<li><code>1 &lt;= edges[i][2] &lt;=&nbsp;10<sup>6</sup></code></li>
	<li><code>0 &lt;= s, d, k&nbsp;&lt;= n - 1</code></li>
	<li><code>s != d</code></li>
	<li>输入的生成确保图是 <strong>连通</strong> 的，并且没有 <strong>重复的边</strong> 或 <strong>自环</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 求 $s$ 到 $d$ 的最短路，至多 $k$ 条边的权可视为 $0$。普通最短路状态只有顶点，无法记录还剩几次免费跨越。 $k$ 不大，可把已用跨越次数并入状态。
>
> 对 $(u,t)$ 跑 Dijkstra：沿边 $(u,v,w)$ 可付费走到 $(v,t)$，或在 $t<k$ 时零权走到 $(v,t+1)$。终点处对所有 $t$ 取最小距离。

我们先根据给定的边构造出图 $g$，其中 $g[u]$ 表示节点 $u$ 的所有邻居节点以及对应的边权重。

然后我们使用 Dijkstra 算法求出从节点 $s$ 到节点 $d$ 的最短路径，但是在这里我们需要对 Dijkstra 算法进行一些修改：

- 我们需要记录每个节点 $u$ 到节点 $d$ 的最短路径长度，但是由于我们可以最多跨越 $k$ 条边，所以我们需要记录每个节点 $u$ 到节点 $d$ 的最短路径长度，以及跨越的边数 $t$，即 $\textit{dist}[u][t]$ 表示从节点 $u$ 到节点 $d$ 的最短路径长度，且跨越的边数为 $t$。
- 我们需要使用优先队列来维护当前的最短路径，但是由于我们需要记录跨越的边数，所以我们需要使用三元组 $(\textit{dis}, u, t)$ 来表示当前的最短路径，其中 $\textit{dis}$ 表示当前的最短路径长度，而 $u$ 和 $t$ 分别表示当前的节点和跨越的边数。

最后我们只需要返回 $\textit{dist}[d][0..k]$ 中的最小值即可。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(nk)$。其中 $n$ 表示节点数，而 $k$ 表示最多跨越的边数。

## Solution Explanation (English)

### Solution 1: Dijkstra Algorithm

> **Thinking**
>
> We want a shortest $s$– $d$ path in which at most $k$ edges may be treated as free. A vertex-only shortest-path state cannot remember how many hops remain. Since $k$ is small, the hop count joins the state.
>
> Dijkstra on pairs $(u,t)$: an edge $(u,v,w)$ may pay $w$ and stay at $t$, or, if $t<k$, move to $v$ at cost $0$ with $t+1$. The answer is the minimum distance among all $t$ at $d$.

First, we construct a graph $g$ based on the given edges, where $g[u]$ represents all neighboring nodes of node $u$ and their corresponding edge weights.

Then, we use Dijkstra's algorithm to find the shortest path from node $s$ to node $d$. However, we need to make some modifications to Dijkstra's algorithm:

- We need to record the shortest path length from each node $u$ to node $d$, but since we can cross at most $k$ edges, we need to record the shortest path length from each node $u$ to node $d$ and the number of edges crossed $t$, i.e., $\textit{dist}[u][t]$ represents the shortest path length from node $u$ to node $d$ and the number of edges crossed is $t$.
- We need to use a priority queue to maintain the current shortest path, but since we need to record the number of edges crossed, we need to use a triple $(\textit{dis}, u, t)$ to represent the current shortest path, where $\textit{dis}$ represents the current shortest path length, and $u$ and $t$ represent the current node and the number of edges crossed, respectively.

Finally, we only need to return the minimum value in $\textit{dist}[d][0..k]$.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(nk)$, where $n$ represents the number of nodes and $k$ represents the maximum number of edges crossed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图、起终点 (s, d) 与跳跃上限 k"]) --> A["建无向邻接表，状态 (0, s, 0) 入小根堆"]
    A --> B["弹出最短路状态 (dist, u, t)"]
    B --> C{"枚举 u 的邻边 (v, w)"}
    C --> D["付费转移: (dist + w, v, t) 松弛入堆"]
    C --> E{"已用次数 t 小于 k?"}
    E -->|"是"| F["免费跨越: (dist, v, t + 1) 松弛入堆"]
    D --> Z(["返回终点 d 在各 t 中的最小距离"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2714 Find Shortest Path with K Hops.js](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-shortest-path-with-k-hops/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} s
 * @param {number} d
 * @param {number} k
 * @return {number}
 */
var shortestPathWithHops = function(n, edges, s, d, k) {
  const graph = new Array(n).fill().map(() => []);

  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  const dist = new Array(n).fill().map(() => new Array(k + 1).fill(Infinity));
  const visited = new Array(n).fill().map(() => new Array(k + 1).fill(false));
  const pq = new _PQ((a, b) => a[0] - b[0]);

  pq.enqueue([0, k, s]);

  while (!pq.isEmpty()) {
    const [currentDist, hopsLeft, node] = pq.dequeue();

    if (visited[node][hopsLeft]) continue;
    visited[node][hopsLeft] = true;

    if (node === d) return currentDist;

    for (const [neighbor, weight] of graph[node]) {
      const newDist = currentDist + weight;
      if (newDist < dist[neighbor][hopsLeft]) {
        dist[neighbor][hopsLeft] = newDist;
        pq.enqueue([newDist, hopsLeft, neighbor]);
      }

      if (hopsLeft > 0 && currentDist < dist[neighbor][hopsLeft - 1]) {
        dist[neighbor][hopsLeft - 1] = currentDist;
        pq.enqueue([currentDist, hopsLeft - 1, neighbor]);
      }
    }
  }

  return -1;
};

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

> 源码：[2714 Find Shortest Path with K Hops.go](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.go)

```go
// @desc see:https://leetcode.com/problems/find-shortest-path-with-k-hops/description/

func shortestPathWithHops(n int, edges [][]int, s int, d int, k int) int {
	g := make([][][2]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], [2]int{v, w})
		g[v] = append(g[v], [2]int{u, w})
	}
	pq := hp{{0, s, 0}}
	dist := make([][]int, n)
	for i := range dist {
		dist[i] = make([]int, k+1)
		for j := range dist[i] {
			dist[i][j] = math.MaxInt32
		}
	}
	dist[s][0] = 0
	for len(pq) > 0 {
		p := heap.Pop(&pq).(tuple)
		dis, u, t := p.dis, p.u, p.t
		for _, e := range g[u] {
			v, w := e[0], e[1]
			if t+1 <= k && dist[v][t+1] > dis {
				dist[v][t+1] = dis
				heap.Push(&pq, tuple{dis, v, t + 1})
			}
			if dist[v][t] > dis+w {
				dist[v][t] = dis + w
				heap.Push(&pq, tuple{dis + w, v, t})
			}
		}
	}
	return slices.Min(dist[d])
}

type tuple struct{ dis, u, t int }
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].dis < h[j].dis }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2714 Find Shortest Path with K Hops.rs](./2714%20Find%20Shortest%20Path%20with%20K%20Hops.rs)

```rust
// @desc see:https://leetcode.com/problems/find-shortest-path-with-k-hops/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn shortest_path_with_hops(
        n: i32,
        edges: Vec<Vec<i32>>,
        s: i32,
        d: i32,
        k: i32,
    ) -> i32 {
        let n = n as usize;
        let k = k as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2] as i64);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        const INF: i64 = i64::MAX / 4;
        let mut dist = vec![vec![INF; k + 1]; n];
        dist[s as usize][0] = 0;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0i64, s as usize, 0usize)));

        while let Some(Reverse((dis, u, t))) = pq.pop() {
            if dis > dist[u][t] {
                continue;
            }
            for &(v, w) in &g[u] {
                if t < k && dist[v][t + 1] > dis {
                    dist[v][t + 1] = dis;
                    pq.push(Reverse((dis, v, t + 1)));
                }
                if dist[v][t] > dis + w {
                    dist[v][t] = dis + w;
                    pq.push(Reverse((dis + w, v, t)));
                }
            }
        }
        *dist[d as usize].iter().min().unwrap() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2714](https://leetcode.cn/problems/find-shortest-path-with-k-hops/description/) · [LeetCode #2714](https://leetcode.com/problems/find-shortest-path-with-k-hops/description/)。
