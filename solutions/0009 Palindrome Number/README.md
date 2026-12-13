# [9. 回文数 (Palindrome Number)](https://leetcode.cn/problems/palindrome-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-number/description/) | 源码：[JavaScript](./9%20Palindrome%20Number.js) · [Go](./9%20Palindrome%20Number.go) · [Rust](./9%20Palindrome%20Number.rs)

## 题目描述

<p>给你一个整数 <code>x</code> ，如果 <code>x</code> 是一个回文整数，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p><span data-keyword="palindrome-integer">回文数</span>是指正序（从左向右）和倒序（从右向左）读都是一样的整数。</p>

<ul>
	<li>例如，<code>121</code> 是回文，而 <code>123</code> 不是。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 121
<strong>输出：</strong>true
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>x = -121
<strong>输出：</strong>false
<strong>解释：</strong>从左向右读, 为 -121 。 从右向左读, 为 121- 。因此它不是一个回文数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>x = 10
<strong>输出：</strong>false
<strong>解释：</strong>从右向左读, 为 01 。因此它不是一个回文数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= x &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能不将整数转为字符串来解决这个问题吗？</p>

## 解题思路（中文）

### 方法一：反转一半数字

> **思考**
>
> 判断 $x$ 是否回文，一种做法是转为字符串再比较。题目进阶要求不使用字符串；若将整个 $x$ 反转后再比较，则可能超出 $32$ 位整数范围。
>
> 我们只需反转后半部分：不断将 $x$ 的个位接到 $y$ 上，直到 $y$ 不再小于剩余的前半部分。负数带有负号，不可能是回文数；非零却以 $0$ 结尾的数，反转后会丢失末尾的 $0$，也可以直接返回 `false`。
>
> 循环在两半长度对齐时停止。位数为偶数时比较 $x$ 与 $y$；位数为奇数时，中间一位落在 $y$ 上，比较 $x$ 与 $\lfloor y/10 \rfloor$。

我们先判断特殊情况：

- 如果 $x \lt 0$，那么 $x$ 不是回文数，直接返回 `false`；
- 如果 $x \gt 0$ 且 $x$ 的个位数是 $0$，那么 $x$ 不是回文数，直接返回 `false`；
- 如果 $x$ 的个位数不是 $0$，那么 $x$ 可能是回文数，继续执行下面的步骤。

我们将 $x$ 的后半部分反转，与前半部分进行比较，如果相等，那么 $x$ 是回文数，否则 $x$ 不是回文数。

举个例子，例如 $x = 1221$，我们可以将数字后半部分从 “21” 反转为 “12”，并将其与前半部分 “12” 进行比较，因为二者相等，我们得知数字 $x$ 是回文。

让我们看看如何将后半部分反转。

对于数字 $1221$，如果执行 $1221 \bmod 10$，我们将得到最后一位数字 $1$，要得到倒数第二位数字，我们可以先通过除以 $10$ 将最后一位数字从 $1221$ 中移除， $1221 / 10 = 122$，再求出上一步结果除以 $10$ 的余数， $122 \bmod 10 = 2$，就可以得到倒数第二位数字。

如果继续这个过程，我们将得到更多位数的反转数字。

通过将最后一位数字不断地累乘到取出数字的变量 $y$ 上，我们可以得到以相反顺序的数字。

在代码实现上，我们可以反复“取出” $x$ 的最后一位数字，并将其“添加”到 $y$ 的后面，循环直到 $y \ge x$，如果此时 $x = y$，或者 $x = y / 10$，那么 $x$ 就是回文数。

时间复杂度 $O(\log_{10}(n))$，空间复杂度 $O(1)$。其中 $n$ 是 $x$。对于每次迭代，我们会将输入除以 $10$，因此时间复杂度为 $O(\log_{10}(n))$。

## Solution Explanation (English)

### Solution 1: Reverse Half of the Number

> **Thinking**
>
> Converting to a string and comparing with its reverse is the obvious idea; the follow-up asks us not to. Reversing the whole $x$ and comparing would also overflow 32-bit integers.
>
> We only need half: keep appending $x$’s last digit onto $y$ until $y$ is no longer smaller than the remaining prefix. A negative number cannot be a palindrome; a nonzero number ending in $0$ would drop that zero when reversed, so those are false as well.
>
> The loop stops when the two halves have the same length. Even length compares $x$ with $y$; odd length leaves the middle digit on $y$, so we compare $x$ with $y/10$.

First, we determine special cases:

- If $x < 0$, then $x$ is not a palindrome, directly return `false`;
- If $x > 0$ and the last digit of $x$ is $0$, then $x$ is not a palindrome, directly return `false`;
- If the last digit of $x$ is not $0$, then $x$ might be a palindrome, continue the following steps.

We reverse the second half of $x$ and compare it with the first half. If they are equal, then $x$ is a palindrome, otherwise, $x$ is not a palindrome.

For example, for $x = 1221$, we can reverse the second half from "21" to "12" and compare it with the first half "12". Since they are equal, we know that $x$ is a palindrome.

Let's see how to reverse the second half.

For the number $1221$, if we perform $1221 \bmod 10$, we will get the last digit $1$. To get the second last digit, we can first remove the last digit from $1221$ by dividing by $10$, $1221 / 10 = 122$, then get the remainder of the previous result divided by $10$, $122 \bmod 10 = 2$, to get the second last digit.

If we continue this process, we will get more reversed digits.

By continuously multiplying the last digit to the variable $y$, we can get the number in reverse order.

In the code implementation, we can repeatedly "take out" the last digit of $x$ and "add" it to the end of $y$, loop until $y \ge x$. If at this time $x = y$, or $x = y / 10$, then $x$ is a palindrome.

The time complexity is $O(\log_{10}(n))$, and the space complexity is $O(1)$, where $n$ is $x$. For each iteration, we will divide the input by $10$, so the time complexity is $O(\log_{10}(n))$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 x"]) --> A{"x 小于 0 或非零且末位为 0?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["初始化反转后半部分 half = 0"]
    C --> D{"x 大于 half?"}
    D -->|"是"| E["half = half * 10 + x % 10, x /= 10"]
    E --> D
    D -->|"否"| Z(["返回 x = half 或 x = half / 10 取整"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[9 Palindrome Number.js](./9%20Palindrome%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-number/description/
 */

/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let half = 0;
  while (x > half) {
    half = half * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === half || x === Math.floor(half / 10);
};
```

### Go

> 源码：[9 Palindrome Number.go](./9%20Palindrome%20Number.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-number/description/

func isPalindrome(x int) bool {
	if x < 0 || (x > 0 && x%10 == 0) {
		return false
	}
	y := 0
	for ; y < x; x /= 10 {
		y = y*10 + x%10
	}
	return x == y || x == y/10
}
```

### Rust

> 源码：[9 Palindrome Number.rs](./9%20Palindrome%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-number/description/

impl Solution {
    pub fn is_palindrome(mut x: i32) -> bool {
        if x < 0 || (x != 0 && x % 10 == 0) {
            return false;
        }
        let mut y = 0;
        while x > y {
            y = y * 10 + x % 10;
            x /= 10;
        }
        x == y || x == y / 10
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #9](https://leetcode.cn/problems/palindrome-number/description/) · [LeetCode #9](https://leetcode.com/problems/palindrome-number/description/)。
