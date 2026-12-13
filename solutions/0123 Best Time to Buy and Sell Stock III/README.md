# [123. 买卖股票的最佳时机 III (Best Time to Buy and Sell Stock III)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/) | 源码：[JavaScript](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.js) · [Go](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.go) · [Rust](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.rs)

## 题目描述

<p>给定一个数组，它的第<em> </em><code>i</code> 个元素是一支给定的股票在第 <code>i</code><em> </em>天的价格。</p>

<p>设计一个算法来计算你所能获取的最大利润。你最多可以完成 <strong>两笔 </strong>交易。</p>

<p><strong>注意：</strong>你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。</p>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>prices = [3,3,5,0,0,3,1,4]
<strong>输出：</strong>6
<strong>解释：</strong>在第 4 天（股票价格 = 0）的时候买入，在第 6 天（股票价格 = 3）的时候卖出，这笔交易所能获得利润 = 3-0 = 3 。
     随后，在第 7 天（股票价格 = 1）的时候买入，在第 8 天 （股票价格 = 4）的时候卖出，这笔交易所能获得利润 = 4-1 = 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>prices = [1,2,3,4,5]
<strong>输出：</strong>4
<strong>解释：</strong>在第 1 天（股票价格 = 1）的时候买入，在第 5 天 （股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5-1 = 4 。   
     注意你不能在第 1 天和第 2 天接连购买股票，之后再将它们卖出。   
     因为这样属于同时参与了多笔交易，你必须在再次购买前出售掉之前的股票。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>prices = [7,6,4,3,1] 
<strong>输出：</strong>0 
<strong>解释：</strong>在这个情况下, 没有交易完成, 所以最大利润为 0。</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>prices = [1]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= prices.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= prices[i] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 最多两笔交易，方法二那种「无限次」状态不够用。若三维 DP 记下天数、已完成交易次数与是否持有，空间偏大。注意到合法顺序是「买一、卖一、买二、卖二」，四个变量按这个顺序更新：每一天用已经算好的上一阶段利润转移。同一天买了再卖利润为 $0$，不影响最优。

我们定义以下几个变量，其中：

- `f1` 表示第一次买入股票后的最大利润；
- `f2` 表示第一次卖出股票后的最大利润；
- `f3` 表示第二次买入股票后的最大利润；
- `f4` 表示第二次卖出股票后的最大利润。

遍历过程中，直接使用 `f1`, `f2`, `f3`, `f4` 计算，考虑的是在同一天买入和卖出时，收益是 $0$，不会对答案产生影响。

最后返回 `f4` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> At most two transactions, so the unlimited-trade state of the previous problem is not enough. A 3D DP over day, trades finished, and hold is heavier than we need. The legal order is buy1, sell1, buy2, sell2. Four variables update in that order, each day using the previous stage. Buying and selling on the same day yields $0$ and does not hurt the optimum.

We define the following variables:

- `f1` represents the maximum profit after the first purchase of the stock;
- `f2` represents the maximum profit after the first sale of the stock;
- `f3` represents the maximum profit after the second purchase of the stock;
- `f4` represents the maximum profit after the second sale of the stock.

During the traversal, we directly calculate `f1`, `f2`, `f3`, `f4`. We consider that buying and selling on the same day will result in a profit of $0$, which will not affect the answer.

Finally, return `f4`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{prices}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入股价数组 prices"]) --> A["初始化 buy1, buy2 为 -∞ 与 sell1, sell2 为 0"]
    A --> B{"遍历每日价格 price"}
    B -->|"遍历结束"| Z(["返回最大利润 sell2"])
    B -->|"存在"| C["更新第一笔状态 buy1 = max(buy1, -price) 与 sell1"]
    C --> D["用 sell1 更新第二笔状态 buy2 与 sell2"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[123 Best Time to Buy and Sell Stock III.js](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let buy1 = -Infinity, sell1 = 0, buy2 = -Infinity, sell2 = 0;
  for (const price of prices) {
    buy1 = Math.max(buy1, -price);
    sell1 = Math.max(sell1, buy1 + price);
    buy2 = Math.max(buy2, sell1 - price);
    sell2 = Math.max(sell2, buy2 + price);
  }
  return sell2;
};
```

### Go

> 源码：[123 Best Time to Buy and Sell Stock III.go](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/

func maxProfit(prices []int) int {
	f1, f2, f3, f4 := -prices[0], 0, -prices[0], 0
	for i := 1; i < len(prices); i++ {
		f1 = max(f1, -prices[i])
		f2 = max(f2, f1+prices[i])
		f3 = max(f3, f2-prices[i])
		f4 = max(f4, f3+prices[i])
	}
	return f4
}
```

### Rust

> 源码：[123 Best Time to Buy and Sell Stock III.rs](./123%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/

impl Solution {
    #[allow(dead_code)]
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut f1 = -prices[0];
        let mut f2 = 0;
        let mut f3 = -prices[0];
        let mut f4 = 0;
        let n = prices.len();

        for i in 1..n {
            f1 = std::cmp::max(f1, -prices[i]);
            f2 = std::cmp::max(f2, f1 + prices[i]);
            f3 = std::cmp::max(f3, f2 - prices[i]);
            f4 = std::cmp::max(f4, f3 + prices[i]);
        }

        f4
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #123](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/description/) · [LeetCode #123](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/)。
