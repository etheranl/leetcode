# [684. 冗余连接 (Redundant Connection)](https://leetcode.cn/problems/redundant-connection/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/redundant-connection/description/) · [LeetCode 英文题面](https://leetcode.com/problems/redundant-connection/description/) | 源码：[JavaScript](./684%20Redundant%20Connection.js) · [Go](./684%20Redundant%20Connection.go) · [Rust](./684%20Redundant%20Connection.rs)

## 题目描述

<p>树可以看成是一个连通且 <strong>无环&nbsp;</strong>的&nbsp;<strong>无向&nbsp;</strong>图。</p>

<p>给定一个图，该图从一棵&nbsp;<code>n</code> 个节点 (节点值&nbsp;<code>1～n</code>) 的树中添加一条边后获得。添加的边的两个不同顶点编号在 <code>1</code> 到 <code>n</code>&nbsp;中间，且这条附加的边不属于树中已存在的边。图的信息记录于长度为 <code>n</code> 的二维数组 <code>edges</code>&nbsp;，<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示图中在 <code>ai</code> 和 <code>bi</code> 之间存在一条边。</p>

<p>请找出一条可以删去的边，删除后可使得剩余部分是一个有着 <code>n</code> 个节点的树。如果有多个答案，则返回数组&nbsp;<code>edges</code>&nbsp;中最后出现的那个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1626676174-hOEVUL-image.png" style="width: 152px; " /></p>

<pre>
<strong>输入:</strong> edges = [[1,2], [1,3], [2,3]]
<strong>输出:</strong> [2,3]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1626676179-kGxcmu-image.png" style="width: 250px; " /></p>

<pre>
<strong>输入:</strong> edges = [[1,2], [2,3], [3,4], [1,4], [1,5]]
<strong>输出:</strong> [1,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>3 &lt;= n &lt;= 1000</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= ai&nbsp;&lt; bi&nbsp;&lt;= edges.length</code></li>
	<li><code>ai != bi</code></li>
	<li><code>edges</code> 中无重复元素</li>
	<li>给定的图是连通的&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 无向图由树加一条边而成，要删掉使图重新成树的那条（输入中最后出现的）。DFS 找环再比边序偏繁。
>
> 按输入顺序并查集连边：两端已连通则这条边在环上，即为答案；否则合并。第一次冲突就是最后那条多余边。

根据题意，我们需要找到一条可以删去的边，删除后剩余部分是一个有着 $n$ 个节点的树。我们可以遍历每一条边，判断这条边是否在同一个连通分量中。如果在同一个连通分量中，则说明这条边是多余的，可以删除，直接返回这条边即可。否则，我们将这条边所连接的两个节点合并到同一个连通分量中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为边的数量。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> An undirected tree plus one extra edge; delete the last extra edge in the input. Finding the cycle and ranking edges is heavier than needed.
>
> Union-Find the edges in order. The first pair already in one component is the redundant edge.

According to the problem description, we need to find an edge that can be removed so that the remaining part is a tree with $n$ nodes. We can traverse each edge and determine whether the two nodes of this edge are in the same connected component. If they are in the same connected component, it means this edge is redundant and can be removed, so we directly return this edge. Otherwise, we merge the two nodes connected by this edge into the same connected component.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向边列表 edges"]) --> A["初始化并查集 parent[i] = i"]
    A --> B{"按顺序遍历边 [u, v]?"}
    B -->|"是"| C["查找两端点根节点 pu = find(u), pv = find(v)"]
    C --> D{"pu == pv?"}
    D -->|"是"| Z(["形成环，直接返回冗余边 [u, v]"])
    D -->|"否"| E["合并集合 parent[pu] = pv"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[684 Redundant Connection.js](./684%20Redundant%20Connection.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/redundant-connection/description/
 */

/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
    const n = edges.length;
    const p = Array.from({ length: n }, (_, i) => i);
    const find = x => {
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for (let i = 0; ; ++i) {
        const pa = find(edges[i][0] - 1);
        const pb = find(edges[i][1] - 1);
        if (pa === pb) {
            return edges[i];
        }
        p[pa] = pb;
    }
};
```

### Go

> 源码：[684 Redundant Connection.go](./684%20Redundant%20Connection.go)

```go
// @desc see:https://leetcode.com/problems/redundant-connection/description/

func findRedundantConnection(edges [][]int) []int {
	n := len(edges)
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for i := 0; ; i++ {
		pa, pb := find(edges[i][0]-1), find(edges[i][1]-1)
		if pa == pb {
			return edges[i]
		}
		p[pa] = pb
	}
}
```

### Rust

> 源码：[684 Redundant Connection.rs](./684%20Redundant%20Connection.rs)

```rust
// @desc see:https://leetcode.com/problems/redundant-connection/description/

use std::cmp::Ordering;

impl Solution {
    fn get_root(nodes: &mut [(i32, u32)], node: i32) -> (i32, u32) {
        let index = (node - 1) as usize;
        let (parent, rank) = nodes[index];

        if parent == 0 {
            (node, rank)
        } else {
            let (root, root_rank) = Self::get_root(nodes, parent);

            nodes[index].0 = root;

            (root, root_rank)
        }
    }

    fn union(nodes: &mut [(i32, u32)], left_root: i32, left_rank: u32, right_root: i32, right_rank: u32) {
        match left_rank.cmp(&right_rank) {
            Ordering::Less => nodes[(left_root - 1) as usize].0 = right_root,
            Ordering::Equal => {
                nodes[(left_root - 1) as usize].0 = right_root;
                nodes[(right_root - 1) as usize].1 += 1;
            }
            Ordering::Greater => nodes[(right_root - 1) as usize].0 = left_root,
        }
    }

    pub fn find_redundant_connection(edges: Vec<Vec<i32>>) -> Vec<i32> {
        let mut edges = edges.into_iter();
        let mut nodes = vec![(0, 0); edges.len()];

        loop {
            let edge = edges.next().unwrap();
            let [a, b] = edge.as_slice().try_into().unwrap();
            let (left_root, left_rank) = Self::get_root(&mut nodes, a);
            let (right_root, right_rank) = Self::get_root(&mut nodes, b);

            if left_root == right_root {
                return edge;
            }

            Self::union(&mut nodes, left_root, left_rank, right_root, right_rank);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #684](https://leetcode.cn/problems/redundant-connection/description/) · [LeetCode #684](https://leetcode.com/problems/redundant-connection/description/)。
