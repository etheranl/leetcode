# [201. 数字范围按位与 (Bitwise AND of Numbers Range)](https://leetcode.cn/problems/bitwise-and-of-numbers-range/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-and-of-numbers-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-and-of-numbers-range/description/) | 源码：[JavaScript](./201%20Bitwise%20AND%20of%20Numbers%20Range.js) · [Go](./201%20Bitwise%20AND%20of%20Numbers%20Range.go) · [Rust](./201%20Bitwise%20AND%20of%20Numbers%20Range.rs)

## 题目描述

<p>给你两个整数 <code>left</code> 和 <code>right</code> ，表示区间 <code>[left, right]</code> ，返回此区间内所有数字 <strong>按位与</strong> 的结果（包含 <code>left</code> 、<code>right</code> 端点）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>left = 5, right = 7
<strong>输出：</strong>4
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>left = 0, right = 0
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>left = 1, right = 2147483647
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= left <= right <= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 将 $[\textit{left},\textit{right}]$ 中每个整数依次做按位与，在 $\textit{right}-\textit{left}$ 接近 $2^{31}$ 时不可行。连续整数的按位与等于它们的公共二进制前缀：更低的位会在某个数上被清零。
>
> 为此当 $\textit{left} < \textit{right}$ 时，反复将 $\textit{right}$ 的最低位 $1$ 清掉（即 $\textit{right} \mathrel{\&}= \textit{right}-1$），直到 $\textit{right} \le \textit{left}$。此时 $\textit{right}$ 即为该公共前缀。

题目可以转换为求数字的公共二进制前缀。

当 $\textit{left} \lt \textit{right}$ 时，我们循环将 $\textit{right}$ 的最后一个二进制位 $1$ 变成 $0$，直到 $\textit{left} = \textit{right}$，此时 $\textit{right}$ 即为数字的公共二进制前缀，返回 $\textit{right}$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> AND-ing every integer in $[\textit{left},\textit{right}]$ is impossible when the span approaches $2^{31}$. The bitwise AND of a contiguous range is their common binary prefix: lower bits are cleared by some number in the range.
>
> While $\textit{left} < \textit{right}$, clear the lowest set bit of $\textit{right}$ ($\textit{right} \mathrel{\&}= \textit{right}-1$) until $\textit{right} \le \textit{left}$. The remaining $\textit{right}$ is that common prefix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间端点 left 与 right"]) --> A["初始化右移次数 shift = 0"]
    A --> B{"left 是否不等于 right?"}
    B -->|"是"| C["left 与 right 同步无符号右移 1 位"]
    C --> D["shift 加 1 消去不同低位"]
    D --> B
    B -->|"否"| E["找到公共二进制前缀, 左移恢复 shift 位"]
    E --> Z(["返回按位与结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[201 Bitwise AND of Numbers Range.js](./201%20Bitwise%20AND%20of%20Numbers%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var rangeBitwiseAnd = function (left, right) {
  let shift = 0;
  while (left !== right) {
    left >>>= 1;
    right >>>= 1;
    shift++;
  }
  return left * 2 ** shift;
};
```

### Go

> 源码：[201 Bitwise AND of Numbers Range.go](./201%20Bitwise%20AND%20of%20Numbers%20Range.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/

func rangeBitwiseAnd(left int, right int) int {
	for left < right {
		right &= (right - 1)
	}
	return right
}
```

### Rust

> 源码：[201 Bitwise AND of Numbers Range.rs](./201%20Bitwise%20AND%20of%20Numbers%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/

impl Solution {
    pub fn range_bitwise_and(m: i32, n: i32) -> i32 {
        let (mut m, mut n) = (m, n);
        let mut i = 0;

        while m != n {
            m >>= 1;
            n >>= 1;
            i += 1;
        }

        m << i
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #201](https://leetcode.cn/problems/bitwise-and-of-numbers-range/description/) · [LeetCode #201](https://leetcode.com/problems/bitwise-and-of-numbers-range/description/)。
