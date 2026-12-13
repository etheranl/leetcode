# [762. 二进制表示中质数个计算置位 (Prime Number of Set Bits in Binary Representation)](https://leetcode.cn/problems/prime-number-of-set-bits-in-binary-representation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`素性测试`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-number-of-set-bits-in-binary-representation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/description/) | 源码：[JavaScript](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.js) · [Go](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.go) · [Rust](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code> ，在闭区间 <code>[left, right]</code>&nbsp;范围内，统计并返回 <strong>计算置位位数为质数</strong> 的整数个数。</p>

<p><strong>计算置位位数</strong> 就是二进制表示中 <code>1</code> 的个数。</p>

<ul>
	<li>例如， <code>21</code>&nbsp;的二进制表示&nbsp;<code>10101</code>&nbsp;有 <code>3</code> 个计算置位。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>left = 6, right = 10
<strong>输出：</strong>4
<strong>解释：</strong>
6 -&gt; 110 (2 个计算置位，2 是质数)
7 -&gt; 111 (3 个计算置位，3 是质数)
9 -&gt; 1001 (2 个计算置位，2 是质数)
10-&gt; 1010 (2 个计算置位，2 是质数)
共计 4 个计算置位为质数的数字。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>left = 10, right = 15
<strong>输出：</strong>5
<strong>解释：</strong>
10 -&gt; 1010 (2 个计算置位, 2 是质数)
11 -&gt; 1011 (3 个计算置位, 3 是质数)
12 -&gt; 1100 (2 个计算置位, 2 是质数)
13 -&gt; 1101 (3 个计算置位, 3 是质数)
14 -&gt; 1110 (3 个计算置位, 3 是质数)
15 -&gt; 1111 (4 个计算置位, 4 不是质数)
共计 5 个计算置位为质数的数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= right - left &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 位运算

> **思考**
>
> 区间长度不超过 $10^4$，上界 $10^6$，二进制中 $1$ 的个数至多 $20$。枚举每个数统计比特再判断质数完全可行。
>
> $20$ 以内质数只有八个，放进集合后 $\textit{bit\_count}$ 一次查询即可。不必对每个个数做试除。

题目中 $\textit{left}$ 和 $\textit{right}$ 的范围均在 $10^6$ 以内，而 $2^{20} = 1048576$，因此，二进制中 $1$ 的个数最多也就 $20$ 个，而 $20$ 以内的质数有 $[2, 3, 5, 7, 11, 13, 17, 19]$。

我们枚举 $[\textit{left},.. \textit{right}]$ 范围内的每个数，统计其二进制中 $1$ 的个数，然后判断该个数是否为质数，如果是，答案加一。

时间复杂度 $O(n \log m)$。其中 $n = \textit{right} - \textit{left} + 1$，而 $m$ 为 $[\textit{left},.. \textit{right}]$ 范围内的最大数。

## Solution Explanation (English)

### Solution 1: Math + Bit Manipulation

> **Thinking**
>
> The interval has length $\le 10^4$ and values $\le 10^6$, so at most twenty $1$-bits. Counting bits per integer is fine.
>
> Only eight primes lie in $[1,20]$. A set membership test on $\textit{bit\_count}$ avoids trial division.

In the problem, both $\textit{left}$ and $\textit{right}$ are within the range of $10^6$, and since $2^{20} = 1048576$, the number of $1$s in binary representation can be at most $20$. The prime numbers within $20$ are $[2, 3, 5, 7, 11, 13, 17, 19]$.

We enumerate each number in the range $[\textit{left},.. \textit{right}]$, count the number of $1$s in its binary representation, and then check if this count is a prime number. If it is, we increment the answer by one.

The time complexity is $O(n \log m)$, where $n = \textit{right} - \textit{left} + 1$ and $m$ is the maximum number in the range $[\textit{left},.. \textit{right}]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [left, right]"]) --> A["预置 20 以内质数集合 {2,3,5,7,11,13,17,19}"]
    A --> B["遍历区间内每个整数 i"]
    B --> C["统计 i 的二进制置位 1 的个数 bits"]
    C --> D{"bits 属于质数集合?"}
    D -->|"是"| E["答案计数 ans 加 1"]
    D -->|"否"| F["继续下一个数"]
    E --> Z(["遍历结束返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[762 Prime Number of Set Bits in Binary Representation.js](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
function countPrimeSetBits(left, right) {
    const primes = new Set([
        2,
        3,
        5,
        7,
        11,
        13,
        17,
        19
    ]);
    let ans = 0;
    for(let i = left; i <= right; i++){
        const bits = bitCount(i);
        if (primes.has(bits)) {
            ans++;
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[762 Prime Number of Set Bits in Binary Representation.go](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.go)

```go
// @desc see:https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/description/

func countPrimeSetBits(left int, right int) (ans int) {
	primes := map[int]int{}
	for _, v := range []int{2, 3, 5, 7, 11, 13, 17, 19} {
		primes[v] = 1
	}
	for i := left; i <= right; i++ {
		ans += primes[bits.OnesCount(uint(i))]
	}
	return
}
```

### Rust

> 源码：[762 Prime Number of Set Bits in Binary Representation.rs](./762%20Prime%20Number%20of%20Set%20Bits%20in%20Binary%20Representation.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/description/

impl Solution {
    pub fn count_prime_set_bits(left: i32, right: i32) -> i32 {
        let primes = [2, 3, 5, 7, 11, 13, 17, 19];
        let mut ans = 0;

        for i in left..=right {
            let bits = i.count_ones() as i32;
            if primes.contains(&bits) {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #762](https://leetcode.cn/problems/prime-number-of-set-bits-in-binary-representation/description/) · [LeetCode #762](https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/description/)。
