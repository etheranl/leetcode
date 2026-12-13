# [2706. 购买两块巧克力 (Buy Two Chocolates)](https://leetcode.cn/problems/buy-two-chocolates/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/buy-two-chocolates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/buy-two-chocolates/description/) | 源码：[JavaScript](./2706%20Buy%20Two%20Chocolates.js) · [Go](./2706%20Buy%20Two%20Chocolates.go) · [Rust](./2706%20Buy%20Two%20Chocolates.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>prices</code>&nbsp;，它表示一个商店里若干巧克力的价格。同时给你一个整数&nbsp;<code>money</code>&nbsp;，表示你一开始拥有的钱数。</p>

<p>你必须购买 <strong>恰好&nbsp;</strong>两块巧克力，而且剩余的钱数必须是 <strong>非负数</strong>&nbsp;。同时你想最小化购买两块巧克力的总花费。</p>

<p>请你返回在购买两块巧克力后，最多能剩下多少钱。如果购买任意两块巧克力都超过了你拥有的钱，请你返回 <code>money</code>&nbsp;。注意剩余钱数必须是非负数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>prices = [1,2,2], money = 3
<b>输出：</b>0
<b>解释：</b>分别购买价格为 1 和 2 的巧克力。你剩下 3 - 3 = 0 块钱。所以我们返回 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>prices = [3,2,3], money = 3
<b>输出：</b>3
<b>解释：</b>购买任意 2 块巧克力都会超过你拥有的钱数，所以我们返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= prices.length &lt;= 50</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 100</code></li>
	<li><code>1 &lt;= money &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 必须恰好买两块且花费不超过 $\textit{money}$，并最大化剩余。枚举所有无序对在 $n\le 50$ 下可通过，但答案只取决于最便宜的两块。
>
> 将价格排序后取前两项之和 $\textit{cost}$，若 $\textit{cost}>\textit{money}$ 则无法购买，否则剩余为 $\textit{money}-\textit{cost}$。

我们可以将巧克力的价格从小到大排序，然后取前两个价格相加，就是我们购买两块巧克力的最小花费 $\textit{cost}$。如果这个花费大于我们拥有的钱数，那么我们就返回 $\textit{money}$，否则返回 `money - cost`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> We must buy exactly two chocolates without exceeding $\textit{money}$ and maximize the leftover. Enumerating pairs is fine for $n\le 50$, but the answer depends only on the two cheapest prices.
>
> Sort and take the sum $\textit{cost}$ of the first two. If $\textit{cost}>\textit{money}$ we buy nothing; otherwise the leftover is $\textit{money}-\textit{cost}$.

We can sort the prices of the chocolates in ascending order, and then add the first two prices to get the minimum cost $\textit{cost}$ of buying two chocolates. If this cost is greater than the money we have, then we return $\textit{money}$. Otherwise, we return `money - cost`.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入价格数组 prices 与金额 money"]) --> A["将 prices 按升序排序"]
    A --> B["计算最便宜两块之和 cost = prices[0] + prices[1]"]
    B --> C{"money 小于 cost?"}
    C -->|"是"| Z1(["无法购买，原样返回 money"])
    C -->|"否"| Z2(["购买并返回剩余钱数 money - cost"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2706 Buy Two Chocolates.js](./2706%20Buy%20Two%20Chocolates.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/buy-two-chocolates/description/
 */

/**
 * @param {number[]} prices
 * @param {number} money
 * @return {number}
 */
function buyChoco(prices, money) {
    prices.sort((a, b)=>a - b);
    const cost = prices[0] + prices[1];
    return money < cost ? money : money - cost;
}
```

### Go

> 源码：[2706 Buy Two Chocolates.go](./2706%20Buy%20Two%20Chocolates.go)

```go
// @desc see:https://leetcode.com/problems/buy-two-chocolates/description/

func buyChoco(prices []int, money int) int {
	sort.Ints(prices)
	cost := prices[0] + prices[1]
	if money < cost {
		return money
	}
	return money - cost
}
```

### Rust

> 源码：[2706 Buy Two Chocolates.rs](./2706%20Buy%20Two%20Chocolates.rs)

```rust
// @desc see:https://leetcode.com/problems/buy-two-chocolates/description/

impl Solution {
    pub fn buy_choco(mut prices: Vec<i32>, money: i32) -> i32 {
        prices.sort();
        let cost = prices[0] + prices[1];
        if cost > money {
            return money;
        }
        money - cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2706](https://leetcode.cn/problems/buy-two-chocolates/description/) · [LeetCode #2706](https://leetcode.com/problems/buy-two-chocolates/description/)。
