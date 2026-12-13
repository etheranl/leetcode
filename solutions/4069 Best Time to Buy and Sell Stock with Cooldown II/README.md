# [4069. 买卖股票的最佳时机含冷冻期 II (Best Time to Buy and Sell Stock with Cooldown II) 🔒](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/) | 源码：[JavaScript](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.js) · [Go](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.go) · [Rust](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>prices</code>，其中 <code>prices[i]</code> 表示第 <code>i</code> 天的股票价格。</p>

<p>同时给定一个整数 <code>cooldown</code> 和一个长度为 <code>n</code> 的整数数组 <code>costs</code>。其中，<code>costs[k]</code> 表示一笔股票恰好持有 <code>k</code> 天时需要支付的&nbsp;<strong>总持有费用</strong>。</p>

<p>你可以进行任意次数的交易，也可以不进行任何交易，但需要满足以下规则：</p>

<ul>
	<li>任意时刻你&nbsp;<strong>最多只能持有一股&nbsp;</strong>股票。在再次买入之前，必须先卖出当前持有的股票。</li>
	<li>如果你在第 <code>j</code> 天卖出股票，那么最早可以在第 <code>j + cooldown + 1</code> 天再次买入股票。</li>
	<li>如果你在第 <code>i</code> 天买入，并在第 <code>j</code> 天卖出，那么持有时长为 <code>j - i</code> 天。你需要为该笔交易支付一次费用 <code>costs[j - i]</code>。</li>
</ul>

<p>在第 <code>i</code> 天买入并在第 <code>j</code> 天卖出的利润为 <code>prices[j] - prices[i] - costs[j - i]</code>。</p>

<p>返回你能够获得的&nbsp;<strong>最大总利润</strong>。如果不存在任何有利可图的交易，则返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [1,5,3], cooldown = 1, costs = [2,0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最优策略如下：</p>

<ul>
	<li>在第 0 天以 <code>prices[0] = 1</code> 的价格买入。</li>
	<li>在第 1 天以 <code>prices[1] = 5</code> 的价格卖出。持有时长为 1 天，因此持有费用为 <code>costs[1] = 0</code>。</li>
	<li>因此，该笔交易的利润为 <code>5 - 1 - 0 = 4</code>。</li>
	<li>卖出后，由于 <code>cooldown = 1</code>，第 2 天不能再买入股票，因此无法进行更多交易。</li>
	<li>能够获得的最大利润为 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [1,2,5], cooldown = 0, costs = [0,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最优策略如下：</p>

<ul>
	<li>在第 0 天以 <code>prices[0] = 1</code> 的价格买入。</li>
	<li>在第 2 天以 <code>prices[2] = 5</code> 的价格卖出。持有时长为 2 天，因此持有费用为 <code>costs[2] = 1</code>。</li>
	<li>因此，该笔交易的利润为 <code>5 - 1 - 1 = 3</code>。</li>
	<li>继续进行交易无法获得更高利润。能够获得的最大利润为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [4,1,7], cooldown = 2, costs = [3,0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>最优策略如下：</p>

<ul>
	<li>在第 1 天以 <code>prices[1] = 1</code> 的价格买入。</li>
	<li>在第 2 天以 <code>prices[2] = 7</code> 的价格卖出。持有时长为 1 天，因此持有费用为 <code>costs[1] = 0</code>。</li>
	<li>该笔交易的利润为 <code>7 - 1 - 0 = 6</code>。</li>
	<li>之后无法再进行更多交易。能够获得的最大利润为 6。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [3,1,4], cooldown = 0, costs = [2,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最优策略如下：</p>

<ul>
	<li>在第 1 天以 <code>prices[1] = 1</code> 的价格买入。</li>
	<li>在第 2 天以 <code>prices[2] = 4</code> 的价格卖出。持有时长为 1 天，因此持有费用为 <code>costs[1] = 1</code>。</li>
	<li>因此，该笔交易的利润为 <code>4 - 1 - 1 = 2</code>。</li>
	<li>继续进行交易无法获得更高利润。能够获得的最大利润为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == prices.length &lt;= 1500</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= cooldown &lt;= n - 1</code></li>
	<li><code>costs.length == n</code></li>
	<li><code>0 &lt;= costs[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 与经典的含冷冻期买卖股票不同，本题的持有费用 $\textit{costs}[j - i]$ 是关于持有时长 $j - i$ 的任意数组，没有线性可加性，因此无法只用「当前是否持股」两个状态在 $O(n)$ 内转移。
>
> 观察数据范围 $n \le 1500$，$O(n^2)$ 的动态规划完全可以通过。只要按「前 $k$ 天能获得的最大利润」定义状态，就可以直接枚举当前卖出日 $j$ 对应的买入日 $i$，并跳过冷冻期从更早的状态转移。
>
> 另外，同一天买入并卖出（$i = j$）的利润为 $-\textit{costs}[0] \le 0$，不可能带来正收益，因此只需枚举 $i < j$。

定义 $\textit{dp}[k]$（$0 \le k \le n$）表示仅考虑前 $k$ 天（即第 $0$ 天到第 $k - 1$ 天，且所有交易均不晚于第 $k - 1$ 天卖出）所能获得的最大总利润，初始时 $\textit{dp}[0] = 0$。

从 $j = 0$ 到 $n - 1$ 依次计算 $\textit{dp}[j + 1]$：

1. **第 $j$ 天不卖出**：利润继承自前 $j$ 天的最优结果，即 $\textit{mx} = \textit{dp}[j]$。
2. **第 $j$ 天卖出**：枚举该笔交易的买入日 $i \in [0, j - 1]$。由于在第 $i$ 天买入前必须经过 $\textit{cooldown}$ 天冷冻期，上一笔交易最晚只能在第 $i - \textit{cooldown} - 1$ 天卖出，对应的前置最大利润为 $\textit{dp}[\textit{prevIdx}]$，其中 $\textit{prevIdx} = \max(0, i - \textit{cooldown})$。加上本笔交易利润 $\textit{prices}[j] - \textit{prices}[i] - \textit{costs}[j - i]$，用候选值更新 $\textit{mx}$。

令 $\textit{dp}[j + 1] = \textit{mx}$，最终返回 $\textit{dp}[n]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Unlike the classic Best Time to Buy and Sell Stock with Cooldown, the holding cost $\textit{costs}[j - i]$ here is an arbitrary array depending on the holding duration $j - i$ and does not have linear additivity, so we cannot transition in $O(n)$ using just two states ("currently holding" vs. "not holding").
>
> Given the constraint $n \le 1500$, an $O(n^2)$ dynamic programming solution easily passes. By defining the state as "the maximum profit achievable over the first $k$ days," we can directly enumerate the buy day $i$ for the current sell day $j$ and transition from an earlier state after skipping the cooldown period.
>
> In addition, buying and selling on the same day ($i = j$) yields profit $-\textit{costs}[0] \le 0$, which can never provide positive gain, so we only need to enumerate $i < j$.

Define $\textit{dp}[k]$ ($0 \le k \le n$) as the maximum total profit obtainable when considering only the first $k$ days (i.e., days $0$ through $k - 1$, with all transactions sold no later than day $k - 1$), initialized with $\textit{dp}[0] = 0$.

Compute $\textit{dp}[j + 1]$ sequentially for $j = 0$ to $n - 1$:

1. **Do not sell on day $j$**: Inherit the optimal profit from the first $j$ days, so $\textit{mx} = \textit{dp}[j]$.
2. **Sell on day $j$**: Enumerate the buy day $i \in [0, j - 1]$ for this transaction. Since a cooldown of $\textit{cooldown}$ days is required before buying on day $i$, the previous transaction could be sold no later than day $i - \textit{cooldown} - 1$, giving a prior maximum profit of $\textit{dp}[\textit{prevIdx}]$, where $\textit{prevIdx} = \max(0, i - \textit{cooldown})$. Adding the current transaction's profit $\textit{prices}[j] - \textit{prices}[i] - \textit{costs}[j - i]$, update $\textit{mx}$ with this candidate value.

Set $\textit{dp}[j + 1] = \textit{mx}$, and finally return $\textit{dp}[n]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices, cooldown 与持有费用 costs"]) --> A["定义 dp[j] 为前 j 天最大利润, 初值 dp[0]=0"]
    A --> B["外层枚举卖出日 j 从 0 至 n-1"]
    B --> C["内层枚举买入日 i 小于 j, 跨越冷冻期取 prevIdx"]
    C --> D["转移 dp[prevIdx] + pj - pi - costs[j-i] 更新 mx"]
    D --> E["令 dp[j+1] = max(dp[j], mx)"]
    E --> Z(["遍历结束返回最大利润 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4069 Best Time to Buy and Sell Stock with Cooldown II.js](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/
 */

var maxProfit = function(prices, cooldown, costs) {
    const n = prices.length;
    const dp = new Int32Array(n + 1);
    for (let j = 0; j < n; j++) {
        let mx = dp[j];
        const pj = prices[j];
        for (let i = 0; i < j; i++) {
            const prevIdx = i - cooldown > 0 ? i - cooldown : 0;
            const cand = dp[prevIdx] + pj - prices[i] - costs[j - i];
            if (cand > mx) mx = cand;
        }
        dp[j + 1] = mx;
    }
    return dp[n];
};
```

### Go

> 源码：[4069 Best Time to Buy and Sell Stock with Cooldown II.go](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/

func maxProfit(prices []int, cooldown int, costs []int) int {
	n := len(prices)
	dp := make([]int, n+1)
	for j := 0; j < n; j++ {
		mx := dp[j]
		pj := prices[j]
		for i := 0; i < j; i++ {
			prevIdx := max(0, i-cooldown)
			if cand := dp[prevIdx] + pj - prices[i] - costs[j-i]; cand > mx {
				mx = cand
			}
		}
		dp[j+1] = mx
	}
	return dp[n]
}
```

### Rust

> 源码：[4069 Best Time to Buy and Sell Stock with Cooldown II.rs](./4069%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, cooldown: i32, costs: Vec<i32>) -> i32 {
        let n = prices.len();
        let cd = cooldown as usize;
        let mut dp = vec![0i32; n + 1];
        for j in 0..n {
            let mut mx = dp[j];
            let pj = prices[j];
            for i in 0..j {
                let prev_idx = i.saturating_sub(cd);
                let cand = dp[prev_idx] + pj - prices[i] - costs[j - i];
                if cand > mx {
                    mx = cand;
                }
            }
            dp[j + 1] = mx;
        }
        dp[n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4069](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/) · [LeetCode #4069](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/)。
