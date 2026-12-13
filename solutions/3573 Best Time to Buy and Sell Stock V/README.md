# [3573. 买卖股票的最佳时机 V (Best Time to Buy and Sell Stock V)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-v/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/description/) | 源码：[JavaScript](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.js) · [Go](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.go) · [Rust](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.rs)

## 题目描述

<p>给你一个整数数组 <code>prices</code>，其中 <code>prices[i]</code> 是第 <code>i</code> 天股票的价格（美元），以及一个整数 <code>k</code>。</p>

<p>你最多可以进行 <code>k</code> 笔交易，每笔交易可以是以下任一类型：</p>

<ul>
	<li>
	<p><strong>普通交易</strong>：在第 <code>i</code> 天买入，然后在之后的第 <code>j</code> 天卖出，其中 <code>i &lt; j</code>。你的利润是 <code>prices[j] - prices[i]</code>。</p>
	</li>
	<li>
	<p><strong>做空交易</strong>：在第 <code>i</code> 天卖出，然后在之后的第 <code>j</code> 天买回，其中 <code>i &lt; j</code>。你的利润是 <code>prices[i] - prices[j]</code>。</p>
	</li>
</ul>

<p><strong>注意</strong>：你必须在开始下一笔交易之前完成当前交易。此外，你不能在已经进行买入或卖出操作的同一天再次进行买入或卖出操作。</p>

<p>通过进行&nbsp;<strong>最多</strong> <code>k</code> 笔交易，返回你可以获得的最大总利润。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">prices = [1,7,9,8,2], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">14</span></p>

<p><strong>解释:</strong></p>
我们可以通过 2 笔交易获得 14 美元的利润：

<ul>
	<li>一笔普通交易：第 0 天以 1 美元买入，第 2 天以 9 美元卖出。</li>
	<li>一笔做空交易：第 3 天以 8 美元卖出，第 4 天以 2 美元买回。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">prices = [12,16,19,19,8,1,19,13,9], k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">36</span></p>

<p><strong>解释:</strong></p>
我们可以通过 3 笔交易获得 36 美元的利润：

<ul>
	<li>一笔普通交易：第 0 天以 12 美元买入，第 2 天以 19 美元卖出。</li>
	<li>一笔做空交易：第 3 天以 19 美元卖出，第 4 天以 8 美元买回。</li>
	<li>一笔普通交易：第 5 天以 1 美元买入，第 6 天以 19 美元卖出。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= prices.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= prices.length / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 与股票系列相同，限制最多 $k$ 笔交易，但每笔可以是普通多头或空头。状态需区分未持仓、持有多头、持有空头。
>
> 令 $f[i][j][0/1/2]$ 为前 $i$ 天、至多 $j$ 笔、三种持仓下的最大利润。开仓消耗一笔 $j$，平仓回到空仓。答案为最后一天空仓的 $f[n-1][k][0]$。

我们定义 $f[i][j][k]$ 表示在前 $i$ 天内，最多进行 $j$ 笔交易，且当前状态为 $k$ 时的最大利润。这里的状态 $k$ 有三种可能：

- 若 $k = 0$，表示当前没有持有股票。
- 若 $k = 1$，表示当前持有一支股票。
- 若 $k = 2$，表示当前持有一支股票的空头。

初始时，对任意 $j \in [1, k]$，都有 $f[0][j][1] = -\textit{prices}[0]$ 和 $f[0][j][2] = \textit{prices}[0]$。这表示在第 0 天买入一支股票或卖出一支股票的空头。

接下来，我们可以通过状态转移来更新 $f[i][j][k]$ 的值。对于每一天 $i$ 和每笔交易 $j$，我们可以根据当前状态 $k$ 来决定如何更新：

- 若 $k = 0$，表示当前没有持有股票，这个状态可以由以下三种情况转移而来：
    - 前一天没有持有股票。
    - 前一天持有一支股票，并在今天卖出。
    - 前一天持有一支股票的空头，并在今天买回。
- 若 $k = 1$，表示当前持有一支股票，这个状态可以由以下两种情况转移而来：
    - 前一天持有一支股票。
    - 前一天没有持有股票，并在今天买入。
- 若 $k = 2$，表示当前持有一支股票的空头，这个状态可以由以下两种情况转移而来：
    - 前一天持有一支股票的空头。
    - 前一天没有持有股票，并在今天卖出。

即，对于 $1 \leq i < n$ 和 $1 \leq j \leq k$，我们有以下状态转移方程：

$$
\begin{aligned}
f[i][j][0] &= \max(f[i - 1][j][0], f[i - 1][j][1] + \textit{prices}[i], f[i - 1][j][2] - \textit{prices}[i]) \\
f[i][j][1] &= \max(f[i - 1][j][1], f[i - 1][j - 1][0] - \textit{prices}[i]) \\
f[i][j][2] &= \max(f[i - 1][j][2], f[i - 1][j - 1][0] + \textit{prices}[i])
\end{aligned}
$$

最终，我们需要返回 $f[n - 1][k][0]$，即在前 $n$ 天内，最多进行 $k$ 笔交易，且当前没有持有股票时的最大利润。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 为数组 $\textit{prices}$ 的长度，而 $k$ 为最大交易次数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> As in the stock series we may complete at most $k$ trades, but a trade may be a long or a short. The state must distinguish flat, long, and short.
>
> $f[i][j][0/1/2]$ is the best profit after $i$ days, at most $j$ trades, in that holding. Opening spends one trade; closing returns to flat. The answer is $f[n-1][k][0]$.

We define $f[i][j][k]$ to represent the maximum profit on the first $i$ days, with at most $j$ transactions, and the current state $k$. Here, the state $k$ has three possibilities:

- If $k = 0$, it means we do not hold any stock.
- If $k = 1$, it means we are holding a stock.
- If $k = 2$, it means we are holding a short position.

Initially, for any $j \in [1, k]$, we have $f[0][j][1] = -\textit{prices}[0]$ and $f[0][j][2] = \textit{prices}[0]$. This means buying a stock or opening a short position on day 0.

Next, we update $f[i][j][k]$ using state transitions. For each day $i$ and each transaction $j$, we update according to the current state $k$:

- If $k = 0$, meaning no stock is held, this state can be reached from three situations:
    - No stock was held the previous day.
    - A stock was held the previous day and sold today.
    - A short position was held the previous day and bought back today.
- If $k = 1$, meaning a stock is held, this state can be reached from two situations:
    - A stock was held the previous day.
    - No stock was held the previous day and a stock is bought today.
- If $k = 2$, meaning a short position is held, this state can be reached from two situations:
    - A short position was held the previous day.
    - No stock was held the previous day and a short position is opened (sold) today.

That is, for $1 \leq i < n$ and $1 \leq j \leq k$, we have the following state transition equations:

$$
\begin{aligned}
f[i][j][0] &= \max(f[i - 1][j][0], f[i - 1][j][1] + \textit{prices}[i], f[i - 1][j][2] - \textit{prices}[i]) \\
f[i][j][1] &= \max(f[i - 1][j][1], f[i - 1][j - 1][0] - \textit{prices}[i]) \\
f[i][j][2] &= \max(f[i - 1][j][2], f[i - 1][j - 1][0] + \textit{prices}[i])
\end{aligned}
$$

Finally, we return $f[n - 1][k][0]$, which is the maximum profit after at most $k$ transactions and not holding any stock at the end of $n$ days.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{prices}$ and $k$ is the maximum number of transactions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 与上限 k"]) --> A["定义 f[i][j][0/1/2] 为空仓/多头/空头"]
    A --> B["初始化第 0 天多头 -prices[0] 与空头 +prices[0]"]
    B --> C["遍历天数 i 与交易次数 j = 1..k"]
    C --> D["开仓消耗 1 笔 j 转移到状态 1 或 2"]
    D --> E["平仓兑现收益并转移回空仓状态 0"]
    E --> F{"是否遍历完所有天数?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 f[n-1][k][0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3573 Best Time to Buy and Sell Stock V.js](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/description/
 */

/**
 * @param {number[]} prices
 * @param {number} k
 * @return {number}
 */
function maximumProfit(prices, k) {
    const n = prices.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: k + 1
        }, ()=>Array(3).fill(0)));
    for(let j = 1; j <= k; ++j){
        f[0][j][1] = -prices[0];
        f[0][j][2] = prices[0];
    }
    for(let i = 1; i < n; ++i){
        for(let j = 1; j <= k; ++j){
            f[i][j][0] = Math.max(f[i - 1][j][0], f[i - 1][j][1] + prices[i], f[i - 1][j][2] - prices[i]);
            f[i][j][1] = Math.max(f[i - 1][j][1], f[i - 1][j - 1][0] - prices[i]);
            f[i][j][2] = Math.max(f[i - 1][j][2], f[i - 1][j - 1][0] + prices[i]);
        }
    }
    return f[n - 1][k][0];
}
```

### Go

> 源码：[3573 Best Time to Buy and Sell Stock V.go](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/description/

func maximumProfit(prices []int, k int) int64 {
	n := len(prices)
	f := make([][][3]int, n)
	for i := range f {
		f[i] = make([][3]int, k+1)
	}

	for j := 1; j <= k; j++ {
		f[0][j][1] = -prices[0]
		f[0][j][2] = prices[0]
	}

	for i := 1; i < n; i++ {
		for j := 1; j <= k; j++ {
			f[i][j][0] = max(f[i-1][j][0], f[i-1][j][1]+prices[i], f[i-1][j][2]-prices[i])
			f[i][j][1] = max(f[i-1][j][1], f[i-1][j-1][0]-prices[i])
			f[i][j][2] = max(f[i-1][j][2], f[i-1][j-1][0]+prices[i])
		}
	}

	return int64(f[n-1][k][0])
}
```

### Rust

> 源码：[3573 Best Time to Buy and Sell Stock V.rs](./3573%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20V.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/description/

impl Solution {
    pub fn maximum_profit(prices: Vec<i32>, k: i32) -> i64 {
        let n = prices.len();
        let k = k as usize;
        let mut f = vec![vec![vec![0i64; 3]; k + 1]; n];
        for j in 1..=k {
            f[0][j][1] = -(prices[0] as i64);
            f[0][j][2] = prices[0] as i64;
        }
        for i in 1..n {
            for j in 1..=k {
                f[i][j][0] = f[i - 1][j][0]
                    .max(f[i - 1][j][1] + prices[i] as i64)
                    .max(f[i - 1][j][2] - prices[i] as i64);
                f[i][j][1] = f[i - 1][j][1].max(f[i - 1][j - 1][0] - prices[i] as i64);
                f[i][j][2] = f[i - 1][j][2].max(f[i - 1][j - 1][0] + prices[i] as i64);
            }
        }
        f[n - 1][k][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3573](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-v/description/) · [LeetCode #3573](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/description/)。
