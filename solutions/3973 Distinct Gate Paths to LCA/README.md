# [3973. 通往最近公共祖先的不同门径 (Distinct Gate Paths to LCA) 🔒](https://leetcode.cn/problems/distinct-gate-paths-to-lca/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-gate-paths-to-lca/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-gate-paths-to-lca/description/) | 源码：[JavaScript](./3973%20Distinct%20Gate%20Paths%20to%20LCA.js) · [Go](./3973%20Distinct%20Gate%20Paths%20to%20LCA.go) · [Rust](./3973%20Distinct%20Gate%20Paths%20to%20LCA.rs)

## 题目描述

<p>给定一棵以节点 0 为根的无向树，共有 <code>n</code> 个节点，编号为 0 到 <code>n - 1</code>。树由数组 <code>parent</code> 表示，其中 <code>parent[i]</code> 表示节点 <code>i</code> 的父节点。</p>

<p>每个节点 <code>i</code> 都拥有三种类型的门，由二维数组 <code>gates</code> 给出，其中 <code>gates[i] = [red<sub>i</sub>, blue<sub>i</sub>, white<sub>i</sub>]</code> 分别表示节点 <code>i</code> 上&nbsp;<strong>红门</strong>、<strong>蓝门&nbsp;</strong>和&nbsp;<strong>白门&nbsp;</strong>的数量。</p>

<ul>
	<li><strong>红门（Red）</strong>：只能使用&nbsp;<strong>红卡&nbsp;</strong>通过。</li>
	<li><strong>蓝门（Blue）</strong>：只能使用&nbsp;<strong>蓝卡&nbsp;</strong>通过。</li>
	<li><strong>白门（White）</strong>：可以使用&nbsp;<strong>任意颜色&nbsp;</strong>的卡通过，但通过后会&nbsp;<strong>翻转&nbsp;</strong>卡片颜色。</li>
</ul>

<p>Alice 和 Bob 分别从给定节点出发，初始持有一张红卡或蓝卡（<code>1</code> 表示红卡，<code>0</code> 表示蓝卡）。两人需要&nbsp;<strong>独立地&nbsp;</strong>沿着树&nbsp;<strong>向上移动</strong>，直到到达他们的&nbsp;<strong>最近公共祖先（LCA）</strong>。</p>

<p>对于每一步移动，只有当当前节点存在至少一个能够被当前卡片使用的门时，才能从该节点移动到父节点。<strong>白门可以被使用任意次，每次都会翻转卡片颜色。</strong></p>

<p><strong>移动规则（一次移动指从 <code>u</code> 移动到 <code>parent[u]</code>）：</strong></p>

<ul>
	<li>只能沿树向上朝根节点移动。</li>
	<li>在节点 <code>u</code>，必须选择&nbsp;<strong>恰好一个&nbsp;</strong>具体的门实例。即使多个门类型相同，它们也视为&nbsp;<strong>不同的门实例</strong>，分别计数。</li>
	<li>若当前持有&nbsp;<strong>红卡</strong>：可以使用一个红门并保持红卡；或使用一个白门，并将卡片变为蓝卡。</li>
	<li>若当前持有&nbsp;<strong>蓝卡</strong>：可以使用一个蓝门并保持蓝卡；或使用一个白门，并将卡片变为红卡。</li>
	<li>若当前节点不存在可使用的门，则移动序列立即终止。</li>
</ul>

<p>同时给定一个二维数组 <code>queries</code>，其中 <code>queries[i] = [aNode<sub>i</sub>, aCard<sub>i</sub>, bNode<sub>i</sub>, bCard<sub>i</sub>]</code>：</p>

<ul>
	<li><code>aNode<sub>i</sub></code>、<code>aCard<sub>i</sub></code>：表示 Alice 的起始节点及初始卡片。</li>
	<li><code>bNode<sub>i</sub></code>、<code>bCard<sub>i</sub></code>：表示 Bob 的起始节点及初始卡片。</li>
</ul>

<p>对于每个查询，计算 Alice 和 Bob 分别成功到达其&nbsp;<strong>最近公共祖先（LCA）</strong>的<strong>不同合法方案数</strong>，结果对 <code>10<sup>9</sup> + 7</code> 取模。</p>

<p>所有查询计算完成后，返回这些结果的&nbsp;<strong>按位异或（bitwise XOR）</strong>值。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>若 Alice 或 Bob 任意一人的门使用方案不同，则认为两种方案不同。</li>
	<li>若某人起始时已经位于 <strong>LCA</strong>，则该人的方案数记为 1。</li>
	<li><strong>最近公共祖先（LCA）</strong>定义为：节点 <code>a</code> 与节点 <code>b</code> 的最低公共祖先（节点本身也视为自己的祖先）。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, parent = [-1,0,0], gates = [[1,0,1],[0,1,1],[1,1,0]], queries = [[1,0,2,0],[1,1,2,0],[1,0,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th align="center"><code>i</code></th>
			<th align="center">Alice<br />
			[节点, 卡片]</th>
			<th align="center">Bob<br />
			[节点, 卡片]</th>
			<th align="center">LCA</th>
			<th align="center">Alice<br />
			路径</th>
			<th align="center">Bob<br />
			路径</th>
			<th align="center">Alice<br />
			方案数</th>
			<th align="center">Bob<br />
			方案数</th>
			<th align="center">总方案数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center">0</td>
			<td align="center">[1, 0]：蓝卡</td>
			<td align="center">[2, 0]：蓝卡</td>
			<td align="center">0</td>
			<td align="center">1 → 0</td>
			<td align="center">2 → 0</td>
			<td align="center">2（节点 1 的 1 个蓝门 + 1 个白门）</td>
			<td align="center">1（节点 2 的 1 个蓝门）</td>
			<td align="center">2 × 1 = 2</td>
		</tr>
		<tr>
			<td align="center">1</td>
			<td align="center">[1, 1]：红卡</td>
			<td align="center">[2, 0]：蓝卡</td>
			<td align="center">0</td>
			<td align="center">1 → 0</td>
			<td align="center">2 → 0</td>
			<td align="center">1（节点 1 的 1 个白门）</td>
			<td align="center">1（节点 2 的 1 个蓝门）</td>
			<td align="center">1 × 1 = 1</td>
		</tr>
		<tr>
			<td align="center">2</td>
			<td align="center">[1, 0]：蓝卡</td>
			<td align="center">[2, 1]：红卡</td>
			<td align="center">0</td>
			<td align="center">1 → 0</td>
			<td align="center">2 → 0</td>
			<td align="center">2（节点 1 的 1 个蓝门 + 1 个白门）</td>
			<td align="center">1（节点 2 的 1 个红门）</td>
			<td align="center">2 × 1 = 2</td>
		</tr>
	</tbody>
</table>

<p>因此，所有结果按位异或为：<code>2 XOR 1 XOR 2 = 1</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, parent = [-1,0,1], gates = [[0,1,2],[1,0,1],[0,0,3]], queries = [[2,0,1,0],[2,1,0,0],[1,1,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<div class="example-block">
<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th align="center"><code>i</code></th>
			<th align="center">Alice<br />
			[节点, 卡片]</th>
			<th align="center">Bob<br />
			[节点, 卡片]</th>
			<th align="center">LCA</th>
			<th align="center">Alice 路径</th>
			<th align="center">Bob 路径</th>
			<th align="center">Alice 方案数</th>
			<th align="center">Bob 方案数</th>
			<th align="center">总方案数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center">0</td>
			<td align="center">[2, 0]：蓝卡</td>
			<td align="center">[1, 0]：蓝卡</td>
			<td align="center">1</td>
			<td align="center">2 → 1</td>
			<td align="center">1</td>
			<td align="center">3（节点 2 的 3 个白门）</td>
			<td align="center">1（无需移动）</td>
			<td align="center">3 × 1 = 3</td>
		</tr>
		<tr>
			<td align="center">1</td>
			<td align="center">[2, 1]：红卡</td>
			<td align="center">[0, 0]：蓝卡</td>
			<td align="center">0</td>
			<td align="center">2 → 1 → 0</td>
			<td align="center">0</td>
			<td align="center">3（节点 2 的 3 个白门）× 1（节点 1 的 1 个白门）= 3</td>
			<td align="center">1（无需移动）</td>
			<td align="center">3 × 1 = 3</td>
		</tr>
		<tr>
			<td align="center">2</td>
			<td align="center">[1, 1]：红卡</td>
			<td align="center">[2, 1]：红卡</td>
			<td align="center">1</td>
			<td align="center">1</td>
			<td align="center">2 → 1</td>
			<td align="center">1（无需移动）</td>
			<td align="center">3（节点 2 的 3 个白门）</td>
			<td align="center">1 × 3 = 3</td>
		</tr>
	</tbody>
</table>

<p>因此，所有结果按位异或为：<code>3 XOR 3 XOR 3 = 3</code>。</p>

<p>&nbsp;</p>
</div>
</div>

<p><strong>提示</strong>​​​：</p>

<ul>
	<li><code>2 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>n == parent.length == gates.length</code></li>
	<li><code>parent[0] == -1</code></li>
	<li>对于&nbsp;<code>[1, n - 1]</code>&nbsp;中的 <code>i</code>，<code>0 &lt;= parent[i] &lt; n</code></li>
	<li><code>gates[i] == [red<sub>i</sub>, blue<sub>i</sub>, white<sub>i</sub>]</code></li>
	<li><code>0 &lt;= red<sub>i</sub>, blue<sub>i</sub>, white<sub>i</sub> &lt;= 10</code></li>
	<li><code>1 &lt;= queries.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>queries[i] = [aNode<sub>i</sub>, aCard<sub>i</sub>, bNode<sub>i</sub>, bCard<sub>i</sub>]</code></li>
	<li><code>0 &lt;= aNode<sub>i</sub>, bNode<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>0 &lt;= aCard<sub>i</sub>, bCard<sub>i</sub> &lt;= 1</code></li>
	<li>输入保证数组&nbsp;<code>parent</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两人独立沿父边上升到 LCA，每步消耗当前颜色能用的一扇门，白门翻转颜色。询问多、树结构固定，不能每次模拟逐步走。
>
> 对每个结点预处理「持红/蓝卡向上能走多远、有多少种门序列」，或把门数视为组合数沿倍增表合并。询问时把 Alice、Bob 两段路径的方案相乘。
>
> 仓库中该题尚无实现代码，思考止于「树上倍增合并门组合」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each person climbs independently to the LCA, spending one usable gate per step; a white gate flips the card. Many queries on a fixed tree forbid per-query simulation.
>
> Precompute, for each node, how far a red or blue card can climb and in how many gate sequences, merging counts on a binary-lifting table. A query multiplies Alice’s and Bob’s path counts.
>
> This directory has no implemented solution yet; the walkthrough stops at lifting gate combinations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树结构、门信息 gates 与查询"]) --> A["DFS 求树深度并预处理倍增祖先表"]
    A --> B["沿倍增路径合并红蓝卡起始状态门径转移方案数"]
    B --> C["对每次查询求两人起点 u、v 的最近公共祖先 LCA"]
    C --> D["倍增跃迁分别计算 u 与 v 上升到 LCA 的方案向量"]
    D --> E["合并两人到达 LCA 的红蓝方案数并相乘取模"]
    E --> Z(["返回全部查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3973 Distinct Gate Paths to LCA.js](./3973%20Distinct%20Gate%20Paths%20to%20LCA.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/
 */

var distinctPaths = function(n, parent, gates, queries) {
  const MOD = 1000000007;
  const mulMod = (a, b) => (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;

  const adj = Array.from({ length: n }, () => []);
  for (let u = 0; u < n; u++) {
    if (parent[u] !== -1) adj[parent[u]].push(u);
  }

  const depth = new Int32Array(n);
  const stk = [0];
  while (stk.length > 0) {
    const u = stk.pop();
    const children = adj[u];
    const d = depth[u] + 1;
    for (let i = 0; i < children.length; i++) {
      const v = children[i];
      depth[v] = d;
      stk.push(v);
    }
  }

  const LOG = n <= 1 ? 1 : (32 - Math.clz32(n - 1));
  const totalSize = LOG * n;
  const par = new Int32Array(totalSize).fill(-1);
  const cBB = new Int32Array(totalSize);
  const cBR = new Int32Array(totalSize);
  const cRB = new Int32Array(totalSize);
  const cRR = new Int32Array(totalSize);

  for (let u = 0; u < n; u++) {
    par[u] = parent[u];
    const g = gates[u];
    cBB[u] = g[1] % MOD;
    cBR[u] = g[2] % MOD;
    cRB[u] = g[2] % MOD;
    cRR[u] = g[0] % MOD;
  }

  for (let k = 1; k < LOG; k++) {
    const prevOff = (k - 1) * n;
    const curOff = k * n;
    for (let u = 0; u < n; u++) {
      const p = par[prevOff + u];
      if (p === -1) continue;
      par[curOff + u] = par[prevOff + p];
      const i1 = prevOff + u;
      const i2 = prevOff + p;
      const xBB = cBB[i1], xBR = cBR[i1], xRB = cRB[i1], xRR = cRR[i1];
      const yBB = cBB[i2], yBR = cBR[i2], yRB = cRB[i2], yRR = cRR[i2];
      cBB[curOff + u] = (mulMod(xBB, yBB) + mulMod(xBR, yRB)) % MOD;
      cBR[curOff + u] = (mulMod(xBB, yBR) + mulMod(xBR, yRR)) % MOD;
      cRB[curOff + u] = (mulMod(xRB, yBB) + mulMod(xRR, yRB)) % MOD;
      cRR[curOff + u] = (mulMod(xRB, yBR) + mulMod(xRR, yRR)) % MOD;
    }
  }

  const lca = (a, b) => {
    if (depth[a] < depth[b]) {
      const tmp = a; a = b; b = tmp;
    }
    let d = depth[a] - depth[b];
    for (let k = 0; d > 0; k++, d >>= 1) {
      if (d & 1) a = par[k * n + a];
    }
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--) {
      const off = k * n;
      if (par[off + a] !== par[off + b]) {
        a = par[off + a];
        b = par[off + b];
      }
    }
    return par[a];
  };

  const count = (u, card, t) => {
    if (u === t) return 1;
    let d = depth[u] - depth[t];
    let b = card === 0 ? 1 : 0;
    let r = card === 1 ? 1 : 0;
    for (let k = 0; d > 0; k++, d >>= 1) {
      if (!(d & 1)) continue;
      const idx = k * n + u;
      const nb = (mulMod(b, cBB[idx]) + mulMod(r, cRB[idx])) % MOD;
      const nr = (mulMod(b, cBR[idx]) + mulMod(r, cRR[idx])) % MOD;
      b = nb;
      r = nr;
      u = par[idx];
    }
    return (b + r) % MOD;
  };

  let result = 0;
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    const l = lca(q[0], q[2]);
    const ways = mulMod(count(q[0], q[1], l), count(q[2], q[3], l));
    result ^= ways;
  }
  return result;
};
```

### Go

> 源码：[3973 Distinct Gate Paths to LCA.go](./3973%20Distinct%20Gate%20Paths%20to%20LCA.go)

```go
// @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/

import "math/bits"

func distinctPaths(n int, parent []int, gates [][]int, queries [][]int) int {
	const mod = int64(1000000007)

	adj := make([][]int, n)
	for u := 0; u < n; u++ {
		if parent[u] != -1 {
			adj[parent[u]] = append(adj[parent[u]], u)
		}
	}

	depth := make([]int, n)
	stk := []int{0}
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		d := depth[u] + 1
		for _, v := range adj[u] {
			depth[v] = d
			stk = append(stk, v)
		}
	}

	logN := 1
	if n > 1 {
		logN = bits.Len(uint(n - 1))
	}
	totalSize := logN * n
	par := make([]int, totalSize)
	for i := range par {
		par[i] = -1
	}
	cBB := make([]int, totalSize)
	cBR := make([]int, totalSize)
	cRB := make([]int, totalSize)
	cRR := make([]int, totalSize)

	for u := 0; u < n; u++ {
		par[u] = parent[u]
		g := gates[u]
		cBB[u] = int(int64(g[1]) % mod)
		cBR[u] = int(int64(g[2]) % mod)
		cRB[u] = int(int64(g[2]) % mod)
		cRR[u] = int(int64(g[0]) % mod)
	}

	for k := 1; k < logN; k++ {
		prevOff := (k - 1) * n
		curOff := k * n
		for u := 0; u < n; u++ {
			p := par[prevOff+u]
			if p == -1 {
				continue
			}
			par[curOff+u] = par[prevOff+p]
			i1 := prevOff + u
			i2 := prevOff + p
			xBB, xBR, xRB, xRR := int64(cBB[i1]), int64(cBR[i1]), int64(cRB[i1]), int64(cRR[i1])
			yBB, yBR, yRB, yRR := int64(cBB[i2]), int64(cBR[i2]), int64(cRB[i2]), int64(cRR[i2])
			cBB[curOff+u] = int((xBB*yBB + xBR*yRB) % mod)
			cBR[curOff+u] = int((xBB*yBR + xBR*yRR) % mod)
			cRB[curOff+u] = int((xRB*yBB + xRR*yRB) % mod)
			cRR[curOff+u] = int((xRB*yBR + xRR*yRR) % mod)
		}
	}

	lca := func(a, b int) int {
		if depth[a] < depth[b] {
			a, b = b, a
		}
		d := depth[a] - depth[b]
		for k := 0; d > 0; k, d = k+1, d>>1 {
			if d&1 != 0 {
				a = par[k*n+a]
			}
		}
		if a == b {
			return a
		}
		for k := logN - 1; k >= 0; k-- {
			off := k * n
			if par[off+a] != par[off+b] {
				a = par[off+a]
				b = par[off+b]
			}
		}
		return par[a]
	}

	count := func(u, card, t int) int64 {
		if u == t {
			return 1
		}
		d := depth[u] - depth[t]
		var b, r int64
		if card == 0 {
			b = 1
		} else {
			r = 1
		}
		for k := 0; d > 0; k, d = k+1, d>>1 {
			if d&1 == 0 {
				continue
			}
			idx := k*n + u
			nb := (b*int64(cBB[idx]) + r*int64(cRB[idx])) % mod
			nr := (b*int64(cBR[idx]) + r*int64(cRR[idx])) % mod
			b = nb
			r = nr
			u = par[idx]
		}
		return (b + r) % mod
	}

	result := 0
	for _, q := range queries {
		l := lca(q[0], q[2])
		ways := int((count(q[0], q[1], l) * count(q[2], q[3], l)) % mod)
		result ^= ways
	}
	return result
}
```

### Rust

> 源码：[3973 Distinct Gate Paths to LCA.rs](./3973%20Distinct%20Gate%20Paths%20to%20LCA.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/

impl Solution {
    pub fn distinct_paths(
        n: i32,
        parent: Vec<i32>,
        gates: Vec<Vec<i32>>,
        queries: Vec<Vec<i32>>,
    ) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for (u, &p) in parent.iter().enumerate() {
            if p != -1 {
                adj[p as usize].push(u);
            }
        }

        let mut depth = vec![0usize; n];
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            let d = depth[u] + 1;
            for &v in &adj[u] {
                depth[v] = d;
                stk.push(v);
            }
        }

        let log = if n <= 1 {
            1
        } else {
            (usize::BITS - (n - 1).leading_zeros()) as usize
        };
        let total_size = log * n;
        let mut par = vec![-1i32; total_size];
        let mut c_bb = vec![0i64; total_size];
        let mut c_br = vec![0i64; total_size];
        let mut c_rb = vec![0i64; total_size];
        let mut c_rr = vec![0i64; total_size];

        for u in 0..n {
            par[u] = parent[u];
            let g = &gates[u];
            c_bb[u] = (g[1] as i64) % MOD;
            c_br[u] = (g[2] as i64) % MOD;
            c_rb[u] = (g[2] as i64) % MOD;
            c_rr[u] = (g[0] as i64) % MOD;
        }

        for k in 1..log {
            let prev_off = (k - 1) * n;
            let cur_off = k * n;
            for u in 0..n {
                let p = par[prev_off + u];
                if p == -1 {
                    continue;
                }
                let p_us = p as usize;
                par[cur_off + u] = par[prev_off + p_us];
                let i1 = prev_off + u;
                let i2 = prev_off + p_us;
                let (x_bb, x_br, x_rb, x_rr) = (c_bb[i1], c_br[i1], c_rb[i1], c_rr[i1]);
                let (y_bb, y_br, y_rb, y_rr) = (c_bb[i2], c_br[i2], c_rb[i2], c_rr[i2]);
                c_bb[cur_off + u] = (x_bb * y_bb + x_br * y_rb) % MOD;
                c_br[cur_off + u] = (x_bb * y_br + x_br * y_rr) % MOD;
                c_rb[cur_off + u] = (x_rb * y_bb + x_rr * y_rb) % MOD;
                c_rr[cur_off + u] = (x_rb * y_br + x_rr * y_rr) % MOD;
            }
        }

        let lca = |mut a: usize, mut b: usize| -> usize {
            if depth[a] < depth[b] {
                std::mem::swap(&mut a, &mut b);
            }
            let mut d = depth[a] - depth[b];
            let mut k = 0;
            while d > 0 {
                if d & 1 == 1 {
                    a = par[k * n + a] as usize;
                }
                k += 1;
                d >>= 1;
            }
            if a == b {
                return a;
            }
            for k in (0..log).rev() {
                let off = k * n;
                if par[off + a] != par[off + b] {
                    a = par[off + a] as usize;
                    b = par[off + b] as usize;
                }
            }
            par[a] as usize
        };

        let count = |mut u: usize, card: i32, t: usize| -> i64 {
            if u == t {
                return 1;
            }
            let mut d = depth[u] - depth[t];
            let mut b = if card == 0 { 1i64 } else { 0i64 };
            let mut r = if card == 1 { 1i64 } else { 0i64 };
            let mut k = 0;
            while d > 0 {
                if d & 1 == 1 {
                    let idx = k * n + u;
                    let nb = (b * c_bb[idx] + r * c_rb[idx]) % MOD;
                    let nr = (b * c_br[idx] + r * c_rr[idx]) % MOD;
                    b = nb;
                    r = nr;
                    u = par[idx] as usize;
                }
                k += 1;
                d >>= 1;
            }
            (b + r) % MOD
        };

        let mut result = 0i32;
        for q in queries {
            let u = q[0] as usize;
            let v = q[2] as usize;
            let l = lca(u, v);
            let ways = (count(u, q[1], l) * count(v, q[3], l)) % MOD;
            result ^= ways as i32;
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3973](https://leetcode.cn/problems/distinct-gate-paths-to-lca/description/) · [LeetCode #3973](https://leetcode.com/problems/distinct-gate-paths-to-lca/description/)。
