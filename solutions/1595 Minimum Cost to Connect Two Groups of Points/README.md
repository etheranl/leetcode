# [1595. 连通两组点的最小成本 (Minimum Cost to Connect Two Groups of Points)](https://leetcode.cn/problems/minimum-cost-to-connect-two-groups-of-points/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`矩阵`、`二分图`、`图的匹配`、`最小费用流`、`SSP 算法`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-connect-two-groups-of-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/description/) | 源码：[JavaScript](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.js) · [Go](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.go) · [Rust](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.rs)

## 题目描述

<p>给你两组点，其中第一组中有 <code>size<sub>1</sub></code> 个点，第二组中有 <code>size<sub>2</sub></code> 个点，且 <code>size<sub>1</sub> &gt;= size<sub>2</sub></code> 。</p>

<p>任意两点间的连接成本 <code>cost</code> 由大小为 <code>size<sub>1</sub> x size<sub>2</sub></code> 矩阵给出，其中 <code>cost[i][j]</code> 是第一组中的点 <code>i</code> 和第二组中的点 <code>j</code> 的连接成本。<strong>如果两个组中的每个点都与另一组中的一个或多个点连接，则称这两组点是连通的。</strong>换言之，第一组中的每个点必须至少与第二组中的一个点连接，且第二组中的每个点必须至少与第一组中的一个点连接。</p>

<p>返回连通两组点所需的最小成本。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.jpg" style="height: 243px; width: 322px;"></p>

<pre><strong>输入：</strong>cost = [[15, 96], [36, 2]]
<strong>输出：</strong>17
<strong>解释：</strong>连通两组点的最佳方法是：
1--A
2--B
总成本为 17 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.jpg" style="height: 403px; width: 322px;"></p>

<pre><strong>输入：</strong>cost = [[1, 3, 5], [4, 1, 1], [1, 5, 3]]
<strong>输出：</strong>4
<strong>解释：</strong>连通两组点的最佳方法是：
1--A
2--B
2--C
3--A
最小成本为 4 。
请注意，虽然有多个点连接到第一组中的点 2 和第二组中的点 A ，但由于题目并不限制连接点的数目，所以只需要关心最低总成本。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>cost = [[2, 5, 1], [3, 4, 7], [8, 1, 2], [6, 2, 4], [3, 8, 8]]
<strong>输出：</strong>10
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>size<sub>1</sub> == cost.length</code></li>
	<li><code>size<sub>2</sub> == cost[i].length</code></li>
	<li><code>1 &lt;= size<sub>1</sub>, size<sub>2</sub> &lt;= 12</code></li>
	<li><code>size<sub>1</sub> &gt;=&nbsp;size<sub>2</sub></code></li>
	<li><code>0 &lt;= cost[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 动态规划

> **思考**
>
> 两组点之间连边，要求每点至少连一条，总费用最小。两侧至多 $12$ 个点，边的子集有 $2^{mn}$ 种，不能枚举；第二组可用 $n$ 位掩码表示「哪些点已被连上」。
>
> 令 $f[i][j]$ 为处理完第一组前 $i$ 个点、第二组连通状态为 $j$ 的最小费用。枚举与第 $i$ 个点相连的 $k$（ $j$ 含该位），可从「本轮刚连上 $k$」「上一轮已是 $j$」「上一轮尚未含 $k$」三种前驱转移。答案为 $f[m][2^n-1]$。

我们记第一组的点数为 $m$，第二组的点数为 $n$。

由于 $1 \leq n \leq m \leq 12$，因此，我们可以用一个整数来表示第二组中点的状态，即二进制表示的一个长度为 $n$ 的整数，其中第 $k$ 位为 $1$ 表示第二组中的第 $k$ 个点与第一组中的点连通，为 $0$ 表示不连通。

接下来，我们定义 $f[i][j]$ 表示第一组中的前 $i$ 个点已经全部连通，且第二组中的点的状态为 $j$ 时的最小成本。初始时 $f[0][0] = 0$，其余值均为正无穷大。答案即为 $f[m][2^n - 1]$。

考虑 $f[i][j]$，其中 $i \geq 1$。我们可以枚举第二组中的每个点 $k$，如果点 $k$ 与第一组中的第 $i$ 个点连通，那么我们可以分以下两种情况讨论：

- 如果点 $k$ 只与第一组中的第 $i$ 个点连通，那么 $f[i][j]$ 可以从 $f[i][j \oplus 2^k]$ 或者 $f[i - 1][j \oplus 2^k]$ 转移而来，其中 $\oplus$ 表示异或运算；
- 如果点 $k$ 与第一组中的第 $i$ 个点以及其他点都连通，那么 $f[i][j]$ 可以从 $f[i - 1][j]$ 转移而来。

在上述两种情况中，我们需要选择转移值最小的那个，即有：

$$
f[i][j] = \min_{k \in \{0, 1, \cdots, n - 1\}} \{f[i][j \oplus 2^k], f[i - 1][j \oplus 2^k], f[i - 1][j]\} + \textit{cost}[i - 1][k]
$$

最后，我们返回 $f[m][2^n - 1]$ 即可。

时间复杂度 $O(mn 2^n)$，空间复杂度 $O(m 2^n)$。其中 $m$ 和 $n$ 分别是第一组和第二组中的点数。

## Solution Explanation (English)

### Solution 1: Bitmask Dynamic Programming

> **Thinking**
>
> Connect two groups so that every point has at least one edge, minimizing total cost. Each side has at most $12$ points; enumerating edge subsets is impossible, but the second group fits in an $n$-bit mask of which points are already incident.
>
> Let $f[i][j]$ be the min cost after the first $i$ points of group one, with group two's mask equal to $j$. For each bit $k$ set in $j$, transition from “just connected $k$ this round”, “already $j$ last round”, or “ $k$ missing last round”. The answer is $f[m][2^n-1]$.

Let $m$ and $n$ denote the number of points in the first group and the second group, respectively.

Since $1 \leq n \leq m \leq 12$, we can use an integer to represent the state of points in the second group — specifically, a binary integer of length $n$, where bit $k$ being $1$ means the $k$-th point in the second group is connected to some point in the first group, and $0$ means it is not.

Next, we define $f[i][j]$ as the minimum cost when the first $i$ points in the first group are all connected, and the state of points in the second group is $j$. Initially, $f[0][0] = 0$ and all other values are positive infinity. The answer is $f[m][2^n - 1]$.

Consider $f[i][j]$ where $i \geq 1$. We enumerate each point $k$ in the second group. If point $k$ is connected to the $i$-th point in the first group, we discuss the following two cases:

- If point $k$ is only connected to the $i$-th point in the first group, then $f[i][j]$ can be transitioned from $f[i][j \oplus 2^k]$ or $f[i - 1][j \oplus 2^k]$, where $\oplus$ denotes the XOR operation;
- If point $k$ is connected to the $i$-th point in the first group as well as other points, then $f[i][j]$ can be transitioned from $f[i - 1][j]$.

In both cases, we take the minimum transition value:

$$
f[i][j] = \min_{k \in \{0, 1, \cdots, n - 1\}} \{f[i][j \oplus 2^k], f[i - 1][j \oplus 2^k], f[i - 1][j]\} + \textit{cost}[i - 1][k]
$$

Finally, we return $f[m][2^n - 1]$.

The time complexity is $O(mn 2^n)$, and the space complexity is $O(m 2^n)$, where $m$ and $n$ are the number of points in the first group and the second group, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入代价矩阵 cost（m×n）"]) --> A["初始化状态表 f[0][0] = 0，其余为无穷大"]
    A --> B["逐个枚举第一组点 i = 1..m 及第二组掩码 j"]
    B --> C["枚举 j 中已包含的第二组点 k"]
    C --> D["从本轮补连、上轮已连、上轮未连三种前驱加 cost[i-1][k] 取最小"]
    D -->|"更新 f[i][j]"| B
    B -->|"DP 结束"| Z(["返回 f[m][2^n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1595 Minimum Cost to Connect Two Groups of Points.js](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/description/
 */

/**
 * @param {number[][]} cost
 * @return {number}
 */
function connectTwoGroups(cost) {
    const m = cost.length;
    const n = cost[0].length;
    const inf = 1 << 30;
    const f = Array.from({
        length: m + 1
    }, ()=>Array(1 << n).fill(inf));
    f[0][0] = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 0; j < 1 << n; ++j){
            for(let k = 0; k < n; ++k){
                if ((j >> k & 1) === 1) {
                    const c = cost[i - 1][k];
                    f[i][j] = Math.min(f[i][j], f[i][j ^ 1 << k] + c);
                    f[i][j] = Math.min(f[i][j], f[i - 1][j] + c);
                    f[i][j] = Math.min(f[i][j], f[i - 1][j ^ 1 << k] + c);
                }
            }
        }
    }
    return f[m][(1 << n) - 1];
}
```

### Go

> 源码：[1595 Minimum Cost to Connect Two Groups of Points.go](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/description/

func connectTwoGroups(cost [][]int) int {
	m, n := len(cost), len(cost[0])
	const inf = 1 << 30
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, 1<<n)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= m; i++ {
		for j := 0; j < 1<<n; j++ {
			for k := 0; k < n; k++ {
				c := cost[i-1][k]
				if j>>k&1 == 1 {
					f[i][j] = min(f[i][j], f[i][j^(1<<k)]+c)
					f[i][j] = min(f[i][j], f[i-1][j]+c)
					f[i][j] = min(f[i][j], f[i-1][j^(1<<k)]+c)
				}
			}
		}
	}
	return f[m][(1<<n)-1]
}
```

### Rust

> 源码：[1595 Minimum Cost to Connect Two Groups of Points.rs](./1595%20Minimum%20Cost%20to%20Connect%20Two%20Groups%20of%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/description/

impl Solution {
    pub fn connect_two_groups(cost: Vec<Vec<i32>>) -> i32 {
        let m = cost.len();
        let n = cost[0].len();
        let inf = 1 << 30;

        let mut f = vec![vec![inf; 1 << n]; m + 1];
        f[0][0] = 0;

        for i in 1..=m {
            for j in 0..(1 << n) {
                for k in 0..n {
                    if (j >> k) & 1 == 1 {
                        let c = cost[i - 1][k];
                        f[i][j] = f[i][j].min(f[i][j ^ (1 << k)] + c);
                        f[i][j] = f[i][j].min(f[i - 1][j] + c);
                        f[i][j] = f[i][j].min(f[i - 1][j ^ (1 << k)] + c);
                    }
                }
            }
        }

        f[m][(1 << n) - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1595](https://leetcode.cn/problems/minimum-cost-to-connect-two-groups-of-points/description/) · [LeetCode #1595](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/description/)。
