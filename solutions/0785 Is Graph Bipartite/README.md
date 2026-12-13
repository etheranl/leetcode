# [785. 判断二分图 (Is Graph Bipartite?)](https://leetcode.cn/problems/is-graph-bipartite/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`图的着色`、`二分图`
>
> [力扣中文题面](https://leetcode.cn/problems/is-graph-bipartite/description/) · [LeetCode 英文题面](https://leetcode.com/problems/is-graph-bipartite/description/) | 源码：[JavaScript](./785%20Is%20Graph%20Bipartite.js) · [Go](./785%20Is%20Graph%20Bipartite.go) · [Rust](./785%20Is%20Graph%20Bipartite.rs)

## 题目描述

存在一个 <strong>无向图</strong> ，图中有 <code>n</code> 个节点。其中每个节点都有一个介于 <code>0</code> 到 <code>n - 1</code> 之间的唯一编号。给你一个二维数组 <code>graph</code> ，其中 <code>graph[u]</code> 是一个节点数组，由节点 <code>u</code> 的邻接节点组成。形式上，对于 <code>graph[u]</code> 中的每个 <code>v</code> ，都存在一条位于节点 <code>u</code> 和节点 <code>v</code> 之间的无向边。该无向图同时具有以下属性：
<ul>
	<li>不存在自环（<code>graph[u]</code> 不包含 <code>u</code>）。</li>
	<li>不存在平行边（<code>graph[u]</code> 不包含重复值）。</li>
	<li>如果 <code>v</code> 在 <code>graph[u]</code> 内，那么 <code>u</code> 也应该在 <code>graph[v]</code> 内（该图是无向图）</li>
	<li>这个图可能不是连通图，也就是说两个节点 <code>u</code> 和 <code>v</code> 之间可能不存在一条连通彼此的路径。</li>
</ul>

<p><strong>二分图</strong> 定义：如果能将一个图的节点集合分割成两个独立的子集 <code>A</code> 和 <code>B</code> ，并使图中的每一条边的两个节点一个来自 <code>A</code> 集合，一个来自 <code>B</code> 集合，就将这个图称为 <strong>二分图</strong> 。</p>

<p>如果图是二分图，返回 <code>true</code><em> </em>；否则，返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/bi2.jpg" style="width: 222px; height: 222px;" />
<pre>
<strong>输入：</strong>graph = [[1,2,3],[0,2],[0,1,3],[0,2]]
<strong>输出：</strong>false
<strong>解释：</strong><code>不能将节点分割成两个独立的子集，</code>以使每条边都连通一个子集中的一个节点与另一个子集中的一个节点。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/bi1.jpg" style="width: 222px; height: 222px;" />
<pre>
<strong>输入：</strong>graph = [[1,3],[0,2],[1,3],[0,2]]
<strong>输出：</strong>true
<strong>解释：</strong><code>可以将节点分成两组: {0, 2} 和 {1, 3} 。</code></pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>graph.length == n</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>0 <= graph[u].length < n</code></li>
	<li><code>0 <= graph[u][i] <= n - 1</code></li>
	<li><code>graph[u]</code> 不会包含 <code>u</code></li>
	<li><code>graph[u]</code> 的所有值 <strong>互不相同</strong></li>
	<li>如果 <code>graph[u]</code> 包含 <code>v</code>，那么 <code>graph[v]</code> 也会包含 <code>u</code></li>
</ul>

## 解题思路（中文）

### 方法一：染色法判定二分图

> **思考**
>
> 判断无向图是否二分。 $n\le 100$，从每个未染色点用两种颜色 DFS，邻点必须异色；若已染色且同色则失败。
>
> 图可能不连通，要对每个连通块都染一遍。

遍历所有节点进行染色，比如初始为白色，DFS 对节点相邻的点染上另外一种颜色。如果要染色某节点时，要染的目标颜色和该节点的已经染过的颜色不同，则说明不能构成二分图。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Coloring Method to Determine Bipartite Graph

> **Thinking**
>
> Decide whether an undirected graph is bipartite. $n\le 100$. DFS from each uncolored vertex with two colors; a neighbor already colored the same fails.
>
> The graph may be disconnected, so every component is colored.

Traverse all nodes for coloring. For example, initially color them white, and use DFS to color the adjacent nodes with another color. If the target color to be colored is different from the color that the node has already been colored, it means that it cannot form a bipartite graph.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向图邻接表 graph"]) --> A["初始化颜色数组 color 为 0"]
    A --> B["遍历未染色节点 i 作为起点染颜色 1"]
    B --> C["DFS 枚举当前点 u 的所有邻接点 v"]
    C --> D{"color[v] 与 color[u] 相同?"}
    D -->|"是"| Z1(["染色冲突，返回 false"])
    D -->|"否"| E["未染色邻点染为 -color[u] 并继续 DFS"]
    E --> F{"所有连通分量均无冲突?"}
    F -->|"否"| B
    F -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[785 Is Graph Bipartite.js](./785%20Is%20Graph%20Bipartite.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/is-graph-bipartite/description/
 */

/**
 * @param {number[][]} graph
 * @return {boolean}
 */
function isBipartite(graph) {
    const n = graph.length;
    const color = Array(n).fill(0);
    const dfs = (a, c)=>{
        color[a] = c;
        for (const b of graph[a]){
            if (color[b] === c || color[b] === 0 && !dfs(b, -c)) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < n; i++){
        if (color[i] === 0 && !dfs(i, 1)) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[785 Is Graph Bipartite.go](./785%20Is%20Graph%20Bipartite.go)

```go
// @desc see:https://leetcode.com/problems/is-graph-bipartite/description/

func isBipartite(graph [][]int) bool {
	n := len(graph)
	color := make([]int, n)
	var dfs func(int, int) bool
	dfs = func(a, c int) bool {
		color[a] = c
		for _, b := range graph[a] {
			if color[b] == c || (color[b] == 0 && !dfs(b, -c)) {
				return false
			}
		}
		return true
	}
	for i := range graph {
		if color[i] == 0 && !dfs(i, 1) {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[785 Is Graph Bipartite.rs](./785%20Is%20Graph%20Bipartite.rs)

```rust
// @desc see:https://leetcode.com/problems/is-graph-bipartite/description/

impl Solution {
    pub fn is_bipartite(graph: Vec<Vec<i32>>) -> bool {
        let n = graph.len();
        let mut color = vec![0; n];

        fn dfs(a: usize, c: i32, graph: &Vec<Vec<i32>>, color: &mut Vec<i32>) -> bool {
            color[a] = c;
            for &b in &graph[a] {
                if color[b as usize] == c
                    || (color[b as usize] == 0 && !dfs(b as usize, -c, graph, color))
                {
                    return false;
                }
            }
            true
        }

        for i in 0..n {
            if color[i] == 0 && !dfs(i, 1, &graph, &mut color) {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #785](https://leetcode.cn/problems/is-graph-bipartite/description/) · [LeetCode #785](https://leetcode.com/problems/is-graph-bipartite/description/)。
