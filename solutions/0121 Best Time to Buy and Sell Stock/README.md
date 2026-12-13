# [121. 买卖股票的最佳时机 (Best Time to Buy and Sell Stock)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/) | 源码：[JavaScript](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.js) · [Go](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.go) · [Rust](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.rs)

## 题目描述

<p>给定一个数组 <code>prices</code> ，它的第 <code>i</code> 个元素 <code>prices[i]</code> 表示一支给定股票第 <code>i</code> 天的价格。</p>

<p>你只能选择 <strong>某一天</strong> 买入这只股票，并选择在 <strong>未来的某一个不同的日子</strong> 卖出该股票。设计一个算法来计算你所能获取的最大利润。</p>

<p>返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 <code>0</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[7,1,5,3,6,4]
<strong>输出：</strong>5
<strong>解释：</strong>在第 2 天（股票价格 = 1）的时候买入，在第 5 天（股票价格 = 6）的时候卖出，最大利润 = 6-1 = 5 。
     注意利润不能是 7-1 = 6, 因为卖出价格需要大于买入价格；同时，你不能在买入前卖出股票。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>prices = [7,6,4,3,1]
<strong>输出：</strong>0
<strong>解释：</strong>在这种情况下, 没有交易完成, 所以最大利润为 0。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= prices.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= prices[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 维护前缀最小值

> **思考**
>
> 只能买卖一次，枚举所有买入卖出下标对是 $O(n^2)$； $n$ 可达 $10^5$。对固定卖出日，最优买入价是它之前的最低价。扫描时维护前缀最小值，用当天价格减它更新答案，再把当天纳入前缀最小。

我们可以枚举数组 $\textit{nums}$ 每个元素作为卖出价格，那么我们需要在前面找到一个最小值作为买入价格，这样才能使得利润最大化。

因此，我们用一个变量 $mi$ 维护数组 $\textit{nums}$ 的前缀最小值。接下来遍历数组 $\textit{nums}$，对于每个元素 $v$，计算其与前面元素的最小值 $mi$ 的差值，更新答案为差值的最大值。然后更新 $mi = \min(mi, v)$。继续遍历数组 $\textit{nums}$，直到遍历结束。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate + Maintain the Minimum Value of the Prefix

> **Thinking**
>
> One buy and one sell; trying every pair is $O(n^2)$ and $n$ can reach $10^5$. For a fixed sell day the best buy is the minimum price before it. Scan while keeping the prefix minimum, update the answer by today's price minus that minimum, then fold today into the prefix.

We can enumerate each element of the array $\textit{nums}$ as the selling price. Then we need to find a minimum value in front of it as the purchase price to maximize the profit.

Therefore, we use a variable $mi$ to maintain the prefix minimum value of the array $\textit{nums}$. Then we traverse the array $\textit{nums}$ and for each element $v$, calculate the difference between it and the minimum value $mi$ in front of it, and update the answer to the maximum of the difference. Then update $mi = \min(mi, v)$. Continue to traverse the array $\textit{nums}$ until the traversal ends.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入股价数组 prices"]) --> A["初始化 minPrice = prices[0], profit = 0"]
    A --> B{"遍历每日股价 price"}
    B -->|"遍历结束"| Z(["返回最大利润 profit"])
    B -->|"存在"| C["更新历史最低价 minPrice = min(minPrice, price)"]
    C --> D["更新最大利润 max(profit, price - minPrice)"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[121 Best Time to Buy and Sell Stock.js](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/
*/

/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let profit = 0,
    min = prices[0]
  for (let i = 1; i < prices.length; i++) {
    let num = prices[i]
    min = Math.min(min, num);    // 记录最小值
    profit = Math.max(profit, num - min);  // 拿最小值之后可能产生的最大利润和已经产生的最大利润做比较
  }
  return profit
};

console.log(maxProfit([7, 2, 4, 6, 1, 3, 8]));
```

### Go

> 源码：[121 Best Time to Buy and Sell Stock.go](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

func maxProfit(prices []int) (ans int) {
	mi := prices[0]
	for _, v := range prices {
		ans = max(ans, v-mi)
		mi = min(mi, v)
	}
	return
}
```

### Rust

> 源码：[121 Best Time to Buy and Sell Stock.rs](./121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut mi = prices[0];
        for &v in &prices {
            ans = ans.max(v - mi);
            mi = mi.min(v);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #121](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/description/) · [LeetCode #121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/)。
