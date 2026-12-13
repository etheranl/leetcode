# [322. 零钱兑换 (Coin Change)](https://leetcode.cn/problems/coin-change/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`动态规划`、`背包问题`、`完全背包`
>
> [力扣中文题面](https://leetcode.cn/problems/coin-change/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coin-change/description/) | 源码：[JavaScript](./322%20Coin%20Change.js) · [Go](./322%20Coin%20Change.go) · [Rust](./322%20Coin%20Change.rs)

## 题目描述

<p>给你一个整数数组 <code>coins</code> ，表示不同面额的硬币；以及一个整数 <code>amount</code>，表示总金额。</p>

<p>计算并返回可以凑成总金额所需的 <strong>最少 </strong>的硬币个数。如果没有任何一种硬币组合能组成总金额，返回&nbsp;-1 。</p>

<p>你可以认为每种硬币的数量是无限的。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>coins = <code>[1, 2, 5]</code>, amount = <code>11</code>
<strong>输出：</strong><code>3</code> 
<strong>解释：</strong>11 = 5 + 5 + 1</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>coins = <code>[2]</code>, amount = <code>3</code>
<strong>输出：</strong>-1</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>coins = [1], amount = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= coins.length &lt;= 12</code></li>
	<li><code>1 &lt;= coins[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>0 &lt;= amount &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划(完全背包)

> **思考**
>
> 每种硬币可用任意多次，求凑出 $\textit{amount}$ 的最少枚数。完全背包：物品为硬币、容量为金额。若 DFS 搜索组合，金额较大时重复子问题多。
>
> 定义 $f[i][j]$ 为用前 $i$ 种硬币凑 $j$ 的最少枚数。不选第 $i$ 种则继承 $f[i-1][j]$；若 $j\ge x$ 则可从 $f[i][j-x]$ 再加一枚。 $f[0][0]=0$，其余为无穷，无法凑出返回 $-1$。

我们定义 $f[i][j]$ 表示使用前 $i$ 种硬币，凑出金额 $j$ 的最少硬币数。初始时 $f[0][0] = 0$，其余位置的值均为正无穷。

我们可以枚举使用的最后一枚硬币的数量 $k$，那么有：

$$
f[i][j] = \min(f[i - 1][j], f[i - 1][j - x] + 1, \cdots, f[i - 1][j - k \times x] + k)
$$

其中 $x$ 表示第 $i$ 种硬币的面值。

不妨令 $j = j - x$，那么有：

$$
f[i][j - x] = \min(f[i - 1][j - x], f[i - 1][j - 2 \times x] + 1, \cdots, f[i - 1][j - k \times x] + k - 1)
$$

将二式代入一式，我们可以得到以下状态转移方程：

$$
f[i][j] = \min(f[i - 1][j], f[i][j - x] + 1)
$$

最后答案即为 $f[m][n]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为硬币的种类数和总金额。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Complete Knapsack)

> **Thinking**
>
> Each coin may be used any number of times; we want the fewest coins summing to $\textit{amount}$. This is unbounded knapsack. A raw DFS repeats sub-amounts.
>
> Let $f[i][j]$ be the fewest coins using the first $i$ types to make $j$. Skip type $i$ via $f[i-1][j]$; if $j\ge x$, take $f[i][j-x]+1$. $f[0][0]=0$, the rest are $\infty$; return $-1$ if impossible.

We define $f[i][j]$ as the minimum number of coins needed to make up the amount $j$ using the first $i$ types of coins. Initially, $f[0][0] = 0$, and the values of other positions are all positive infinity.

We can enumerate the quantity $k$ of the last coin used, then we have:

$$
f[i][j] = \min(f[i - 1][j], f[i - 1][j - x] + 1, \cdots, f[i - 1][j - k \times x] + k)
$$

where $x$ represents the face value of the $i$-th type of coin.

Let $j = j - x$, then we have:

$$
f[i][j - x] = \min(f[i - 1][j - x], f[i - 1][j - 2 \times x] + 1, \cdots, f[i - 1][j - k \times x] + k - 1)
$$

Substituting the second equation into the first one, we can get the following state transition equation:

$$
f[i][j] = \min(f[i - 1][j], f[i][j - x] + 1)
$$

The final answer is $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of types of coins and the total amount, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入硬币数组 coins 与金额 amount"]) --> A["初始化 dp[0] = 0, 其余 dp[1..amount] = INF"]
    A --> B["外层遍历金额 i = 1..amount"]
    B --> C["内层遍历硬币 coin"]
    C --> D{"coin ≤ i?"}
    D -->|"是"| E["转移 dp[i] = min(dp[i], dp[i - coin] + 1)"]
    D -->|"否"| C
    E --> C
    C -->|"填表完毕"| Z(["若 dp[amount] 为 INF 返回 -1, 否则返回 dp[amount]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[322 Coin Change.js](./322%20Coin%20Change.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coin-change/description/
 */

/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) if (coin <= i && dp[i - coin] + 1 < dp[i]) dp[i] = dp[i - coin] + 1;
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
};
```

### Go

> 源码：[322 Coin Change.go](./322%20Coin%20Change.go)

```go
// @desc see:https://leetcode.com/problems/coin-change/description/

func coinChange(coins []int, amount int) int {
	m, n := len(coins), amount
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
			if j >= coins[i-1] {
				f[i][j] = min(f[i][j], f[i][j-coins[i-1]]+1)
			}
		}
	}
	if f[m][n] > n {
		return -1
	}
	return f[m][n]
}
```

### Rust

> 源码：[322 Coin Change.rs](./322%20Coin%20Change.rs)

```rust
// @desc see:https://leetcode.com/problems/coin-change/description/

impl Solution {
    pub fn coin_change(coins: Vec<i32>, amount: i32) -> i32 {
        let m = coins.len();
        let n = amount as usize;
        let inf = 1 << 30;
        let mut f = vec![vec![inf; n + 1]; m + 1];
        f[0][0] = 0;
        for i in 1..=m {
            let x = coins[i - 1] as usize;
            for j in 0..=n {
                f[i][j] = f[i - 1][j];
                if j >= x {
                    f[i][j] = f[i][j].min(f[i][j - x] + 1);
                }
            }
        }
        if f[m][n] > amount {
            -1
        } else {
            f[m][n]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #322](https://leetcode.cn/problems/coin-change/description/) · [LeetCode #322](https://leetcode.com/problems/coin-change/description/)。
