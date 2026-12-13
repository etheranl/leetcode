# [3585. 树中找到带权中位节点 (Find Weighted Median Node in Tree)](https://leetcode.cn/problems/find-weighted-median-node-in-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-weighted-median-node-in-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-weighted-median-node-in-tree/description/) | 源码：[JavaScript](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.js) · [Go](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.go) · [Rust](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，以及一棵&nbsp;<strong>无向带权&nbsp;</strong>树，根节点为节点 0，树中共有 <code>n</code> 个节点，编号从 <code>0</code> 到 <code>n - 1</code>。该树由一个长度为 <code>n - 1</code>&nbsp;的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示存在一条从节点 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的边，权重为 <code>w<sub>i</sub></code>。</p>

<p><strong>带权中位节点&nbsp;</strong>定义为从 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 路径上的&nbsp;<strong>第一个&nbsp;</strong>节点 <code>x</code>，使得从 <code>u<sub>i</sub></code> 到 <code>x</code> 的边权之和&nbsp;<strong>大于等于&nbsp;</strong>该路径总权值和的一半。</p>

<p>给你一个二维整数数组 <code>queries</code>。对于每个 <code>queries[j] = [u<sub>j</sub>, v<sub>j</sub>]</code>，求出从 <code>u<sub>j</sub></code> 到 <code>v<sub>j</sub></code> 路径上的带权中位节点。</p>

<p>返回一个数组 <code>ans</code>，其中 <code>ans[j]</code> 表示查询 <code>queries[j]</code> 的带权中位节点编号。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1,7]], queries = [[1,0],[0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-05-26-at-193447.png" style="width: 200px; height: 64px;" /></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">查询</th>
			<th style="border: 1px solid black;">路径</th>
			<th style="border: 1px solid black;">边权</th>
			<th style="border: 1px solid black;">总路径权值和</th>
			<th style="border: 1px solid black;">一半</th>
			<th style="border: 1px solid black;">解释</th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 0]</code></td>
			<td style="border: 1px solid black;"><code>1 → 0</code></td>
			<td style="border: 1px solid black;"><code>[7]</code></td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">3.5</td>
			<td style="border: 1px solid black;">从 <code>1 → 0</code> 的权重和为 7 &gt;= 3.5，中位节点是 0。</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[0, 1]</code></td>
			<td style="border: 1px solid black;"><code>0 → 1</code></td>
			<td style="border: 1px solid black;"><code>[7]</code></td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">3.5</td>
			<td style="border: 1px solid black;">从 <code>0 → 1</code> 的权重和为 7 &gt;= 3.5，中位节点是 1。</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,2],[2,0,4]], queries = [[0,1],[2,0],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0,2]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-05-26-at-193610.png" style="width: 180px; height: 149px;" /></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">查询</th>
			<th style="border: 1px solid black;">路径</th>
			<th style="border: 1px solid black;">边权</th>
			<th style="border: 1px solid black;">总路径权值和</th>
			<th style="border: 1px solid black;">一半</th>
			<th style="border: 1px solid black;">解释</th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[0, 1]</code></td>
			<td style="border: 1px solid black;"><code>0 → 1</code></td>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">从 <code>0 → 1</code> 的权值和为 2 &gt;= 1，中位节点是 1。</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 0]</code></td>
			<td style="border: 1px solid black;"><code>2 → 0</code></td>
			<td style="border: 1px solid black;"><code>[4]</code></td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">从 <code>2 → 0</code> 的权值和为 4 &gt;= 2，中位节点是 0。</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;"><code>1 → 0 → 2</code></td>
			<td style="border: 1px solid black;"><code>[2, 4]</code></td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">从 <code>1 → 0 = 2 &lt; 3</code>，<br />
			从 <code>1 → 2 = 6 &gt;= 3</code>，中位节点是 2。</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, edges = [[0,1,2],[0,2,5],[1,3,1],[2,4,3]], queries = [[3,4],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,2]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-05-26-at-193857.png" style="width: 150px; height: 229px;" /></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">查询</th>
			<th style="border: 1px solid black;">路径</th>
			<th style="border: 1px solid black;">边权</th>
			<th style="border: 1px solid black;">总路径权值和</th>
			<th style="border: 1px solid black;">一半</th>
			<th style="border: 1px solid black;">解释</th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[3, 4]</code></td>
			<td style="border: 1px solid black;"><code>3 → 1 → 0 → 2 → 4</code></td>
			<td style="border: 1px solid black;"><code>[1, 2, 5, 3]</code></td>
			<td style="border: 1px solid black;">11</td>
			<td style="border: 1px solid black;">5.5</td>
			<td style="border: 1px solid black;">从 <code>3 → 1 = 1 &lt; 5.5</code>，<br />
			从 <code>3 → 0 = 3 &lt; 5.5</code>，<br />
			从 <code>3 → 2 = 8 &gt;= 5.5</code>，中位节点是 2。</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;"><code>1 → 0 → 2</code></td>
			<td style="border: 1px solid black;"><code>[2, 5]</code></td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">3.5</td>
			<td style="border: 1px solid black;">从 <code>1 → 0 = 2 &lt; 3.5</code>，<br />
			从 <code>1 → 2 = 7 &gt;= 3.5</code>，中位节点是 2。</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j] == [u<sub>j</sub>, v<sub>j</sub>]</code></li>
	<li><code>0 &lt;= u<sub>j</sub>, v<sub>j</sub> &lt; n</code></li>
	<li>输入保证 <code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：LCA + 倍增

> **思考**
>
> 带权中位点是 $u$ 到 $v$ 路径上，从 $u$ 出发累计边权首次达到总权一半的顶点。 $n$、 $q \le 10^5$，需 LCA 与路径前缀和。
>
> 求出 $\textit{lca}$ 与总权 $W$ 后，在 $u \to \textit{lca}$ 或 $\textit{lca} \to v$ 上倍增：跳到使前缀和仍 $< W/2$ 的最远点，再走一步即中位点。

我们以节点 $0$ 为根，用 BFS 预处理每个节点的深度 $\textit{depth}$、父亲 $p$ 以及到根的带权距离 $\textit{dist}$，并构建倍增表 $f[i][j]$ 表示节点 $i$ 的 $2^j$ 级祖先。

对于询问 $(u, v)$：若 $u = v$，答案即为 $u$。否则先求出 $x = \textit{lca}(u, v)$，路径总权 $W = \textit{dist}[u] + \textit{dist}[v] - 2 \cdot \textit{dist}[x]$。带权中位点是从 $u$ 出发、累计边权首次不小于 $W / 2$ 的节点。为避免浮点运算，用 $2 \cdot \textit{pref} \ge W$ 判断。

- 若 $2 \cdot (\textit{dist}[u] - \textit{dist}[x]) \ge W$，中位点落在路径 $u \to x$ 上（含 $x$）。从 $u$ 向上倍增，跳到仍满足 $2 \cdot (\textit{dist}[u] - \textit{dist}[k]) < W$ 的最远祖先 $k$，再沿父亲走一步得到 $p[k]$。
- 否则中位点落在 $x \to v$ 上（不含 $x$）。从 $v$ 向上倍增，跳到深度大于 $x$ 且 $2 \cdot (\textit{dist}[u] + \textit{dist}[k] - 2 \cdot \textit{dist}[x]) \ge W$ 的最高节点。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 是节点数， $q$ 是询问数。

## Solution Explanation (English)

### Solution 1: LCA + Binary Lifting

> **Thinking**
>
> The weighted median is the first vertex on $u \to v$ whose prefix weight from $u$ is at least half the path. $n,q \le 10^5$ call for LCA and weighted prefixes.
>
> After $\textit{lca}$ and the total $W$, binary-lift on $u \to \textit{lca}$ or $\textit{lca} \to v$ to the farthest node whose prefix is still $< W/2$, then take one more step.

Root the tree at node $0$. Use BFS to compute each node's depth $\textit{depth}$, parent $p$, and weighted distance $\textit{dist}$ from the root, and build the binary lifting table $f[i][j]$ as the $2^j$-th ancestor of $i$.

For a query $(u, v)$: if $u = v$, the answer is $u$. Otherwise let $x = \textit{lca}(u, v)$ and $W = \textit{dist}[u] + \textit{dist}[v] - 2 \cdot \textit{dist}[x]$. The weighted median is the first node on the path starting from $u$ whose prefix weight is at least $W / 2$. We compare $2 \cdot \textit{pref} \ge W$ to avoid floating-point arithmetic.

- If $2 \cdot (\textit{dist}[u] - \textit{dist}[x]) \ge W$, the median lies on $u \to x$ (including $x$). Lift from $u$ to the farthest ancestor $k$ that still satisfies $2 \cdot (\textit{dist}[u] - \textit{dist}[k]) < W$, then take one parent step to $p[k]$.
- Otherwise the median lies on $x \to v$ (excluding $x$). Lift from $v$ to the highest node whose depth is greater than $x$ and $2 \cdot (\textit{dist}[u] + \textit{dist}[k] - 2 \cdot \textit{dist}[x]) \ge W$.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n \log n)$, where $n$ is the number of nodes and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与查询 queries"]) --> A["以 0 为根建图并预处理深度、路径权和与倍增表"]
    A --> B["对查询 (u, v) 求最近公共祖先 lca 与总权 W"]
    B --> C{"u 到 lca 距离 ≥ W / 2?"}
    C -->|"是"| D["从 u 向 lca 倍增跳至累计权 小于 W/2 再上跳一步"]
    C -->|"否"| E["从 v 向 lca 倍增定位到首个累计权 ≥ W/2 节点"]
    D --> Z(["收集所有查询的中位节点并返回"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3585 Find Weighted Median Node in Tree.js](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-weighted-median-node-in-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
function findMedian(n, edges, queries) {
    const m = 32 - Math.clz32(n);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, w] of edges){
        g[u].push([
            v,
            w
        ]);
        g[v].push([
            u,
            w
        ]);
    }
    const f = Array.from({
        length: n
    }, ()=>Array(m).fill(0));
    const p = Array(n).fill(0);
    const depth = Array(n).fill(0);
    const dist = Array(n).fill(0);
    const q = [
        0
    ];
    for(let qq = 0; qq < q.length; ++qq){
        const i = q[qq];
        f[i][0] = p[i];
        for(let j = 1; j < m; ++j){
            f[i][j] = f[f[i][j - 1]][j - 1];
        }
        for (const [j, w] of g[i]){
            if (j !== p[i]) {
                p[j] = i;
                depth[j] = depth[i] + 1;
                dist[j] = dist[i] + w;
                q.push(j);
            }
        }
    }
    const ans = [];
    for (const [u, v] of queries){
        if (u === v) {
            ans.push(u);
            continue;
        }
        let x = u, y = v;
        if (depth[x] < depth[y]) {
            [x, y] = [
                y,
                x
            ];
        }
        for(let j = m - 1; j >= 0; --j){
            if (depth[x] - depth[y] >= 1 << j) {
                x = f[x][j];
            }
        }
        for(let j = m - 1; j >= 0; --j){
            if (f[x][j] !== f[y][j]) {
                x = f[x][j];
                y = f[y][j];
            }
        }
        if (x !== y) {
            x = p[x];
        }
        const w = dist[u] + dist[v] - 2 * dist[x];
        if (2 * (dist[u] - dist[x]) >= w) {
            let cur = u;
            for(let j = m - 1; j >= 0; --j){
                const k = f[cur][j];
                if (depth[k] >= depth[x] && 2 * (dist[u] - dist[k]) < w) {
                    cur = k;
                }
            }
            ans.push(p[cur]);
        } else {
            let cur = v;
            for(let j = m - 1; j >= 0; --j){
                const k = f[cur][j];
                if (depth[k] > depth[x] && 2 * (dist[u] + dist[k] - 2 * dist[x]) >= w) {
                    cur = k;
                }
            }
            ans.push(cur);
        }
    }
    return ans;
}
```

### Go

> 源码：[3585 Find Weighted Median Node in Tree.go](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-weighted-median-node-in-tree/description/

func findMedian(n int, edges [][]int, queries [][]int) []int {
	m := bits.Len(uint(n))
	g := make([][][2]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], [2]int{v, w})
		g[v] = append(g[v], [2]int{u, w})
	}
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, m)
	}
	p := make([]int, n)
	depth := make([]int, n)
	dist := make([]int, n)
	q := []int{0}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		f[i][0] = p[i]
		for j := 1; j < m; j++ {
			f[i][j] = f[f[i][j-1]][j-1]
		}
		for _, nxt := range g[i] {
			j, w := nxt[0], nxt[1]
			if j != p[i] {
				p[j] = i
				depth[j] = depth[i] + 1
				dist[j] = dist[i] + w
				q = append(q, j)
			}
		}
	}
	ans := make([]int, len(queries))
	for i, qq := range queries {
		u, v := qq[0], qq[1]
		if u == v {
			ans[i] = u
			continue
		}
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
		w := dist[u] + dist[v] - 2*dist[x]
		if 2*(dist[u]-dist[x]) >= w {
			cur := u
			for j := m - 1; j >= 0; j-- {
				k := f[cur][j]
				if depth[k] >= depth[x] && 2*(dist[u]-dist[k]) < w {
					cur = k
				}
			}
			ans[i] = p[cur]
		} else {
			cur := v
			for j := m - 1; j >= 0; j-- {
				k := f[cur][j]
				if depth[k] > depth[x] && 2*(dist[u]+dist[k]-2*dist[x]) >= w {
					cur = k
				}
			}
			ans[i] = cur
		}
	}
	return ans
}
```

### Rust

> 源码：[3585 Find Weighted Median Node in Tree.rs](./3585%20Find%20Weighted%20Median%20Node%20in%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-weighted-median-node-in-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_median(n: i32, edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let m = 32 - (n as u32).leading_zeros() as usize;
        let mut g = vec![vec![]; n];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            g[u].push((v, w));
            g[v].push((u, w));
        }
        let mut f = vec![vec![0; m]; n];
        let mut p = vec![0; n];
        let mut depth = vec![0; n];
        let mut dist = vec![0i64; n];
        let mut q = VecDeque::new();
        q.push_back(0);
        while let Some(i) = q.pop_front() {
            f[i][0] = p[i];
            for j in 1..m {
                f[i][j] = f[f[i][j - 1]][j - 1];
            }
            for &(j, w) in &g[i] {
                if j != p[i] {
                    p[j] = i;
                    depth[j] = depth[i] + 1;
                    dist[j] = dist[i] + w;
                    q.push_back(j);
                }
            }
        }
        let mut ans = Vec::with_capacity(queries.len());
        for qq in &queries {
            let u = qq[0] as usize;
            let v = qq[1] as usize;
            if u == v {
                ans.push(u as i32);
                continue;
            }
            let (mut x, mut y) = (u, v);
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
            let w = dist[u] + dist[v] - 2 * dist[x];
            if 2 * (dist[u] - dist[x]) >= w {
                let mut cur = u;
                for j in (0..m).rev() {
                    let k = f[cur][j];
                    if depth[k] >= depth[x] && 2 * (dist[u] - dist[k]) < w {
                        cur = k;
                    }
                }
                ans.push(p[cur] as i32);
            } else {
                let mut cur = v;
                for j in (0..m).rev() {
                    let k = f[cur][j];
                    if depth[k] > depth[x] && 2 * (dist[u] + dist[k] - 2 * dist[x]) >= w {
                        cur = k;
                    }
                }
                ans.push(cur as i32);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3585](https://leetcode.cn/problems/find-weighted-median-node-in-tree/description/) · [LeetCode #3585](https://leetcode.com/problems/find-weighted-median-node-in-tree/description/)。
