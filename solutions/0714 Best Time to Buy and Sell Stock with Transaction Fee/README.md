# [714. 买卖股票的最佳时机含手续费 (Best Time to Buy and Sell Stock with Transaction Fee)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/) | 源码：[JavaScript](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.js) · [Go](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.go) · [Rust](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>prices</code>，其中 <code>prices[i]</code>表示第&nbsp;<code>i</code>&nbsp;天的股票价格 ；整数&nbsp;<code>fee</code> 代表了交易股票的手续费用。</p>

<p>你可以无限次地完成交易，但是你每笔交易都需要付手续费。如果你已经购买了一个股票，在卖出它之前你就不能再继续购买股票了。</p>

<p>返回获得利润的最大值。</p>

<p><strong>注意：</strong>这里的一笔交易指买入持有并卖出股票的整个过程，每笔交易你只需要为支付一次手续费。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>prices = [1, 3, 2, 8, 4, 9], fee = 2
<strong>输出：</strong>8
<strong>解释：</strong>能够达到的最大利润:  
在此处买入&nbsp;prices[0] = 1
在此处卖出 prices[3] = 8
在此处买入 prices[4] = 4
在此处卖出 prices[5] = 9
总利润:&nbsp;((8 - 1) - 2) + ((9 - 4) - 2) = 8</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>prices = [1,3,7,5,10,3], fee = 3
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt; 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= fee &lt; 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 可多次买卖，每次完整交易扣除手续费 $\textit{fee}$。天数可达 $5\times 10^4$，按交易次数展开递归而不记忆，状态会重复计算。
>
> 某一天只需区分「持有 / 未持有」：未持有时可买入或跳过，持有时可卖出（扣费）或继续持有。从第 $i$ 天、状态 $j$ 出发的最优利润只依赖这两个后继。
>
> 定义 $\textit{dfs}(i,j)$ 并记忆化，边界为天数用尽时利润为 $0$，答案为 $\textit{dfs}(0,0)$。状态数 $O(n)$，每个常数转移。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 天开始，状态为 $j$ 时，能够获得的最大利润。其中 $j$ 的取值为 $0, 1$，分别表示当前不持有股票和持有股票。答案即为 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

如果 $i \geq n$，那么没有股票可以交易了，此时返回 $0$；

否则，我们可以选择不交易，此时 $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$。我们也可以进行股票交易，如果此时 $j \gt 0$，说明当前持有股票，可以卖出，此时 $\textit{dfs}(i, j) = \textit{prices}[i] + \textit{dfs}(i + 1, 0) - \textit{fee}$；如果此时 $j = 0$，说明当前不持有股票，可以买入，此时 $\textit{dfs}(i, j) = -\textit{prices}[i] + \textit{dfs}(i + 1, 1)$。取最大值作为函数 $\textit{dfs}(i, j)$ 的返回值。

答案为 $\textit{dfs}(0, 0)$。

为了避免重复计算，我们使用记忆化搜索的方法，用一个数组 $f$ 记录 $\textit{dfs}(i, j)$ 的返回值，如果 $f[i][j]$ 不为 $-1$，说明已经计算过，直接返回 $f[i][j]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> We may trade many times and pay $\textit{fee}$ on each completed sale. $n \le 5\times 10^4$, so an unmemoized search over days repeats states.
>
> A day has two modes: flat or holding. From flat we buy or skip; from holding we sell (minus $\textit{fee}$) or hold. The optimum from day $i$ in mode $j$ depends only on those two successors.
>
> Memoize $\textit{dfs}(i,j)$; past the last day the profit is $0$. The answer is $\textit{dfs}(0,0)$. There are $O(n)$ states.

We design a function $\textit{dfs}(i, j)$, which represents the maximum profit that can be obtained starting from day $i$ with state $j$. Here, $j$ can take the values $0$ and $1$, representing not holding and holding a stock, respectively. The answer is $\textit{dfs}(0, 0)$.

The execution logic of the function $\textit{dfs}(i, j)$ is as follows:

If $i \geq n$, there are no more stocks to trade, so we return $0$.

Otherwise, we can choose not to trade, in which case $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$. We can also choose to trade stocks. If $j \gt 0$, it means that we currently hold a stock and can sell it. In this case, $\textit{dfs}(i, j) = \textit{prices}[i] + \textit{dfs}(i + 1, 0) - \textit{fee}$. If $j = 0$, it means that we currently do not hold a stock and can buy one. In this case, $\textit{dfs}(i, j) = -\textit{prices}[i] + \textit{dfs}(i + 1, 1)$. We take the maximum value as the return value of the function $\textit{dfs}(i, j)$.

The answer is $\textit{dfs}(0, 0)$.

To avoid redundant calculations, we use memoization to record the return value of $\textit{dfs}(i, j)$ in an array $f$. If $f[i][j]$ is not equal to $-1$, it means that we have already calculated it, so we can directly return $f[i][j]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 与 fee"]) --> A["定义记忆化 dfs(i, hold) 与缓存数组 f"]
    A --> B{"i ≥ n?"}
    B -->|"是"| C(["返回利润 0"])
    B -->|"否"| D{"hold 为 1 持有股票?"}
    D -->|"否"| E["取跳过与买入 -prices[i]+dfs(i+1,1) 最大值"]
    D -->|"是"| F["取跳过与卖出 prices[i]-fee+dfs(i+1,0) 最大值"]
    E --> Z(["记忆化并返回 dfs(0, 0)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[714 Best Time to Buy and Sell Stock with Transaction Fee.js](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/
 */

/**
 * @param {number[]} prices
 * @param {number} fee
 * @return {number}
 */
function maxProfit(prices, fee) {
    const n = prices.length;
    const f = Array.from({
        length: n
    }, ()=>[
            -1,
            -1
        ]);
    const dfs = (i, j)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let ans = dfs(i + 1, j);
        if (j) {
            ans = Math.max(ans, prices[i] + dfs(i + 1, 0) - fee);
        } else {
            ans = Math.max(ans, -prices[i] + dfs(i + 1, 1));
        }
        return f[i][j] = ans;
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[714 Best Time to Buy and Sell Stock with Transaction Fee.go](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/

func maxProfit(prices []int, fee int) int {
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
			ans = max(ans, prices[i]+dfs(i+1, 0)-fee)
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

> 源码：[714 Best Time to Buy and Sell Stock with Transaction Fee.rs](./714%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, fee: i32) -> i32 {
        let mut sold = 0;
        let mut bought = i32::MIN;

        for price in prices {
            let new_sold = sold.max(bought + price);
            let new_bought = bought.max(sold - (price + fee));

            sold = new_sold;
            bought = new_bought;
        }

        sold
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #714](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/) · [LeetCode #714](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/)。
