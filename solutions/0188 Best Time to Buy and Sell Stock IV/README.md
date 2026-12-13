# [188. 买卖股票的最佳时机 IV (Best Time to Buy and Sell Stock IV)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/) | 源码：[JavaScript](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.js) · [Go](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.go) · [Rust](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>prices</code> 和一个整数 <code>k</code> ，其中 <code>prices[i]</code> 是某支给定的股票在第 <code>i</code><em> </em>天的价格。</p>

<p>设计一个算法来计算你所能获取的最大利润。你最多可以完成 <code>k</code> 笔交易。也就是说，你最多可以买 <code>k</code> 次，卖 <code>k</code> 次。</p>

<p><strong>注意：</strong>你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 2, prices = [2,4,1]
<strong>输出：</strong>2
<strong>解释：</strong>在第 1 天 (股票价格 = 2) 的时候买入，在第 2 天 (股票价格 = 4) 的时候卖出，这笔交易所能获得利润 = 4-2 = 2 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 2, prices = [3,2,6,5,0,3]
<strong>输出：</strong>7
<strong>解释：</strong>在第 2 天 (股票价格 = 2) 的时候买入，在第 3 天 (股票价格 = 6) 的时候卖出, 这笔交易所能获得利润 = 6-2 = 4 。
     随后，在第 5 天 (股票价格 = 0) 的时候买入，在第 6 天 (股票价格 = 3) 的时候卖出, 这笔交易所能获得利润 = 3-0 = 3 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li><code>1 &lt;= prices.length &lt;= 1000</code></li>
	<li><code>0 &lt;= prices[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 最多 $k$ 笔交易，是「至多两笔」的一般化。 $n\le 1000$、 $k\le 100$，三维状态可以接受。 $\textit{dfs}(i,j,\textit{hold})$：从第 $i$ 天起、还剩 $j$ 次买入机会、当前是否持有。不操作总是合法；持有则可卖出（买入次数不变）；空仓且还有次数则可买入并消耗一次。记忆化避免重复的 $(i,j,\textit{hold})$。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示从第 $i$ 天开始，最多完成 $j$ 笔交易，以及当前持有股票的状态为 $k$（不持有股票用 $0$ 表示，持有股票用 $1$ 表示）时，所能获得的最大利润。答案即为 $\textit{dfs}(0, k, 0)$。

函数 $\textit{dfs}(i, j, k)$ 的执行逻辑如下：

- 如果 $i$ 大于等于 $n$，直接返回 $0$；
- 第 $i$ 天可以不进行任何操作，那么 $\textit{dfs}(i, j, k) = \textit{dfs}(i + 1, j, k)$；
- 如果 $k \gt 0$，那么第 $i$ 天可以选择卖出股票，那么 $\textit{dfs}(i, j, k) = \max(\textit{dfs}(i + 1, j - 1, 0) + \textit{prices}[i], \textit{dfs}(i + 1, j, k))$；
- 否则，如果 $j \gt 0$，那么第 $i$ 天可以选择买入股票，那么 $\textit{dfs}(i, j, k) = \max(\textit{dfs}(i + 1, j - 1, 1) - \textit{prices}[i], \textit{dfs}(i + 1, j, k))$。

取上述三种情况的最大值即为 $\textit{dfs}(i, j, k)$ 的值。

过程中，我们可以使用记忆化搜索的方法，将每次计算的结果保存下来，避免重复计算。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 分别为数组 $\textit{prices}$ 的长度和 $k$ 的值。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> At most $k$ transactions generalizes the two-trade problem. $n\le 1000$, $k\le 100$, so a 3D state is fine. $\textit{dfs}(i,j,\textit{hold})$ starts on day $i$ with $j$ buys left. Skipping is always legal; holding may sell (buy count unchanged); a flat position with remaining buys may buy and consume one. Memoize $(i,j,\textit{hold})$.

We design a function $\textit{dfs}(i, j, k)$ to represent the maximum profit that can be obtained when starting from day $i$, completing at most $j$ transactions, and holding the stock with the current state $k$ (not holding the stock is represented by $0$, and holding the stock is represented by $1$). The answer is $\textit{dfs}(0, k, 0)$.

The execution logic of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $i$ is greater than or equal to $n$, return $0$ directly.
- The i-th day can choose not to do anything, then $\textit{dfs}(i, j, k) = \textit{dfs}(i + 1, j, k)$.
- If $k > 0$, the i-th day can choose to sell the stock, then $\textit{dfs}(i, j, k) = \max(\textit{dfs}(i + 1, j - 1, 0) + \textit{prices}[i], \textit{dfs}(i + 1, j, k))$.
- Otherwise, if $j > 0$, the i-th day can choose to buy the stock, then $\textit{dfs}(i, j, k) = \max(\textit{dfs}(i + 1, j - 1, 1) - \textit{prices}[i], \textit{dfs}(i + 1, j, k))$.

The value of $\textit{dfs}(i, j, k)$ is the maximum value of the above three cases.

During the process, we can use memoization search to save the results of each calculation to avoid repeated calculations.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ and $k$ are the length of the prices array and the value of $k$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易上限 k 与股价数组 prices"]) --> A["初始化 buy[0..k] 为负无穷, sell[0..k] 为 0"]
    A --> B["遍历每日股价 price"]
    B --> C["内层遍历 j = 1..k 更新状态"]
    C --> D["buy[j] = max(buy[j], sell[j-1] - price)"]
    D --> E["sell[j] = max(sell[j], buy[j] + price)"]
    E --> F{"是否遍历完所有股价?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大利润 sell[k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[188 Best Time to Buy and Sell Stock IV.js](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/
 */

/**
 * @param {number} k
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (k, prices) {
  const buy = new Array(k + 1).fill(-Infinity), sell = new Array(k + 1).fill(0);
  for (const price of prices) {
    for (let j = 1; j <= k; j++) {
      buy[j] = Math.max(buy[j], sell[j - 1] - price);
      sell[j] = Math.max(sell[j], buy[j] + price);
    }
  }
  return sell[k];
};
```

### Go

> 源码：[188 Best Time to Buy and Sell Stock IV.go](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/

func maxProfit(k int, prices []int) int {
	n := len(prices)
	f := make([][][2]int, n)
	for i := range f {
		f[i] = make([][2]int, k+1)
		for j := range f[i] {
			f[i][j] = [2]int{-1, -1}
		}
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i >= n {
			return 0
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		ans := dfs(i+1, j, k)
		if k > 0 {
			ans = max(ans, prices[i]+dfs(i+1, j, 0))
		} else if j > 0 {
			ans = max(ans, -prices[i]+dfs(i+1, j-1, 1))
		}
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, k, 0)
}
```

### Rust

> 源码：[188 Best Time to Buy and Sell Stock IV.rs](./188%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/

impl Solution {
    pub fn max_profit(k: i32, prices: Vec<i32>) -> i32 {
        let k = k as usize;

        if k == 0 {
            0
        } else if k < prices.len() / 2 {
            let mut cache = vec![(i32::MIN, 0); k];

            for price in prices {
                let (first_buy, first_sell) = &mut cache[0];

                *first_buy = (*first_buy).max(-price);
                *first_sell = (*first_sell).max(*first_buy + price);

                for i in 1..k {
                    let prev_sell = cache[i - 1].1;
                    let (buy, sell) = &mut cache[i];

                    *buy = (*buy).max(prev_sell - price);
                    *sell = (*sell).max(*buy + price);
                }
            }

            cache[k - 1].1
        } else {
            let mut buy = i32::MIN;
            let mut sell = 0;

            for price in prices {
                buy = buy.max(sell - price);
                sell = sell.max(buy + price);
            }

            sell
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #188](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/description/) · [LeetCode #188](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/)。
