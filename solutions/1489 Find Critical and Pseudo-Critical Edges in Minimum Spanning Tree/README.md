# [1489. 找到最小生成树里的关键边和伪关键边 (Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree)](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`Kruskal 算法`、`最小生成树`、`Prim 算法`、`排序`、`强连通分量`、`Boruvka 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/) | 源码：[JavaScript](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.js) · [Go](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.go) · [Rust](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个点的带权无向连通图，节点编号为 <code>0</code>&nbsp;到 <code>n-1</code>&nbsp;，同时还有一个数组 <code>edges</code>&nbsp;，其中 <code>edges[i] = [from</code><code><sub>i</sub>, to<sub>i</sub>, weight<sub>i</sub>]</code>&nbsp;表示在&nbsp;<code>from<sub>i</sub></code>&nbsp;和&nbsp;<code>to<sub>i</sub></code>&nbsp;节点之间有一条带权无向边。最小生成树&nbsp;(MST) 是给定图中边的一个子集，它连接了所有节点且没有环，而且这些边的权值和最小。</p>

<p>请你找到给定图中最小生成树的所有关键边和伪关键边。如果从图中删去某条边，会导致最小生成树的权值和增加，那么我们就说它是一条关键边。伪关键边则是可能会出现在某些最小生成树中但不会出现在所有最小生成树中的边。</p>

<p>请注意，你可以分别以任意顺序返回关键边的下标和伪关键边的下标。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="height: 262px; width: 259px;"></p>

<pre><strong>输入：</strong>n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]
<strong>输出：</strong>[[0,1],[2,3,4,5]]
<strong>解释：</strong>上图描述了给定图。
下图是所有的最小生成树。
<img alt="" src="./images/msts.png" style="height: 553px; width: 540px;">
注意到第 0 条边和第 1 条边出现在了所有最小生成树中，所以它们是关键边，我们将这两个下标作为输出的第一个列表。
边 2，3，4 和 5 是所有 MST 的剩余边，所以它们是伪关键边。我们将它们作为输出的第二个列表。
</pre>

<p><strong>示例 2 ：</strong></p>

<p><img alt="" src="./images/ex2.png" style="height: 253px; width: 247px;"></p>

<pre><strong>输入：</strong>n = 4, edges = [[0,1,1],[1,2,1],[2,3,1],[0,3,1]]
<strong>输出：</strong>[[],[0,1,2,3]]
<strong>解释：</strong>可以观察到 4 条边都有相同的权值，任选它们中的 3 条可以形成一棵 MST 。所以 4 条边都是伪关键边。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= edges.length &lt;= min(200, n * (n - 1) / 2)</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= from<sub>i</sub> &lt; to<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= weight<sub>i</sub>&nbsp;&lt;= 1000</code></li>
	<li>所有 <code>(from<sub>i</sub>, to<sub>i</sub>)</code>&nbsp;数对都是互不相同的。</li>
</ul>

## 解题思路（中文）

### 方法一：Kruskal 算法

> **思考**
>
> $n\le 100$、边至多 $200$，可多次求 MST。先 Kruskal 得到最小生成树权值 $v$。
>
> 一条边是关键边，当且仅当删去后无法连通或权值大于 $v$；否则若强制加入后仍能得到权值 $v$，则为伪关键边。对每条边各做一次带删除与带强制加入的 Kruskal。

先利用 Kruskal 算法，得出最小生成树的权值 v。然后依次枚举每条边，按上面的方法，判断是否是关键边；如果不是关键边，再判断是否是伪关键边。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 100$ and at most $200$ edges, so we can run MST many times. Kruskal first yields the MST weight $v$.
>
> An edge is critical iff deleting it disconnects the graph or raises the weight above $v$. Otherwise it is pseudo-critical iff forcing it in still achieves $v$. Test both for every edge.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 edges"]) --> A["边按权重升序，Kruskal 求最小生成树权 minW"]
    A --> B["枚举每条边 e：删去 e 后重求 MST 权 w1"]
    B --> C{"不连通或 w1 大于 minW?"}
    C -->|"是"| D["将 e 归入关键边列表"]
    C -->|"否"| E["强制先选 e 后求 MST 权 w2，若等于 minW 归入伪关键边"]
    D --> Z(["返回关键边与伪关键边列表"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree.js](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
var findCriticalAndPseudoCriticalEdges = function(n, edges) {
  const indexedEdges = edges.map((edge, i) => [...edge, i]);
  indexedEdges.sort((a, b) => a[2] - b[2]);

  const minWeight = getMSTWeight();
  const critical = [];
  const pseudoCritical = [];

  for (let i = 0; i < edges.length; i++) {
    if (getMSTWeight(i) > minWeight) {
      critical.push(indexedEdges[i][3]);
    } else if (getMSTWeight(-1, i) === minWeight) {
      pseudoCritical.push(indexedEdges[i][3]);
    }
  }

  return [critical, pseudoCritical];

  function findParent(parents, x) {
    if (parents[x] !== x) parents[x] = findParent(parents, parents[x]);
    return parents[x];
  }

  function union(parents, ranks, x, y) {
    const px = findParent(parents, x);
    const py = findParent(parents, y);
    if (px === py) return false;
    if (ranks[px] < ranks[py]) {
      parents[px] = py;
    } else if (ranks[px] > ranks[py]) {
      parents[py] = px;
    } else {
      parents[py] = px;
      ranks[px]++;
    }
    return true;
  }

  function getMSTWeight(exclude = -1, include = -1) {
    const parents = Array.from({ length: n }, (_, i) => i);
    const ranks = new Array(n).fill(0);
    let weight = 0;
    let edgesUsed = 0;

    if (include !== -1) {
      const [u, v, w] = indexedEdges[include];
      if (union(parents, ranks, u, v)) {
        weight += w;
        edgesUsed++;
      }
    }

    for (let i = 0; i < indexedEdges.length; i++) {
      if (i === exclude || i === include) continue;
      const [u, v, w] = indexedEdges[i];
      if (union(parents, ranks, u, v)) {
        weight += w;
        edgesUsed++;
      }
    }

    return edgesUsed === n - 1 ? weight : Infinity;
  }
};
```

### Go

> 源码：[1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree.go](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/

type unionFind struct {
	p []int
	n int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	return &unionFind{p, n}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	if uf.find(a) == uf.find(b) {
		return false
	}
	uf.p[uf.find(a)] = uf.find(b)
	uf.n--
	return true
}

func findCriticalAndPseudoCriticalEdges(n int, edges [][]int) [][]int {
	for i := range edges {
		edges[i] = append(edges[i], i)
	}
	sort.Slice(edges, func(i, j int) bool {
		return edges[i][2] < edges[j][2]
	})
	v := 0
	uf := newUnionFind(n)
	for _, e := range edges {
		f, t, w := e[0], e[1], e[2]
		if uf.union(f, t) {
			v += w
		}
	}
	ans := make([][]int, 2)
	for _, e := range edges {
		f, t, w, i := e[0], e[1], e[2], e[3]
		uf = newUnionFind(n)
		k := 0
		for _, ne := range edges {
			x, y, z, j := ne[0], ne[1], ne[2], ne[3]
			if j != i && uf.union(x, y) {
				k += z
			}
		}
		if uf.n > 1 || (uf.n == 1 && k > v) {
			ans[0] = append(ans[0], i)
			continue
		}
		uf = newUnionFind(n)
		uf.union(f, t)
		k = w
		for _, ne := range edges {
			x, y, z, j := ne[0], ne[1], ne[2], ne[3]
			if j != i && uf.union(x, y) {
				k += z
			}
		}
		if k == v {
			ans[1] = append(ans[1], i)
		}
	}
	return ans
}
```

### Rust

> 源码：[1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree.rs](./1489%20Find%20Critical%20and%20Pseudo-Critical%20Edges%20in%20Minimum%20Spanning%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/

use std::cmp::Ordering;

const UNKNOWN: u8 = 0;
const MAYBE_CRITICAL: u8 = 1;
const PSEUDO_CRITICAL: u8 = 2;

struct Edge {
    weight: u16,
    index: u8,
    from: u8,
    to: u8,
}

struct Context<'a> {
    forest: &'a [Vec<(u16, u8, u8)>],
    states: &'a mut [u8],
    weight: u16,
    target: u8,
}

impl Solution {
    fn find_root(union_find: &mut [(u8, u8)], node: u8) -> u8 {
        let mut candidate = union_find[usize::from(node)].0;

        if candidate == u8::MAX {
            node
        } else {
            candidate = Self::find_root(union_find, candidate);

            union_find[usize::from(node)].0 = candidate;

            candidate
        }
    }

    fn union(union_find: &mut [(u8, u8)], left: u8, right: u8) -> bool {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if left_root == right_root {
            false
        } else {
            match union_find[usize::from(left_root)]
                .1
                .cmp(&union_find[usize::from(right_root)].1)
            {
                Ordering::Less => union_find[usize::from(left_root)].0 = right_root,
                Ordering::Equal => {
                    union_find[usize::from(left_root)].1 += 1;
                    union_find[usize::from(right_root)].0 = left_root;
                }
                Ordering::Greater => union_find[usize::from(right_root)].0 = left_root,
            }

            true
        }
    }

    fn dfs(context: &mut Context, parent: u8, node: u8) -> Option<bool> {
        for &(weight, index, neighbor) in &context.forest[usize::from(node)] {
            if neighbor != parent {
                let fallback_has_same_weight = if neighbor == context.target {
                    false
                } else if let Some(has_same_weight) = Self::dfs(context, node, neighbor) {
                    has_same_weight
                } else {
                    continue;
                };

                return Some(if weight == context.weight {
                    context.states[usize::from(index)] = PSEUDO_CRITICAL;

                    true
                } else {
                    fallback_has_same_weight
                });
            }
        }

        None
    }

    pub fn find_critical_and_pseudo_critical_edges(n: i32, edges: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = n as u8;

        let mut edges = (0..)
            .zip(edges)
            .map(|(index, edge)| {
                let [from, to, weight] = edge.as_slice().try_into().ok().unwrap();

                Edge {
                    weight: weight as _,
                    index,
                    from: from as _,
                    to: to as _,
                }
            })
            .collect::<Box<_>>();

        edges.sort_unstable_by_key(|edge| edge.weight);

        let mut union_find = vec![(u8::MAX, 0); usize::from(n)].into_boxed_slice();
        let mut forest = vec![Vec::new(); usize::from(n)].into_boxed_slice();
        let mut states = vec![UNKNOWN; edges.len()].into_boxed_slice();

        for edge in &*edges {
            states[usize::from(edge.index)] = if Self::union(&mut union_find, edge.from, edge.to) {
                forest[usize::from(edge.from)].push((edge.weight, edge.index, edge.to));
                forest[usize::from(edge.to)].push((edge.weight, edge.index, edge.from));

                MAYBE_CRITICAL
            } else if Self::dfs(
                &mut Context {
                    forest: &forest,
                    states: &mut states,
                    weight: edge.weight,
                    target: edge.to,
                },
                u8::MAX,
                edge.from,
            ) == Some(true)
            {
                PSEUDO_CRITICAL
            } else {
                continue;
            };
        }

        let mut critical_edges = Vec::new();
        let mut pseudo_critical_edge = Vec::new();

        for (i, &state) in (0..).zip(&*states) {
            match state {
                MAYBE_CRITICAL => critical_edges.push(i),
                PSEUDO_CRITICAL => pseudo_critical_edge.push(i),
                _ => {}
            }
        }

        vec![critical_edges, pseudo_critical_edge]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1489](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/) · [LeetCode #1489](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/description/)。
