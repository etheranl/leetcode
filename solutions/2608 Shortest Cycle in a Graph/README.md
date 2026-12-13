# [2608. 图中的最短环 (Shortest Cycle in a Graph)](https://leetcode.cn/problems/shortest-cycle-in-a-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-cycle-in-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-cycle-in-a-graph/description/) | 源码：[JavaScript](./2608%20Shortest%20Cycle%20in%20a%20Graph.js) · [Go](./2608%20Shortest%20Cycle%20in%20a%20Graph.go) · [Rust](./2608%20Shortest%20Cycle%20in%20a%20Graph.rs)

## 题目描述

<p>现有一个含 <code>n</code> 个顶点的 <strong>双向</strong> 图，每个顶点按从 <code>0</code> 到 <code>n - 1</code> 标记。图中的边由二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示顶点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条边。每对顶点最多通过一条边连接，并且不存在与自身相连的顶点。</p>

<p>返回图中 <strong>最短</strong> 环的长度。如果不存在环，则返回 <code>-1</code> 。</p>

<p><strong>环</strong> 是指以同一节点开始和结束，并且路径中的每条边仅使用一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/cropped.png" style="width: 387px; height: 331px;">
<pre><strong>输入：</strong>n = 7, edges = [[0,1],[1,2],[2,0],[3,4],[4,5],[5,6],[6,3]]
<strong>输出：</strong>3
<strong>解释：</strong>长度最小的循环是：0 -&gt; 1 -&gt; 2 -&gt; 0 
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/croppedagin.png" style="width: 307px; height: 307px;">
<pre><strong>输入：</strong>n = 4, edges = [[0,1],[0,2]]
<strong>输出：</strong>-1
<strong>解释：</strong>图中不存在循环
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= edges.length &lt;= 1000</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>不存在重复的边</li>
</ul>

## 解题思路（中文）

### 方法一：枚举删除的边 + BFS

> **思考**
>
> 无向图最短环可对每条边「删边后求两端最短路」。 $n \le 1000$、 $m \le 1000$，每次 BFS 为 $O(n+m)$，总时间 $O(m(n+m))$ 可接受。
>
> 环必然包含某条边 $(u,v)$，删去它后 $u$ 到 $v$ 的最短路长度加 $1$ 即含该边的最短环。对全部边取最小；若均不连通则无环。

我们先根据数组 $\textit{edges}$ 构建出邻接表 $g$，其中 $g[u]$ 表示顶点 $u$ 的所有邻接点。

接下来，我们枚举双向边 $(u, v)$，如果删除该边后，从顶点 $u$ 到顶点 $v$ 的路径依然存在，则包含该边的最短环的长度为 $\textit{dist}[v] + 1$，其中 $\textit{dist}[v]$ 表示从顶点 $u$ 到顶点 $v$ 的最短路径长度。我们取所有这样的环的最小值即可。

时间复杂度 $O(m^2)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为数组 $\textit{edges}$ 的长度以及顶点数。

## Solution Explanation (English)

### Solution 1: Enumerate edges + BFS

> **Thinking**
>
> The shortest cycle can be found by deleting each edge and computing the shortest path between its ends. $n,m \le 1000$ makes $O(m(n+m))$ BFS affordable.
>
> Any cycle uses some edge $(u,v)$; after deleting it, $\textit{dist}(u,v)+1$ is the shortest cycle through that edge. We take the minimum over all edges, or report no cycle if none reconnects.

We first construct the adjacency list $g$ of the graph according to the array $\textit{edges}$, where $g[u]$ represents all the adjacent vertices of vertex $u$.

Then we enumerate the two-directional edge $(u, v)$, if the path from vertex $u$ to vertex $v$ still exists after deleting this edge, then the length of the shortest cycle containing this edge is $\textit{dist}[v] + 1$, where $\textit{dist}[v]$ represents the shortest path length from vertex $u$ to vertex $v$. We take the minimum of all these cycles.

The time complexity is $O(m^2)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the length of the array $\textit{edges}$ and the number of vertices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与边集 edges"]) --> A["构建邻接表 g 并初始化 ans = ∞"]
    A --> B["枚举每条无向边 (u, v) 并临时忽略该边"]
    B --> C["从 u 出发执行 BFS 求到 v 的最短路 dist[v]"]
    C --> D{"u 与 v 仍连通?"}
    D -->|"是"| E["更新最短环 ans = min(ans, dist[v] + 1)"]
    D -->|"否"| F{"还有未枚举的边?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 ans (若无环返 -1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2608 Shortest Cycle in a Graph.js](./2608%20Shortest%20Cycle%20in%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-cycle-in-a-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function findShortestCycle(n, edges) {
    const g = new Array(n).fill(0).map(()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const inf = 1 << 30;
    let ans = inf;
    const bfs = (u, v)=>{
        const dist = new Array(n).fill(inf);
        dist[u] = 0;
        const q = [
            u
        ];
        while(q.length){
            const i = q.shift();
            for (const j of g[i]){
                if (i == u && j == v || i == v && j == u || dist[j] != inf) {
                    continue;
                }
                dist[j] = dist[i] + 1;
                q.push(j);
            }
        }
        return 1 + dist[v];
    };
    for (const [u, v] of edges){
        ans = Math.min(ans, bfs(u, v));
    }
    return ans < inf ? ans : -1;
}
```

### Go

> 源码：[2608 Shortest Cycle in a Graph.go](./2608%20Shortest%20Cycle%20in%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/shortest-cycle-in-a-graph/description/

func findShortestCycle(n int, edges [][]int) int {
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	const inf = 1 << 30
	bfs := func(u, v int) int {
		dist := make([]int, n)
		for i := range dist {
			dist[i] = inf
		}
		dist[u] = 0
		q := []int{u}
		for len(q) > 0 {
			i := q[0]
			q = q[1:]
			for _, j := range g[i] {
				if (i == u && j == v) || (i == v && j == u) || dist[j] != inf {
					continue
				}
				dist[j] = dist[i] + 1
				q = append(q, j)
			}
		}
		return dist[v] + 1
	}
	ans := inf
	for _, e := range edges {
		u, v := e[0], e[1]
		ans = min(ans, bfs(u, v))
	}
	if ans < inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[2608 Shortest Cycle in a Graph.rs](./2608%20Shortest%20Cycle%20in%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-cycle-in-a-graph/description/

impl Solution {
    pub fn find_shortest_cycle(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2608](https://leetcode.cn/problems/shortest-cycle-in-a-graph/description/) · [LeetCode #2608](https://leetcode.com/problems/shortest-cycle-in-a-graph/description/)。
