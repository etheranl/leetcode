# [342. 4的幂 (Power of Four)](https://leetcode.cn/problems/power-of-four/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/power-of-four/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-of-four/description/) | 源码：[JavaScript](./342%20Power%20of%20Four.js) · [Go](./342%20Power%20of%20Four.go) · [Rust](./342%20Power%20of%20Four.rs)

## 题目描述

<p>给定一个整数，写一个函数来判断它是否是 4 的幂次方。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>整数 <code>n</code> 是 4 的幂次方需满足：存在整数 <code>x</code> 使得 <code>n == 4<sup>x</sup></code></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 16
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能不使用循环或者递归来完成本题吗？</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 判断是否为 $4$ 的幂。循环除以 $4$ 可行，但有位运算闭式。 $4^x=2^{2x}$，故须为正、恰一个 $1$，且该 $1$ 落在偶数位。
>
> $n\& (n-1)=0$ 保证是 $2$ 的幂； $n\& \texttt{0xAAAAAAAA}=0$ 排除奇数位上的那一个 $1$。三条件同时成立即可。

如果一个数是 $4$ 的幂次方，那么这个数必须是大于 $0$ 的。不妨假设这个数是 $4^x$，即 $2^{2x}$，那么这个数的二进制表示中有且仅有一个 $1$，且这个 $1$ 出现在偶数位上。

因此，我们首先判断这个数是否大于 $0$，然后判断这个数是否是 $2^{2x}$，即 $n$ 与 $n-1$ 的按位与结果是否为 $0$，最后判断这个数的 $1$ 是否出现在偶数位上，即 $n$ 与 `0xAAAAAAAA` 的按位与结果是否为 $0$。如果这三个条件都满足，那么这个数就是 $4$ 的幂次方。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Decide whether $n$ is a power of four. Dividing by four works; a bit test is closed form. $4^x=2^{2x}$, so $n$ must be positive, have a single $1$, and that $1$ must sit on an even bit.
>
> $n\&(n-1)=0$ forces a power of two; $n\&\texttt{0xAAAAAAAA}=0$ rejects a $1$ on an odd bit. All three checks together suffice.

If a number is a power of $4$, then it must be greater than $0$. Suppose this number is $4^x$, which is $2^{2x}$. Therefore, its binary representation has only one $1$, and this $1$ appears at an even position.

First, we check if the number is greater than $0$. Then, we verify if the number is $2^{2x}$ by checking if the bitwise AND of $n$ and $n-1$ is $0$. Finally, we check if the $1$ appears at an even position by verifying if the bitwise AND of $n$ and `0xAAAAAAAA` is $0$. If all three conditions are met, then the number is a power of $4$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A{"n 大于 0?"}
    A -->|"否"| Z(["返回 false"])
    A -->|"是"| B{"n & (n - 1) 等于 0 (2 的幂)?"}
    B -->|"否"| Z
    B -->|"是"| C{"n & 0x55555555 ≠ 0 (1 在偶数位)?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[342 Power of Four.js](./342%20Power%20of%20Four.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-of-four/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfFour = function (n) {
  return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;
};
```

### Go

> 源码：[342 Power of Four.go](./342%20Power%20of%20Four.go)

```go
// @desc see:https://leetcode.com/problems/power-of-four/description/

func isPowerOfFour(n int) bool {
	return n > 0 && (n&(n-1)) == 0 && (n&0xaaaaaaaa) == 0
}
```

### Rust

> 源码：[342 Power of Four.rs](./342%20Power%20of%20Four.rs)

```rust
// @desc see:https://leetcode.com/problems/power-of-four/description/

impl Solution {
    pub fn is_power_of_four(n: i32) -> bool {
        n > 0 && (n & (n - 1)) == 0 && (n & 0xaaaaaaaa_u32 as i32) == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #342](https://leetcode.cn/problems/power-of-four/description/) · [LeetCode #342](https://leetcode.com/problems/power-of-four/description/)。
