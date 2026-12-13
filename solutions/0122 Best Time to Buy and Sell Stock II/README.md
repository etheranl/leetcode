# [122. 买卖股票的最佳时机 II (Best Time to Buy and Sell Stock II)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/) | 源码：[JavaScript](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.js) · [Go](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.go) · [Rust](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>prices</code> ，其中&nbsp;<code>prices[i]</code> 表示某支股票第 <code>i</code> 天的价格。</p>

<p>在每一天，你可以决定是否购买和/或出售股票。你在任何时候&nbsp;<strong>最多</strong>&nbsp;只能持有 <strong>一股</strong> 股票。然而，你可以在 <strong>同一天</strong> 多次买卖该股票，但要确保你持有的股票不超过一股。</p>

<p>返回 <em>你能获得的 <strong>最大</strong> 利润</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>prices = [7,1,5,3,6,4]
<strong>输出：</strong>7
<strong>解释：</strong>在第 2 天（股票价格 = 1）的时候买入，在第 3 天（股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5 - 1 = 4。
随后，在第 4 天（股票价格 = 3）的时候买入，在第 5 天（股票价格 = 6）的时候卖出, 这笔交易所能获得利润 = 6 - 3 = 3。
最大总利润为 4 + 3 = 7 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>prices = [1,2,3,4,5]
<strong>输出：</strong>4
<strong>解释：</strong>在第 1 天（股票价格 = 1）的时候买入，在第 5 天 （股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5 - 1 = 4。
最大总利润为 4 。</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre>
<strong>输入：</strong>prices = [7,6,4,3,1]
<strong>输出：</strong>0
<strong>解释：</strong>在这种情况下, 交易无法获得正利润，所以不参与交易可以获得最大利润，最大利润为 0。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= prices[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 可以交易任意次，但不能同时持有。把一段上涨拆成相邻两天的差价再求和，与「谷买峰卖」得到的利润相同。 $n \le 3\times 10^4$。因此遍历相邻两天，只累加正差价。

从第二天开始，如果当天股价大于前一天股价，则在前一天买入，当天卖出，即可获得利润。如果当天股价小于前一天股价，则不买入，不卖出。也即是说，所有上涨交易日都做买卖，所有下跌交易日都不做买卖，最终获得的利润是最大的。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> We may trade as often as we like, but cannot hold two shares. Summing every adjacent uptick equals buying each valley and selling the next peak. $n \le 3\times 10^4$. Walk consecutive days and add positive differences only.

Starting from the second day, if the stock price is higher than the previous day, buy on the previous day and sell on the current day to make a profit. If the stock price is lower than the previous day, do not buy or sell. In other words, buy and sell on all rising trading days, and do not trade on all falling trading days. The final profit will be the maximum.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{prices}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入股价数组 prices"]) --> A["初始化累计利润 profit = 0"]
    A --> B{"遍历相邻交易日 i 与 i+1"}
    B -->|"遍历结束"| Z(["返回总利润 profit"])
    B -->|"存在"| C{"prices[i+1] 大于 prices[i]?"}
    C -->|"是"| D["累加正差价 profit += prices[i+1] - prices[i]"]
    C -->|"否"| B
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[122 Best Time to Buy and Sell Stock II.js](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.js)

```javascript
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let profit = 0
  for (let i = 0; i < prices.length; i++) {
    if (prices[i + 1] > prices[i]) {
      profit += prices[i + 1] - prices[i]
    }
  }
  return profit
};

maxProfit([1, 3, 2, 3, 4, 6])
```

### Go

> 源码：[122 Best Time to Buy and Sell Stock II.go](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/

func maxProfit(prices []int) (ans int) {
	for i, v := range prices[1:] {
		t := v - prices[i]
		if t > 0 {
			ans += t
		}
	}
	return
}
```

### Rust

> 源码：[122 Best Time to Buy and Sell Stock II.rs](./122%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut res = 0;
        for i in 1..prices.len() {
            res += (0).max(prices[i] - prices[i - 1]);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #122](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/description/) · [LeetCode #122](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/)。
