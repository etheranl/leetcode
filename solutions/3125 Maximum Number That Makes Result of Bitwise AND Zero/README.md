# [3125. 使得按位与结果为 0 的最大数字 (Maximum Number That Makes Result of Bitwise AND Zero) 🔒](https://leetcode.cn/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/) | 源码：[JavaScript](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.js) · [Go](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.go) · [Rust](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.rs)

## 题目描述

给定一个整数&nbsp;<code>n</code>，返回&nbsp;<strong>最大的</strong>&nbsp;整数&nbsp;<code>x</code> 使得&nbsp;<code>x &lt;= n</code>，并且所有在范围 <code>[x, n]</code>&nbsp;内的数字的按位&nbsp;<code>AND</code>&nbsp;为 0。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 7</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>[6, 7]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为&nbsp;6。</p>

<p><code>[5, 6, 7]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为 4。</p>

<p><code>[4, 5, 6, 7]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为 4。</p>

<p><code>[3, 4, 5, 6, 7]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为 0。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 9</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p><code>[7, 8, 9]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 17</span></p>

<p><strong>输出：</strong><span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p><code>[15, 16, 17]</code>&nbsp;的按位&nbsp;<code>AND</code>&nbsp;为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 要找不超过 $n$ 的最大 $x$ 使 $[x,x+1]$ 的按位与为 $0$。从 $n-1$ 向下试会在最坏情况下线性扫描。
>
> $x$ 与 $x+1$ 互为进位相邻，其与为 $0$ 意味着 $x$ 的二进制是一段低位全 $1$。不超过 $n$ 的最大此类数，恰是 $n$ 最高位以下的掩码。
>
> 因此取 $n$ 的最高位置位，返回 $2^{\textit{bit\_length}(n)-1}-1$。该数与其后继的与必为 $0$，且已是上界。

我们可以找到 $n$ 的二进制表示中最高位的 $1$，那么最大的 $x$ 一定小于 $n$ 且该位为 $0$，其他低位均为 $1$，即 $x = 2^{\text{最高位的位数} - 1} - 1$。这是因为 $x \text{ and } (x + 1) = 0$ 一定成立。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We need the largest $x\le n$ such that $x$ AND $x+1$ is $0$. Trying $n-1,n-2,\ldots$ is linear in the worst case.
>
> $x$ and $x+1$ are consecutive, so their AND vanishes only when $x$ is a string of low ones. The largest such value below $n$ is the mask under $n$'s highest bit.
>
> Return $2^{\textit{bit\_length}(n)-1}-1$. It ANDs with its successor to zero and is maximal under $n$.

We can find the highest bit of $1$ in the binary representation of $n$. The maximum $x$ must be less than $n$ and this bit is $0$, and all other lower bits are $1$, i.e., $x = 2^{\text{number of the highest bit}} - 1$. This is because $x \text{ and } (x + 1) = 0$ must hold.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["寻找大于 n 的最小 2 的幂次 bit"]
    A --> B["初始化 bit = 1"]
    B --> C{"bit ≤ n?"}
    C -->|"是"| D["bit 乘以 2"]
    D --> C
    C -->|"否"| E["最高位以下低位全置 1: bit/2 - 1"]
    E --> Z(["返回最大数字 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3125 Maximum Number That Makes Result of Bitwise AND Zero.js](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var maxNumber = function(n) {
  let bit = 1;

  while (bit <= n) {
    bit *= 2;
  }

  return bit / 2 - 1;
};
```

### Go

> 源码：[3125 Maximum Number That Makes Result of Bitwise AND Zero.go](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/

func maxNumber(n int64) int64 {
	return int64(1<<(bits.Len64(uint64(n))-1)) - 1
}
```

### Rust

> 源码：[3125 Maximum Number That Makes Result of Bitwise AND Zero.rs](./3125%20Maximum%20Number%20That%20Makes%20Result%20of%20Bitwise%20AND%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/

impl Solution {
    pub fn max_number(n: i64) -> i64 {
        if n <= 1 {
            0
        } else {
            (1i64 << (63 - (n as u64).leading_zeros())) - 1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3125](https://leetcode.cn/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/) · [LeetCode #3125](https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/)。
