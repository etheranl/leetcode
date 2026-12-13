# [4108. 使红色节点连通的最小代价 (Minimum Cost to Make Red Nodes Connected)](https://leetcode.cn/problems/minimum-cost-to-make-red-nodes-connected/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-make-red-nodes-connected/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/) | 源码：[JavaScript](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.js) · [Go](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.go) · [Rust](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示一棵有 <code>n</code> 个节点的树，节点编号从 0 到 <code>n - 1</code>，并且树以节点 0 为&nbsp;<strong>根节点</strong>。这棵树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条&nbsp;<strong>无向&nbsp;</strong>边。</p>

<p>另给你一个长度为 <code>n</code> 的字符串 <code>colors</code>，其中 <code>colors[i]</code> 表示节点 <code>i</code> 的颜色：<code>'R'</code> 表示红色，<code>'B'</code> 表示蓝色。</p>

<p>你可以&nbsp;<strong>翻转&nbsp;</strong>任意节点的颜色：从 <code>'R'</code> 变为 <code>'B'</code>，或从 <code>'B'</code> 变为 <code>'R'</code>。翻转节点 <code>u</code> 的代价等于以节点 <code>u</code> 为根的<span data-keyword="subtree">子树</span>的大小。</p>

<p>你的目标是通过翻转颜色，使所有<strong>&nbsp;红色</strong>&nbsp;节点在树中形成<strong>&nbsp;一个</strong><strong>连通分量&nbsp;</strong>。蓝色节点可以不连通。没有红色节点的配置也视为有效。</p>

<p>返回实现这一目标所需的<strong>&nbsp;最小总代价&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "RBR", edges = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-07-11-at-33714am.png" style="height: 60px; width: 237px;" /></p>

<ul>
	<li>有两个红色节点（0 和 2），它们彼此不连通。</li>
	<li>可以将节点 2 从 <code>'R'</code>（红色）翻转为 <code>'B'</code>（蓝色）。节点 2 的子树大小为 1，因此代价为 1。</li>
	<li>翻转后，只有节点 0 仍为红色，恰好形成一个红色连通分量。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "RBR", edges = [[0,1],[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-07-11-at-33754am.png" style="width: 214px; height: 150px;" /></p>

<ul>
	<li>有两个红色节点（0 和 2），它们已经彼此连通。</li>
	<li>所有红色节点已经形成一个连通分量，因此无须翻转。最小总代价为 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, colors = "BRRR", edges = [[0,1],[0,2],[0,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<p><img src="./images/screenshot-2026-07-11-at-33832am.png" style="width: 242px; height: 150px;" /></p>

<ul>
	<li>有三个红色节点（1、2 和 3），它们彼此不连通。</li>
	<li>这三个红色节点都是叶节点，且互不连通。</li>
	<li>为了得到一个红色连通分量，保留一个红色叶节点，并将另外两个翻转为蓝色。</li>
	<li>每个叶节点的子树大小均为 1，因此翻转其中任意两个的总代价为 2。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "BBB", edges = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><strong>​​​​​​​</strong><img src="./images/screenshot-2026-07-11-at-33900am.png" style="width: 277px; height: 55px;" /></p>

<ul>
	<li>所有节点均为蓝色，因此没有红色节点。</li>
	<li>空的红色节点集合也视为一个连通分量，因此当前状态已经有效，代价为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​​</p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n == colors.length</code></li>
	<li><code>colors[i]</code> 为 <code>'R'</code> 或 <code>'B'</code>。</li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] =&nbsp;[u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：树形动态规划（转化为最小权连通子图）

> **思考**
>
> 目标是让最终的所有红色节点形成一个连通分量（或为空）。直接考虑「保留哪些红点、染红哪些蓝点」状态容易混乱，不如先设定一个基准方案：把所有原本是红色的节点全部翻转为蓝色。
>
> 在此基准上，若最终选定某个连通子图 $S$ 作为红色连通分量：原来为红的点 $u \in S$ 省去了翻转代价 $-\textit{sz}[u]$，原来为蓝的点 $u \in S$ 增加了翻转代价 $+\textit{sz}[u]$。
>
> 问题立刻等价为在树上寻找权值和最小的连通子图（允许为空），用一次自底向上的树形 DP 即可解决。

以节点 $0$ 为根建树，记 $\textit{dp}_1[u]$ 为以 $u$ 为根的子树大小 $\textit{sz}[u]$（即翻转节点 $u$ 的代价）。

将「所有节点最终均为蓝色」设为基准状态，其总代价为所有初始红色节点的子树大小之和：

$$
\textit{total} = \sum_{\textit{colors}[u] = \text{'R'}} \textit{sz}[u]
$$

若最终红色节点集合为树的一个连通子图 $S$（可为空），则每个节点 $u \in S$ 带来的代价变化量为：

$$
w(u) = \begin{cases} -\textit{sz}[u], & \textit{colors}[u] = \text{'R'} \\ +\textit{sz}[u], & \textit{colors}[u] = \text{'B'} \end{cases}
$$

总代价即为 $\textit{total} + \sum_{u \in S} w(u)$。任意非空连通子图都有唯一的最高节点 $u$，定义 $\textit{dp}_2[u]$ 为以 $u$ 为最高节点（即必须包含 $u$ 且完全位于 $u$ 子树内）的连通子图的最小权值和。对 $u$ 的每个子节点 $v$，仅当 $\textit{dp}_2[v] < 0$ 时才把 $v$ 的最优连通子图接上来：

$$
\textit{dp}_2[u] = w(u) + \sum_{v \in \text{children}(u)} \min\big(0, \textit{dp}_2[v]\big)
$$

同时允许 $S = \emptyset$（变化量为 $0$），记 $\textit{mn} = \min\big(0, \min_{u} \textit{dp}_2[u]\big)$，最终答案即为 $\textit{total} + \textit{mn}$。

实现上，为避免 $n \le 10^5$ 时递归栈溢出，先用显式栈做一次迭代 DFS 记录遍历序 `order` 与父节点 `parent`，再逆序遍历 `order` 自底向上同时算出 $\textit{dp}_1[u]$ 与 $\textit{dp}_2[u]$；因为总代价可达 $O(n^2)$，使用 `Float64Array` 避免 32 位整数溢出。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: Tree Dynamic Programming (Reduction to Minimum-Weight Connected Subgraph)

> **Thinking**
>
> The goal is for all final red nodes to form a single connected component (or be empty). Directly reasoning about "which red nodes to keep and which blue nodes to color red" leads to messy states. Instead, establish a baseline plan: flip every initially red node to blue.
>
> Relative to this baseline, if we choose some connected subgraph $S$ as the final red connected component, an originally red node $u \in S$ saves its flip cost $-\textit{sz}[u]$, whereas an originally blue node $u \in S$ incurs a flip cost $+\textit{sz}[u]$.
>
> The problem immediately reduces to finding a connected subgraph in the tree with the minimum weight sum (allowing the empty subgraph), which can be solved in a single bottom-up tree DP pass.

Root the tree at node $0$, and let $\textit{dp}_1[u]$ be the size of the subtree rooted at $u$, $\textit{sz}[u]$ (which equals the cost of flipping node $u$).

Take "all nodes end up blue" as the baseline state, whose total cost is the sum of subtree sizes of all initially red nodes:

$$
\textit{total} = \sum_{\textit{colors}[u] = \text{'R'}} \textit{sz}[u]
$$

If the final set of red nodes forms a connected subgraph $S$ of the tree (possibly empty), then the cost change contributed by each node $u \in S$ is:

$$
w(u) = \begin{cases} -\textit{sz}[u], & \textit{colors}[u] = \text{'R'} \\ +\textit{sz}[u], & \textit{colors}[u] = \text{'B'} \end{cases}
$$

The total cost is $\textit{total} + \sum_{u \in S} w(u)$. Every non-empty connected subgraph has a unique highest node $u$. Define $\textit{dp}_2[u]$ as the minimum weight sum of a connected subgraph whose highest node is $u$ (i.e., it must include $u$ and lie entirely within $u$'s subtree). For each child $v$ of $u$, we attach $v$'s optimal connected subgraph only when $\textit{dp}_2[v] < 0$:

$$
\textit{dp}_2[u] = w(u) + \sum_{v \in \text{children}(u)} \min\big(0, \textit{dp}_2[v]\big)
$$

Allowing $S = \emptyset$ (with weight change $0$), let $\textit{mn} = \min\big(0, \min_{u} \textit{dp}_2[u]\big)$; the final answer is $\textit{total} + \textit{mn}$.

In implementation, to avoid recursion stack overflow when $n \le 10^5$, first run an iterative DFS using an explicit stack to record the traversal order `order` and `parent` pointers, then iterate through `order` in reverse to compute $\textit{dp}_1[u]$ and $\textit{dp}_2[u]$ bottom-up. Because the total cost can reach $O(n^2)$, use `Float64Array` to prevent 32-bit integer overflow.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n、颜色串与树边"]) --> A["设基准代价为将所有红点翻转为蓝点之和"]
    A --> B["重设节点权值 红点为 -sz[u]、蓝点为 +sz[u]"]
    B --> C["DFS 后序计算各子树最小权连通子图 dp[u]"]
    C --> D["状态转移 dp[u] = w[u] + ∑ min(0, dp[v])"]
    D --> E["取全局最优连通子图增益 min(0, min dp[u]) 叠加基准代价"]
    E --> Z(["返回最小总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4108 Minimum Cost to Make Red Nodes Connected.js](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/
 */

/**
 * @param {number} n
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function(n, colors, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const order = new Int32Array(n);
  const parent = new Int32Array(n).fill(-2);
  parent[0] = -1;
  const stk = [0];
  let idx = 0;
  while (stk.length > 0) {
    const u = stk.pop();
    order[idx++] = u;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (parent[v] === -2) {
        parent[v] = u;
        stk.push(v);
      }
    }
  }

  const dp1 = new Float64Array(n).fill(1);
  const dp2 = new Float64Array(n);
  let total = 0, mn = 0;

  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const p = parent[u];
    const nbrs = adj[u];
    let sz = 1;
    let delta = 0;
    for (let j = 0; j < nbrs.length; j++) {
      const v = nbrs[j];
      if (v === p) continue;
      sz += dp1[v];
      if (dp2[v] < 0) delta += dp2[v];
    }
    dp1[u] = sz;
    if (colors[u] === 'R') {
      total += sz;
      delta -= sz;
    } else {
      delta += sz;
    }
    dp2[u] = delta;
    if (delta < mn) mn = delta;
  }
  return total + mn;
};
```

### Go

> 源码：[4108 Minimum Cost to Make Red Nodes Connected.go](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/

func minCost(n int, colors string, edges [][]int) int64 {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	order := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -2
	}
	parent[0] = -1
	stk := []int{0}
	idx := 0
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		order[idx] = u
		idx++
		for _, v := range adj[u] {
			if parent[v] == -2 {
				parent[v] = u
				stk = append(stk, v)
			}
		}
	}

	dp1 := make([]int64, n)
	dp2 := make([]int64, n)
	var total, mn int64
	for i := n - 1; i >= 0; i-- {
		u := order[i]
		p := parent[u]
		var sz int64 = 1
		var delta int64
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			sz += dp1[v]
			if dp2[v] < 0 {
				delta += dp2[v]
			}
		}
		dp1[u] = sz
		if colors[u] == 'R' {
			total += sz
			delta -= sz
		} else {
			delta += sz
		}
		dp2[u] = delta
		if delta < mn {
			mn = delta
		}
	}
	return total + mn
}
```

### Rust

> 源码：[4108 Minimum Cost to Make Red Nodes Connected.rs](./4108%20Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/

impl Solution {
    pub fn min_cost(n: i32, colors: String, edges: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;
        let cb = colors.as_bytes();
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut order = Vec::with_capacity(n);
        let mut parent = vec![usize::MAX; n];
        parent[0] = n;
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &v in &adj[u] {
                if parent[v] == usize::MAX {
                    parent[v] = u;
                    stk.push(v);
                }
            }
        }

        let mut dp1 = vec![1i64; n];
        let mut dp2 = vec![0i64; n];
        let (mut total, mut mn) = (0i64, 0i64);

        for &u in order.iter().rev() {
            let p = parent[u];
            let mut sz = 1i64;
            let mut delta = 0i64;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                sz += dp1[v];
                if dp2[v] < 0 {
                    delta += dp2[v];
                }
            }
            dp1[u] = sz;
            if cb[u] == b'R' {
                total += sz;
                delta -= sz;
            } else {
                delta += sz;
            }
            dp2[u] = delta;
            mn = mn.min(delta);
        }

        total + mn
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4108](https://leetcode.cn/problems/minimum-cost-to-make-red-nodes-connected/description/) · [LeetCode #4108](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/)。
