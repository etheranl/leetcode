# [2508. 添加边使所有节点度数都为偶数 (Add Edges to Make Degrees of All Nodes Even)](https://leetcode.cn/problems/add-edges-to-make-degrees-of-all-nodes-even/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/add-edges-to-make-degrees-of-all-nodes-even/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/) | 源码：[JavaScript](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.js) · [Go](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.go) · [Rust](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.rs)

## 题目描述

<p>给你一个有 <code>n</code>&nbsp;个节点的 <strong>无向</strong>&nbsp;图，节点编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;。再给你整数&nbsp;<code>n</code>&nbsp;和一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。图不一定连通。</p>

<p>你可以给图中添加 <strong>至多</strong>&nbsp;两条额外的边（也可以一条边都不添加），使得图中没有重边也没有自环。</p>

<p>如果添加额外的边后，可以使得图中所有点的度数都是偶数，返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>点的度数是连接一个点的边的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/agraphdrawio.png" style="width: 500px; height: 190px;" /></p>

<pre>
<b>输入：</b>n = 5, edges = [[1,2],[2,3],[3,4],[4,2],[1,4],[2,5]]
<b>输出：</b>true
<b>解释：</b>上图展示了添加一条边的合法方案。
最终图中每个节点都连接偶数条边。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/aagraphdrawio.png" style="width: 400px; height: 120px;" /></p>

<pre>
<b>输入：</b>n = 4, edges = [[1,2],[3,4]]
<b>输出：</b>true
<b>解释：</b>上图展示了添加两条边的合法方案。</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/aaagraphdrawio.png" style="width: 150px; height: 158px;" /></p>

<pre>
<b>输入：</b>n = 4, edges = [[1,2],[1,3],[1,4]]
<b>输出：</b>false
<b>解释：</b>无法添加至多 2 条边得到一个符合要求的图。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>图中不会有重边</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 至多加两条边且不能与已有边重复，要使全部度数变为偶数。握手引理表明奇数度顶点个数必为偶数；加一条边至多改变两个顶点的奇偶，故奇数度顶点超过 $4$ 个时不可能。
>
> 用邻接集合建图后取出奇数度顶点 $vs$。 $|vs|=0$ 已满足； $|vs|=2$ 时优先直接连这两点，若已相邻则找一个与二者都未相连的第三点同时连出； $|vs|=4$ 时枚举三种配对方式，存在一对互不相邻的匹配即可。

我们先通过 `edges` 构建图 $g$，然后找出所有度数为奇数的点，记为 $vs$。

如果 $vs$ 的长度为 $0$，说明图 $g$ 中所有点的度数都是偶数，直接返回 `true` 即可。

如果 $vs$ 的长度为 $2$，说明图 $g$ 中有两个点的度数是奇数。如果我们可以直接用一条边连接这两个点，使得图 $g$ 中所有点的度数都是偶数，返回 `true`；否则，如果我们能找到第三个点 $c$，使得我们能够连接 $a$ 和 $c$，以及连接 $b$ 和 $c$，使得图 $g$ 中所有点的度数都是偶数，返回 `true`；否则，返回 `false`。

如果 $vs$ 的长度为 $4$，我们枚举两两组合的所有情况，判断是否存在满足条件的情况，是则返回 `true`；否则，返回 `false`。

其它情况，返回 `false`。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点的数量和边的数量。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> At most two new edges may be added, and they cannot duplicate existing ones, while every degree must become even. The handshaking lemma forces an even number of odd-degree vertices; one edge flips two parities, so more than four odd vertices is impossible.
>
> Build adjacency sets and collect odd-degree vertices $vs$. Size $0$ is already fine. For two vertices, connect them if they are not adjacent; otherwise look for a third vertex adjacent to neither. For four vertices, try the three perfect matchings and accept if one pairing uses two missing edges.

We first build the graph $g$ using `edges`, and then find all nodes with odd degrees, denoted as $vs$.

If the length of $vs$ is $0$, it means all nodes in the graph $g$ have even degrees, so we return `true`.

If the length of $vs$ is $2$, it means there are two nodes with odd degrees in the graph $g$. If we can directly connect these two nodes with an edge, making all nodes in the graph $g$ have even degrees, we return `true`. Otherwise, if we can find a third node $c$ such that we can connect $a$ and $c$, and $b$ and $c$, making all nodes in the graph $g$ have even degrees, we return `true`. Otherwise, we return `false`.

If the length of $vs$ is $4$, we enumerate all possible pairs and check if any combination meets the conditions. If so, we return `true`; otherwise, we return `false`.

In other cases, we return `false`.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顶点数 n 与边集 edges"]) --> A["统计各点度数并筛选奇数度顶点集合 odd"]
    A --> B{"odd 长度分类判断"}
    B -->|"等于 0"| C(["直接返回 true"])
    B -->|"等于 2"| D["不相邻则直连，否则找与二者均不相连的第三点"]
    B -->|"等于 4"| E["枚举 3 种两两配对，判断两对均无重边"]
    B -->|"其他偶数"| F(["加两条边无法消除，返回 false"])
    D --> Z(["返回判断结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2508 Add Edges to Make Degrees of All Nodes Even.js](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var isPossible = function(n, edges) {
  const deg = new Int32Array(n + 1);
  for (const [a, b] of edges) {
    deg[a]++;
    deg[b]++;
  }
  const odd = [];
  for (let i = 1; i <= n; i++) {
    if (deg[i] & 1) odd.push(i);
  }
  if (odd.length === 0) return true;
  if (odd.length !== 2 && odd.length !== 4) return false;

  const adj = new Map();
  for (const u of odd) adj.set(u, new Set());
  for (const [a, b] of edges) {
    if (adj.has(a)) adj.get(a).add(b);
    if (adj.has(b)) adj.get(b).add(a);
  }

  if (odd.length === 2) {
    const [a, b] = odd;
    const setA = adj.get(a);
    const setB = adj.get(b);
    if (!setA.has(b)) return true;
    for (let c = 1; c <= n; c++) {
      if (c !== a && c !== b && !setA.has(c) && !setB.has(c)) {
        return true;
      }
    }
    return false;
  }

  const [a, b, c, d] = odd;
  const has = (u, v) => adj.get(u).has(v);
  return (
    (!has(a, b) && !has(c, d)) ||
    (!has(a, c) && !has(b, d)) ||
    (!has(a, d) && !has(b, c))
  );
};
```

### Go

> 源码：[2508 Add Edges to Make Degrees of All Nodes Even.go](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.go)

```go
// @desc see:https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/

func isPossible(n int, edges [][]int) bool {
	g := make([]map[int]bool, n+1)
	for _, e := range edges {
		a, b := e[0], e[1]
		if g[a] == nil {
			g[a] = map[int]bool{}
		}
		if g[b] == nil {
			g[b] = map[int]bool{}
		}
		g[a][b], g[b][a] = true, true
	}
	vs := []int{}
	for i := 1; i <= n; i++ {
		if len(g[i])%2 == 1 {
			vs = append(vs, i)
		}
	}
	if len(vs) == 0 {
		return true
	}
	if len(vs) == 2 {
		a, b := vs[0], vs[1]
		if !g[a][b] {
			return true
		}
		for c := 1; c <= n; c++ {
			if a != c && b != c && !g[a][c] && !g[c][b] {
				return true
			}
		}
		return false
	}
	if len(vs) == 4 {
		a, b, c, d := vs[0], vs[1], vs[2], vs[3]
		if !g[a][b] && !g[c][d] {
			return true
		}
		if !g[a][c] && !g[b][d] {
			return true
		}
		if !g[a][d] && !g[b][c] {
			return true
		}
		return false
	}
	return false
}
```

### Rust

> 源码：[2508 Add Edges to Make Degrees of All Nodes Even.rs](./2508%20Add%20Edges%20to%20Make%20Degrees%20of%20All%20Nodes%20Even.rs)

```rust
// @desc see:https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/

impl Solution {
    pub fn is_possible(n: i32, edges: Vec<Vec<i32>>) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2508](https://leetcode.cn/problems/add-edges-to-make-degrees-of-all-nodes-even/description/) · [LeetCode #2508](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/)。
