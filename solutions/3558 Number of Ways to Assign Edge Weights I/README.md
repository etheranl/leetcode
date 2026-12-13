# [3558. 给边赋权值的方案数 I (Number of Ways to Assign Edge Weights I)](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/description/) | 源码：[JavaScript](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.js) · [Go](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.go) · [Rust](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.rs)

## 题目描述

<p>给你一棵&nbsp;<code>n</code> 个节点的无向树，节点从 1 到 <code>n</code> 编号，树以节点 1 为根。树由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条边。</p>

<p>一开始，所有边的权重为 0。你可以将每条边的权重设为 <strong>1</strong> 或 <strong>2</strong>。</p>

<p>两个节点 <code>u</code> 和 <code>v</code> 之间路径的&nbsp;<strong>代价&nbsp;</strong>是连接它们路径上所有边的权重之和。</p>

<p>选择任意一个&nbsp;<strong>深度最大&nbsp;</strong>的节点 <code>x</code>。返回从节点 1 到 <code>x</code> 的路径中，边权重之和为&nbsp;<strong>奇数&nbsp;</strong>的赋值方式数量。</p>

<p>由于答案可能很大，返回它对 <code>10<sup>9</sup> + 7</code> 取模的结果。</p>

<p><strong>注意：</strong> 忽略从节点 1 到节点 <code>x</code>&nbsp;的路径外的所有边。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/1748074049-lsGWuV-screenshot-2025-03-24-at-060006.png" style="width: 200px; height: 72px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从节点 1 到节点 2 的路径有一条边（<code>1 → 2</code>）。</li>
	<li>将该边赋权为 1 会使代价为奇数，赋权为 2 则为偶数。因此，合法的赋值方式有 1 种。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img src="./images/1748074095-sRyffx-screenshot-2025-03-24-at-055820.png" style="width: 220px; height: 207px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[1,2],[1,3],[3,4],[3,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最大深度为 2，节点 4 和节点 5 都在该深度，可以选择任意一个。</li>
	<li>例如，从节点 1 到节点 4 的路径包括两条边（<code>1 → 3</code> 和 <code>3 → 4</code>）。</li>
	<li>将两条边赋权为 (1,2) 或 (2,1) 会使代价为奇数，因此合法赋值方式有 2 种。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 数学

> **思考**
>
> 从 $1$ 到最深叶子的路径有 $d$ 条边，每条赋 $1$ 或 $2$，代价为奇数当且仅当有奇数条 $1$。其余边任意。
>
> 从 $d$ 条中选奇数条的方案数为 $2^{d-1}$（ $d=0$ 时为 $0$）。DFS 求深度后快速幂即可。

我们先通过边构建出 $g$，其中 $g[u]$ 表示 $u$ 的所有邻接点。

接下来，我们使用一个函数 $\textit{dfs}$ 来求出树的深度 $d$，那么从 $d$ 中选出奇数个数的方案，就是答案。根据定理，从 $d$ 中选出奇数个数的方案数为 $2^{d-1}$，我们可以用快速幂求出答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Mathematics

> **Thinking**
>
> The path from $1$ to a deepest leaf has $d$ edges. Each edge is $1$ or $2$, and the cost is odd iff an odd number of them are $1$. Other edges are free.
>
> The number of odd-sized subsets of $d$ elements is $2^{d-1}$ ($0$ when $d=0$). DFS finds $d$; a fast power finishes the count.

First, we build an adjacency list $g$ from the edges, where $g[u]$ contains all neighbors of node $u$.

Next, we use a function $\textit{dfs}$ to compute the depth $d$ of the tree. The answer is the number of ways to choose an odd number of elements from $d$. According to a well-known combinatorial identity, the number of ways to choose an odd number of elements from a set of size $d$ is $2^{d-1}$. Therefore, we can compute the answer using fast exponentiation.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边集 edges"]) --> A["构建无向树邻接表"]
    A --> B["从节点 1 启动 DFS 求最大路径边数深度 d"]
    B --> C{"d 是否为 0?"}
    C -->|"是"| Z(["返回方案数 0"])
    C -->|"否"| D["用快速幂计算 2 的 d - 1 次方 mod (10^9 + 7)"]
    D --> E(["返回奇数边权路径方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3558 Number of Ways to Assign Edge Weights I.js](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/description/
 */

/**
 * @param {number[][]} edges
 * @return {number}
 */
function assignEdgeWeights(edges) {
    const mod = 1_000_000_007;
    const n = edges.length + 1;
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const dfs = (i, fa)=>{
        let res = 0;
        for (const j of g[i]){
            if (j !== fa) {
                res = Math.max(res, dfs(j, i) + 1);
            }
        }
        return res;
    };
    const pow = (a, n, mod)=>{
        let res = 1n;
        let x = BigInt(a);
        const m = BigInt(mod);
        while(n > 0){
            if (n & 1) {
                res = res * x % m;
            }
            x = x * x % m;
            n >>= 1;
        }
        return Number(res);
    };
    return pow(2, dfs(1, 0) - 1, mod);
}
```

### Go

> 源码：[3558 Number of Ways to Assign Edge Weights I.go](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/description/

func assignEdgeWeights(edges [][]int) int {
	const mod = 1_000_000_007

	n := len(edges) + 1
	g := make([][]int, n+1)

	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}

	var dfs func(int, int) int
	dfs = func(i, fa int) int {
		res := 0
		for _, j := range g[i] {
			if j != fa {
				res = max(res, dfs(j, i)+1)
			}
		}
		return res
	}

	return pow(2, dfs(1, 0)-1, mod)
}

func pow(a, n, mod int) int {
	res := 1
	for n > 0 {
		if n&1 > 0 {
			res = res * a % mod
		}
		a = a * a % mod
		n >>= 1
	}
	return res
}
```

### Rust

> 源码：[3558 Number of Ways to Assign Edge Weights I.rs](./3558%20Number%20of%20Ways%20to%20Assign%20Edge%20Weights%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/description/

impl Solution {
    fn dfs(graph: &[Vec<u32>], node: u32, parent: u32) -> u32 {
        graph[node as usize]
            .iter()
            .copied()
            .filter(|&child| child != parent)
            .map(|child| Self::dfs(graph, child, node))
            .max()
            .map_or(0, |depth| depth + 1)
    }

    fn get_depth(edges: Vec<Vec<i32>>) -> u32 {
        let mut graph = vec![Vec::new(); edges.len() + 1].into_boxed_slice();

        for edge in edges {
            let [x, y] = <[_; 2]>::map(edge.try_into().ok().unwrap(), |x| x.cast_unsigned() - 1);

            graph[x as usize].push(y);
            graph[y as usize].push(x);
        }

        Self::dfs(&graph, 0, u32::MAX)
    }

    fn exp_mod(mut base: u64, mut exponent: u32) -> u64 {
        const MODULUS: u64 = 1_000_000_007;

        let mut result = 1;

        if exponent != 0 {
            loop {
                if exponent & 1 != 0 {
                    result = result * base % MODULUS;

                    if exponent == 1 {
                        break;
                    }
                }

                exponent >>= 1;
                base = base * base % MODULUS;
            }
        }

        result
    }

    pub fn assign_edge_weights(edges: Vec<Vec<i32>>) -> i32 {
        let depth = Self::get_depth(edges);

        Self::exp_mod(2, depth - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3558](https://leetcode.cn/problems/number-of-ways-to-assign-edge-weights-i/description/) · [LeetCode #3558](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/description/)。
