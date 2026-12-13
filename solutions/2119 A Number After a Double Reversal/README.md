# [2119. 反转两次的数字 (A Number After a Double Reversal)](https://leetcode.cn/problems/a-number-after-a-double-reversal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/a-number-after-a-double-reversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/a-number-after-a-double-reversal/description/) | 源码：[JavaScript](./2119%20A%20Number%20After%20a%20Double%20Reversal.js) · [Go](./2119%20A%20Number%20After%20a%20Double%20Reversal.go) · [Rust](./2119%20A%20Number%20After%20a%20Double%20Reversal.rs)

## 题目描述

<p><strong>反转</strong> 一个整数意味着倒置它的所有位。</p>

<ul>
	<li>例如，反转 <code>2021</code> 得到 <code>1202</code> 。反转 <code>12300</code> 得到 <code>321</code> ，<strong>不保留前导零</strong> 。</li>
</ul>

<p>给你一个整数 <code>num</code> ，<strong>反转</strong> <code>num</code> 得到 <code>reversed1</code> ，<strong>接着反转</strong> <code>reversed1</code> 得到 <code>reversed2</code> 。如果 <code>reversed2</code> 等于 <code>num</code> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 526
<strong>输出：</strong>true
<strong>解释：</strong>反转 num 得到 625 ，接着反转 625 得到 526 ，等于 num 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 1800
<strong>输出：</strong>false
<strong>解释：</strong>反转 num 得到 81 ，接着反转 81 得到 18 ，不等于 num 。 </pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = 0
<strong>输出：</strong>true
<strong>解释：</strong>反转 num 得到 0 ，接着反转 0 得到 0 ，等于 num 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 反转整数会丢掉前导零，因而第二次反转能否回到原数，取决于第一次是否丢掉了末尾零。对 $\textit{num}$ 做两次真实反转即可验证，但数字范围虽不大，仍可直接看数位性质。
>
> 若 $\textit{num}=0$，两次反转仍为 $0$。否则，第一次反转丢掉末尾零当且仅当 $\textit{num}$ 含因子 $10$，即个位为 $0$。
>
> 因此当且仅当 $\textit{num}=0$ 或 $\textit{num}\bmod 10\neq 0$ 时答案为真。

如果数字是 $0$，或者数字的个位不是 $0$，那么反转两次后的数字一定和原数字相等。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Reversing an integer drops leading zeros, so a second reverse returns the original number iff the first reverse did not drop trailing zeros. Performing both reversals works, but the digit rule is immediate.
>
> Zero stays zero. Otherwise the first reverse loses trailing zeros iff $\textit{num}$ is divisible by $10$, i.e., its last digit is $0$.
>
> Hence the answer is true iff $\textit{num}=0$ or $\textit{num}\bmod 10\neq 0$.

If the number is $0$, or the last digit of the number is not $0$, then the number after reversing twice will be the same as the original number.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A{"num 是否等于 0?"}
    A -->|"是"| B(["0 反转两次仍为 0, 返回 true"])
    A -->|"否"| C{"个位 num mod 10 ≠ 0?"}
    C -->|"是"| B
    C -->|"否"| D(["末位 0 在首轮反转被舍弃, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2119 A Number After a Double Reversal.js](./2119%20A%20Number%20After%20a%20Double%20Reversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function (num) {
    return num === 0 || num % 10 !== 0;
};
```

### Go

> 源码：[2119 A Number After a Double Reversal.go](./2119%20A%20Number%20After%20a%20Double%20Reversal.go)

```go
// @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/

func isSameAfterReversals(num int) bool {
	return num == 0 || num%10 != 0
}
```

### Rust

> 源码：[2119 A Number After a Double Reversal.rs](./2119%20A%20Number%20After%20a%20Double%20Reversal.rs)

```rust
// @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/

impl Solution {
    pub fn is_same_after_reversals(num: i32) -> bool {
        num == 0 || num % 10 != 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2119](https://leetcode.cn/problems/a-number-after-a-double-reversal/description/) · [LeetCode #2119](https://leetcode.com/problems/a-number-after-a-double-reversal/description/)。
