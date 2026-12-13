# [309. 买卖股票的最佳时机含冷冻期 (Best Time to Buy and Sell Stock with Cooldown)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/) | 源码：[JavaScript](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.js) · [Go](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.go) · [Rust](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.rs)

## 题目描述

<p>给定一个整数数组<meta charset="UTF-8" /><code>prices</code>，其中第&nbsp;<em>&nbsp;</em><code>prices[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;天的股票价格 。​</p>

<p>设计一个算法计算出最大利润。在满足以下约束条件下，你可以尽可能地完成更多的交易（多次买卖一支股票）:</p>

<ul>
	<li>卖出股票后，你无法在第二天买入股票 (即冷冻期为 1 天)。</li>
</ul>

<p><strong>注意：</strong>你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> prices = [1,2,3,0,2]
<strong>输出: </strong>3 
<strong>解释:</strong> 对应的交易状态为: [买入, 卖出, 冷冻期, 买入, 卖出]</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> prices = [1]
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 5000</code></li>
	<li><code>0 &lt;= prices[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 买卖可进行多次，卖出后须冷却一天。若按「第几天、是否持有、是否处于冷却」穷举决策树，同一状态会被反复展开。
>
> 状态可压成 $(i,j)$：从第 $i$ 天起、是否持有股票。每天可跳过；持有则可卖出并跳到 $i+2$，空仓则可买入并进入持有。记忆化后每个状态只算一次，卖出多走一天即表达冷却。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 天开始，状态为 $j$ 时，能够获得的最大利润。其中 $j$ 的取值为 $0, 1$，分别表示当前不持有股票和持有股票。答案即为 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

如果 $i \geq n$，表示已经没有股票可以交易了，此时返回 $0$；

否则，我们可以选择不交易，此时 $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$。我们也可以进行股票交易，如果此时 $j \gt 0$，说明当前持有股票，可以卖出，此时 $\textit{dfs}(i, j) = \textit{prices}[i] + \textit{dfs}(i + 2, 0)$；如果此时 $j = 0$，说明当前不持有股票，可以买入，此时 $\textit{dfs}(i, j) = -\textit{prices}[i] + \textit{dfs}(i + 1, 1)$。取最大值作为函数 $\textit{dfs}(i, j)$ 的返回值。

答案为 $\textit{dfs}(0, 0)$。

为了避免重复计算，我们使用记忆化搜索的方法，用一个数组 $f$ 记录 $\textit{dfs}(i, j)$ 的返回值，如果 $f[i][j]$ 不为 $-1$，说明已经计算过，直接返回 $f[i][j]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> We may trade many times, but a sell forces a one-day cooldown. A raw decision tree over day, holding, and cooldown revisits the same states.
>
> Compress to $(i,j)$: starting at day $i$, whether we hold. Skip the day; if holding, sell and jump to $i+2$; if free, buy and start holding. Memoization evaluates each state once; the extra day after a sell is the cooldown.

We design a function $\textit{dfs}(i, j)$, which represents the maximum profit that can be obtained starting from the $i$th day with state $j$. The values of $j$ are $0$ and $1$, respectively representing currently not holding a stock and holding a stock. The answer is $\textit{dfs}(0, 0)$.

The execution logic of the function $\textit{dfs}(i, j)$ is as follows:

If $i \geq n$, it means that there are no more stocks to trade, so return $0$;

Otherwise, we can choose not to trade, then $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$. We can also trade stocks. If $j > 0$, it means that we currently hold a stock and can sell it, then $\textit{dfs}(i, j) = \textit{prices}[i] + \textit{dfs}(i + 2, 0)$. If $j = 0$, it means that we currently do not hold a stock and can buy, then $\textit{dfs}(i, j) = -\textit{prices}[i] + \textit{dfs}(i + 1, 1)$. Take the maximum value as the return value of the function $\textit{dfs}(i, j)$.

The answer is $\textit{dfs}(0, 0)$.

To avoid repeated calculations, we use the method of memoization search, and use an array $f$ to record the return value of $\textit{dfs}(i, j)$. If $f[i][j]$ is not $-1$, it means that it has been calculated, and we can directly return $f[i][j]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入股价数组 prices"]) --> A["初始化状态: hold = -INF, sold = 0, rest = 0"]
    A --> B["遍历每日股价 price"]
    B --> C["转移: sold = hold + price (卖出)"]
    C --> D["转移: hold = max(hold, rest - price) (买入或持股)"]
    D --> E["转移: rest = max(rest, prevSold) (冷冻或空仓)"]
    E --> B
    B -->|"结束"| Z(["返回 max(sold, rest)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[309 Best Time to Buy and Sell Stock with Cooldown.js](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const price of prices) {
    const prevSold = sold;
    sold = hold + price;
    hold = Math.max(hold, rest - price);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
};
```

### Go

> 源码：[309 Best Time to Buy and Sell Stock with Cooldown.go](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/

func maxProfit(prices []int) int {
	n := len(prices)
	f := make([][2]int, n)
	for i := range f {
		f[i] = [2]int{-1, -1}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= n {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans := dfs(i+1, j)
		if j > 0 {
			ans = max(ans, prices[i]+dfs(i+2, 0))
		} else {
			ans = max(ans, -prices[i]+dfs(i+1, 1))
		}
		f[i][j] = ans
		return ans
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[309 Best Time to Buy and Sell Stock with Cooldown.rs](./309%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut buy = i32::MIN;
        let mut sell = 0;
        let mut cooldown = 0;

        for price in prices {
            let new_buy = buy.max(cooldown - price);
            let new_sell = buy + price;
            let new_cooldown = cooldown.max(sell);

            buy = new_buy;
            sell = new_sell;
            cooldown = new_cooldown;
        }

        sell.max(cooldown)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #309](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/) · [LeetCode #309](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/)。
