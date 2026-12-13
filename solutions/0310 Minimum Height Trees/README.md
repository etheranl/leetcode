# [310. 最小高度树 (Minimum Height Trees)](https://leetcode.cn/problems/minimum-height-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-height-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-height-trees/description/) | 源码：[JavaScript](./310%20Minimum%20Height%20Trees.js) · [Go](./310%20Minimum%20Height%20Trees.go) · [Rust](./310%20Minimum%20Height%20Trees.rs)

## 题目描述

<p>树是一个无向图，其中任何两个顶点只通过一条路径连接。 换句话说，任何一个没有简单环路的连通图都是一棵树。</p>

<p>给你一棵包含&nbsp;<code>n</code>&nbsp;个节点的树，标记为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code> 。给定数字&nbsp;<code>n</code>&nbsp;和一个有 <code>n - 1</code> 条无向边的 <code>edges</code>&nbsp;列表（每一个边都是一对标签），其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条无向边。</p>

<p>可选择树中任何一个节点作为根。当选择节点 <code>x</code> 作为根节点时，设结果树的高度为 <code>h</code> 。在所有可能的树中，具有最小高度的树（即，<code>min(h)</code>）被称为 <strong>最小高度树</strong> 。</p>

<p>请你找到所有的 <strong>最小高度树</strong> 并按 <strong>任意顺序</strong> 返回它们的根节点标签列表。</p>
树的 <strong>高度</strong> 是指根节点和叶子节点之间最长向下路径上边的数量。

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/e1.jpg" style="height: 213px; width: 800px;" />
<pre>
<strong>输入：</strong>n = 4, edges = [[1,0],[1,2],[1,3]]
<strong>输出：</strong>[1]
<strong>解释：</strong>如图所示，当根是标签为 1 的节点时，树的高度是 1 ，这是唯一的最小高度树。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/e2.jpg" style="height: 321px; width: 800px;" />
<pre>
<strong>输入：</strong>n = 6, edges = [[3,0],[3,1],[3,2],[3,4],[5,4]]
<strong>输出：</strong>[3,4]
</pre>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>所有 <code>(a<sub>i</sub>, b<sub>i</sub>)</code> 互不相同</li>
	<li>给定的输入 <strong>保证</strong> 是一棵树，并且 <strong>不会有重复的边</strong></li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 高度是根到最远叶的距离。若对每个点当根做一次 BFS，总代价为 $O(n^2)$。树的直径中心至多两个，它们恰为最小高度的根。
>
> 叶子度数为 $1$。从全部叶子同时向内剥层，相当于拓扑排序：每剥一层，邻点度数减一，新叶子入队。最后一层剩下的 $1$ 或 $2$ 个结点即中心。单结点特判直接返回。

如果这棵树只有一个节点，那么这个节点就是最小高度树的根节点，直接返回这个节点即可。

如果这棵树有多个节点，那么一定存在叶子节点。叶子节点是只有一个相邻节点的节点。我们可以利用拓扑排序，从外向内剥离叶子节点，当我们到达最后一层的时候，剩下的节点就是最小高度树的根节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> Height is the distance from the root to the farthest leaf. BFS from every node is $O(n^2)$. The center of the tree diameter — one or two nodes — is exactly the set of minimum-height roots.
>
> Leaves have degree $1$. Peel them inward together (a topological peel): each layer decrements neighbors, and new degree-$1$ nodes enqueue. The last remaining layer is the center. A single node is returned as-is.

If the tree only has one node, then this node is the root of the minimum height tree. We can directly return this node.

If the tree has multiple nodes, there must be leaf nodes. A leaf node is a node that only has one adjacent node. We can use topological sorting to peel off the leaf nodes from the outside to the inside. When we reach the last layer, the remaining nodes are the root nodes of the minimum height tree.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与边集 edges"]) --> A{"n 等于 1?"}
    A -->|"是"| Z(["直接返回 [0]"])
    A -->|"否"| B["建邻接表与度数数组, 度为 1 的叶子入队"]
    B --> C{"剩余节点数 大于 2?"}
    C -->|"否"| Z2(["返回队列中剩下的 1 或 2 个中心节点"])
    C -->|"是"| D["剥去当前层全部叶子, 邻点度数减 1"]
    D --> E["度数降为 1 的新叶子入队"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[310 Minimum Height Trees.js](./310%20Minimum%20Height%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-height-trees/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findMinHeightTrees = function (n, edges) {
  if (n === 1) return [0];
  const graph = Array.from({ length: n }, () => []);
  const degree = new Array(n).fill(0);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
    degree[a]++;
    degree[b]++;
  }
  let leaves = [];
  for (let i = 0; i < n; i++) if (degree[i] === 1) leaves.push(i);
  let remaining = n;
  while (remaining > 2) {
    remaining -= leaves.length;
    const next = [];
    for (const leaf of leaves) {
      for (const nb of graph[leaf]) if (--degree[nb] === 1) next.push(nb);
    }
    leaves = next;
  }
  return leaves;
};
```

### Go

> 源码：[310 Minimum Height Trees.go](./310%20Minimum%20Height%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/minimum-height-trees/description/

func findMinHeightTrees(n int, edges [][]int) (ans []int) {
	if n == 1 {
		return []int{0}
	}
	g := make([][]int, n)
	degree := make([]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
		degree[a]++
		degree[b]++
	}
	q := []int{}
	for i, d := range degree {
		if d == 1 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		ans = []int{}
		for i := len(q); i > 0; i-- {
			a := q[0]
			q = q[1:]
			ans = append(ans, a)
			for _, b := range g[a] {
				degree[b]--
				if degree[b] == 1 {
					q = append(q, b)
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[310 Minimum Height Trees.rs](./310%20Minimum%20Height%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-height-trees/description/

use std::mem;

impl Solution {
    pub fn find_min_height_trees(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let mut graph = vec![Vec::with_capacity(1); n as _];
        let mut indegrees = vec![0; n as _];

        for edge in edges {
            let [from, to] = edge.as_slice().try_into().unwrap();

            graph[from as usize].push(to);
            graph[to as usize].push(from);
            indegrees[from as usize] += 1;
            indegrees[to as usize] += 1;
        }

        let mut queue = indegrees
            .iter()
            .enumerate()
            .filter(|&(_, &num)| num < 2)
            .map(|(i, _)| i as _)
            .collect::<Vec<_>>();

        let mut temp = Vec::new();

        loop {
            for &node in &queue {
                for &next in &graph[node as usize] {
                    let indegree = &mut indegrees[next as usize];

                    *indegree -= 1;

                    if *indegree == 1 {
                        temp.push(next);
                    }
                }
            }

            if temp.is_empty() {
                break;
            }

            queue.clear();

            mem::swap(&mut queue, &mut temp);
        }

        queue
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #310](https://leetcode.cn/problems/minimum-height-trees/description/) · [LeetCode #310](https://leetcode.com/problems/minimum-height-trees/description/)。
