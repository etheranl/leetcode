# [2737. 找到最近的标记节点 (Find the Closest Marked Node) 🔒](https://leetcode.cn/problems/find-the-closest-marked-node/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-closest-marked-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-closest-marked-node/description/) | 源码：[JavaScript](./2737%20Find%20the%20Closest%20Marked%20Node.js) · [Go](./2737%20Find%20the%20Closest%20Marked%20Node.go) · [Rust](./2737%20Find%20the%20Closest%20Marked%20Node.rs)

## 题目描述

<p>给定一个正整数 <code>n</code> ，表示一个 <strong>索引从 0 开始的有向加权</strong> 图的节点数量，以及一个 <strong>索引从 0 开始的二维数组</strong> <code>edges</code> ，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示从节点 <code>u<sub>i</sub></code> 到节点 <code>v<sub>i</sub></code> 的一条权重为 <code>w<sub>i</sub></code> 的边。</p>

<p>并给定一个节点 <code>s</code> 和一个节点数组 <code>marked</code> ；你的任务是找到从 <code>s</code> 到 <code>marked</code> 中 <strong>任何</strong> 节点的 <strong>最短</strong> 距离。</p>

<p>返回一个整数，表示从 <code>s</code> 到 <code>marked</code> 中任何节点的最短距离，如果从 s 到任何标记节点没有路径，则返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>n = 4, edges = [[0,1,1],[1,2,3],[2,3,2],[0,3,4]], s = 0, marked = [2,3]
<b>输出：</b>4
<b>解释：</b>从节点 0（绿色节点）到节点 2（红色节点）有一条路径，即 0-&gt;1-&gt;2，距离为 1 + 3 = 4。 
从节点 0 到节点 3（红色节点）有两条路径，即 0-&gt;1-&gt;2-&gt;3 和 0-&gt;3，分别距离为 1 + 3 + 2 = 6 和 4。 
它们中的最小值是 4。
</pre>

<p><img alt="" src="./images/image_2023-06-13_16-34-38.png" style="width: 185px; height: 180px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 5, edges = [[0,1,2],[0,2,4],[1,3,1],[2,3,3],[3,4,2]], s = 1, marked = [0,4]
<b>输出：</b>3
<b>解释：</b>从节点 1（绿色节点）到节点 0（红色节点）没有路径。 
从节点 1 到节点 4（红色节点）有一条路径，即 1-&gt;3-&gt;4，距离为 1 + 2 = 3。 
因此答案是 3。
</pre>

<p><img alt="" src="./images/image_2023-06-13_16-35-13.png" style="width: 300px; height: 285px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 4, edges = [[0,1,1],[1,2,3],[2,3,2]], s = 3, marked = [0,1]
<b>输出：</b>-1
<b>解释：</b>从节点 3（绿色节点）到任何一个标记节点（红色节点）都没有路径，因此答案是 -1。
</pre>

<p><img alt="" src="./images/image_2023-06-13_16-35-47.png" style="width: 420px; height: 80px;" /></p>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>4</sup></code></li>
	<li><code>edges[i].length = 3</code></li>
	<li><code>0 &lt;= edges[i][0], edges[i][1] &lt;= n - 1</code></li>
	<li><code>1 &lt;= edges[i][2] &lt;=&nbsp;10<sup>6</sup></code></li>
	<li><code>1 &lt;= marked.length&nbsp;&lt;= n - 1</code></li>
	<li><code>0 &lt;= s, marked[i]&nbsp;&lt;= n - 1</code></li>
	<li><code>s != marked[i]</code></li>
	<li>如果&nbsp;<code>i != j</code>&nbsp;则&nbsp;<code>marked[i] != marked[j]</code></li>
	<li>图中可能有 <strong>重复的边 。</strong></li>
	<li>图的生成不会出现 <strong>自环</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 有向带权图上求从 $s$ 到任一标记点的最短距离。点数较小，可用邻接矩阵上的经典 Dijkstra，而不必建堆。
>
> 反复选出未标记的最近顶点并松弛出边，最后在标记集合上取 $\textit{dist}$ 的最小；若仍为无穷则不可达。

我们先根据题目中提供的边的信息，建立一个邻接矩阵 $g$，其中 $g[i][j]$ 表示节点 $i$ 到节点 $j$ 的距离，如果不存在这样的边，则 $g[i][j]$ 为正无穷。

然后我们就可以使用 Dijkstra 算法求出从起点 $s$ 到所有节点的最短距离，记为 $\textit{dist}$。

最后我们遍历所有的标记节点，找到距离最小的标记节点，如果距离为正无穷，则返回 $-1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Dijkstra's Algorithm

> **Thinking**
>
> Find the shortest path from $s$ to any marked vertex in a directed weighted graph. $n$ is small enough for Dijkstra on an adjacency matrix without a heap.
>
> Repeatedly pick the closest unused vertex and relax its outgoing edges, then take the minimum $\textit{dist}$ among marked vertices, or $-1$ if it stays infinite.

First, we construct an adjacency matrix $g$ based on the edge information provided in the problem, where $g[i][j]$ represents the distance from node $i$ to node $j$. If such an edge does not exist, then $g[i][j]$ is positive infinity.

Then, we can use Dijkstra's algorithm to find the shortest distance from the starting point $s$ to all nodes, denoted as $\textit{dist}$.

Finally, we traverse all the marked nodes and find the marked node with the smallest distance. If the distance is positive infinity, we return $-1$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图边集 edges, 起点 s 与 marked"]) --> A["建邻接矩阵 g（重边取最小权）"]
    A --> B["初始化 dist[s] = 0，其余为正无穷"]
    B --> C["选出未访问且 dist 最小的顶点 t 并标记"]
    C --> D["用 t 松弛所有出边 dist[j] = min(dist[j], dist[t] + g[t][j])"]
    D --> E{"是否完成 n 轮松弛?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 marked 中最小 dist（无穷则 -1）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2737 Find the Closest Marked Node.js](./2737%20Find%20the%20Closest%20Marked%20Node.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-closest-marked-node/description/
 */

function minimumDistance(n, edges, s, marked) {
    const inf = 1 << 29;
    const g = Array(n).fill(0).map(()=>Array(n).fill(inf));
    const dist = Array(n).fill(inf);
    const vis = Array(n).fill(false);
    for (const [u, v, w] of edges){
        g[u][v] = Math.min(g[u][v], w);
    }
    dist[s] = 0;
    for(let i = 0; i < n; ++i){
        let t = -1;
        for(let j = 0; j < n; ++j){
            if (!vis[j] && (t == -1 || dist[t] > dist[j])) {
                t = j;
            }
        }
        vis[t] = true;
        for(let j = 0; j < n; ++j){
            dist[j] = Math.min(dist[j], dist[t] + g[t][j]);
        }
    }
    let ans = inf;
    for (const i of marked){
        ans = Math.min(ans, dist[i]);
    }
    return ans >= inf ? -1 : ans;
}
```

### Go

> 源码：[2737 Find the Closest Marked Node.go](./2737%20Find%20the%20Closest%20Marked%20Node.go)

```go
// @desc see:https://leetcode.com/problems/find-the-closest-marked-node/description/

func minimumDistance(n int, edges [][]int, s int, marked []int) int {
	const inf = 1 << 29
	g := make([][]int, n)
	dist := make([]int, n)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = inf
		}
		dist[i] = inf
	}
	dist[s] = 0
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u][v] = min(g[u][v], w)
	}
	vis := make([]bool, n)
	for _ = range g {
		t := -1
		for j := 0; j < n; j++ {
			if !vis[j] && (t == -1 || dist[j] < dist[t]) {
				t = j
			}
		}
		vis[t] = true
		for j := 0; j < n; j++ {
			dist[j] = min(dist[j], dist[t]+g[t][j])
		}
	}
	ans := inf
	for _, i := range marked {
		ans = min(ans, dist[i])
	}
	if ans >= inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2737 Find the Closest Marked Node.rs](./2737%20Find%20the%20Closest%20Marked%20Node.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-closest-marked-node/description/

impl Solution {
    pub fn minimum_distance(
        n: i32,
        edges: Vec<Vec<i32>>,
        s: i32,
        marked: Vec<i32>,
    ) -> i32 {
        const INF: i64 = 1i64 << 50;
        let n = n as usize;
        let mut g = vec![vec![INF; n]; n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2] as i64);
            g[u][v] = g[u][v].min(w);
        }

        let mut dist = vec![INF; n];
        dist[s as usize] = 0;
        let mut vis = vec![false; n];

        for _ in 0..n {
            let mut t = usize::MAX;
            for j in 0..n {
                if !vis[j] && (t == usize::MAX || dist[j] < dist[t]) {
                    t = j;
                }
            }
            if t == usize::MAX || dist[t] >= INF {
                break;
            }
            vis[t] = true;
            for j in 0..n {
                dist[j] = dist[j].min(dist[t] + g[t][j]);
            }
        }

        let ans = marked
            .into_iter()
            .map(|i| dist[i as usize])
            .min()
            .unwrap_or(INF);
        if ans >= INF { -1 } else { ans as i32 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2737](https://leetcode.cn/problems/find-the-closest-marked-node/description/) · [LeetCode #2737](https://leetcode.com/problems/find-the-closest-marked-node/description/)。
