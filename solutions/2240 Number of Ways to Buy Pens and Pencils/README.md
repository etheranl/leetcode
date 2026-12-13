# [2240. 买钢笔和铅笔的方案数 (Number of Ways to Buy Pens and Pencils)](https://leetcode.cn/problems/number-of-ways-to-buy-pens-and-pencils/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-buy-pens-and-pencils/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/) | 源码：[JavaScript](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.js) · [Go](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.go) · [Rust](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>total</code>&nbsp;，表示你拥有的总钱数。同时给你两个整数&nbsp;<code>cost1</code> 和&nbsp;<code>cost2</code>&nbsp;，分别表示一支钢笔和一支铅笔的价格。你可以花费你部分或者全部的钱，去买任意数目的两种笔。</p>

<p>请你返回购买钢笔和铅笔的&nbsp;<strong>不同方案数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>total = 20, cost1 = 10, cost2 = 5
<b>输出：</b>9
<b>解释：</b>一支钢笔的价格为 10 ，一支铅笔的价格为 5 。
- 如果你买 0 支钢笔，那么你可以买 0 ，1 ，2 ，3 或者 4 支铅笔。
- 如果你买 1 支钢笔，那么你可以买 0 ，1 或者 2 支铅笔。
- 如果你买 2 支钢笔，那么你没法买任何铅笔。
所以买钢笔和铅笔的总方案数为 5 + 3 + 1 = 9 种。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>total = 5, cost1 = 10, cost2 = 10
<b>输出：</b>1
<b>解释：</b>钢笔和铅笔的价格都为 10 ，都比拥有的钱数多，所以你没法购买任何文具。所以只有 1 种方案：买 0 支钢笔和 0 支铅笔。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= total, cost1, cost2 &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 总金额为 $\textit{total}$，两种商品单价固定，购买数量不限，求方案数。完全背包在 $\textit{total} \le 10^6$ 时空间偏大，且只需计数。固定钢笔数量后，铅笔的可行个数是一段前缀。
>
> 枚举钢笔支数 $x \in [0, \lfloor \textit{total}/\textit{cost1} \rfloor]$，剩余金额能买 $0$ 到 $\lfloor (\textit{total}-x\cdot\textit{cost1})/\textit{cost2} \rfloor$ 支铅笔，贡献该值加一。循环长度约为 $\textit{total}/\textit{cost1}$。

我们可以枚举购买钢笔的数量 $x$，对于每个 $x$，我们最多可以购买铅笔的数量为 $\frac{\textit{total} - x \times \textit{cost1}}{\textit{cost2}}$，那么数量加 $1$ 即为 $x$ 的方案数。我们累加所有的 $x$ 的方案数，即为答案。

时间复杂度 $O(\frac{\textit{total}}{\textit{cost1}})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We have budget $\textit{total}$ and two fixed prices; any non-negative counts are allowed. A full knapsack table is unnecessary: after the number of pens is fixed, the legal pencil counts form a prefix.
>
> Enumerate pens $x$ from $0$ to $\lfloor \textit{total}/\textit{cost1} \rfloor$. The leftover budget buys $0$ through $\lfloor (\textit{total}-x\cdot\textit{cost1})/\textit{cost2} \rfloor$ pencils, which contributes that value plus one.

We can enumerate the number of pens to buy, denoted as $x$. For each $x$, the maximum number of pencils we can buy is $\frac{\textit{total} - x \times \textit{cost1}}{\textit{cost2}}$. The number of ways for each $x$ is this value plus 1. We sum up the number of ways for all $x$ to get the answer.

The time complexity is $O(\frac{\textit{total}}{\textit{cost1}})$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 total、cost1 与 cost2"]) --> A["置总方案数 ans = 0，枚举钢笔数 x = 0 至 ⌊total / cost1⌋"]
    A --> B["计算剩余预算 total - x × cost1"]
    B --> C["当前可选铅笔数 y = ⌊剩余预算 / cost2⌋ + 1"]
    C --> D["ans 累加 y"]
    D --> A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2240 Number of Ways to Buy Pens and Pencils.js](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/
 */

/**
 * @param {number} total
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
function waysToBuyPensPencils(total, cost1, cost2) {
    let ans = 0;
    for(let x = 0; x <= Math.floor(total / cost1); ++x){
        const y = Math.floor((total - x * cost1) / cost2) + 1;
        ans += y;
    }
    return ans;
}
```

### Go

> 源码：[2240 Number of Ways to Buy Pens and Pencils.go](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/

func waysToBuyPensPencils(total int, cost1 int, cost2 int) (ans int64) {
	for x := 0; x <= total/cost1; x++ {
		y := (total-x*cost1)/cost2 + 1
		ans += int64(y)
	}
	return
}
```

### Rust

> 源码：[2240 Number of Ways to Buy Pens and Pencils.rs](./2240%20Number%20of%20Ways%20to%20Buy%20Pens%20and%20Pencils.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/

impl Solution {
    pub fn ways_to_buy_pens_pencils(total: i32, cost1: i32, cost2: i32) -> i64 {
        let mut ans: i64 = 0;
        for pen in 0..=total / cost1 {
            ans += (((total - pen * cost1) / cost2) as i64) + 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2240](https://leetcode.cn/problems/number-of-ways-to-buy-pens-and-pencils/description/) · [LeetCode #2240](https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/)。
