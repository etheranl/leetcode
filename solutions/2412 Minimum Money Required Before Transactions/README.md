# [2412. 完成所有交易的初始最少钱数 (Minimum Money Required Before Transactions)](https://leetcode.cn/problems/minimum-money-required-before-transactions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-money-required-before-transactions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-money-required-before-transactions/description/) | 源码：[JavaScript](./2412%20Minimum%20Money%20Required%20Before%20Transactions.js) · [Go](./2412%20Minimum%20Money%20Required%20Before%20Transactions.go) · [Rust](./2412%20Minimum%20Money%20Required%20Before%20Transactions.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code><font face="monospace">transactions</font></code>，其中<code>transactions[i] = [cost<sub>i</sub>, cashback<sub>i</sub>]</code>&nbsp;。</p>

<p>数组描述了若干笔交易。其中每笔交易必须以 <strong>某种顺序</strong> 恰好完成一次。在任意一个时刻，你有一定数目的钱&nbsp;<code>money</code>&nbsp;，为了完成交易&nbsp;<code>i</code>&nbsp;，<code>money &gt;= cost<sub>i</sub></code>&nbsp;这个条件必须为真。执行交易后，你的钱数&nbsp;<code>money</code> 变成&nbsp;<code>money - cost<sub>i</sub> + cashback<sub>i</sub></code><sub>&nbsp;</sub>。</p>

<p>请你返回 <strong>任意一种</strong> 交易顺序下，你都能完成所有交易的最少钱数<em>&nbsp;</em><code>money</code>&nbsp;是多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>transactions = [[2,1],[5,0],[4,2]]
<b>输出：</b>10
<strong>解释：
</strong>刚开始 money = 10 ，交易可以以任意顺序进行。
可以证明如果 money &lt; 10 ，那么某些交易无法进行。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>transactions = [[3,0],[0,3]]
<b>输出：</b>3
<strong>解释：</strong>
- 如果交易执行的顺序是 [[3,0],[0,3]] ，完成所有交易需要的最少钱数是 3 。
- 如果交易执行的顺序是 [[0,3],[3,0]] ，完成所有交易需要的最少钱数是 0 。
所以，刚开始钱数为 3 ，任意顺序下交易都可以全部完成。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= transactions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>transactions[i].length == 2</code></li>
	<li><code>0 &lt;= cost<sub>i</sub>, cashback<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $n \le 10^5$，枚举交易顺序不可行。亏钱交易的净亏损必须发生，总和 $s$ 固定；钱最少的时刻出现在某笔交易扣款之后、回款之前。
>
> 把每一笔轮流当作「现金最低点所在的那笔」：若该笔亏钱，此前已计入的亏损含 $a-b$，再加上本笔支出 $a$，即需 $s+b$；若该笔赚钱，此前仍需备齐全部亏损 $s$ 再支付 $a$。取所有情况的最大值。

我们先累计所有负收益，记为 $s$。然后枚举每个交易 $\textit{transactions}[i] = [a, b]$ 作为最后一个交易，如果 $a > b$，说明当前的交易是亏钱的，而这个交易在此前我们累计负收益的时候，已经被计算，因此取 $s + b$ 更新答案；否则，取 $s + a$ 更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为交易数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Permuting transactions is impossible at $n\le 10^5$. Losing deals contribute a fixed total loss $s$; the cash minimum occurs after paying a cost and before its cashback.
>
> Try each transaction as the one that realizes the minimum: a losing deal $[a,b]$ needs $s+b$, because $a-b$ is already inside $s$; a profitable deal still needs the full $s$ plus its cost $a$. The answer is the maximum over these cases.

First, we accumulate all negative profits, denoted as $s$. Then, we enumerate each transaction $\textit{transactions}[i] = [a, b]$ as the last transaction. If $a > b$, it means the current transaction is a loss, and this transaction has already been included when we accumulated the negative profits earlier. Therefore, we update the answer with $s + b$. Otherwise, we update the answer with $s + a$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of transactions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易数组 transactions [cost, cashback]"]) --> A["累加所有亏损交易的净亏损 s = sum(max(0, a - b))"]
    A --> B["枚举每笔交易 [a, b] 作为现金最低点发生处"]
    B --> C{"本笔交易为亏损交易 (a 大于 b)?"}
    C -->|"是"| D["净亏损已含于 s，候选初值为 s + b"]
    C -->|"否"| E["需先扛过全部亏损 s 再付本笔，候选初值为 s + a"]
    D --> F["取所有候选初值的最大值更新 ans"]
    E --> F
    F --> Z(["返回初始最少钱数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2412 Minimum Money Required Before Transactions.js](./2412%20Minimum%20Money%20Required%20Before%20Transactions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-money-required-before-transactions/description/
 */

/**
 * @param {number[][]} transactions
 * @return {number}
 */
var minimumMoney = function (transactions) {
    const s = transactions.reduce((acc, [a, b]) => acc + Math.max(0, a - b), 0);
    let ans = 0;
    for (const [a, b] of transactions) {
        if (a > b) {
            ans = Math.max(ans, s + b);
        } else {
            ans = Math.max(ans, s + a);
        }
    }
    return ans;
};
```

### Go

> 源码：[2412 Minimum Money Required Before Transactions.go](./2412%20Minimum%20Money%20Required%20Before%20Transactions.go)

```go
// @desc see:https://leetcode.com/problems/minimum-money-required-before-transactions/description/

func minimumMoney(transactions [][]int) int64 {
	s, ans := 0, 0
	for _, e := range transactions {
		s += max(0, e[0]-e[1])
	}
	for _, e := range transactions {
		if e[0] > e[1] {
			ans = max(ans, s+e[1])
		} else {
			ans = max(ans, s+e[0])
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[2412 Minimum Money Required Before Transactions.rs](./2412%20Minimum%20Money%20Required%20Before%20Transactions.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-money-required-before-transactions/description/

impl Solution {
    pub fn minimum_money(transactions: Vec<Vec<i32>>) -> i64 {
        let mut s: i64 = 0;
        for transaction in &transactions {
            let (a, b) = (transaction[0], transaction[1]);
            s += (a - b).max(0) as i64;
        }
        let mut ans = 0;
        for transaction in &transactions {
            let (a, b) = (transaction[0], transaction[1]);
            if a > b {
                ans = ans.max(s + b as i64);
            } else {
                ans = ans.max(s + a as i64);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2412](https://leetcode.cn/problems/minimum-money-required-before-transactions/description/) · [LeetCode #2412](https://leetcode.com/problems/minimum-money-required-before-transactions/description/)。
