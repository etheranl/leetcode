# [1611. 使整数变为 0 的最少操作次数 (Minimum One Bit Operations to Make Integers Zero)](https://leetcode.cn/problems/minimum-one-bit-operations-to-make-integers-zero/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`记忆化`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-one-bit-operations-to-make-integers-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/) | 源码：[JavaScript](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.js) · [Go](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.go) · [Rust](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，你需要重复执行多次下述操作将其转换为 <code>0</code> ：</p>

<ul>
	<li>翻转 <code>n</code> 的二进制表示中最右侧位（第 <code>0</code> 位）。</li>
	<li>如果二进制表示中的第 <code>(i-1)</code> 位为 <code>1</code> 且从第 <code>(i-2)</code> 位到第 <code>0</code> 位都为 <code>0</code>，则翻转 <code>n</code> 的二进制表示中的第 <code>i</code> 位。</li>
</ul>

<p>返回将 <code>n</code> 转换为 <code>0</code> 的最小操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>2
<strong>解释：</strong>3 的二进制表示为 "11"
"<strong>1</strong>1" -&gt; "<strong>0</strong>1" ，执行的是第 2 种操作，因为第 0 位为 1 。
"0<strong>1</strong>" -&gt; "0<strong>0</strong>" ，执行的是第 1 种操作。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 6
<strong>输出：</strong>4
<strong>解释：</strong>6 的二进制表示为 "110".
"<strong>1</strong>10" -&gt; "<strong>0</strong>10" ，执行的是第 2 种操作，因为第 1 位为 1 ，第 0 到 0 位为 0 。
"01<strong>0</strong>" -&gt; "01<strong>1</strong>" ，执行的是第 1 种操作。
"0<strong>1</strong>1" -&gt; "0<strong>0</strong>1" ，执行的是第 2 种操作，因为第 0 位为 1 。
"00<strong>1</strong>" -&gt; "00<strong>0</strong>" ，执行的是第 1 种操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：格雷码逆变换（格雷码转二进制码）

> **思考**
>
> 允许的两种操作分别对应「改最低位」与「改最低的 $1$ 的高一位」， $n$ 可达 $10^9$，逐步模拟每种操作不可行。
>
> 这两种规则恰为二进制格雷码的生成关系：把 $n$ 看成格雷码，所求最少步数等于其对应的自然二进制值。
>
> 格雷码转二进制是各位从高到低的前缀异或，写成循环即为反复 $\textit{ans} \oplus= n$ 再右移，直至 $n$ 变为 $0$。

本题实际上求的是格雷码为 $n$ 的逆变换，即通过格雷码构造原数。

我们先来回顾一下二进制码转换成二进制格雷码，其法则是保留二进制码的最高位作为格雷码的最高位，而次高位格雷码为二进制码的高位与次高位相异或，而格雷码其余各位与次高位的求法相类似。

假设某个二进制数表示为 $B_{n-1}B_{n-2}...B_2B_1B_0$，其格雷码表示为 $G_{n-1}G_{n-2}...G_2G_1G_0$。最高位保留，所以 $G_{n-1} = B_{n-1}$；而其它各位 $G_i = B_{i+1} \oplus B_{i}$，其中 $i=0,1,2..,n-2$。

那么，格雷码转换成二进制码的逆变换是什么呢？

我们可以发现，格雷码的最高位保留，所以 $B_{n-1} = G_{n-1}$；而 $B_{n-2} = G_{n-2} \oplus B_{n-1} = G_{n-2} \oplus G_{n-1}$；而其它各位 $B_i = G_{i} \oplus G_{i+1} \cdots \oplus G_{n-1}$，其中 $i=0,1,2..,n-2$。因此，我们可以用下面的函数 $\textit{rev}(x)$ 得到其二进制码：

```java
int rev(int x) {
    int n = 0;
    for (; x != 0; x >>= 1) {
        n ^= x;
    }
    return n;
}
```

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Gray Code Inverse Transform (Gray Code to Binary Code)

> **Thinking**
>
> The two operations flip the lowest bit or the bit just above the lowest $1$. $n$ can be $10^9$, so simulating each flip is impossible.
>
> Those rules are exactly how binary Gray codes are generated: treating $n$ as a Gray code, the minimum number of operations is the corresponding natural binary integer.
>
> Gray-to-binary is a prefix XOR from high to low, implemented as $\textit{ans} \oplus= n$ and a right shift until $n$ becomes $0$.

This problem essentially asks for the inverse transformation of Gray code at position $n$, i.e., constructing the original number from the Gray code.

Let's first review how to convert binary code to binary Gray code. The rule is to keep the most significant bit of the binary code as the most significant bit of the Gray code, while the second most significant bit of the Gray code is obtained by XORing the most significant bit and the second most significant bit of the binary code. The remaining bits of the Gray code are computed similarly to the second most significant bit.

Suppose a binary number is represented as $B_{n-1}B_{n-2}...B_2B_1B_0$, and its Gray code representation is $G_{n-1}G_{n-2}...G_2G_1G_0$. The most significant bit is kept, so $G_{n-1} = B_{n-1}$; and for other bits $G_i = B_{i+1} \oplus B_{i}$, where $i=0,1,2..,n-2$.

So what is the inverse transformation from Gray code to binary code?

We can observe that the most significant bit of the Gray code is kept, so $B_{n-1} = G_{n-1}$; and $B_{n-2} = G_{n-2} \oplus B_{n-1} = G_{n-2} \oplus G_{n-1}$; and for other bits $B_i = G_{i} \oplus G_{i+1} \cdots \oplus G_{n-1}$, where $i=0,1,2..,n-2$. Therefore, we can use the following function $\textit{rev}(x)$ to obtain its binary code:

```java
int rev(int x) {
    int n = 0;
    for (; x != 0; x >>= 1) {
        n ^= x;
    }
    return n;
}
```

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化 ans = 0"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["ans 异或 n 后 n 右移 1 位"]
    C --> B
    B -->|"否"| Z(["返回格雷码逆变换 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1611 Minimum One Bit Operations to Make Integers Zero.js](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minimumOneBitOperations(n) {
    let ans = 0;
    for(; n > 0; n >>= 1){
        ans ^= n;
    }
    return ans;
}
```

### Go

> 源码：[1611 Minimum One Bit Operations to Make Integers Zero.go](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/

func minimumOneBitOperations(n int) (ans int) {
	for ; n > 0; n >>= 1 {
		ans ^= n
	}
	return
}
```

### Rust

> 源码：[1611 Minimum One Bit Operations to Make Integers Zero.rs](./1611%20Minimum%20One%20Bit%20Operations%20to%20Make%20Integers%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/

impl Solution {
    pub fn minimum_one_bit_operations(mut n: i32) -> i32 {
        let mut ans = 0;
        while n > 0 {
            ans ^= n;
            n >>= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1611](https://leetcode.cn/problems/minimum-one-bit-operations-to-make-integers-zero/description/) · [LeetCode #1611](https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/)。
