# [3559. 给边赋权值的方案数 II (Number of Ways to Assign Edge Weights II)](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/) | 源码：[JavaScript](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.js) · [Go](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.go) · [Rust](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.rs)

## 题目描述

<p>给你一棵有 <code>n</code> 个节点的无向树，节点从 1 到 <code>n</code> 编号，树以节点 1 为根。树由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条边。</p>

<p>一开始，所有边的权重为 0。你可以将每条边的权重设为 <strong>1</strong> 或 <strong>2</strong>。</p>

<p>两个节点 <code>u</code> 和 <code>v</code> 之间路径的&nbsp;<strong>代价&nbsp;</strong>是连接它们路径上所有边的权重之和。</p>

<p>给定一个二维整数数组 <code>queries</code>。对于每个 <code>queries[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>，计算从节点 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的路径中，使得路径代价为&nbsp;<strong>奇数&nbsp;</strong>的权重分配方式数量。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 表示第 <code>i</code> 个查询的合法赋值方式数量。</p>

<p>由于答案可能很大，请对每个 <code>answer[i]</code> 取模 <code>10<sup>9</sup> + 7</code>。</p>

<p><strong>注意：</strong> 对于每个查询，仅考虑 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 路径上的边，忽略其他边。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img src="./images/1748074049-lsGWuV-screenshot-2025-03-24-at-060006.png" style="height: 72px; width: 200px;" /></p>

<p><strong>输入：</strong> <span class="example-io">edges = [[1,2]], queries = [[1,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 <code>[1,1]</code>：节点 1 到自身没有边，代价为 0，因此合法赋值方式为 0。</li>
	<li>查询 <code>[1,2]</code>：从节点 1 到节点 2 的路径有一条边（<code>1 → 2</code>）。将权重设为 1 时代价为奇数，设为 2 时为偶数，因此合法赋值方式为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img src="./images/1748074095-sRyffx-screenshot-2025-03-24-at-055820.png" style="height: 207px; width: 220px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[1,2],[1,3],[3,4],[3,5]], queries = [[1,4],[3,4],[2,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 <code>[1,4]</code>：路径为两条边（<code>1 → 3</code> 和 <code>3 → 4</code>），(1,2) 或 (2,1) 的组合会使代价为奇数，共 2 种。</li>
	<li>查询 <code>[3,4]</code>：路径为一条边（<code>3 → 4</code>），仅权重为 1 时代价为奇数，共 1 种。</li>
	<li>查询 <code>[2,5]</code>：路径为三条边（<code>2 → 1 → 3 → 5</code>），组合 (1,2,2)、(2,1,2)、(2,2,1)、(1,1,1) 均为奇数代价，共 4 种。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：LCA + 数学

> **思考**
>
> 上一题只有一条根到最深叶的路径；此处每次询问一条 $u$– $v$ 路径，条数 $d = \textit{depth}[u]+\textit{depth}[v]-2\cdot\textit{depth}[\textit{lca}]$。
>
> 方案数仍为 $2^{d-1}$。BFS 加倍增预处理 LCA，并预处理 $2$ 的幂，每个询问 $O(\log n)$。

路径 $u \to v$ 上有 $d = \textit{depth}[u] + \textit{depth}[v] - 2 \cdot \textit{depth}[\textit{lca}]$ 条边，每条边可以赋权 $1$ 或 $2$。代价为奇数当且仅当有奇数条边的权重为 $1$。从 $d$ 条边中选出奇数条的方案数为 $2^{d-1}$（若 $d = 0$ 则答案为 $0$）。

用 BFS 求出每个节点的深度和父亲，再倍增预处理 LCA。同时预处理 $2$ 的幂，即可在 $O(\log n)$ 内回答每个询问。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 是节点数， $q$ 是询问数。

## Solution Explanation (English)

### Solution 1: LCA + Math

> **Thinking**
>
> The previous problem used one root-to-leaf path. Each query here is a $u$– $v$ path of $d = \textit{depth}[u]+\textit{depth}[v]-2\cdot\textit{depth}[\textit{lca}]$ edges.
>
> The count is still $2^{d-1}$. BFS plus binary lifting prepares LCA, powers of two are precomputed, and each query is $O(\log n)$.

The path $u \to v$ has $d = \textit{depth}[u] + \textit{depth}[v] - 2 \cdot \textit{depth}[\textit{lca}]$ edges, and each edge can be assigned weight $1$ or $2$. The cost is odd if and only if an odd number of edges have weight $1$. The number of ways to choose an odd number of edges out of $d$ is $2^{d-1}$ (or $0$ if $d = 0$).

Use BFS to compute the depth and parent of each node, then binary lifting to preprocess LCAs. Precompute powers of $2$ so each query can be answered in $O(\log n)$.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n \log n)$, where $n$ is the number of nodes and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与查询 queries"]) --> A["BFS 求深度并建倍增 LCA 与 2 的幂表"]
    A --> B["读取查询两点 u、v"]
    B --> C["用 LCA 计算路径边数 d"]
    C --> D{"d 大于 0?"}
    D -->|"是"| E["查表输出 2 的 d - 1 次方取模结果"]
    D -->|"否"| F["路径无边结果为 0"]
    E --> Z(["返回全部查询答案"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3559 Number of Ways to Assign Edge Weights II.js](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var assignEdgeWeights = function(edges, queries) {
  const n = edges.length + 1;
  const m = 32 - Math.clz32(n);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const up = Array.from({ length: m }, () => new Int32Array(n + 1));
  const depth = new Int32Array(n + 1);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;
  queue[tail++] = 1;

  while (head < tail) {
    const u = queue[head++];
    const p = up[0][u];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === p) continue;
      up[0][v] = u;
      depth[v] = depth[u] + 1;
      queue[tail++] = v;
    }
  }

  for (let j = 1; j < m; j++) {
    const prev = up[j - 1];
    const curr = up[j];
    for (let i = 1; i <= n; i++) {
      curr[i] = prev[prev[i]];
    }
  }

  const MOD = 1000000007;
  const pow2 = new Int32Array(n);
  pow2[0] = 1;
  for (let i = 1; i < n; i++) {
    pow2[i] = (pow2[i - 1] * 2) % MOD;
  }

  const res = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const u = queries[i][0];
    const v = queries[i][1];
    let x = u;
    let y = v;
    if (depth[x] < depth[y]) {
      const tmp = x;
      x = y;
      y = tmp;
    }
    let diff = depth[x] - depth[y];
    for (let j = 0; diff > 0; j++, diff >>= 1) {
      if (diff & 1) x = up[j][x];
    }
    if (x !== y) {
      for (let j = m - 1; j >= 0; j--) {
        if (up[j][x] !== up[j][y]) {
          x = up[j][x];
          y = up[j][y];
        }
      }
      x = up[0][x];
    }
    const d = depth[u] + depth[v] - 2 * depth[x];
    res[i] = d === 0 ? 0 : pow2[d - 1];
  }
  return res;
};
```

### Go

> 源码：[3559 Number of Ways to Assign Edge Weights II.go](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/

func assignEdgeWeights(edges [][]int, queries [][]int) []int {
	n := len(edges) + 1
	m := bits.Len(uint(n))
	g := make([][]int, n+1)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, m)
	}
	p := make([]int, n+1)
	depth := make([]int, n+1)
	q := []int{1}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		f[i][0] = p[i]
		for j := 1; j < m; j++ {
			f[i][j] = f[f[i][j-1]][j-1]
		}
		for _, j := range g[i] {
			if j != p[i] {
				p[j] = i
				depth[j] = depth[i] + 1
				q = append(q, j)
			}
		}
	}
	const mod = int(1e9 + 7)
	pow2 := make([]int, n)
	pow2[0] = 1
	for i := 1; i < n; i++ {
		pow2[i] = pow2[i-1] * 2 % mod
	}
	ans := make([]int, len(queries))
	for i, qq := range queries {
		u, v := qq[0], qq[1]
		x, y := u, v
		if depth[x] < depth[y] {
			x, y = y, x
		}
		for j := m - 1; j >= 0; j-- {
			if depth[x]-depth[y] >= 1<<j {
				x = f[x][j]
			}
		}
		for j := m - 1; j >= 0; j-- {
			if f[x][j] != f[y][j] {
				x, y = f[x][j], f[y][j]
			}
		}
		if x != y {
			x = p[x]
		}
		d := depth[u] + depth[v] - 2*depth[x]
		if d > 0 {
			ans[i] = pow2[d-1]
		}
	}
	return ans
}
```

### Rust

> 源码：[3559 Number of Ways to Assign Edge Weights II.rs](./3559%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn assign_edge_weights(edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let m = (usize::BITS - n.leading_zeros()) as usize;
        let mut g = vec![Vec::new(); n + 1];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u].push(v);
            g[v].push(u);
        }

        let mut f = vec![vec![0usize; m]; n + 1];
        let mut p = vec![0usize; n + 1];
        let mut depth = vec![0usize; n + 1];
        let mut q = VecDeque::new();
        q.push_back(1usize);

        while let Some(i) = q.pop_front() {
            f[i][0] = p[i];
            for j in 1..m {
                f[i][j] = f[f[i][j - 1]][j - 1];
            }
            for &j in &g[i] {
                if j != p[i] {
                    p[j] = i;
                    depth[j] = depth[i] + 1;
                    q.push_back(j);
                }
            }
        }

        const MOD: i64 = 1_000_000_007;
        let mut pow2 = vec![0i32; n];
        pow2[0] = 1;
        for i in 1..n {
            pow2[i] = ((pow2[i - 1] as i64 * 2) % MOD) as i32;
        }

        let mut ans = vec![0i32; queries.len()];
        for (idx, qq) in queries.iter().enumerate() {
            let u = qq[0] as usize;
            let v = qq[1] as usize;
            let mut x = u;
            let mut y = v;
            if depth[x] < depth[y] {
                std::mem::swap(&mut x, &mut y);
            }
            for j in (0..m).rev() {
                if depth[x] - depth[y] >= (1 << j) {
                    x = f[x][j];
                }
            }
            for j in (0..m).rev() {
                if f[x][j] != f[y][j] {
                    x = f[x][j];
                    y = f[y][j];
                }
            }
            if x != y {
                x = p[x];
            }
            let d = depth[u] + depth[v] - 2 * depth[x];
            if d > 0 {
                ans[idx] = pow2[d - 1];
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3559](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-ii/description/) · [LeetCode #3559](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/)。
