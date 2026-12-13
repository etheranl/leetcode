# [3908. 有效数字整数 (Valid Digit Number)](https://leetcode.cn/problems/valid-digit-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-digit-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-digit-number/description/) | 源码：[JavaScript](./3908%20Valid%20Digit%20Number.js) · [Go](./3908%20Valid%20Digit%20Number.go) · [Rust](./3908%20Valid%20Digit%20Number.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个数字 <code>x</code>。</p>

<p>如果一个数字满足以下条件，则认为它是 <strong>有效</strong> 的：</p>

<ul>
	<li>它包含 <strong>至少一个</strong> 数字 <code>x</code>，并且</li>
	<li>它 <strong>不以</strong> 数字 <code>x</code> 开头。</li>
</ul>

<p>如果 <code>n</code> 是 <strong>有效</strong> 的，请返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 101, x = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>该数字在下标 1 处包含数字 0。它不以 0 开头，因此满足两个条件。所以，答案是 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 232, x = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>该数字以 2 开头，违反了条件。所以，答案是 <code>false</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, x = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>该数字不包含数字 1。所以，答案是 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= x &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 将 $n$ 转为字符串后检查首位与是否出现 $x$，在 $n\le 10^5$ 下可行，但题目只需判断「含 $x$ 且最高位不是 $x$」。
>
> 不断取末位并整除 $10$，即可在算术上遍历各位：途中若某位等于 $x$ 则记下，循环停在最高位。此时同时具备「出现过 $x$」与「最高位不是 $x$」即为有效。
>
> 循环条件取 $n>9$，保证退出时 $n$ 恰为最高位。

我们用一个布尔变量 $\textit{hasX}$ 来记录数字 $x$ 是否出现在 $n$ 中。

我们不断地取 $n$ 的最后一位数字，并与 $x$ 进行比较，如果相等，则将 $\textit{hasX}$ 置为 $\texttt{true}$。同时，我们将 $n$ 除以 $10$ 来去掉最后一位数字。当 $n$ 小于或等于 $9$ 时，说明我们已经检查了所有的数字，此时如果 $\textit{hasX}$ 为 $\texttt{true}$ 且 $n$ 不等于 $x$，则说明 $n$ 是一个有效数字，返回 $\texttt{true}$；否则返回 $\texttt{false}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是输入的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Converting $n$ to a string and checking the leading digit plus occurrence of $x$ works for $n\le 10^5$, but we only need “ $x$ appears and the leading digit is not $x$”.
>
> Peeling the last digit and dividing by $10$ walks the digits in arithmetic: remember if any equals $x$, and stop at the leading digit. Validity is then exactly “ $x$ was seen and the leftover leading digit is not $x$”.
>
> The loop condition $n>9$ leaves $n$ equal to that leading digit.

We use a boolean variable $\textit{hasX}$ to record whether the digit $x$ appears in $n$.

We repeatedly take the last digit of $n$ and compare it with $x$. If they are equal, we set $\textit{hasX}$ to $\texttt{true}$. At the same time, we divide $n$ by $10$ to remove the last digit. When $n$ is less than or equal to $9$, it means we have checked all the digits. At this point, if $\textit{hasX}$ is $\texttt{true}$ and $n$ is not equal to $x$, then $n$ is a valid number and we return $\texttt{true}$; otherwise, we return $\texttt{false}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与数字 x"]) --> A["初始化存在标志 hasX = false"]
    A --> B{"n 大于 9 (尚未到达最高位)?"}
    B -->|"是"| C["检查末位 n % 10 = x 更新 hasX，并将 n 整除 10"]
    C --> B
    B -->|"否"| D["此时 n 即最高位数字"]
    D --> Z(["返回 hasX 且 n ≠ x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3908 Valid Digit Number.js](./3908%20Valid%20Digit%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-digit-number/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
function validDigit(n, x) {
    let hasX = false;
    while(n > 9){
        hasX = hasX || n % 10 === x;
        n = Math.floor(n / 10);
    }
    return hasX && n !== x;
}
```

### Go

> 源码：[3908 Valid Digit Number.go](./3908%20Valid%20Digit%20Number.go)

```go
// @desc see:https://leetcode.com/problems/valid-digit-number/description/

func validDigit(n int, x int) bool {
	hasX := false
	for n > 9 {
		hasX = hasX || (n%10 == x)
		n /= 10
	}
	return hasX && (n != x)
}
```

### Rust

> 源码：[3908 Valid Digit Number.rs](./3908%20Valid%20Digit%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-digit-number/description/

impl Solution {
    pub fn valid_digit(mut n: i32, x: i32) -> bool {
        let mut has_x = false;
        while n > 9 {
            has_x = has_x || (n % 10 == x);
            n /= 10;
        }
        has_x && (n != x)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3908](https://leetcode.cn/problems/valid-digit-number/description/) · [LeetCode #3908](https://leetcode.com/problems/valid-digit-number/description/)。
