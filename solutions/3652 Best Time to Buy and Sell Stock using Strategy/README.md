# [3652. 按策略买卖股票的最佳时机 (Best Time to Buy and Sell Stock using Strategy)](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-using-strategy/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-using-strategy/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/description/) | 源码：[JavaScript](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.js) · [Go](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.go) · [Rust](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.rs)

## 题目描述

<p>给你两个整数数组 <code>prices</code> 和 <code>strategy</code>，其中：</p>

<ul>
	<li><code>prices[i]</code> 表示第 <code>i</code> 天某股票的价格。</li>
	<li><code>strategy[i]</code> 表示第 <code>i</code> 天的交易策略，其中：
	<ul>
		<li><code>-1</code> 表示买入一单位股票。</li>
		<li><code>0</code> 表示持有股票。</li>
		<li><code>1</code> 表示卖出一单位股票。</li>
	</ul>
	</li>
</ul>

<p>同时给你一个&nbsp;<strong>偶数&nbsp;</strong>整数 <code>k</code>，你可以对 <code>strategy</code> 进行&nbsp;<strong>最多一次&nbsp;</strong>修改。一次修改包括：</p>

<ul>
	<li>选择 <code>strategy</code> 中恰好 <code>k</code> 个&nbsp;<strong>连续&nbsp;</strong>元素。</li>
	<li>将前 <code>k / 2</code> 个元素设为 <code>0</code>（持有）。</li>
	<li>将后 <code>k / 2</code> 个元素设为 <code>1</code>（卖出）。</li>
</ul>

<p><strong>利润&nbsp;</strong>定义为所有天数中 <code>strategy[i] * prices[i]</code> 的&nbsp;<strong>总和&nbsp;</strong>。</p>

<p>返回你可以获得的&nbsp;<strong>最大&nbsp;</strong>可能利润。</p>

<p><strong>注意：</strong> 没有预算或股票持有数量的限制，因此所有买入和卖出操作均可行，无需考虑过去的操作。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [4,2,8], strategy = [-1,0,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">修改</th>
			<th style="border: 1px solid black;">策略</th>
			<th style="border: 1px solid black;">利润计算</th>
			<th style="border: 1px solid black;">利润</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">原始</td>
			<td style="border: 1px solid black;">[-1, 0, 1]</td>
			<td style="border: 1px solid black;">(-1 × 4) + (0 × 2) + (1 × 8) = -4 + 0 + 8</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">修改 [0, 1]</td>
			<td style="border: 1px solid black;">[0, 1, 1]</td>
			<td style="border: 1px solid black;">(0 × 4) + (1 × 2) + (1 × 8) = 0 + 2 + 8</td>
			<td style="border: 1px solid black;">10</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">修改 [1, 2]</td>
			<td style="border: 1px solid black;">[-1, 0, 1]</td>
			<td style="border: 1px solid black;">(-1 × 4) + (0 × 2) + (1 × 8) = -4 + 0 + 8</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
	</tbody>
</table>

<p>因此，最大可能利润是 10，通过修改子数组 <code>[0, 1]</code> 实现。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [5,4,3], strategy = [1,1,0], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<div class="example-block">
<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">修改</th>
			<th style="border: 1px solid black;">策略</th>
			<th style="border: 1px solid black;">利润计算</th>
			<th style="border: 1px solid black;">利润</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">原始</td>
			<td style="border: 1px solid black;">[1, 1, 0]</td>
			<td style="border: 1px solid black;">(1 × 5) + (1 × 4) + (0 × 3) = 5 + 4 + 0</td>
			<td style="border: 1px solid black;">9</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">修改 [0, 1]</td>
			<td style="border: 1px solid black;">[0, 1, 0]</td>
			<td style="border: 1px solid black;">(0 × 5) + (1 × 4) + (0 × 3) = 0 + 4 + 0</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">修改 [1, 2]</td>
			<td style="border: 1px solid black;">[1, 0, 1]</td>
			<td style="border: 1px solid black;">(1 × 5) + (0 × 4) + (1 × 3) = 5 + 0 + 3</td>
			<td style="border: 1px solid black;">8</td>
		</tr>
	</tbody>
</table>

<p>因此，最大可能利润是 9，无需任何修改即可达成。</p>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= prices.length == strategy.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>-1 &lt;= strategy[i] &lt;= 1</code></li>
	<li><code>2 &lt;= k &lt;= prices.length</code></li>
	<li><code>k</code> 是偶数</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 原策略的利润是 $\sum \textit{prices}[i]\cdot\textit{strategy}[i]$。一次修改把长 $k$ 的窗口改成前半为 $0$、后半为 $1$。枚举窗口后重算整段为线性，总复杂度过高。
>
> 用 $s$ 记策略利润前缀， $t$ 记价格前缀。改写窗口 $[i-k,i)$ 等于先减去原窗口利润，再补上后 $k/2$ 天的价格和。
>
> 枚举右端 $i\ge k$，用 $s[n]-(s[i]-s[i-k])+(t[i]-t[i-k/2])$ 更新答案。不修改的情况即 $s[n]$。

我们用一个数组 $s$ 来表示前缀和，其中 $s[i]$ 表示前 $i$ 天的利润和，即 $s[i] = \sum_{j=0}^{i-1} \textit{prices}[j] \times \textit{strategy}[j]$。我们还用一个数组 $t$ 来表示前缀和，其中 $t[i]$ 表示前 $i$ 天的股票价格和，即 $t[i] = \sum_{j=0}^{i-1} \textit{prices}[j]$。

初始时，最大利润为 $s[n]$。我们枚举修改的子数组的右端点 $i$，则左端点为 $i-k$。修改后，子数组内前 $k/2$ 天的策略变为 $0$，后 $k/2$ 天的策略变为 $1$，因此利润变化为：

$$\Delta = -(s[i] - s[i-k]) + (t[i] - t[i-k/2])$$

因此，我们可以通过枚举所有可能的 $i$ 来更新最大利润。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> The baseline profit is $\sum \textit{prices}[i]\cdot\textit{strategy}[i]$. One edit rewrites a window of length $k$ into $k/2$ zeros followed by $k/2$ ones. Recomputing each window from scratch is too slow.
>
> Let $s$ be the prefix of strategy profits and $t$ the prefix of prices. Editing $[i-k,i)$ subtracts the old window profit and adds the last $k/2$ prices.
>
> For each right end $i\ge k$, update with $s[n]-(s[i]-s[i-k])+(t[i]-t[i-k/2])$. The unedited profit is $s[n]$.

We use an array $s$ to represent the prefix sum, where $s[i]$ is the total profit for the first $i$ days, i.e., $s[i] = \sum_{j=0}^{i-1} \textit{prices}[j] \times \textit{strategy}[j]$. We also use an array $t$ to represent the prefix sum of stock prices, where $t[i] = \sum_{j=0}^{i-1} \textit{prices}[j]$.

Initially, the maximum profit is $s[n]$. We enumerate the right endpoint $i$ of the subarray to be modified, with the left endpoint being $i-k$. After modification, the first $k/2$ days of the subarray have strategy $0$, and the last $k/2$ days have strategy $1$, so the profit change is:

$$\Delta = -(s[i] - s[i-k]) + (t[i] - t[i-k/2])$$

Therefore, we can update the maximum profit by enumerating all possible $i$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices, strategy, k"]) --> A["构建策略利润前缀和 s 与价格前缀和 t"]
    A --> B["初始答案设为不修改的总利润 s[n]"]
    B --> C["枚举修改窗口右端 i = k 到 n"]
    C --> D["计算修改收益 s[n] - (s[i]-s[i-k]) + (t[i]-t[i-k/2])"]
    D --> E["用更大收益更新答案"]
    E --> F{"右端枚举完毕?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最大利润"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3652 Best Time to Buy and Sell Stock using Strategy.js](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/description/
 */

/**
 * @param {number[]} prices
 * @param {number[]} strategy
 * @param {number} k
 * @return {number}
 */
function maxProfit(prices, strategy, k) {
    const n = prices.length;
    const s = Array(n + 1).fill(0);
    const t = Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        const a = prices[i - 1];
        const b = strategy[i - 1];
        s[i] = s[i - 1] + a * b;
        t[i] = t[i - 1] + a;
    }
    let ans = s[n];
    for(let i = k; i <= n; i++){
        const val = s[n] - (s[i] - s[i - k]) + (t[i] - t[i - Math.floor(k / 2)]);
        ans = Math.max(ans, val);
    }
    return ans;
}
```

### Go

> 源码：[3652 Best Time to Buy and Sell Stock using Strategy.go](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.go)

```go
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/description/

func maxProfit(prices []int, strategy []int, k int) int64 {
	n := len(prices)
	s := make([]int64, n+1)
	t := make([]int64, n+1)

	for i := 1; i <= n; i++ {
		a := prices[i-1]
		b := strategy[i-1]
		s[i] = s[i-1] + int64(a*b)
		t[i] = t[i-1] + int64(a)
	}

	ans := s[n]
	for i := k; i <= n; i++ {
		ans = max(ans, s[n]-(s[i]-s[i-k])+(t[i]-t[i-k/2]))
	}
	return ans
}
```

### Rust

> 源码：[3652 Best Time to Buy and Sell Stock using Strategy.rs](./3652%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20using%20Strategy.rs)

```rust
// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, strategy: Vec<i32>, k: i32) -> i64 {
        let n: usize = prices.len();
        let k: usize = k as usize;

        let mut s: Vec<i64> = vec![0; n + 1];
        let mut t: Vec<i64> = vec![0; n + 1];

        for i in 1..=n {
            let a: i64 = prices[i - 1] as i64;
            let b: i64 = strategy[i - 1] as i64;
            s[i] = s[i - 1] + a * b;
            t[i] = t[i - 1] + a;
        }

        let mut ans: i64 = s[n];
        for i in k..=n {
            let cur = s[n] - (s[i] - s[i - k]) + (t[i] - t[i - k / 2]);
            if cur > ans {
                ans = cur;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3652](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-using-strategy/description/) · [LeetCode #3652](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/description/)。
