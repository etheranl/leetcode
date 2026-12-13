# [261. 以图判树 (Graph Valid Tree) 🔒](https://leetcode.cn/problems/graph-valid-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/graph-valid-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/graph-valid-tree/description/) | 源码：[JavaScript](./261%20Graph%20Valid%20Tree.js) · [Go](./261%20Graph%20Valid%20Tree.go) · [Rust](./261%20Graph%20Valid%20Tree.rs)

## 题目描述

<p>给定编号从 <code>0</code> 到 <code>n - 1</code>&nbsp;的&nbsp;<code>n</code> 个结点。给定一个整数&nbsp;<code>n</code>&nbsp;和一个&nbsp;<code>edges</code>&nbsp;列表，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示图中节点&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间存在一条无向边。</p>

<p>如果这些边能够形成一个合法有效的树结构，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/tree1-graph.jpg" /></p>

<pre>
<strong>输入:</strong> <code>n = 5</code>, edges<code> = [[0,1],[0,2],[0,3],[1,4]]</code>
<strong>输出:</strong> true</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/tree2-graph.jpg" /></p>

<pre>
<strong>输入:</strong> <code>n = 5, </code>edges<code> = [[0,1],[1,2],[2,3],[1,3],[1,4]]</code>
<strong>输出:</strong> false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2000</code></li>
	<li><code>0 &lt;= edges.length &lt;= 5000</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>&nbsp;&lt; n</code></li>
	<li><code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code></li>
	<li>不存在自循环或重复的边</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 无向图是树当且仅当连通且无环，边数必为 $n-1$。并查集在加边时若两端已同属一个集合则成环。
>
> 每合并一次连通分量减一，全部边处理完后分量应为 $1$。

判断是否是树，需要满足以下两个条件：

1. 边的数量等于节点数减一；
2. 不存在环。

我们可以使用并查集来判断是否存在环。遍历边，如果两个节点已经在同一个集合中，说明存在环。否则，我们将两个节点合并到同一个集合中。然后将连通分量的数量减一，最后判断连通分量的数量是否为 $1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是节点数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> An undirected graph is a tree iff it is connected and acyclic, so it has exactly $n-1$ edges. Union-find reports a cycle when an edge joins two nodes already in the same set.
>
> Each successful union decreases the component count; it must be $1$ at the end.

To determine whether it is a tree, the following two conditions must be met:

1. The number of edges is equal to the number of nodes minus one;
2. There is no cycle.

We can use a union-find set to determine whether there is a cycle. We traverse the edges, if two nodes are already in the same set, it means there is a cycle. Otherwise, we merge the two nodes into the same set. Then we decrease the number of connected components by one, and finally check whether the number of connected components is $1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与边列表 edges"]) --> A{"边数等于 n - 1 ?"}
    A -->|"否"| F(["直接返回 false"])
    A -->|"是"| B["初始化并查集与连通分量数 cnt = n"]
    B --> C["遍历每条边 (a, b) 查找各自集合代表 pa, pb"]
    C --> D{"pa 等于 pb ?"}
    D -->|"是"| F
    D -->|"否"| E["合并两集合并令 cnt 减 1"]
    E --> C
    E --> Z(["遍历完判断 cnt == 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[261 Graph Valid Tree.js](./261%20Graph%20Valid%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/graph-valid-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var validTree = function (n, edges) {
    const p = Array.from({ length: n }, (_, i) => i);
    const find = x => {
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for (const [a, b] of edges) {
        const pa = find(a);
        const pb = find(b);
        if (pa === pb) {
            return false;
        }
        p[pa] = pb;
        --n;
    }
    return n === 1;
};
```

### Go

> 源码：[261 Graph Valid Tree.go](./261%20Graph%20Valid%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/graph-valid-tree/description/

func validTree(n int, edges [][]int) bool {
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
	for _, e := range edges {
		pa, pb := find(e[0]), find(e[1])
		if pa == pb {
			return false
		}
		p[pa] = pb
		n--
	}
	return n == 1
}
```

### Rust

> 源码：[261 Graph Valid Tree.rs](./261%20Graph%20Valid%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/graph-valid-tree/description/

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

    fn union(&mut self, i: usize, j: usize) -> bool {
        let i = self.find(i);
        let j = self.find(j);
        if i != j {
            self.parent[i] = j;
            self.n -= 1;
            true
        } else {
            false
        }
    }
}

impl Solution {
    pub fn valid_tree(n: i32, edges: Vec<Vec<i32>>) -> bool {
        let n = n as usize;
        let mut uf = UnionFind::new(n);
        for edge in edges {
            let i = edge[0] as usize;
            let j = edge[1] as usize;
            if !uf.union(i, j) {
                return false;
            }
        }
        uf.n == 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #261](https://leetcode.cn/problems/graph-valid-tree/description/) · [LeetCode #261](https://leetcode.com/problems/graph-valid-tree/description/)。
