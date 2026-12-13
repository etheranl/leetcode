# [2642. 设计可以求最短路径的图类 (Design Graph With Shortest Path Calculator)](https://leetcode.cn/problems/design-graph-with-shortest-path-calculator/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`设计`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-graph-with-shortest-path-calculator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/) | 源码：[JavaScript](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.js) · [Go](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.go) · [Rust](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.rs)

## 题目描述

<p>给你一个有&nbsp;<code>n</code>&nbsp;个节点的&nbsp;<strong>有向带权</strong>&nbsp;图，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。图中的初始边用数组&nbsp;<code>edges</code>&nbsp;表示，其中&nbsp;<code>edges[i] = [from<sub>i</sub>, to<sub>i</sub>, edgeCost<sub>i</sub>]</code>&nbsp;表示从&nbsp;<code>from<sub>i</sub></code>&nbsp;到&nbsp;<code>to<sub>i</sub></code>&nbsp;有一条代价为&nbsp;<code>edgeCost<sub>i</sub></code>&nbsp;的边。</p>

<p>请你实现一个&nbsp;<code>Graph</code>&nbsp;类：</p>

<ul>
	<li><code>Graph(int n, int[][] edges)</code>&nbsp;初始化图有&nbsp;<code>n</code>&nbsp;个节点，并输入初始边。</li>
	<li><code>addEdge(int[] edge)</code>&nbsp;向边集中添加一条边，其中<strong>&nbsp;</strong><code>edge = [from, to, edgeCost]</code>&nbsp;。数据保证添加这条边之前对应的两个节点之间没有有向边。</li>
	<li><code>int shortestPath(int node1, int node2)</code>&nbsp;返回从节点&nbsp;<code>node1</code>&nbsp;到&nbsp;<code>node2</code>&nbsp;的路径<strong>&nbsp;最小</strong>&nbsp;代价。如果路径不存在，返回&nbsp;<code>-1</code>&nbsp;。一条路径的代价是路径中所有边代价之和。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph3drawio-2.png" style="width: 621px; height: 191px;"></p>

<pre><strong>输入：</strong>
["Graph", "shortestPath", "shortestPath", "addEdge", "shortestPath"]
[[4, [[0, 2, 5], [0, 1, 2], [1, 2, 1], [3, 0, 3]]], [3, 2], [0, 3], [[1, 3, 4]], [0, 3]]
<b>输出：</b>
[null, 6, -1, null, 6]

<strong>解释：</strong>
Graph g = new Graph(4, [[0, 2, 5], [0, 1, 2], [1, 2, 1], [3, 0, 3]]);
g.shortestPath(3, 2); // 返回 6 。从 3 到 2 的最短路径如第一幅图所示：3 -&gt; 0 -&gt; 1 -&gt; 2 ，总代价为 3 + 2 + 1 = 6 。
g.shortestPath(0, 3); // 返回 -1 。没有从 0 到 3 的路径。
g.addEdge([1, 3, 4]); // 添加一条节点 1 到节点 3 的边，得到第二幅图。
g.shortestPath(0, 3); // 返回 6 。从 0 到 3 的最短路径为 0 -&gt; 1 -&gt; 3 ，总代价为 2 + 4 = 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= edges.length &lt;= n * (n - 1)</code></li>
	<li><code>edges[i].length == edge.length == 3</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub>, from, to, node1, node2 &lt;= n - 1</code></li>
	<li><code>1 &lt;= edgeCost<sub>i</sub>, edgeCost &lt;= 10<sup>6</sup></code></li>
	<li>图中任何时候都不会有重边和自环。</li>
	<li>调用 <code>addEdge</code>&nbsp;至多&nbsp;<code>100</code>&nbsp;次。</li>
	<li>调用 <code>shortestPath</code>&nbsp;至多&nbsp;<code>100</code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 图会动态加边，并反复询问两点最短路。 $n \le 100$，若每次用堆优化 Dijkstra，实现更重；稠密图上朴素 $O(n^2)$ 更直接。
>
> 邻接矩阵存边权，缺失为 $\infty$。`addEdge` 写一格；`shortestPath` 做 $n$ 轮「未访问最近点松弛」，即朴素 Dijkstra。不可达返回 $-1$。

在初始化函数中，我们先用邻接矩阵 $g$ 存储图的边权，其中 $g_{ij}$ 表示从节点 $i$ 到节点 $j$ 的边权，如果 $i$ 和 $j$ 之间没有边，则 $g_{ij}$ 的值为 $\infty$。

在 `addEdge` 函数中，我们更新 $g_{ij}$ 的值为 $\textit{edge}[2]$。

在 `shortestPath` 函数中，我们使用 Dijkstra 算法求从节点 $\textit{node1}$ 到节点 $\textit{node2}$ 的最短路径，其中 $\textit{dist}[i]$ 表示从节点 $\textit{node1}$ 到节点 $i$ 的最短路径， $\textit{vis}[i]$ 表示节点 $i$ 是否已经被访问过。我们初始化 $\textit{dist}[\textit{node1}]$ 为 $0$，其余的 $\textit{dist}[i]$ 均为 $\infty$。然后我们遍历 $n$ 次，每次找到当前未被访问过的节点 $t$，使得 $\textit{dist}[t]$ 最小。然后我们将节点 $t$ 标记为已访问，然后更新 $\textit{dist}[i]$ 的值为 $\min(\textit{dist}[i], \textit{dist}[t] + g_{ti})$。最后我们返回 $\textit{dist}[\textit{node2}]$，如果 $\textit{dist}[\textit{node2}]$ 为 $\infty$，则说明从节点 $\textit{node1}$ 到节点 $\textit{node2}$ 不存在路径，返回 $-1$。

时间复杂度 $O(n^2q)$，空间复杂度 $O(n^2)$。其中 $n$ 为节点数，而 $q$ 为 $\textit{shortestPath}$ 函数的调用次数。

## Solution Explanation (English)

### Solution 1: Dijkstra's Algorithm

> **Thinking**
>
> Edges are inserted dynamically and many pairwise distances are queried. $n \le 100$ makes a heap Dijkstra unnecessary; dense $O(n^2)$ Dijkstra is simpler.
>
> An adjacency matrix stores weights, missing edges as $\infty$. `addEdge` writes one cell; `shortestPath` runs $n$ extract-min relaxations. Unreachable pairs return $-1$.

In the initialization function, we first use the adjacency matrix $g$ to store the edge weights of the graph, where $g_{ij}$ represents the edge weight from node $i$ to node $j$. If there is no edge between $i$ and $j$, the value of $g_{ij}$ is $\infty$.

In the `addEdge` function, we update the value of $g_{ij}$ to $\textit{edge}[2]$.

In the `shortestPath` function, we use Dijkstra's algorithm to find the shortest path from node $\textit{node1}$ to node $\textit{node2}$. Here, $\textit{dist}[i]$ represents the shortest path from node $\textit{node1}$ to node $i$, and $\textit{vis}[i]$ indicates whether node $i$ has been visited. We initialize $\textit{dist}[\textit{node1}]$ to $0$, and the rest of $\textit{dist}[i]$ are all $\infty$. Then we iterate $n$ times, each time finding the current unvisited node $t$ such that $\textit{dist}[t]$ is the smallest. Then we mark node $t$ as visited, and then update the value of $\textit{dist}[i]$ to $\min(\textit{dist}[i], \textit{dist}[t] + g_{ti})$. Finally, we return $\textit{dist}[\textit{node2}]$. If $\textit{dist}[\textit{node2}]$ is $\infty$, it means that there is no path from node $\textit{node1}$ to node $\textit{node2}$, so we return $-1$.

The time complexity is $O(n^2q)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes, and $q$ is the number of calls to the $\textit{shortestPath}$ function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 Graph(n, edges)"]) --> A["建立 n × n 邻接矩阵 g (无边设为 ∞)"]
    A --> B{"调用 addEdge 还是 shortestPath?"}
    B -->|"addEdge"| C["直接写入边权 g[f][t] = c"]
    B -->|"shortestPath"| D["初始化 dist 执行 n 轮朴素 Dijkstra"]
    D --> E["每轮取未访问最小 dist 点松弛所有邻点"]
    E --> Z(["不可达返回 -1 否则返 dist[node2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2642 Design Graph With Shortest Path Calculator.js](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 */
class Graph {
    g = [];
    constructor(n, edges){
        this.g = Array.from({
            length: n
        }, ()=>Array(n).fill(Infinity));
        for (const [f, t, c] of edges){
            this.g[f][t] = c;
        }
    }
    addEdge(edge) {
        const [f, t, c] = edge;
        this.g[f][t] = c;
    }
    shortestPath(node1, node2) {
        const n = this.g.length;
        const dist = Array(n).fill(Infinity);
        dist[node1] = 0;
        const vis = Array(n).fill(false);
        for(let i = 0; i < n; ++i){
            let t = -1;
            for(let j = 0; j < n; ++j){
                if (!vis[j] && (t === -1 || dist[j] < dist[t])) {
                    t = j;
                }
            }
            vis[t] = true;
            for(let j = 0; j < n; ++j){
                dist[j] = Math.min(dist[j], dist[t] + this.g[t][j]);
            }
        }
        return dist[node2] >= Infinity ? -1 : dist[node2];
    }
}
```

### Go

> 源码：[2642 Design Graph With Shortest Path Calculator.go](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.go)

```go
// @desc see:https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/

const inf = 1 << 29

type Graph struct {
	g [][]int
}

func Constructor(n int, edges [][]int) Graph {
	g := make([][]int, n)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = inf
		}
	}
	for _, e := range edges {
		f, t, c := e[0], e[1], e[2]
		g[f][t] = c
	}
	return Graph{g}
}

func (this *Graph) AddEdge(edge []int) {
	f, t, c := edge[0], edge[1], edge[2]
	this.g[f][t] = c
}

func (this *Graph) ShortestPath(node1 int, node2 int) int {
	n := len(this.g)
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	vis := make([]bool, n)
	dist[node1] = 0
	for i := 0; i < n; i++ {
		t := -1
		for j := 0; j < n; j++ {
			if !vis[j] && (t == -1 || dist[t] > dist[j]) {
				t = j
			}
		}
		vis[t] = true
		for j := 0; j < n; j++ {
			dist[j] = min(dist[j], dist[t]+this.g[t][j])
		}
	}
	if dist[node2] >= inf {
		return -1
	}
	return dist[node2]
}

/**
 * Your Graph object will be instantiated and called as such:
 * obj := Constructor(n, edges);
 * obj.AddEdge(edge);
 * param_2 := obj.ShortestPath(node1,node2);
 */
```

### Rust

> 源码：[2642 Design Graph With Shortest Path Calculator.rs](./2642%20Design%20Graph%20With%20Shortest%20Path%20Calculator.rs)

```rust
// @desc see:https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/

// Credit: https://leetcode.com/problems/design-graph-with-shortest-path-calculator/solutions/4275801/rustpython-should-be-at-most-medium-just-3aa5/

struct Graph {
    g: Vec<Vec<(usize, i32)>>,
}

impl Graph {
    fn new(n: i32, edges: Vec<Vec<i32>>) -> Self {
        let mut g = vec![Vec::new(); n as usize];
        for edge in edges {
            g[edge[0] as usize].push((edge[1] as usize, edge[2]))
        }
        Self { g }
    }

    fn add_edge(&mut self, edge: Vec<i32>) {
        self.g[edge[0] as usize].push((edge[1] as usize, edge[2]));
    }

    fn shortest_path(&self, node1: i32, node2: i32) -> i32 {
        let node2 = node2 as usize;
        let mut heap = std::collections::BinaryHeap::from([(0, node1 as usize)]);
        let mut all_cost = vec![i32::MAX; self.g.len()];

        while !heap.is_empty() {
            let (cost, node) = heap.pop().unwrap();
            if node == node2 {
                return -cost;
            }

            for i in 0..self.g[node].len() {
                let (node_nxt, c) = self.g[node][i];
                if -cost + c < all_cost[node_nxt] {
                    all_cost[node_nxt] = -cost + c;
                    heap.push((cost - c, node_nxt));
                }
            }
        }

        return -1;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2642](https://leetcode.cn/problems/design-graph-with-shortest-path-calculator/description/) · [LeetCode #2642](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/)。
