# [1680. 连接连续二进制数字 (Concatenation of Consecutive Binary Numbers)](https://leetcode.cn/problems/concatenation-of-consecutive-binary-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenation-of-consecutive-binary-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/description/) | 源码：[JavaScript](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.js) · [Go](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.go) · [Rust](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你将 <code>1</code> 到 <code>n</code> 的二进制表示连接起来，并返回连接结果对应的 <strong>十进制</strong> 数字对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 1
<b>输出：</b>1
<strong>解释：</strong>二进制的 "1" 对应着十进制的 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 3
<b>输出：</b>27
<strong>解释：</strong>二进制下，1，2 和 3 分别对应 "1" ，"10" 和 "11" 。
将它们依次连接，我们得到 "11011" ，对应着十进制的 27 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>n = 12
<b>输出：</b>505379714
<b>解释：</b>连接结果为 "1101110010111011110001001101010111100" 。
对应的十进制数字为 118505380540 。
对 10<sup>9</sup> + 7 取余后，结果为 505379714 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 把 $1$ 到 $n$ 的二进制依次拼接再模 $10^9+7$， $n$ 达 $10^5$，不能真的拼字符串。接到 $i$ 时，相当于把已有结果左移 $i$ 的二进制位数再或上 $i$。
>
> 循环中 $\textit{ans} = (\textit{ans} \ll i.\texttt{bit\_length()} \mid i) \bmod (10^9+7)$。

观察数字的连接规律，我们可以发现，当连接到第 $i$ 个数时，实际上是将前 $i-1$ 个数连接而成的结果 $\textit{ans}$ 往左移动一定的位数，然后再加上 $i$ 这个数，移动的位数是 $i$ 中二进制的位数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Concatenate the binary forms of $1..n$ modulo $10^9+7$. $n$ is $10^5$, so we cannot build a string. Appending $i$ is a left shift by the bit length of $i$, then OR with $i$.
>
> The loop is $\textit{ans} = (\textit{ans} \ll i.\texttt{bit\_length()} \mid i) \bmod (10^9+7)$.

By observing the pattern of number concatenation, we can find that when concatenating to the $i$-th number, the result $\textit{ans}$ formed by concatenating the previous $i-1$ numbers is actually shifted to the left by a certain number of bits, and then $i$ is added. The number of bits shifted is the number of binary digits in $i$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化 ans = 0, mod = 1e9 + 7"]
    A --> B["循环 i = 1 到 n"]
    B --> C["计算 i 的二进制位数 bitLen"]
    C --> D["更新 ans = ((ans 左移 bitLen) + i) mod mod"]
    D --> E{"i 达到 n?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回拼接数值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1680 Concatenation of Consecutive Binary Numbers.js](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var concatenatedBinary = function (n) {
    const mod = 1_000_000_007;
    let ans = 0;
    for (let i = 1; i <= n; i++) {
        ans = (((ans * (1 << (32 - Math.clz32(i)))) % mod) + i) % mod;
    }
    return ans;
};
```

### Go

> 源码：[1680 Concatenation of Consecutive Binary Numbers.go](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/description/

func concatenatedBinary(n int) (ans int) {
	const mod = 1e9 + 7
	for i := 1; i <= n; i++ {
		ans = (ans<<bits.Len(uint(i)) | i) % mod
	}
	return
}
```

### Rust

> 源码：[1680 Concatenation of Consecutive Binary Numbers.rs](./1680%20Concatenation%20of%20Consecutive%20Binary%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/description/

impl Solution {
    pub fn concatenated_binary(n: i32) -> i32 {
        let mod_: i64 = 1_000_000_007;
        let mut ans: i64 = 0;
        for i in 1..=n as i64 {
            let bit_length: u32 = 64 - i.leading_zeros() as u32;
            ans = ((ans << bit_length) | i) % mod_;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1680](https://leetcode.cn/problems/concatenation-of-consecutive-binary-numbers/description/) · [LeetCode #1680](https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/description/)。
