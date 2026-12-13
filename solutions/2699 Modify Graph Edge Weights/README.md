# [2699. 修改图中的边权 (Modify Graph Edge Weights)](https://leetcode.cn/problems/modify-graph-edge-weights/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/modify-graph-edge-weights/description/) · [LeetCode 英文题面](https://leetcode.com/problems/modify-graph-edge-weights/description/) | 源码：[JavaScript](./2699%20Modify%20Graph%20Edge%20Weights.js) · [Go](./2699%20Modify%20Graph%20Edge%20Weights.go) · [Rust](./2699%20Modify%20Graph%20Edge%20Weights.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的 <strong>无向带权连通</strong>&nbsp;图，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，再给你一个整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>, w<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边权为&nbsp;<code>w<sub>i</sub></code>&nbsp;的边。</p>

<p>部分边的边权为&nbsp;<code>-1</code>（<code>w<sub>i</sub> = -1</code>），其他边的边权都为 <strong>正</strong>&nbsp;数（<code>w<sub>i</sub> &gt; 0</code>）。</p>

<p>你需要将所有边权为 <code>-1</code>&nbsp;的边都修改为范围&nbsp;<code>[1, 2 * 10<sup>9</sup>]</code>&nbsp;中的 <strong>正整数</strong>&nbsp;，使得从节点&nbsp;<code>source</code>&nbsp;到节点&nbsp;<code>destination</code>&nbsp;的 <strong>最短距离</strong>&nbsp;为整数&nbsp;<code>target</code>&nbsp;。如果有 <strong>多种</strong>&nbsp;修改方案可以使&nbsp;<code>source</code> 和&nbsp;<code>destination</code>&nbsp;之间的最短距离等于&nbsp;<code>target</code>&nbsp;，你可以返回任意一种方案。</p>

<p>如果存在使 <code>source</code>&nbsp;到 <code>destination</code>&nbsp;最短距离为 <code>target</code>&nbsp;的方案，请你按任意顺序返回包含所有边的数组（包括未修改边权的边）。如果不存在这样的方案，请你返回一个 <strong>空数组</strong>&nbsp;。</p>

<p><strong>注意：</strong>你不能修改一开始边权为正数的边。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/graph.png" style="width: 300px; height: 300px;" /></strong></p>

<pre>
<b>输入：</b>n = 5, edges = [[4,1,-1],[2,0,-1],[0,3,-1],[4,3,-1]], source = 0, destination = 1, target = 5
<b>输出：</b>[[4,1,1],[2,0,1],[0,3,3],[4,3,1]]
<b>解释：</b>上图展示了一个满足题意的修改方案，从 0 到 1 的最短距离为 5 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/graph-2.png" style="width: 300px; height: 300px;" /></strong></p>

<pre>
<b>输入：</b>n = 3, edges = [[0,1,-1],[0,2,5]], source = 0, destination = 2, target = 6
<b>输出：</b>[]
<b>解释：</b>上图是一开始的图。没有办法通过修改边权为 -1 的边，使得 0 到 2 的最短距离等于 6 ，所以返回一个空数组。
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/graph-3.png" style="width: 300px; height: 300px;" /></strong></p>

<pre>
<b>输入：</b>n = 4, edges = [[1,0,4],[1,2,3],[2,3,5],[0,3,-1]], source = 0, destination = 2, target = 6
<b>输出：</b>[[1,0,4],[1,2,3],[2,3,5],[0,3,1]]
<b>解释：</b>上图展示了一个满足题意的修改方案，从 0 到 2 的最短距离为 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i&nbsp;</sub>&lt;&nbsp;n</code></li>
	<li><code>w<sub>i</sub>&nbsp;= -1</code> 或者 <code>1 &lt;= w<sub>i&nbsp;</sub>&lt;= 10<sup><span style="">7</span></sup></code></li>
	<li><code>a<sub>i&nbsp;</sub>!=&nbsp;b<sub>i</sub></code></li>
	<li><code>0 &lt;= source, destination &lt; n</code></li>
	<li><code>source != destination</code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
	<li>输入的图是连通图，且没有自环和重边。</li>
</ul>

## 解题思路（中文）

### 方法一：最短路（Dijkstra 算法）

> **思考**
>
> 要把 $-1$ 边改成正权，使 $\textit{source}$ 到 $\textit{destination}$ 的最短路恰为 $\textit{target}$。乱改边权组合过多； $n \le 100$ 允许反复 Dijkstra。
>
> 先忽略 $-1$ 边：若已有正权最短路小于 $\textit{target}$，无解；等于则把其余 $-1$ 边设成上限以免抄近路。大于则逐条把 $-1$ 边暂设为 $1$ 再求最短路，一旦 $\le \textit{target}$ 就把该边补到恰好 $\textit{target}$，其后的 $-1$ 边封顶。
>
> 全程仍短于目标则失败。

我们先不考虑边权为 $-1$ 的边，使用 Dijkstra 算法求出从 $\textit{source}$ 到 $\textit{destination}$ 的最短距离 $d$。

如果 $d \lt \textit{target}$，说明存在一条完全由正权边组成的最短路径，此时无论我们如何修改边权为 $-1$ 的边，都无法使得 $\textit{source}$ 到 $\textit{destination}$ 的最短距离等于 $\textit{target}$，因此不存在满足题意的修改方案，返回一个空数组即可。

如果 $d = \textit{target}$，说明存在一条完全由正权边组成的、长度为 $\textit{target}$ 的最短路径，此时我们可以将所有边权为 $-1$ 的边修改为最大值 $2 \times 10^9$ 即可。

如果 $d \gt \textit{target}$，我们可以尝试往图中加入一条边权为 $-1$ 的边，将边权设置为 $1$，然后再次使用 Dijkstra 算法求出从 $\textit{source}$ 到 $\textit{destination}$ 的最短距离 $d$。

- 如果最短距离 $d \leq \textit{target}$，说明加入这条边后，可以使得最短路变短，而且最短路也一定经过这条边，那么我们只需要将这条边的边权改为 $\textit{target}-d+1$，就可以使得最短路等于 $\textit{target}$。然后我们将其余的边权为 $-1$ 的边修改为最大值 $2 \times 10^9$ 即可。
- 如果最短距离 $d \gt \textit{target}$，说明加入这条边后，最短路不会变短，那么我们贪心地将这条边的边权保持为 $-1$，然后继续尝试加入其余的边权为 $-1$ 的边。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是图中的点数。

## Solution Explanation (English)

### Solution 1: Shortest Path (Dijkstra's Algorithm)

> **Thinking**
>
> We must replace $-1$ edges with positive weights so the $\textit{source}$– $\textit{destination}$ shortest path equals $\textit{target}$. Searching weight tuples is huge; $n \le 100$ allows repeated Dijkstra.
>
> Ignore $-1$ edges first: a positive-weight shortest path already below $\textit{target}$ is impossible; equality lets us set the rest to the cap so no shortcut appears. If it is still larger, try each $-1$ edge as weight $1$; once the distance is $\le \textit{target}$, raise that edge to hit $\textit{target}$ exactly and cap the remaining $-1$ edges.
>
> If the path never becomes short enough, return an empty list.

First, we ignore the edges with a weight of $-1$ and use Dijkstra's algorithm to find the shortest distance $d$ from $\textit{source}$ to $\textit{destination}$.

- If $d < \textit{target}$, it means there is a shortest path composed entirely of positive weight edges. No matter how we modify the edges with a weight of $-1$, we cannot make the shortest distance from $\textit{source}$ to $\textit{destination}$ equal to $\textit{target}$. Therefore, there is no modification scheme that satisfies the problem, and we can return an empty array.

- If $d = \textit{target}$, it means there is a shortest path composed entirely of positive weight edges, and its length is $\textit{target}$. In this case, we can modify all edges with a weight of $-1$ to the maximum value $2 \times 10^9$.

- If $d > \textit{target}$, we can try to add an edge with a weight of $-1$ to the graph, set the weight of the edge to $1$, and then use Dijkstra's algorithm again to find the shortest distance $d$ from $\textit{source}$ to $\textit{destination}$.
    - If the shortest distance $d \leq \textit{target}$, it means that after adding this edge, the shortest path can be shortened, and the shortest path must pass through this edge. Then we only need to change the weight of this edge to $\textit{target}-d+1$ to make the shortest path equal to $\textit{target}$. Then we can modify the remaining edges with a weight of $-1$ to the maximum value $2 \times 10^9$.
    - If the shortest distance $d > \textit{target}$, it means that after adding this edge, the shortest path will not be shortened. Then we greedily keep the weight of this edge as $-1$ and continue to try to add the remaining edges with a weight of $-1$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of points in the graph.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图、起终点与 target"]) --> A["忽略 -1 边跑 Dijkstra 求正权最短路 d0"]
    A --> B{"d0 小于 target?"}
    B -->|"是"| Z1(["无解，返回空数组 []"])
    B -->|"否"| C{"d0 == target?"}
    C -->|"是"| D["所有 -1 边设极大值后返回"]
    C -->|"否"| E["逐条将 -1 边暂改 1 再跑 Dijkstra，直至 ≤ target 时补差值"]
    E --> Z2(["其余 -1 边设极大值后返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2699 Modify Graph Edge Weights.js](./2699%20Modify%20Graph%20Edge%20Weights.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/modify-graph-edge-weights/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @param {number} target
 * @return {number[][]}
 */
function modifiedGraphEdges(n, edges, source, destination, target) {
    const inf = 2e9;
    const dijkstra = (edges)=>{
        const g = Array(n).fill(0).map(()=>Array(n).fill(inf));
        const dist = Array(n).fill(inf);
        const vis = Array(n).fill(false);
        for (const [a, b, w] of edges){
            if (w === -1) {
                continue;
            }
            g[a][b] = w;
            g[b][a] = w;
        }
        dist[source] = 0;
        for(let i = 0; i < n; ++i){
            let k = -1;
            for(let j = 0; j < n; ++j){
                if (!vis[j] && (k === -1 || dist[j] < dist[k])) {
                    k = j;
                }
            }
            vis[k] = true;
            for(let j = 0; j < n; ++j){
                dist[j] = Math.min(dist[j], dist[k] + g[k][j]);
            }
        }
        return dist[destination];
    };
    let d = dijkstra(edges);
    if (d < target) {
        return [];
    }
    let ok = d === target;
    for (const e of edges){
        if (e[2] > 0) {
            continue;
        }
        if (ok) {
            e[2] = inf;
            continue;
        }
        e[2] = 1;
        d = dijkstra(edges);
        if (d <= target) {
            ok = true;
            e[2] += target - d;
        }
    }
    return ok ? edges : [];
}
```

### Go

> 源码：[2699 Modify Graph Edge Weights.go](./2699%20Modify%20Graph%20Edge%20Weights.go)

```go
// @desc see:https://leetcode.com/problems/modify-graph-edge-weights/description/

func modifiedGraphEdges(n int, edges [][]int, source int, destination int, target int) [][]int {
	const inf int = 2e9
	dijkstra := func(edges [][]int) int {
		g := make([][]int, n)
		dist := make([]int, n)
		vis := make([]bool, n)
		for i := range g {
			g[i] = make([]int, n)
			for j := range g[i] {
				g[i][j] = inf
			}
			dist[i] = inf
		}
		dist[source] = 0
		for _, e := range edges {
			a, b, w := e[0], e[1], e[2]
			if w == -1 {
				continue
			}
			g[a][b], g[b][a] = w, w
		}
		for i := 0; i < n; i++ {
			k := -1
			for j := 0; j < n; j++ {
				if !vis[j] && (k == -1 || dist[j] < dist[k]) {
					k = j
				}
			}
			vis[k] = true
			for j := 0; j < n; j++ {
				dist[j] = min(dist[j], dist[k]+g[k][j])
			}
		}
		return dist[destination]
	}
	d := dijkstra(edges)
	if d < target {
		return [][]int{}
	}
	ok := d == target
	for _, e := range edges {
		if e[2] > 0 {
			continue
		}
		if ok {
			e[2] = inf
			continue
		}
		e[2] = 1
		d := dijkstra(edges)
		if d <= target {
			ok = true
			e[2] += target - d
		}
	}
	if ok {
		return edges
	}
	return [][]int{}
}
```

### Rust

> 源码：[2699 Modify Graph Edge Weights.rs](./2699%20Modify%20Graph%20Edge%20Weights.rs)

```rust
// @desc see:https://leetcode.com/problems/modify-graph-edge-weights/description/

impl Solution {
    pub fn modified_graph_edges(
        n: i32,
        edges: Vec<Vec<i32>>,
        source: i32,
        destination: i32,
        target: i32,
    ) -> Vec<Vec<i32>> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2699](https://leetcode.cn/problems/modify-graph-edge-weights/description/) · [LeetCode #2699](https://leetcode.com/problems/modify-graph-edge-weights/description/)。
