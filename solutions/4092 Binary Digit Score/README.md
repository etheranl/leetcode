# [4092. 二进制位得分 (Binary Digit Score)](https://leetcode.cn/problems/binary-digit-score/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-digit-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-digit-score/description/) | 源码：[JavaScript](./4092%20Binary%20Digit%20Score.js) · [Go](./4092%20Binary%20Digit%20Score.go) · [Rust](./4092%20Binary%20Digit%20Score.rs)

## 题目描述

<p>给你两个整数 <code>a</code> 和 <code>b</code>。</p>

<p>设 <code>s1</code> 和 <code>s2</code> 分别为 <code>a</code> 和 <code>b</code> 的二进制表示中<strong>置位</strong>的数量。</p>

<p>这两个整数的<strong>得分</strong>定义如下：</p>

<ul>
	<li>如果 <code>s1 &gt;= s2</code>，则得分为 <code>s1 * s2</code>。</li>
	<li>否则，得分为 <code>s2 / s1</code>，其中除法采用整数除法。</li>
</ul>

<p>返回一个整数，表示 <code>a</code> 和 <code>b</code> 的得分。</p>

<p><strong>置位</strong>是指数的二进制表示中值为 1 的位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 14, b = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a = 14</code> 的二进制表示为 <code>"1110"</code>，因此 <code>s1 = 3</code>。</li>
	<li><code>b = 6</code> 的二进制表示为 <code>"110"</code>，因此 <code>s2 = 2</code>。</li>
	<li>由于 <code>s1 &gt; s2</code>，<code>a</code> 和 <code>b</code> 的得分为 <code>s1 * s2 = 3 * 2 = 6</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 5, b = 15</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a = 5</code> 的二进制表示为 <code>"101"</code>，因此 <code>s1 = 2</code>。</li>
	<li><code>b = 15</code> 的二进制表示为 <code>"1111"</code>，因此 <code>s2 = 4</code>。</li>
	<li>由于 <code>s1 &lt; s2</code>，<code>a</code> 和 <code>b</code> 的得分为 <code>s2 / s1 = 4 / 2 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 10, b = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a = 10</code> 的二进制表示为 <code>"1010"</code>，因此 <code>s1 = 2</code>。</li>
	<li><code>b = 12</code> 的二进制表示为 <code>"1100"</code>，因此 <code>s2 = 2</code>。</li>
	<li>由于 <code>s1 == s2</code>，<code>a</code> 和 <code>b</code> 的得分为 <code>s1 * s2 = 2 * 2 = 4</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a, b &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：位计数

> **思考**
>
> $a$ 和 $b$ 都不超过 $100$，二进制里 $1$ 的个数可以直接数出来。得分只由两个置位数的大小关系决定。
>
> $s_1\ge s_2$ 时得分是乘积，否则是 $s_2$ 对 $s_1$ 的整数商。两个数都至少为 $1$， $s_1$ 不会是 $0$。
>
> 分别做一次位计数，再按这个大小关系返回即可。

记 $s_1$、 $s_2$ 分别为 $a$、 $b$ 的二进制表示中 $1$ 的个数。若 $s_1\ge s_2$，得分为 $s_1\cdot s_2$；否则得分为 $s_2/s_1$ 的整数商。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Count

> **Thinking**
>
> Both $a$ and $b$ are at most $100$, so the number of $1$s in their binary representations can be counted directly. The score depends only on how those two popcounts compare.
>
> When $s_1\ge s_2$ the score is the product; otherwise it is the integer quotient of $s_2$ divided by $s_1$. Both inputs are at least $1$, so $s_1$ is never $0$.
>
> Count the set bits of each number once, then return according to that comparison.

Let $s_1$ and $s_2$ be the number of $1$s in the binary representations of $a$ and $b$. If $s_1\ge s_2$, the score is $s_1\cdot s_2$. Otherwise it is the integer quotient $s_2/s_1$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 a 与 b"]) --> A["统计 a 的二进制置位数 s1"]
    A --> B["统计 b 的二进制置位数 s2"]
    B --> C{"s1 ≥ s2?"}
    C -->|"是"| D(["返回 s1 × s2"])
    C -->|"否"| E(["返回 floor(s2 / s1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4092 Binary Digit Score.js](./4092%20Binary%20Digit%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-digit-score/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function calculateScore(a, b) {
    const s1 = a.toString(2).replace(/0/g, '').length;
    const s2 = b.toString(2).replace(/0/g, '').length;
    return s1 >= s2 ? s1 * s2 : Math.floor(s2 / s1);
}
```

### Go

> 源码：[4092 Binary Digit Score.go](./4092%20Binary%20Digit%20Score.go)

```go
// @desc see:https://leetcode.com/problems/binary-digit-score/description/

func calculateScore(a int, b int) int {
	s1 := bits.OnesCount(uint(a))
	s2 := bits.OnesCount(uint(b))
	if s1 >= s2 {
		return s1 * s2
	}
	return s2 / s1
}
```

### Rust

> 源码：[4092 Binary Digit Score.rs](./4092%20Binary%20Digit%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-digit-score/description/

impl Solution {
    pub fn calculate_score(a: i32, b: i32) -> i32 {
        let s1 = a.count_ones();
        let s2 = b.count_ones();

        (if s1 < s2 { s2 / s1 } else { s2 * s1 }).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4092](https://leetcode.cn/problems/binary-digit-score/description/) · [LeetCode #4092](https://leetcode.com/problems/binary-digit-score/description/)。
