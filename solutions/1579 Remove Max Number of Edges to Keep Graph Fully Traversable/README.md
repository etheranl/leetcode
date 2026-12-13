# [1579. 保证图可完全遍历 (Remove Max Number of Edges to Keep Graph Fully Traversable)](https://leetcode.cn/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/) | 源码：[JavaScript](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.js) · [Go](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.go) · [Rust](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.rs)

## 题目描述

<p>Alice 和 Bob 共有一个无向图，其中包含 n 个节点和 3&nbsp; 种类型的边：</p>

<ul>
	<li>类型 1：只能由 Alice 遍历。</li>
	<li>类型 2：只能由 Bob 遍历。</li>
	<li>类型 3：Alice 和 Bob 都可以遍历。</li>
</ul>

<p>给你一个数组 <code>edges</code> ，其中 <code>edges[i] = [type<sub>i</sub>, u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在类型为 <code>type<sub>i</sub></code> 的双向边。请你在保证图仍能够被 Alice和 Bob 完全遍历的前提下，找出可以删除的最大边数。如果从任何节点开始，Alice 和 Bob 都可以到达所有其他节点，则认为图是可以完全遍历的。</p>

<p>返回可以删除的最大边数，如果 Alice 和 Bob 无法完全遍历图，则返回 -1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/5510ex1.png" style="height: 191px; width: 179px;"></strong></p>

<pre><strong>输入：</strong>n = 4, edges = [[3,1,2],[3,2,3],[1,1,3],[1,2,4],[1,1,2],[2,3,4]]
<strong>输出：</strong>2
<strong>解释：</strong>如果删除<strong> </strong>[1,1,2] 和 [1,1,3] 这两条边，Alice 和 Bob 仍然可以完全遍历这个图。再删除任何其他的边都无法保证图可以完全遍历。所以可以删除的最大边数是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/5510ex2.png" style="height: 190px; width: 178px;"></strong></p>

<pre><strong>输入：</strong>n = 4, edges = [[3,1,2],[3,2,3],[1,1,4],[2,1,4]]
<strong>输出：</strong>0
<strong>解释：</strong>注意，删除任何一条边都会使 Alice 和 Bob 无法完全遍历这个图。
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/5510ex3.png" style="height: 190px; width: 178px;"></strong></p>

<pre><strong>输入：</strong>n = 4, edges = [[3,2,3],[1,1,2],[2,3,4]]
<strong>输出：</strong>-1
<strong>解释：</strong>在当前图中，Alice 无法从其他节点到达节点 4 。类似地，Bob 也不能达到节点 1 。因此，图无法完全遍历。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= edges.length &lt;= min(10^5, 3 * n * (n-1) / 2)</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>1 &lt;= edges[i][0] &lt;= 3</code></li>
	<li><code>1 &lt;= edges[i][1] &lt; edges[i][2] &lt;= n</code></li>
	<li>所有元组 <code>(type<sub>i</sub>, u<sub>i</sub>, v<sub>i</sub>)</code> 互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 并查集

> **思考**
>
> 删除尽量多的边，使 Alice 与 Bob 仍都能走遍全图。 $n$ 与边数达 $10^5$，不能枚举子集。公共边两人都能用，应优先保留；独占边只在各自图上补连通。
>
> 两个并查集分别维护两人的连通性。先加类型 $3$：若两端已连通则这条公共边可删。再分别加类型 $1$、 $2$，同样把成环的边计入删除数。最后两人的连通块数都为 $1$ 才有解。

题目要求我们删除最多数目的边，使得 Alice 和 Bob 都可以遍历整个图。也即是说，我们需要保留尽可能少的边，并且要求这些边能够使得 Alice 和 Bob 都可以遍历整个图。

我们可以用两个并查集 $\textit{ufa}$ 和 $\textit{ufb}$ 分别维护 Alice 和 Bob 的遍历情况。

接下来，我们优先遍历公共边，即 $\textit{type}=3$ 的边。对于每一条公共边的两个端点 $u$ 和 $v$，如果这两个点已经在同一个连通分量中，那么我们就可以删去这条边，因此答案加一；否则我们就将这两个点合并，即执行 $\textit{ufa}.\textit{union}(u, v)$ 和 $\textit{ufb}.\textit{union}(u, v)$。

然后，我们再遍历 Alice 独有的边，即 $\textit{type}=1$ 的边。对于每一条 Alice 独有的边的两个端点 $u$ 和 $v$，如果这两个点已经在同一个连通分量中，那么我们就可以删去这条边，答案加一；否则我们就将这两个点合并，即执行 $\textit{ufa}.\textit{union}(u, v)$。同理，对于 Bob 独有的边，我们也可以执行相同的操作。

最后，如果 Alice 和 Bob 都可以遍历整个图，那么答案就是我们删除的边数；否则答案就是 $-1$。

时间复杂度 $O(m \alpha(n))$，空间复杂度 $O(n)$。其中 $m$ 是边数，而 $\alpha(n)$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Delete as many edges as possible while both Alice and Bob can still traverse the graph. $n$ and the edge count reach $10^5$. Type-$3$ edges serve both and should be kept first; exclusive edges only patch each person's graph.
>
> Two disjoint-set forests track the two reachability relations. Add type $3$ first and discard a shared edge that would close a cycle. Then add types $1$ and $2$ the same way. A solution exists only when both forests have a single component.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与带类型边集 edges"]) --> A["分别初始化 Alice 与 Bob 的并查集"]
    A --> B["优先遍历类型 3 公共边，两端已连通则计为可删边"]
    B --> C["分别遍历类型 1 与类型 2 独占边，成环边计为可删边"]
    C --> D{"两人连通分量数均等于 1?"}
    D -->|"是"| E(["返回最多可删除边数"])
    D -->|"否"| F(["图无法完全遍历，返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1579 Remove Max Number of Edges to Keep Graph Fully Traversable.js](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxNumEdgesToRemove = function(n, edges) {
  const alice = new UnionFind(n + 1);
  const bob = new UnionFind(n + 1);
  let removableEdges = 0;

  for (const [type, u, v] of edges) {
    if (type === 3) {
      const usedAlice = alice.union(u, v);
      const usedBob = bob.union(u, v);
      if (!usedAlice && !usedBob) {
        removableEdges++;
      }
    }
  }

  for (const [type, u, v] of edges) {
    if (type === 1) {
      if (!alice.union(u, v)) {
        removableEdges++;
      }
    } else if (type === 2) {
      if (!bob.union(u, v)) {
        removableEdges++;
      }
    }
  }

  return alice.components === 2 && bob.components === 2 ? removableEdges : -1;
};

class UnionFind {
  constructor(size) {
    this.parent = Array(size).fill().map((_, i) => i);
    this.rank = Array(size).fill(0);
    this.components = size;
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);
    if (rootX === rootY) return false;
    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    this.components--;
    return true;
  }
}
```

### Go

> 源码：[1579 Remove Max Number of Edges to Keep Graph Fully Traversable.go](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.go)

```go
// @desc see:https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/

type unionFind struct {
	p, size []int
	cnt     int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size, n}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a-1), uf.find(b-1)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	uf.cnt--
	return true
}

func maxNumEdgesToRemove(n int, edges [][]int) (ans int) {
	ufa := newUnionFind(n)
	ufb := newUnionFind(n)
	for _, e := range edges {
		t, u, v := e[0], e[1], e[2]
		if t == 3 {
			if ufa.union(u, v) {
				ufb.union(u, v)
			} else {
				ans++
			}
		}
	}
	for _, e := range edges {
		t, u, v := e[0], e[1], e[2]
		if t == 1 && !ufa.union(u, v) {
			ans++
		}
		if t == 2 && !ufb.union(u, v) {
			ans++
		}
	}
	if ufa.cnt == 1 && ufb.cnt == 1 {
		return
	}
	return -1
}
```

### Rust

> 源码：[1579 Remove Max Number of Edges to Keep Graph Fully Traversable.rs](./1579%20Remove%20Max%20Number%20of%20Edges%20to%20Keep%20Graph%20Fully%20Traversable.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/

use std::cmp::Ordering;

impl Solution {
    fn find_root(union_find: &mut [(u32, u32)], node: u32) -> u32 {
        let parent = union_find[node as usize].0;

        if parent == u32::MAX {
            node
        } else {
            let root = Self::find_root(union_find, parent);

            union_find[node as usize].0 = root;

            root
        }
    }

    fn union(union_find: &mut [(u32, u32)], left: u32, right: u32) -> bool {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if left_root == right_root {
            false
        } else {
            match union_find[left_root as usize].1.cmp(&union_find[right_root as usize].1) {
                Ordering::Less => union_find[left_root as usize].0 = right_root,
                Ordering::Equal => {
                    union_find[left_root as usize].1 += 1;
                    union_find[right_root as usize].0 = left_root;
                }
                Ordering::Greater => union_find[right_root as usize].0 = left_root,
            }

            true
        }
    }

    pub fn max_num_edges_to_remove(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let total_edges = edges.len();
        let mut alice_edges = Vec::new();
        let mut bob_edges = Vec::new();
        let mut shared_edges = Vec::new();

        for edge in edges {
            let [edge_type, from, to] = edge.as_slice().try_into().ok().unwrap();

            let container = match edge_type {
                1 => &mut alice_edges,
                2 => &mut bob_edges,
                _ => &mut shared_edges,
            };

            container.push((from.cast_unsigned() - 1, to.cast_unsigned() - 1));
        }

        // Shared edges.

        let mut shared_edge_count = 0;

        let mut alice_union_find = vec![(u32::MAX, 0); n].into_boxed_slice();

        for edge in shared_edges {
            shared_edge_count += usize::from(Self::union(&mut alice_union_find, edge.0, edge.1));
        }

        let bob_union_find = alice_union_find.clone();

        // Individual edges.

        let mut individual_edge_count = 0;

        for (edges, mut union_find) in [(alice_edges, alice_union_find), (bob_edges, bob_union_find)] {
            let mut edge_count = 0;

            for edge in edges {
                edge_count += usize::from(Self::union(&mut union_find, edge.0, edge.1));
            }

            if shared_edge_count + edge_count < n - 1 {
                return -1;
            }

            individual_edge_count += edge_count;
        }

        (total_edges - (shared_edge_count + individual_edge_count)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1579](https://leetcode.cn/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/) · [LeetCode #1579](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/)。
