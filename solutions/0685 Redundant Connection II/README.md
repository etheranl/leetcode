# [685. 冗余连接 II (Redundant Connection II)](https://leetcode.cn/problems/redundant-connection-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/redundant-connection-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/redundant-connection-ii/description/) | 源码：[JavaScript](./685%20Redundant%20Connection%20II.js) · [Go](./685%20Redundant%20Connection%20II.go) · [Rust](./685%20Redundant%20Connection%20II.rs)

## 题目描述

<p>在本问题中，有根树指满足以下条件的 <strong>有向</strong> 图。该树只有一个根节点，所有其他节点都是该根节点的后继。该树除了根节点之外的每一个节点都有且只有一个父节点，而根节点没有父节点。</p>

<p>输入一个有向图，该图由一个有着 <code>n</code> 个节点（节点值不重复，从 <code>1</code> 到 <code>n</code>）的树及一条附加的有向边构成。附加的边包含在 <code>1</code> 到 <code>n</code> 中的两个不同顶点间，这条附加的边不属于树中已存在的边。</p>

<p>结果图是一个以边组成的二维数组&nbsp;<code>edges</code> 。 每个元素是一对 <code>[u<sub>i</sub>, v<sub>i</sub>]</code>，用以表示 <strong>有向 </strong>图中连接顶点 <code>u<sub>i</sub></code> 和顶点 <code>v<sub>i</sub></code> 的边，其中 <code>u<sub>i</sub></code> 是 <code>v<sub>i</sub></code> 的一个父节点。</p>

<p>返回一条能删除的边，使得剩下的图是有 <code>n</code> 个节点的有根树。若有多个答案，返回最后出现在给定二维数组的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/graph1.jpg" style="width: 222px; height: 222px;" />
<pre>
<strong>输入：</strong>edges = [[1,2],[1,3],[2,3]]
<strong>输出：</strong>[2,3]
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/graph2.jpg" style="width: 222px; height: 382px;" />
<pre>
<strong>输入：</strong>edges = [[1,2],[2,3],[3,4],[4,1],[1,5]]
<strong>输出：</strong>[4,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>3 &lt;= n &lt;= 1000</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 有向树多一条边后，可能出现入度为 $2$ 的点，或指向根形成环，或二者兼有。无向并查集不能直接处理双入边。
>
> 先找入度为 $2$ 的两条边。若存在，尝试丢掉较后的那条再并查：仍成环则应删较早的。若没有双入边，则按无向情形删掉成环的那条。

根据题目描述，对于一棵有根树，根节点的入度为 $0$，其余节点的入度为 $1$。在向树中添加一条边之后，可能会出现以下三种情况：

1. 添加的边指向了非根节点，该节点的入度变为 $2$，此时图中不存在有向环；

    ```plaintext
       1
      / \
     v   v
     2-->3
    ```

1. 添加的边指向了非根节点，该节点的入度变为 $2$，此时图中存在有向环；

    ```plaintext
       1
       |
       v
       2 <--> 3
    ```

1. 添加的边指向了根节点，根节点的入度变为 $1$，此时图中存在有向环，但不存在入度为 $2$ 的节点。

    ```plaintext
        1
        /^
       v  \
       2-->3
    ```

因此，我们首先计算每个节点的入度，如果存在入度为 $2$ 的节点，我们定位到该节点对应的两条边，分别记为 $\textit{dup}[0]$ 和 $\textit{dup}[1]$。如果在删除 $\textit{dup}[1]$ 之后，剩余的边无法形成树，则说明 $\textit{dup}[0]$ 是需要删除的边；否则 $\textit{dup}[1]$ 是需要删除的边。

如果不存在入度为 $2$ 的节点，我们遍历数组 $\textit{edges}$，对于每条边 $(u, v)$，我们使用并查集维护节点之间的连通性。如果 $u$ 和 $v$ 已经连通，说明图中存在有向环，此时当前边即为需要删除的边。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为边的数量。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> A rooted tree plus one directed edge may create a node of in-degree $2$, a cycle into the root, or both. Undirected union-find alone misses the double-parent case.
>
> Collect the two edges into an in-degree-$2$ node. Skip the later one and union-find: a cycle means the earlier edge must go. With no double parent, delete the first edge that closes a cycle.

According to the problem description, for a rooted tree, the in-degree of the root node is $0$, and the in-degree of other nodes is $1$. After adding an edge to the tree, there can be the following three scenarios:

1. The added edge points to a non-root node, and the in-degree of that node becomes $2$. In this case, there is no directed cycle in the graph:

    ```plaintext
       1
      / \
     v   v
     2-->3
    ```

2. The added edge points to a non-root node, and the in-degree of that node becomes $2$. In this case, there is a directed cycle in the graph:

    ```plaintext
       1
       |
       v
       2 <--> 3
    ```

3. The added edge points to the root node, and the in-degree of the root node becomes $1$. In this case, there is a directed cycle in the graph, but there are no nodes with an in-degree of $2$.

    ```plaintext
        1
        /^
       v  \
       2-->3
    ```

Therefore, we first calculate the in-degree of each node. If there exists a node with an in-degree of $2$, we identify the two edges corresponding to that node, denoted as $\textit{dup}[0]$ and $\textit{dup}[1]$. If deleting $\textit{dup}[1]$ results in the remaining edges not forming a tree, then $\textit{dup}[0]$ is the edge that needs to be deleted; otherwise, $\textit{dup}[1]$ is the edge that needs to be deleted.

If there are no nodes with an in-degree of $2$, we traverse the array $\textit{edges}$. For each edge $(u, v)$, we use the union-find data structure to maintain connectivity between nodes. If $u$ and $v$ are already connected, it indicates that there is a directed cycle in the graph, and the current edge is the one that needs to be deleted.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向边列表 edges"]) --> A["统计各节点入度，收集入度为 2 的两条冲突边"]
    A --> B{"存在入度为 2 的节点?"}
    B -->|"否"| C(["按输入顺序并查集连边，返回首次成环的边"])
    B -->|"是"| D["尝试忽略较后那条冲突边，对余下边做并查集判环"]
    D --> E{"其余边仍出现环?"}
    E -->|"是"| F(["返回较早的那条冲突边"])
    E -->|"否"| G(["返回较后的那条冲突边"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[685 Redundant Connection II.js](./685%20Redundant%20Connection%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/redundant-connection-ii/description/
 */

/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantDirectedConnection = function (edges) {
    const n = edges.length;
    const ind = Array(n).fill(0);
    for (const [_, v] of edges) {
        ++ind[v - 1];
    }
    const dup = [];
    for (let i = 0; i < n; ++i) {
        if (ind[edges[i][1] - 1] === 2) {
            dup.push(i);
        }
    }
    const p = Array.from({ length: n }, (_, i) => i);
    const find = x => {
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    if (dup.length) {
        for (let i = 0; i < n; ++i) {
            if (i === dup[1]) {
                continue;
            }
            const [pu, pv] = [find(edges[i][0] - 1), find(edges[i][1] - 1)];
            if (pu === pv) {
                return edges[dup[0]];
            }
            p[pu] = pv;
        }
        return edges[dup[1]];
    }
    for (let i = 0; ; ++i) {
        const [pu, pv] = [find(edges[i][0] - 1), find(edges[i][1] - 1)];
        if (pu === pv) {
            return edges[i];
        }
        p[pu] = pv;
    }
};
```

### Go

> 源码：[685 Redundant Connection II.go](./685%20Redundant%20Connection%20II.go)

```go
// @desc see:https://leetcode.com/problems/redundant-connection-ii/description/

func findRedundantDirectedConnection(edges [][]int) []int {
	n := len(edges)
	ind := make([]int, n)
	for _, e := range edges {
		ind[e[1]-1]++
	}
	dup := []int{}
	for i, e := range edges {
		if ind[e[1]-1] == 2 {
			dup = append(dup, i)
		}
	}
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
	if len(dup) > 0 {
		for i, e := range edges {
			if i == dup[1] {
				continue
			}
			pu, pv := find(e[0]-1), find(e[1]-1)
			if pu == pv {
				return edges[dup[0]]
			}
			p[pu] = pv
		}
		return edges[dup[1]]
	}
	for _, e := range edges {
		pu, pv := find(e[0]-1), find(e[1]-1)
		if pu == pv {
			return e
		}
		p[pu] = pv
	}
	return nil
}
```

### Rust

> 源码：[685 Redundant Connection II.rs](./685%20Redundant%20Connection%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/redundant-connection-ii/description/

impl Solution {
    fn get_root(roots: &mut [i32], node: i32) -> i32 {
        let index = (node - 1) as usize;
        let parent = roots[index];

        if parent == 0 {
            node
        } else {
            let root = Self::get_root(roots, parent);

            roots[index] = root;

            root
        }
    }

    pub fn find_redundant_directed_connection(edges: Vec<Vec<i32>>) -> Vec<i32> {
        let mut roots = vec![0; edges.len()];
        let mut parents = vec![0; edges.len()];
        let mut first = [0, 0];
        let mut second = [0, 0];
        let mut last = [0, 0];

        for edge in edges {
            let [from, to] = edge.as_slice().try_into().unwrap();
            let parent = &mut parents[(to - 1) as usize];

            if *parent == 0 {
                *parent = from;

                let root = Self::get_root(&mut roots, from);

                if root == to {
                    last = [from, to];
                } else {
                    roots[(to - 1) as usize] = from;
                }
            } else {
                first = [*parent, to];
                second = [from, to];
            }
        }

        if first == [0, 0] {
            last.to_vec()
        } else if last == [0, 0] {
            second.to_vec()
        } else {
            first.to_vec()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #685](https://leetcode.cn/problems/redundant-connection-ii/description/) · [LeetCode #685](https://leetcode.com/problems/redundant-connection-ii/description/)。
