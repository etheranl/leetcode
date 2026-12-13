# [2846. 边权重均等查询 (Minimum Edge Weight Equilibrium Queries in a Tree)](https://leetcode.cn/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/) | 源码：[JavaScript](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.js) · [Go](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.go) · [Rust](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.rs)

## 题目描述

<p>现有一棵由 <code>n</code> 个节点组成的无向树，节点按从 <code>0</code> 到 <code>n - 1</code> 编号。给你一个整数 <code>n</code> 和一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> ，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示树中存在一条位于节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间、权重为 <code>w<sub>i</sub></code> 的边。</p>

<p>另给你一个长度为 <code>m</code> 的二维整数数组 <code>queries</code> ，其中 <code>queries[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 。对于每条查询，请你找出使从 <code>a<sub>i</sub></code> 到 <code>b<sub>i</sub></code> 路径上每条边的权重相等所需的 <strong>最小操作次数</strong> 。在一次操作中，你可以选择树上的任意一条边，并将其权重更改为任意值。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>查询之间 <strong>相互独立</strong> 的，这意味着每条新的查询时，树都会回到 <strong>初始状态</strong> 。</li>
	<li>从 <code>a<sub>i</sub></code> 到 <code>b<sub>i</sub></code>的路径是一个由 <strong>不同</strong> 节点组成的序列，从节点 <code>a<sub>i</sub></code> 开始，到节点 <code>b<sub>i</sub></code> 结束，且序列中相邻的两个节点在树中共享一条边。</li>
</ul>

<p>返回一个长度为 <code>m</code> 的数组 <code>answer</code> ，其中 <code>answer[i]</code> 是第 <code>i</code> 条查询的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/graph-6-1.png" style="width: 339px; height: 344px;" />
<pre>
<strong>输入：</strong>n = 7, edges = [[0,1,1],[1,2,1],[2,3,1],[3,4,2],[4,5,2],[5,6,2]], queries = [[0,3],[3,6],[2,6],[0,6]]
<strong>输出：</strong>[0,0,1,3]
<strong>解释：</strong>第 1 条查询，从节点 0 到节点 3 的路径中的所有边的权重都是 1 。因此，答案为 0 。
第 2 条查询，从节点 3 到节点 6 的路径中的所有边的权重都是 2 。因此，答案为 0 。
第 3 条查询，将边 [2,3] 的权重变更为 2 。在这次操作之后，从节点 2 到节点 6 的路径中的所有边的权重都是 2 。因此，答案为 1 。
第 4 条查询，将边 [0,1]、[1,2]、[2,3] 的权重变更为 2 。在这次操作之后，从节点 0 到节点 6 的路径中的所有边的权重都是 2 。因此，答案为 3 。
对于每条查询 queries[i] ，可以证明 answer[i] 是使从 a<sub>i</sub> 到 b<sub>i</sub> 的路径中的所有边的权重相等的最小操作次数。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/graph-9-1.png" style="width: 472px; height: 370px;" />
<pre>
<strong>输入：</strong>n = 8, edges = [[1,2,6],[1,3,4],[2,4,6],[2,5,3],[3,6,6],[3,0,8],[7,0,2]], queries = [[4,6],[0,4],[6,5],[7,4]]
<strong>输出：</strong>[1,2,2,3]
<strong>解释：</strong>第 1 条查询，将边 [1,3] 的权重变更为 6 。在这次操作之后，从节点 4 到节点 6 的路径中的所有边的权重都是 6 。因此，答案为 1 。
第 2 条查询，将边 [0,3]、[3,1] 的权重变更为 6 。在这次操作之后，从节点 0 到节点 4 的路径中的所有边的权重都是 6 。因此，答案为 2 。
第 3 条查询，将边 [1,3]、[5,2] 的权重变更为 6 。在这次操作之后，从节点 6 到节点 5 的路径中的所有边的权重都是 6 。因此，答案为 2 。
第 4 条查询，将边 [0,7]、[0,3]、[1,3] 的权重变更为 6 。在这次操作之后，从节点 7 到节点 4 的路径中的所有边的权重都是 6 。因此，答案为 3 。
对于每条查询 queries[i] ，可以证明 answer[i] 是使从 a<sub>i</sub> 到 b<sub>i</sub> 的路径中的所有边的权重相等的最小操作次数。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 26</code></li>
	<li>生成的输入满足 <code>edges</code> 表示一棵有效的树</li>
	<li><code>1 &lt;= queries.length == m &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：倍增法求 LCA

> **思考**
>
> 把路径上所有边改成同一权值，最少操作等于路径长度减去出现最多的权值次数。倍增预处理 LCA 与自根到各点的权值计数，两点路径的计数由两端减去 LCA 得到，从而每次询问在对数时间内完成。

题目求的是任意两点的路径上，将其所有边的权重变成相同值的最小操作次数。实际上就是求这两点之间的路径长度，减去路径上出现次数最多的边的次数。

而求两点间的路径长度，可以通过倍增法求 LCA 来实现。我们记两点分别为 $u$ 和 $v$，最近公共祖先为 $x$，那么 $u$ 到 $v$ 的路径长度就是 $\textit{depth}(u) + \textit{depth}(v) - 2 \times \textit{depth}(x)$。

另外，我们可以用一个数组 $\textit{cnt}[n][26]$ 记录根节点到每个节点上，每个边权重出现的次数。那么 $u$ 到 $v$ 的路径上，出现次数最多的边的次数就是 $\max_{0 \leq j < 26} \textit{cnt}[u][j] + \textit{cnt}[v][j] - 2 \times \textit{cnt}[x][j]$。其中 $x$ 为 $u$ 和 $v$ 的最近公共祖先。

倍增法求 LCA 的过程如下：

我们记每个节点的深度为 $\textit{depth}$，父节点为 $p$，而 $f[i][j]$ 表示节点 $i$ 的第 $2^j$ 个祖先。那么，对于任意两点 $x$ 和 $y$，我们可以通过以下方式求出它们的最近公共祖先：

1. 如果 $\textit{depth}(x) < \textit{depth}(y)$，那么交换 $x$ 和 $y$，即保证 $x$ 的深度不小于 $y$ 的深度；
2. 接下来，我们将 $x$ 的深度不断向上提升，直到 $x$ 和 $y$ 的深度相同，此时 $x$ 和 $y$ 的深度都为 $\textit{depth}(x)$；
3. 然后，我们将 $x$ 和 $y$ 的深度同时向上提升，直到 $x$ 和 $y$ 的父节点相同，此时 $x$ 和 $y$ 的父节点都为 $f[x][0]$，即为 $x$ 和 $y$ 的最近公共祖先。

最后，节点 $u$ 到节点 $v$ 的最小操作次数就是 $\textit{depth}(u) + \textit{depth}(v) - 2 \times \textit{depth}(x) - \max_{0 \leq j < 26} \textit{cnt}[u][j] + \textit{cnt}[v][j] - 2 \times \textit{cnt}[x][j]$。

时间复杂度 $O((n + q)C \log n)$，空间复杂度 $O(n \times C \log n)$。其中 $C$ 为边权重的最大值。

## Solution Explanation (English)

### Solution 1: Binary Lifting for LCA

> **Thinking**
>
> Equalizing weights on a path costs its length minus the most frequent weight. Binary lifting stores the LCA and root-to-node weight counts; the path count is the two endpoints minus the LCA, so each query is logarithmic.

The problem asks for the minimum number of operations to make all edge weights the same on the path between any two points. This is essentially the length of the path between these two points, minus the number of times the most frequently occurring edge appears on the path.

The length of the path between two points can be obtained by finding the LCA (Lowest Common Ancestor) using binary lifting. Let's denote the two points as $u$ and $v$, and their LCA as $x$. Then, the path length from $u$ to $v$ is $\textit{depth}(u) + \textit{depth}(v) - 2 \times \textit{depth}(x)$.

Additionally, we can use an array $\textit{cnt}[n][26]$ to record the number of occurrences of each edge weight from the root node to each node. Then, the number of times the most frequently occurring edge appears on the path from $u$ to $v$ is $\max_{0 \leq j < 26} \textit{cnt}[u][j] + \textit{cnt}[v][j] - 2 \times \textit{cnt}[x][j]$, where $x$ is the LCA of $u$ and $v$.

The process of finding the LCA using binary lifting is as follows:

We denote the depth of each node as $\textit{depth}$, its parent node as $p$, and $f[i][j]$ as the $2^j$th ancestor of node $i$. Then, for any two points $x$ and $y$, we can find their LCA as follows:

1. If $\textit{depth}(x) < \textit{depth}(y)$, then swap $x$ and $y$, i.e., ensure that the depth of $x$ is not less than the depth of $y$;
2. Next, we continuously raise the depth of $x$ until the depths of $x$ and $y$ are the same, at which point the depths of $x$ and $y$ are both $\textit{depth}(x)$;
3. Then, we raise the depths of $x$ and $y$ simultaneously until the parents of $x$ and $y$ are the same, at which point the parents of $x$ and $y$ are both $f[x][0]$, which is the LCA of $x$ and $y$.

Finally, the minimum number of operations from node $u$ to node $v$ is $\textit{depth}(u) + \textit{depth}(v) - 2 \times \textit{depth}(x) - \max_{0 \leq j < 26} \textit{cnt}[u][j] + \textit{cnt}[v][j] - 2 \times \textit{cnt}[x][j]$.

The time complexity is $O((n + q)C \log n)$, and the space complexity is $O(n \times C \log n)$, where $C$ is the maximum value of the edge weight.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 edges 与 queries"]) --> A["以 0 为根建树并 DFS 求深度与 26 种边权前缀计数"]
    A --> B["倍增预处理祖先表 parent[u][j]"]
    B --> C["遍历查询 (u, v)，用倍增法求 lca"]
    C --> D["用 cnt[u] + cnt[v] - 2×cnt[lca] 得路径边权频次"]
    D --> E["路径总边数减去最大频次即为最少修改次数"]
    E --> C
    C -->|"查询结束"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2846 Minimum Edge Weight Equilibrium Queries in a Tree.js](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperationsQueries = function(n, edges, queries) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  const parent = new Array(n).fill(-1);
  const weightCount = new Array(n).fill().map(() => new Array(27).fill(0));
  const depth = new Array(n).fill(0);

  dfs(0, -1, 0);

  const result = [];
  for (const [u, v] of queries) {
    const ancestor = lca(u, v);
    const counts = Array(27).fill(0);
    for (let i = 1; i <= 26; i++) {
      counts[i] = weightCount[u][i] + weightCount[v][i] - 2 * weightCount[ancestor][i];
    }
    const total = depth[u] + depth[v] - 2 * depth[ancestor];
    const maxCount = Math.max(...counts);
    result.push(total - maxCount);
  }

  return result;

  function dfs(node, par, dep) {
    parent[node] = par;
    depth[node] = dep;
    for (const [next, w] of graph[node]) {
      if (next !== par) {
        weightCount[next] = [...weightCount[node]];
        weightCount[next][w]++;
        dfs(next, node, dep + 1);
      }
    }
  }
  function lca(u, v) {
    if (depth[u] < depth[v]) [u, v] = [v, u];
    while (depth[u] > depth[v]) u = parent[u];
    while (u !== v) {
      u = parent[u];
      v = parent[v];
    }
    return u;
  }
};
```

### Go

> 源码：[2846 Minimum Edge Weight Equilibrium Queries in a Tree.go](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/

func minOperationsQueries(n int, edges [][]int, queries [][]int) []int {
	m := bits.Len(uint(n))
	g := make([][][2]int, n)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, m)
	}
	p := make([]int, n)
	cnt := make([][26]int, n)
	cnt[0] = [26]int{}
	depth := make([]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]-1
		g[u] = append(g[u], [2]int{v, w})
		g[v] = append(g[v], [2]int{u, w})
	}
	q := []int{0}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		f[i][0] = p[i]
		for j := 1; j < m; j++ {
			f[i][j] = f[f[i][j-1]][j-1]
		}
		for _, nxt := range g[i] {
			j, w := nxt[0], nxt[1]
			if j != p[i] {
				p[j] = i
				cnt[j] = [26]int{}
				for k := 0; k < 26; k++ {
					cnt[j][k] = cnt[i][k]
				}
				cnt[j][w]++
				depth[j] = depth[i] + 1
				q = append(q, j)
			}
		}
	}
	ans := make([]int, len(queries))
	for i, qq := range queries {
		u, v := qq[0], qq[1]
		x, y := u, v
		if depth[x] < depth[y] {
			x, y = y, x
		}
		for j := m - 1; j >= 0; j-- {
			if depth[x]-depth[y] >= (1 << j) {
				x = f[x][j]
			}
		}
		for j := m - 1; j >= 0; j-- {
			if f[x][j] != f[y][j] {
				x, y = f[x][j], f[y][j]
			}
		}
		if x != y {
			x = p[x]
		}
		mx := 0
		for j := 0; j < 26; j++ {
			mx = max(mx, cnt[u][j]+cnt[v][j]-2*cnt[x][j])
		}
		ans[i] = depth[u] + depth[v] - 2*depth[x] - mx
	}
	return ans
}
```

### Rust

> 源码：[2846 Minimum Edge Weight Equilibrium Queries in a Tree.rs](./2846%20Minimum%20Edge%20Weight%20Equilibrium%20Queries%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_operations_queries(
        n: i32,
        edges: Vec<Vec<i32>>,
        queries: Vec<Vec<i32>>,
    ) -> Vec<i32> {
        let n = n as usize;
        let m = (usize::BITS - n.leading_zeros()).max(1) as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, (e[2] - 1) as usize);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut f = vec![vec![0usize; m]; n];
        let mut p = vec![0usize; n];
        let mut cnt = vec![[0i32; 26]; n];
        let mut depth = vec![0i32; n];
        let mut q = VecDeque::from([0usize]);
        while let Some(i) = q.pop_front() {
            f[i][0] = p[i];
            for j in 1..m {
                f[i][j] = f[f[i][j - 1]][j - 1];
            }
            for &(j, w) in &g[i] {
                if j != p[i] {
                    p[j] = i;
                    cnt[j] = cnt[i];
                    cnt[j][w] += 1;
                    depth[j] = depth[i] + 1;
                    q.push_back(j);
                }
            }
        }

        queries
            .into_iter()
            .map(|qq| {
                let (u, v) = (qq[0] as usize, qq[1] as usize);
                let (mut x, mut y) = (u, v);
                if depth[x] < depth[y] {
                    std::mem::swap(&mut x, &mut y);
                }
                for j in (0..m).rev() {
                    if depth[x] - depth[y] >= (1 << j) {
                        x = f[x][j];
                    }
                }
                for j in (0..m).rev() {
                    if f[x][j] != f[y][j] {
                        x = f[x][j];
                        y = f[y][j];
                    }
                }
                if x != y {
                    x = p[x];
                }
                let mx = (0..26)
                    .map(|j| cnt[u][j] + cnt[v][j] - 2 * cnt[x][j])
                    .max()
                    .unwrap_or(0);
                depth[u] + depth[v] - 2 * depth[x] - mx
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2846](https://leetcode.cn/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/) · [LeetCode #2846](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/)。
