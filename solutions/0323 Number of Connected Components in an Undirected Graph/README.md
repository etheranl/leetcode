# [323. 无向图中连通分量的数目 (Number of Connected Components in an Undirected Graph) 🔒](https://leetcode.cn/problems/number-of-connected-components-in-an-undirected-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-connected-components-in-an-undirected-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/) | 源码：[JavaScript](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.js) · [Go](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.go) · [Rust](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.rs)

## 题目描述

<p>你有一个包含&nbsp;<code>n</code> 个节点，下标从 0 到&nbsp;<code>n - 1</code> 的图。给定一个整数 <code>n</code> 和一个数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示图中&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>返回 <em>图中已连接分量的数目</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/conn1-graph.jpg" /></p>

<pre>
<strong>输入: </strong><code>n = 5</code>, <code>edges = [[0, 1], [1, 2], [3, 4]]</code>
<strong>输出: </strong>2
</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/conn2-graph.jpg" /></p>

<pre>
<strong>输入: </strong><code>n = 5,</code> <code>edges = [[0,1], [1,2], [2,3], [3,4]]</code>
<strong>输出:&nbsp;&nbsp;</strong>1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2000</code></li>
	<li><code>1 &lt;= edges.length &lt;= 5000</code></li>
	<li><code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>&nbsp;&lt;= b<sub>i</sub>&nbsp;&lt; n</code></li>
	<li><code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code></li>
	<li><code>edges</code> 中不会出现重复的边</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 无向图的连通块个数。从每个未访问点出发走完其所在分量，每开始一次搜索计数加一。 $n,m$ 规模允许 $O(n+m)$。
>
> 建邻接表后 DFS：已访问返回 $0$，否则标记并递归邻居，返回 $1$。对全部点求和即块数。

我们先根据给定的边构建一个邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻居节点。

然后我们遍历所有节点，对于每个节点，我们使用 DFS 遍历所有与其相邻的节点，并将其标记为已访问，直到所有与其相邻的节点都被访问过，这样我们就找到了一个连通分量，答案加一。然后我们继续遍历下一个未访问的节点，直到所有节点都被访问过。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Count connected components in an undirected graph. Start a search at each unseen node and increment once per new component. $O(n+m)$ fits the limits.
>
> Build the adjacency list and DFS: return $0$ if seen, otherwise mark, recurse on neighbors, and return $1$. Summing over all nodes is the count.

First, we construct an adjacency list $g$ based on the given edges, where $g[i]$ represents all neighbor nodes of node $i$.

Then we traverse all nodes. For each node, we use DFS to traverse all its adjacent nodes and mark them as visited until all its adjacent nodes have been visited. In this way, we have found a connected component, and the answer is incremented by one. Then we continue to traverse the next unvisited node until all nodes have been visited.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与边集 edges"]) --> A["构建无向图邻接表 g 与访问数组 vis"]
    A --> B["顺序遍历每个节点 i = 0..n-1"]
    B --> C{"vis[i] 为 false?"}
    C -->|"是"| D["连通分量数 count++, 启动 DFS 标记同块全部节点"]
    C -->|"否"| E["跳过已访问节点"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回连通分量总数 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[323 Number of Connected Components in an Undirected Graph.js](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countComponents = function (n, edges) {
    const g = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        g[a].push(b);
        g[b].push(a);
    }
    const vis = Array(n).fill(false);
    const dfs = i => {
        if (vis[i]) {
            return 0;
        }
        vis[i] = true;
        for (const j of g[i]) {
            dfs(j);
        }
        return 1;
    };
    return g.reduce((acc, _, i) => acc + dfs(i), 0);
};
```

### Go

> 源码：[323 Number of Connected Components in an Undirected Graph.go](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/

func countComponents(n int, edges [][]int) (ans int) {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	vis := make([]bool, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if vis[i] {
			return 0
		}
		vis[i] = true
		for _, j := range g[i] {
			dfs(j)
		}
		return 1
	}
	for i := range g {
		ans += dfs(i)
	}
	return
}
```

### Rust

> 源码：[323 Number of Connected Components in an Undirected Graph.rs](./323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/

struct UnionFind {
    parent: Vec<usize>,
    n: usize,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let parent = (0..n).collect();
        UnionFind { parent, n }
    }
    fn find(&mut self, i: usize) -> usize {
        let j = self.parent[i];
        if i == j {
            i
        } else {
            let k = self.find(j);
            self.parent[i] = k;
            k
        }
    }

    fn union(&mut self, i: usize, j: usize) {
        let i = self.find(i);
        let j = self.find(j);
        if i != j {
            self.parent[i] = j;
            self.n -= 1;
        }
    }
}

impl Solution {
    pub fn count_components(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut uf = UnionFind::new(n);
        for edge in edges {
            let i = edge[0] as usize;
            let j = edge[1] as usize;
            uf.union(i, j);
        }
        uf.n as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #323](https://leetcode.cn/problems/number-of-connected-components-in-an-undirected-graph/description/) · [LeetCode #323](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/)。
