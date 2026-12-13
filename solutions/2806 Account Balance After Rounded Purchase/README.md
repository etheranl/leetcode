# [2806. 取整购买后的账户余额 (Account Balance After Rounded Purchase)](https://leetcode.cn/problems/account-balance-after-rounded-purchase/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/account-balance-after-rounded-purchase/description/) · [LeetCode 英文题面](https://leetcode.com/problems/account-balance-after-rounded-purchase/description/) | 源码：[JavaScript](./2806%20Account%20Balance%20After%20Rounded%20Purchase.js) · [Go](./2806%20Account%20Balance%20After%20Rounded%20Purchase.go) · [Rust](./2806%20Account%20Balance%20After%20Rounded%20Purchase.rs)

## 题目描述

<p>一开始，你的银行账户里有&nbsp;<code>100</code>&nbsp;块钱。</p>

<p>给你一个整数<code>purchaseAmount</code>&nbsp;，它表示你在一次购买中愿意支出的金额。</p>

<p>在一个商店里，你进行一次购买，实际支出的金额会向 <strong>最近</strong>&nbsp;的&nbsp;<code>10</code>&nbsp;的 <strong>倍数</strong>&nbsp;取整。换句话说，你实际会支付一个&nbsp;<strong>非负</strong>&nbsp;金额&nbsp;<code>roundedAmount</code>&nbsp;，满足&nbsp;<code>roundedAmount</code>&nbsp;是&nbsp;<code>10</code>&nbsp;的倍数且&nbsp;<code>abs(roundedAmount - purchaseAmount)</code>&nbsp;的值 <strong>最小</strong>&nbsp;。</p>

<p>如果存在多于一个最接近的 <code>10</code>&nbsp;的倍数，<strong>较大的倍数</strong>&nbsp;是你的实际支出金额。</p>

<p>请你返回一个整数，表示你在愿意支出金额为<em>&nbsp;</em><code>purchaseAmount</code><em>&nbsp;</em>块钱的前提下，购买之后剩下的余额。</p>

<p><strong>注意：</strong> <code>0</code>&nbsp;也是&nbsp;<code>10</code>&nbsp;的倍数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>purchaseAmount = 9
<b>输出：</b>90
<b>解释：</b>这个例子中，最接近 9 的 10 的倍数是 10 。所以你的账户余额为 100 - 10 = 90 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>purchaseAmount = 15
<b>输出：</b>80
<b>解释：</b>这个例子中，有 2 个最接近 15 的 10 的倍数：10 和 20，较大的数 20 是你的实际开销。
所以你的账户余额为 100 - 20 = 80 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= purchaseAmount &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 模拟

> **思考**
>
> 购买额在 $[0,100]$，须四舍五入到最近的 $10$ 的倍数（距离相等时取较大者），余额为 $100$ 减去该值。十一个候选均可枚举。自 $100$ 递减并仅在距离严格更小时更新，从而在平局时保留较大的倍数。

我们在 $[0, 100]$ 的范围内枚举所有的 $10$ 的倍数，然后找到与 `purchaseAmount` 最接近的那个数，记为 $x$，那么答案就是 $100 - x$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration + Simulation

> **Thinking**
>
> The purchase amount lies in $[0,100]$ and must be rounded to the nearest multiple of $10$ (the larger one on a tie); the balance is $100$ minus that multiple. The eleven candidates can be enumerated. Scanning from $100$ downward and updating only on a strictly smaller distance keeps the larger multiple when distances are equal.

We enumerate all multiples of 10 within the range $[0, 100]$, and find the one that is closest to `purchaseAmount`, denoted as $x$. The answer is $100 - x$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 purchaseAmount"]) --> A["初始化最小差值 diff = 100，取整值 x = 0"]
    A --> B["y 从 100 递减到 0，步长 10"]
    B --> C{"abs(y - purchaseAmount) 小于 diff?"}
    C -->|"是"| D["更新 diff 与 x = y（平局保留更大倍数）"]
    C -->|"否"| E["保持当前最优 x"]
    D --> B
    E --> B
    B -->|"枚举结束"| Z(["返回 100 - x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2806 Account Balance After Rounded Purchase.js](./2806%20Account%20Balance%20After%20Rounded%20Purchase.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/account-balance-after-rounded-purchase/description/
 */

/**
 * @param {number} purchaseAmount
 * @return {number}
 */
function accountBalanceAfterPurchase(purchaseAmount) {
    let [diff, x] = [
        100,
        0
    ];
    for(let y = 100; y >= 0; y -= 10){
        const t = Math.abs(y - purchaseAmount);
        if (t < diff) {
            diff = t;
            x = y;
        }
    }
    return 100 - x;
}
```

### Go

> 源码：[2806 Account Balance After Rounded Purchase.go](./2806%20Account%20Balance%20After%20Rounded%20Purchase.go)

```go
// @desc see:https://leetcode.com/problems/account-balance-after-rounded-purchase/description/

func accountBalanceAfterPurchase(purchaseAmount int) int {
	diff, x := 100, 0
	for y := 100; y >= 0; y -= 10 {
		t := abs(y - purchaseAmount)
		if t < diff {
			diff = t
			x = y
		}
	}
	return 100 - x
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2806 Account Balance After Rounded Purchase.rs](./2806%20Account%20Balance%20After%20Rounded%20Purchase.rs)

```rust
// @desc see:https://leetcode.com/problems/account-balance-after-rounded-purchase/description/

impl Solution {
    pub fn account_balance_after_purchase(purchase_amount: i32) -> i32 {
        let purchase_amount = purchase_amount.cast_unsigned();

        ((104 - purchase_amount) / 10 * 10) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2806](https://leetcode.cn/problems/account-balance-after-rounded-purchase/description/) · [LeetCode #2806](https://leetcode.com/problems/account-balance-after-rounded-purchase/description/)。
