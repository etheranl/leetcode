# [4100. 平衡异或路径的最小开销 (Minimum Cost Path With Even XOR Parity)](https://leetcode.cn/problems/minimum-cost-path-with-even-xor-parity/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-even-xor-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/) | 源码：[JavaScript](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.js) · [Go](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.go) · [Rust](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.rs)

## 题目描述

<p>给你一棵含有 <code>n</code> 个节点的树，节点编号从 0 到 <code>n - 1</code>，用一个二维整数数组 <code>edges</code> 表示。<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间的一条边，其开销为 <code>c<sub>i</sub></code>。</p>

<p>同时给你一个长度为 <code>n</code> 的整数数组 <code>values</code>，其中 <code>values[i]</code> 是节点 <code>i</code> 的值。</p>

<p>如果两个&nbsp;<strong>不同&nbsp;</strong>节点之间的路径上所有节点（包括两个端点）的值的按位异或结果在二进制表示中含有&nbsp;<strong>偶数&nbsp;</strong>个置位，则称该路径为 <strong>平衡异或</strong> 路径。</p>

<p>一条路径的&nbsp;<strong>开销&nbsp;</strong>是其所有边开销的总和。</p>

<p>返回一条平衡异或路径的&nbsp;<strong>最小开销&nbsp;</strong>。如果不存在这样的路径，返回 -1。</p>

<p><strong>置位&nbsp;</strong>是指一个数字的二进制表示中值为 1 的位。数字 0 含有零个置位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/4763e1ffdrawio.png" style="width: 300px; height: 300px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,4],[0,2,6],[0,3,3],[3,4,5]], values = [3,1,7,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>
<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">平衡异或路径</th>
			<th style="padding: 5px; text-align: center;">异或值</th>
			<th style="padding: 5px; text-align: center;">总开销</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 2</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 7 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 6 = 10</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 1 = 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 3 = 7</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 3 - 4</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 1 XOR 3 = 0</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 3 + 5 = 12</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>2 - 0 - 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>7 XOR 3 XOR 1 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>6 + 3 = 9</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>2 - 0 - 3 - 4</code></td>
			<td style="padding: 5px; text-align: center;"><code>7 XOR 3 XOR 1 XOR 3 = 6</code></td>
			<td style="padding: 5px; text-align: center;"><code>6 + 3 + 5 = 14</code></td>
		</tr>
	</tbody>
</table>
<p>最小开销为 7，由路径 <code>1 - 0 - 3</code> 达成。因此，答案为 7。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/4763e2drawio.png" style="width: 300px; height: 132px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,5],[1,2,10]], values = [1,7,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">平衡异或路径</th>
			<th style="padding: 5px; text-align: center;">异或值</th>
			<th style="padding: 5px; text-align: center;">总开销</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>0 - 1</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 7 = 6</code></td>
			<td style="padding: 5px; text-align: center;"><code>5</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>0 - 1 - 2</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 7 XOR 3 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>5 + 10 = 15</code></td>
		</tr>
	</tbody>
</table>

<p>最小开销为 5，由路径 <code>0 - 1</code> 达成。因此，答案为 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="./images/4743e3drawio.png" style="width: 300px; height: 215px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,5],[0,2,7],[0,3,9]], values = [1,3,5,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>任意两个不同节点之间的路径异或值在二进制下都含有奇数个置位。</li>
	<li>因此，不存在平衡异或路径，所以答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>]</code>
	<ul>
		<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
		<li><code>1 &lt;= c<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	</ul>
	</li>
	<li><code>values.length == n</code></li>
	<li><code>1 &lt;= values[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算性质 + 贪心

> **思考**
>
> 二进制置位个数的奇偶性对按位异或满足同态性质：$\text{parity}(a \oplus b) = \text{parity}(a) \oplus \text{parity}(b)$。因此一条路径是平衡异或路径，当且仅当路径上所有节点值置位奇偶性的异或和为 $0$（即奇数置位节点的个数为偶数）。
>
> 题目中所有边权严格为正（$c_i \ge 1$），因此开销最小的平衡异或路径不可能真包含一条更短的平衡异或子路径。把每个节点按奇偶性染成 $0$ 或 $1$：
>
> - 长度为 $1$ 的边：$0\text{-}0$ 或 $1\text{-}1$ 直接合法；
> - 长度为 $2$ 的路径：若不含合法单边，两端奇偶必与中间相反，只有 $1\text{-}0\text{-}1$ 合法；
> - 长度 $\ge 3$ 的路径：若存在同色相邻点，则该单边严格更优；若全程 $0, 1$ 严格交替，其前 $4$ 个点（$0\text{-}1\text{-}0\text{-}1$ 或 $1\text{-}0\text{-}1\text{-}0$）中必然包含一条 $1\text{-}0\text{-}1$ 子路径，开销严格更小！
>
> 结论非常惊人：最优平衡异或路径的长度**只能是 $1$ 或 $2$**！连树和邻接表都不必建，扫一遍所有边就能 $O(n)$ 出答案。

我们用位折叠函数 $\textit{parity}(x)$ 在 $O(1)$ 时间内计算 $x$ 二进制中 $1$ 的个数的奇偶性（依次将高 $16, 8, 4, 2, 1$ 位异或到低位后取最低位）。

维护一个长度为 $n$ 的数组 $\textit{mn}$（初始化为 $\infty$），其中 $\textit{mn}[u]$ 记录当前已遍历到的、连接偶奇偶性节点 $u$（$\textit{parity} = 0$）与某个奇奇偶性邻居（$\textit{parity} = 1$）的最小边权；用 $\textit{result}$ 记录最小开销，初始为 $\infty$。

遍历每条边 $(u, v, c)$，计算 $i = \textit{parity}(\textit{values}[u])$ 和 $j = \textit{parity}(\textit{values}[v])$：

1. 若 $i = j$：该单边本身就是一条平衡异或路径（$0\text{-}0$ 或 $1\text{-}1$），直接用 $c$ 更新 $\textit{result}$。
2. 若 $i \ne j$：若 $i > j$ 则交换 $u$ 和 $v$，确保 $u$ 的奇偶性为 $0$、$v$ 的奇偶性为 $1$。将当前边与此前连向 $u$ 的最小 $0\text{-}1$ 边拼成一条 $1\text{-}0\text{-}1$ 路径，用 $\textit{mn}[u] + c$ 更新 $\textit{result}$，然后用 $c$ 更新 $\textit{mn}[u]$。

遍历结束后，若 $\textit{result}$ 仍为 $\infty$ 返回 $-1$，否则返回 $\textit{result}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: Bitwise Properties + Greedy

> **Thinking**
>
> The parity of the number of set bits is homomorphic with respect to bitwise XOR: $\text{parity}(a \oplus b) = \text{parity}(a) \oplus \text{parity}(b)$. Therefore, a path is a balanced XOR path if and only if the XOR of the set-bit parities of all node values along the path is $0$ (i.e., the number of nodes with odd set-bit parity is even).
>
> Since all edge weights in the problem are strictly positive ($c_i \ge 1$), a minimum-cost balanced XOR path cannot strictly contain a shorter balanced XOR subpath. Color each node $0$ or $1$ according to its parity:
>
> - Length-$1$ edge: $0\text{-}0$ or $1\text{-}1$ is immediately valid;
> - Length-$2$ path: if it contains no valid single edge, its two endpoints must have the opposite parity from the middle node, so only $1\text{-}0\text{-}1$ is valid;
> - Path of length $\ge 3$: if any two adjacent nodes have the same color, that single edge is strictly better; if the path strictly alternates between $0$ and $1$, its first $4$ nodes ($0\text{-}1\text{-}0\text{-}1$ or $1\text{-}0\text{-}1\text{-}0$) must contain a $1\text{-}0\text{-}1$ subpath with strictly smaller cost!
>
> The conclusion is remarkable: an optimal balanced XOR path can **only have length $1$ or $2$**! We do not even need to build the tree or an adjacency list—a single pass over all edges gives the answer in $O(n)$ time.

We use a bit-folding function $\textit{parity}(x)$ to compute the parity of the number of $1$ bits in $x$ in $O(1)$ time (successively XORing the upper $16, 8, 4, 2, 1$ bits into the lower bits and taking the lowest bit).

Maintain an array $\textit{mn}$ of length $n$ (initialized to $\infty$), where $\textit{mn}[u]$ stores the minimum edge weight seen so far connecting an even-parity node $u$ ($\textit{parity} = 0$) to an odd-parity neighbor ($\textit{parity} = 1$), and initialize $\textit{result}$ to $\infty$.

Iterate over each edge $(u, v, c)$ and compute $i = \textit{parity}(\textit{values}[u])$ and $j = \textit{parity}(\textit{values}[v])$:

1. If $i = j$: this single edge is itself a balanced XOR path ($0\text{-}0$ or $1\text{-}1$), so update $\textit{result}$ directly with $c$.
2. If $i \ne j$: swap $u$ and $v$ if $i > j$ so that $u$ has parity $0$ and $v$ has parity $1$. Combine this edge with the minimum $0\text{-}1$ edge incident to $u$ seen so far to form a $1\text{-}0\text{-}1$ path, update $\textit{result}$ with $\textit{mn}[u] + c$, and then update $\textit{mn}[u]$ with $c$.

After the traversal ends, return $-1$ if $\textit{result}$ is still $\infty$, or $\textit{result}$ otherwise.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点权值 values"]) --> A["计算每个节点值二进制 1 个数的奇偶性 parity[u]"]
    A --> B["由异或同态性等价转化为路径上奇偶性异或和为 0"]
    B --> C["遍历各节点邻接边权并维护最小关联边开销 mn[u]"]
    C --> D["结合正边权性质枚举长度 1 或 2 的极小平衡路径"]
    D --> Z(["返回最小激活总开销"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4100 Minimum Cost Path With Even XOR Parity.js](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function(edges, values) {
  function parity(x) {
    x ^= x >>> 16;
    x ^= x >>> 8;
    x ^= x >>> 4;
    x ^= x >>> 2;
    x ^= x >>> 1;
    return x & 1;
  }

  const n = values.length;
  const mn = new Float64Array(n).fill(Infinity);
  let result = Infinity;

  for (let k = 0; k < edges.length; k++) {
    let u = edges[k][0], v = edges[k][1];
    const c = edges[k][2];
    const i = parity(values[u]), j = parity(values[v]);
    if (i === j) {
      if (c < result) result = c;
      continue;
    }
    if (i > j) {
      const tmp = u; u = v; v = tmp;
    }
    if (mn[u] + c < result) result = mn[u] + c;
    if (c < mn[u]) mn[u] = c;
  }
  return result === Infinity ? -1 : result;
};
```

### Go

> 源码：[4100 Minimum Cost Path With Even XOR Parity.go](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/

import (
	"math"
	"math/bits"
)
func minActivationCost1(edges [][]int, values []int) int {
	type edge struct{ to, c int }
	g := make([][]edge, len(values))
	for _, e := range edges {
		x, y, c := e[0], e[1], e[2]
		g[x] = append(g[x], edge{y, c})
		g[y] = append(g[y], edge{x, c})
	}

	const inf = math.MaxInt / 4
	ans := inf

	// pOnes 为根到 x 的路径异或和的二进制中的 1 的个数的奇偶性
	// 返回从 x 到子树 y 中节点的最小开销和（按照 pOnes 的奇偶性分别计算）
	var dfs func(int, int, int) [2]int
	dfs = func(x, fa, pOnes int) [2]int {
		pVal := bits.OnesCount(uint(values[x])) % 2
		pOnes ^= pVal
		minSum := [2]int{inf, inf}
		minSum[pOnes] = 0 // x 作为路径的端点

		for _, e := range g[x] {
			y := e.to
			if y == fa {
				continue
			}
			mn := dfs(y, x, pOnes)
			mn[0] += e.c
			mn[1] += e.c
			// 现在 mn 是从 x 到子树 y 中节点的最小开销和
			// 拼接从 x 到两棵子树中的路径（拼接后，路径在 x 拐弯）
			ans = min(ans, minSum[0]+mn[pVal], minSum[1]+mn[pVal^1])
			minSum[0] = min(minSum[0], mn[0])
			minSum[1] = min(minSum[1], mn[1])
		}

		return minSum
	}
	dfs(0, -1, 0)

	if ans < inf {
		return ans
	}
	return -1
}

func minActivationCost2(edges [][]int, values []int) int {
	const inf = math.MaxInt / 2
	ans := inf
	groups := make([][]int, len(values))

	for _, e := range edges {
		x, y, c := e[0], e[1], e[2]
		vx := bits.OnesCount(uint(values[x])) % 2
		vy := bits.OnesCount(uint(values[y])) % 2
		if vx == vy {
			ans = min(ans, c)
		} else if vx == 0 { // 此时 vy = 1
			// 三节点路径的点权必须是 1,0,1，中间的点权必须是 0
			groups[x] = append(groups[x], c)
		} else { // 此时 vy = 0 且 vx = 1
			groups[y] = append(groups[y], c)
		}
	}

	// 枚举三节点路径的中间节点
	for _, cs := range groups {
		// 枚举相邻边权，计算两数之和的最小值（枚举右维护左）
		mn := inf
		for _, c := range cs {
			ans = min(ans, mn+c)
			mn = min(mn, c)
		}
	}

	if ans < inf {
		return ans
	}
	return -1
}

func minActivationCost(edges [][]int, values []int) int {
	const inf = math.MaxInt / 2
	ans := inf
	mn := make([]int, len(values))
	for i := range mn {
		mn[i] = inf
	}

	for _, e := range edges {
		x, y, c := e[0], e[1], e[2]
		vx := bits.OnesCount(uint(values[x])) % 2
		vy := bits.OnesCount(uint(values[y])) % 2
		if vx == vy {
			ans = min(ans, c)
		} else if vx == 0 { // 此时 vy = 1
			ans = min(ans, mn[x]+c)
			mn[x] = min(mn[x], c)
		} else { // 此时 vy = 0 且 vx = 1
			ans = min(ans, mn[y]+c)
			mn[y] = min(mn[y], c)
		}
	}

	if ans < inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[4100 Minimum Cost Path With Even XOR Parity.rs](./4100%20Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/

impl Solution {
    pub fn min_activation_cost(edges: Vec<Vec<i32>>, values: Vec<i32>) -> i32 {
        const INF: i64 = i64::MAX / 4;
        let mut ans = INF;
        let mut mn = vec![INF; values.len()];

        for e in edges {
            let (x, y, c) = (e[0] as usize, e[1] as usize, e[2] as i64);
            let vx = (values[x] as u32).count_ones() & 1;
            let vy = (values[y] as u32).count_ones() & 1;
            if vx == vy {
                ans = ans.min(c);
            } else if vx == 0 {
                ans = ans.min(mn[x] + c);
                mn[x] = mn[x].min(c);
            } else {
                ans = ans.min(mn[y] + c);
                mn[y] = mn[y].min(c);
            }
        }

        if ans < INF {
            ans as i32
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4100](https://leetcode.cn/problems/minimum-cost-path-with-even-xor-parity/description/) · [LeetCode #4100](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/)。
