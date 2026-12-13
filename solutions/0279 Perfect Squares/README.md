# [279. 完全平方数 (Perfect Squares)](https://leetcode.cn/problems/perfect-squares/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数学`、`动态规划`、`背包问题`、`完全背包`
>
> [力扣中文题面](https://leetcode.cn/problems/perfect-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/perfect-squares/description/) | 源码：[JavaScript](./279%20Perfect%20Squares.js) · [Go](./279%20Perfect%20Squares.go) · [Rust](./279%20Perfect%20Squares.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，返回 <em>和为 <code>n</code> 的完全平方数的最少数量</em> 。</p>

<p><strong>完全平方数</strong> 是一个整数，其值等于另一个整数的平方；换句话说，其值等于一个整数自乘的积。例如，<code>1</code>、<code>4</code>、<code>9</code> 和 <code>16</code> 都是完全平方数，而 <code>3</code> 和 <code>11</code> 不是。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>n = <code>12</code>
<strong>输出：</strong>3 
<strong>解释：</strong><code>12 = 4 + 4 + 4</code></pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = <code>13</code>
<strong>输出：</strong>2
<strong>解释：</strong><code>13 = 4 + 9</code></pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划(完全背包)

> **思考**
>
> 完全平方数可重复使用，求组成 $n$ 的最少个数，即完全背包。物品为 $1^2,\ldots,m^2$（ $m=\lfloor\sqrt{n}\rfloor$）。
>
> $f[i][j]$ 表示用前 $i$ 种平方数凑 $j$ 的最少个数，转移为不选或再加一个 $i^2$。

我们定义 $f[i][j]$ 表示使用数字 $1, 2, \cdots, i$ 的完全平方数组成和为 $j$ 的最少数量。初始时 $f[0][0] = 0$，其余位置的值均为正无穷。

我们可以枚举使用的最后一个数字的数量 $k$，那么：

$$
f[i][j] = \min(f[i - 1][j], f[i - 1][j - i^2] + 1, \cdots, f[i - 1][j - k \times i^2] + k)
$$

其中 $i^2$ 表示最后一个数字 $i$ 的完全平方数。

不妨令 $j = j - i^2$，那么有：

$$
f[i][j - i^2] = \min(f[i - 1][j - i^2], f[i - 1][j - 2 \times i^2] + 1, \cdots, f[i - 1][j - k \times i^2] + k - 1)
$$

将二式代入一式，我们可以得到以下状态转移方程：

$$
f[i][j] = \min(f[i - 1][j], f[i][j - i^2] + 1)
$$

最后答案即为 $f[m][n]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 为 $\textit{sqrt}(n)$ 的整数部分。

相似题目：

- [322. 零钱兑换](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0322.Coin%20Change/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Complete Knapsack)

> **Thinking**
>
> Perfect squares may be reused, so the fewest that sum to $n$ is an unbounded knapsack with items $1^2,\ldots,m^2$ where $m=\lfloor\sqrt{n}\rfloor$.
>
> $f[i][j]$ is the fewest squares among the first $i$ kinds that sum to $j$: skip $i^2$, or take one more copy.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["建一维完全背包 dp, dp[0]=0 其余为 +∞"]
    A --> B["外层枚举目标和 i = 1..n"]
    B --> C["内层枚举完全平方数 j×j ≤ i"]
    C --> D["状态转移 dp[i] = min(dp[i], dp[i - j×j] + 1)"]
    D --> C
    C --> B
    B --> Z(["返回最少平方数个数 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[279 Perfect Squares.js](./279%20Perfect%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/perfect-squares/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var numSquares = function (n) {
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j * j <= i; j++) dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
  }
  return dp[n];
};
```

### Go

> 源码：[279 Perfect Squares.go](./279%20Perfect%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/perfect-squares/description/

func numSquares(n int) int {
	m := int(math.Sqrt(float64(n)))
	f := make([][]int, m+1)
	const inf = 1 << 30
	for i := range f {
		f[i] = make([]int, n+1)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= m; i++ {
		for j := 0; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if j >= i*i {
				f[i][j] = min(f[i][j], f[i][j-i*i]+1)
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[279 Perfect Squares.rs](./279%20Perfect%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/perfect-squares/description/

impl Solution {
    pub fn num_squares(n: i32) -> i32 {
        let (row, col) = ((n as f32).sqrt().floor() as usize, n as usize);
        let mut dp = vec![vec![i32::MAX; col + 1]; row + 1];
        dp[0][0] = 0;
        for i in 1..=row {
            for j in 0..=col {
                dp[i][j] = dp[i - 1][j];
                if j >= i * i {
                    dp[i][j] = std::cmp::min(dp[i][j], dp[i][j - i * i] + 1);
                }
            }
        }
        dp[row][col]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #279](https://leetcode.cn/problems/perfect-squares/description/) · [LeetCode #279](https://leetcode.com/problems/perfect-squares/description/)。
