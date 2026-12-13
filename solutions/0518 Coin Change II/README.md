# [518. 零钱兑换 II (Coin Change II)](https://leetcode.cn/problems/coin-change-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`完全背包`
>
> [力扣中文题面](https://leetcode.cn/problems/coin-change-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coin-change-ii/description/) | 源码：[JavaScript](./518%20Coin%20Change%20II.js) · [Go](./518%20Coin%20Change%20II.go) · [Rust](./518%20Coin%20Change%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>coins</code> 表示不同面额的硬币，另给一个整数 <code>amount</code> 表示总金额。</p>

<p>请你计算并返回可以凑成总金额的硬币组合数。如果任何硬币组合都无法凑出总金额，返回 <code>0</code> 。</p>

<p>假设每一种面额的硬币有无限个。&nbsp;</p>

<p>题目数据 <strong>保证</strong> <b>最终</b>&nbsp;结果符合 <strong>32 位&nbsp;</strong>带符号整数。</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>amount = 5, coins = [1, 2, 5]
<strong>输出：</strong>4
<strong>解释：</strong>有四种方式可以凑成总金额：
5=5
5=2+2+1
5=2+1+1+1
5=1+1+1+1+1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>amount = 3, coins = [2]
<strong>输出：</strong>0
<strong>解释：</strong>只用面额 2 的硬币不能凑成总金额 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>amount = 10, coins = [10] 
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= coins.length &lt;= 300</code></li>
	<li><code>1 &lt;= coins[i] &lt;= 5000</code></li>
	<li><code>coins</code> 中的所有值 <strong>互不相同</strong></li>
	<li><code>0 &lt;= amount &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划(完全背包)

> **思考**
>
> 求凑成 `amount` 的组合数，顺序不同视为同一种。若按排列计数会把同一组合算多次。
>
> 这是完全背包的方案数：外层枚举硬币、内层枚举金额，使每种硬币只按一种顺序加入。 $f[i][j]$ 表示用前 $i$ 种硬币凑 $j$ 的方案数，不选第 $i$ 种继承 $f[i-1][j]$，选则加上 $f[i][j-x]$。 $f[0][0]=1$ 作为空组合。

我们定义 $f[i][j]$ 表示使用前 $i$ 种硬币，凑出金额 $j$ 的硬币组合数。初始时 $f[0][0] = 1$，其余位置的值均为 $0$。

我们可以枚举使用的最后一枚硬币的数量 $k$，那么有式子一：

$$
f[i][j] = f[i - 1][j] + f[i - 1][j - x] + f[i - 1][j - 2 \times x] + \cdots + f[i - 1][j - k \times x]
$$

其中 $x$ 表示第 $i$ 种硬币的面值。

不妨令 $j = j - x$，那么有式子二：

$$
f[i][j - x] = f[i - 1][j - x] + f[i - 1][j - 2 \times x] + \cdots + f[i - 1][j - k \times x]
$$

将式子二代入式子一，得到：

$$
f[i][j] = f[i - 1][j] + f[i][j - x]
$$

最终的答案为 $f[m][n]$，其中 $m$ 和 $n$ 分别表示硬币的种类数和总金额。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为硬币的种类数和总金额。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Complete Knapsack)

> **Thinking**
>
> We count combinations, not permutations. Generating sequences would overcount the same multiset.
>
> This is the unbounded-knapsack counting DP: iterate coins in the outer loop so each coin is added in one order. $f[i][j]$ is the number of ways to make $j$ with the first $i$ coins: skip inherits $f[i-1][j]$, take adds $f[i][j-x]$. $f[0][0]=1$ is the empty combination.

We define $f[i][j]$ as the number of coin combinations to make up the amount $j$ using the first $i$ types of coins. Initially, $f[0][0] = 1$, and the values of other positions are all $0$.

We can enumerate the quantity $k$ of the last coin used, then we have equation one:

$$
f[i][j] = f[i - 1][j] + f[i - 1][j - x] + f[i - 1][j - 2 \times x] + \cdots + f[i - 1][j - k \times x]
$$

where $x$ represents the face value of the $i$-th type of coin.

Let $j = j - x$, then we have equation two:

$$
f[i][j - x] = f[i - 1][j - x] + f[i - 1][j - 2 \times x] + \cdots + f[i - 1][j - k \times x]
$$

Substituting equation two into equation one, we can get the following state transition equation:

$$
f[i][j] = f[i - 1][j] + f[i][j - x]
$$

The final answer is $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of types of coins and the total amount, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标金额 amount 与硬币 coins"]) --> A["初始化方案数组 dp, 置 dp[0] = 1"]
    A --> B["外层枚举每种硬币 coin 保证按组合计数"]
    B --> C["内层正序枚举金额 s = coin 到 amount"]
    C --> D["状态转移 dp[s] += dp[s - coin]"]
    D --> E(["遍历完成返回 dp[amount]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[518 Coin Change II.js](./518%20Coin%20Change%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coin-change-ii/description/
 */

/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) for (let s = coin; s <= amount; s++) dp[s] += dp[s - coin];
  return dp[amount];
};
```

### Go

> 源码：[518 Coin Change II.go](./518%20Coin%20Change%20II.go)

```go
// @desc see:https://leetcode.com/problems/coin-change-ii/description/

func change(amount int, coins []int) int {
	m, n := len(coins), amount
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	f[0][0] = 1
	for i := 1; i <= m; i++ {
		for j := 0; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if j >= coins[i-1] {
				f[i][j] += f[i][j-coins[i-1]]
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[518 Coin Change II.rs](./518%20Coin%20Change%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/coin-change-ii/description/

impl Solution {
    pub fn change(amount: i32, coins: Vec<i32>) -> i32 {
        let amount = amount as usize;
        let mut cache = vec![0; amount + 1];

        cache[0] = 1;

        for coin in coins {
            for i in 1..=amount {
                if let Some(&r) = cache.get(i.wrapping_sub(coin as usize)) {
                    cache[i] += r;
                }
            }
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #518](https://leetcode.cn/problems/coin-change-ii/description/) · [LeetCode #518](https://leetcode.com/problems/coin-change-ii/description/)。
