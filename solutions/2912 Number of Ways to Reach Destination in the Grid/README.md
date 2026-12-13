# [2912. 在网格上移动到目的地的方法数 (Number of Ways to Reach Destination in the Grid) 🔒](https://leetcode.cn/problems/number-of-ways-to-reach-destination-in-the-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-reach-destination-in-the-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/) | 源码：[JavaScript](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.js) · [Go](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.go) · [Rust](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.rs)

## 题目描述

<p>给定两个整数 <code>n</code> 和 <code>m</code>，它们表示一个 <strong>下标从 1 开始&nbsp;</strong>的网格的大小。还给定一个整数 <code>k</code>，以及两个 <b>下标从 1 开始</b>&nbsp;的整数数组 <code>source</code> 和 <code>dest</code>。这两个数组 <code>source</code> 和 <code>dest</code> 形如 <code>[x, y]</code>，表示网格上的一个单元格。</p>

<p>你可以按照以下方式在网格上移动：</p>

<ul>
	<li>你可以从单元格 <code>[x1, y1]</code> 移动到 <code>[x2, y2]</code>，只要 <code>x1 == x2</code> 或 <code>y1 == y2</code>。</li>
	<li>注意，你 <strong>不能</strong> 移动到当前所在的单元格，即 <code>x1 == x2</code> 且 <code>y1 == y2</code>。</li>
</ul>

<p>请返回你在网格上从 <code>source</code> 到 <code>dest</code>&nbsp;移动 <code>k</code> 次一共可以有&nbsp;<strong>多少种 </strong>方法。</p>

<p>由于答案可能非常大，因此请对&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;<strong>取模</strong> 后返回。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b> n = 3, m = 2, k = 2, source = [1,1], dest = [2,2]
<b>输出：</b> 2
<b>解释： </b>有两种可能的方式从 [1,1] 到达 [2,2]：
- [1,1] -&gt; [1,2] -&gt; [2,2]
- [1,1] -&gt; [2,1] -&gt; [2,2]
</pre>

<p><b>示例 2:</b></p>

<pre>
<b>输入：</b> n = 3, m = 4, k = 3, source = [1,2], dest = [2,3]
<b>输出：</b> 9
<b>解释：</b> 有 9 种可能的方式从 [1,2] 到达 [2,3]：:
- [1,2] -&gt; [1,1] -&gt; [1,3] -&gt; [2,3]
- [1,2] -&gt; [1,1] -&gt; [2,1] -&gt; [2,3]
- [1,2] -&gt; [1,3] -&gt; [3,3] -&gt; [2,3]
- [1,2] -&gt; [1,4] -&gt; [1,3] -&gt; [2,3]
- [1,2] -&gt; [1,4] -&gt; [2,4] -&gt; [2,3]
- [1,2] -&gt; [2,2] -&gt; [2,1] -&gt; [2,3]
- [1,2] -&gt; [2,2] -&gt; [2,4] -&gt; [2,3]
- [1,2] -&gt; [3,2] -&gt; [2,2] -&gt; [2,3]
- [1,2] -&gt; [3,2] -&gt; [3,3] -&gt; [2,3]
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= n, m &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>source.length == dest.length == 2</code></li>
	<li><code>1 &lt;= source[1], dest[1] &lt;= n</code></li>
	<li><code>1 &lt;= source[2], dest[2] &lt;= m</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每一步只能改行或改列， $k$ 步后到达 $\textit{dest}$。网格可达 $10^9$ 量级，不能按格子建状态。相对 $\textit{source}$ 仅有四类位置：自身、同列不同行、同行不同列、行列皆不同。
>
> 用四维向量 $f$ 记录这四类格子的方案数，一步转移只在这四类之间发生，系数由 $n,m$ 决定。迭代 $k$ 次后，按 $\textit{dest}$ 与 $\textit{source}$ 的行列关系选取对应分量。

我们定义以下几个状态，其中：

- $f[0]$ 表示从 $\textit{source}$ 到 $\textit{source}$ 本身的方法数；
- $f[1]$ 表示从 $\textit{source}$ 移动到同一列其它行的方法数；
- $f[2]$ 表示从 $\textit{source}$ 移动到同一行其它列的方法数；
- $f[3]$ 表示从 $\textit{source}$ 移动到其它行其它列的方法数。

初始时， $f[0] = 1$，其余状态均为 $0$。

对于每个状态，我们可以根据上一次的状态计算出当前的状态，具体如下：

$$
\begin{aligned}
g[0] &= (n - 1) \times f[1] + (m - 1) \times f[2] \\
g[1] &= f[0] + (n - 2) \times f[1] + (m - 1) \times f[3] \\
g[2] &= f[0] + (m - 2) \times f[2] + (n - 1) \times f[3] \\
g[3] &= f[1] + f[2] + (n - 2) \times f[3] + (m - 2) \times f[3]
\end{aligned}
$$

我们循环 $k$ 次，最后判断 $\textit{source}$ 和 $\textit{dest}$ 是否在同一行或同一列，返回对应的状态即可。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。其中 $k$ 为移动次数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each step changes the row or the column, and we want to sit at $\textit{dest}$ after $k$ steps. The grid can be $10^9$ on a side, so per-cell states are impossible. Relative to $\textit{source}$ there are only four kinds of cells: itself, same column, same row, or neither.
>
> A four-vector $f$ stores the number of ways to each kind; one step mixes only these four kinds, with coefficients from $n$ and $m$. After $k$ iterations, pick the component that matches how $\textit{dest}$ sits relative to $\textit{source}$.

We define the following states:

- $f[0]$ represents the number of ways to move from $\textit{source}$ to $\textit{source}$ itself;
- $f[1]$ represents the number of ways to move from $\textit{source}$ to another row in the same column;
- $f[2]$ represents the number of ways to move from $\textit{source}$ to another column in the same row;
- $f[3]$ represents the number of ways to move from $\textit{source}$ to another row and another column.

Initially, $f[0] = 1$, and the other states are all $0$.

For each state, we can calculate the current state based on the previous state, as follows:

$$
\begin{aligned}
g[0] &= (n - 1) \times f[1] + (m - 1) \times f[2] \\
g[1] &= f[0] + (n - 2) \times f[1] + (m - 1) \times f[3] \\
g[2] &= f[0] + (m - 2) \times f[2] + (n - 1) \times f[3] \\
g[3] &= f[1] + f[2] + (n - 2) \times f[3] + (m - 2) \times f[3]
\end{aligned}
$$

We loop $k$ times, and finally check whether $\textit{source}$ and $\textit{dest}$ are in the same row or column, and return the corresponding state.

The time complexity is $O(k)$, and the space complexity is $O(1)$, where $k$ is the number of moves.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格尺寸与 k, source, dest"]) --> A["定义四类相对状态向量 dp[0..3]"]
    A --> B["初始化起点的对应状态方案数为 1"]
    B --> C["迭代 k 步按行与列系数进行四状态转移"]
    C --> D["判别 dest 与 source 的行列关系"]
    D --> Z(["返回对应状态分量取模结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2912 Number of Ways to Reach Destination in the Grid.js](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @param {number[]} source
 * @param {number[]} dest
 * @return {number}
 */
var numberOfWays = function(n, m, k, source, dest) {
  const MOD = 1e9 + 7;
  const dp = new Array(k + 1).fill().map(() => new Array(4).fill(0));

  if (source[0] === dest[0] && source[1] === dest[1]) {
    dp[0][0] = 1;
  } else if (source[0] === dest[0]) {
    dp[0][1] = 1;
  } else if (source[1] === dest[1]) {
    dp[0][2] = 1;
  } else {
    dp[0][3] = 1;
  }

  for (let i = 1; i <= k; i++) {
    dp[i][0] = (dp[i - 1][1] + dp[i - 1][2]) % MOD;
    dp[i][1] = (BigInt(dp[i - 1][0]) * BigInt(m - 1) + BigInt(dp[i - 1][1])
      * BigInt(m - 2) + BigInt(dp[i - 1][3])) % BigInt(MOD);
    dp[i][2] = (BigInt(dp[i - 1][0]) * BigInt(n - 1) + BigInt(dp[i - 1][2])
      * BigInt(n - 2) + BigInt(dp[i - 1][3])) % BigInt(MOD);
    dp[i][3] = (BigInt(dp[i - 1][1]) * BigInt(n - 1) + BigInt(dp[i - 1][2])
      * BigInt(m - 1) + BigInt(dp[i - 1][3]) * BigInt(m + n - 4)) % BigInt(MOD);
    dp[i][1] = Number(dp[i][1]);
    dp[i][2] = Number(dp[i][2]);
    dp[i][3] = Number(dp[i][3]);
  }

  return dp[k][0];
};
```

### Go

> 源码：[2912 Number of Ways to Reach Destination in the Grid.go](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/

func numberOfWays(n int, m int, k int, source []int, dest []int) int {
	const mod int = 1e9 + 7
	f := []int{1, 0, 0, 0}
	for i := 0; i < k; i++ {
		g := make([]int, 4)
		g[0] = ((n-1)*f[1] + (m-1)*f[2]) % mod
		g[1] = (f[0] + (n-2)*f[1] + (m-1)*f[3]) % mod
		g[2] = (f[0] + (m-2)*f[2] + (n-1)*f[3]) % mod
		g[3] = (f[1] + f[2] + (n-2)*f[3] + (m-2)*f[3]) % mod
		f = g
	}

	if source[0] == dest[0] {
		if source[1] == dest[1] {
			return f[0]
		}
		return f[2]
	}

	if source[1] == dest[1] {
		return f[1]
	}
	return f[3]
}
```

### Rust

> 源码：[2912 Number of Ways to Reach Destination in the Grid.rs](./2912%20Number%20of%20Ways%20to%20Reach%20Destination%20in%20the%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/

impl Solution {
    pub fn number_of_ways(n: i32, m: i32, k: i32, source: Vec<i32>, dest: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as i64;
        let m = m as i64;
        let mut f = [1i64, 0, 0, 0];
        for _ in 0..k {
            let mut g = [0i64; 4];
            g[0] = ((n - 1) * f[1] + (m - 1) * f[2]) % MOD;
            g[1] = (f[0] + (n - 2) * f[1] + (m - 1) * f[3]) % MOD;
            g[2] = (f[0] + (m - 2) * f[2] + (n - 1) * f[3]) % MOD;
            g[3] = (f[1] + f[2] + (n - 2) * f[3] + (m - 2) * f[3]) % MOD;
            f = g;
        }
        let ans = if source[0] == dest[0] {
            if source[1] == dest[1] {
                f[0]
            } else {
                f[2]
            }
        } else if source[1] == dest[1] {
            f[1]
        } else {
            f[3]
        };
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2912](https://leetcode.cn/problems/number-of-ways-to-reach-destination-in-the-grid/description/) · [LeetCode #2912](https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/)。
