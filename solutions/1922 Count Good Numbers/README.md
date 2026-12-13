# [1922. 统计好数字的数目 (Count Good Numbers)](https://leetcode.cn/problems/count-good-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-numbers/description/) | 源码：[JavaScript](./1922%20Count%20Good%20Numbers.js) · [Go](./1922%20Count%20Good%20Numbers.go) · [Rust](./1922%20Count%20Good%20Numbers.rs)

## 题目描述

<p>我们称一个数字字符串是 <strong>好数字</strong> 当它满足（下标从 <strong>0</strong> 开始）<strong>偶数</strong> 下标处的数字为 <strong>偶数</strong> 且 <strong>奇数</strong> 下标处的数字为 <strong>质数</strong> （<code>2</code>，<code>3</code>，<code>5</code> 或 <code>7</code>）。</p>

<ul>
	<li>比方说，<code>"2582"</code> 是好数字，因为偶数下标处的数字（<code>2</code> 和 <code>8</code>）是偶数且奇数下标处的数字（<code>5</code> 和 <code>2</code>）为质数。但 <code>"3245"</code> <strong>不是</strong> 好数字，因为 <code>3</code> 在偶数下标处但不是偶数。</li>
</ul>

<p>给你一个整数 <code>n</code> ，请你返回长度为 <code>n</code> 且为好数字的数字字符串 <strong>总数</strong> 。由于答案可能会很大，请你将它对<strong> </strong><code>10<sup>9</sup> + 7</code> <strong>取余后返回</strong> 。</p>

<p>一个 <strong>数字字符串</strong> 是每一位都由 <code>0</code> 到 <code>9</code> 组成的字符串，且可能包含前导 0 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 1
<b>输出：</b>5
<b>解释：</b>长度为 1 的好数字包括 "0"，"2"，"4"，"6"，"8" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 4
<b>输出：</b>400
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 50
<b>输出：</b>564908303
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：快速幂

> **思考**
>
> 偶下标 $5$ 种选择、奇下标 $4$ 种选择，各位独立相乘。 $n\le 10^{15}$，不能按位循环累乘。
>
> 好数字个数为 $5^{\lceil n/2\rceil}\cdot 4^{\lfloor n/2\rfloor}$。快速幂在模 $10^9+7$ 下于对数时间内求出。

长度为 $n$ 的好数字，偶数下标一共有 $\lceil \frac{n}{2} \rceil = \lfloor \frac{n + 1}{2} \rfloor$ 位，偶数下标可以填入 $5$ 种数字（ $0, 2, 4, 6, 8$）；奇数下标一共有 $\lfloor \frac{n}{2} \rfloor$ 位，奇数下标可以填入 $4$ 种数字（ $2, 3, 5, 7$）。因此长度为 $n$ 的好数字的个数为：

$$
\textit{ans} = 5^{\lceil \frac{n}{2} \rceil} \times 4^{\lfloor \frac{n}{2} \rfloor}
$$

我们可以使用快速幂来计算 $5^{\lceil \frac{n}{2} \rceil}$ 和 $4^{\lfloor \frac{n}{2} \rfloor}$，时间复杂度为 $O(\log n)$，空间复杂度为 $O(1)$。

## Solution Explanation (English)

### Solution 1: Fast Exponentiation

> **Thinking**
>
> Even indices have $5$ choices and odd indices have $4$, independently. Looping $n\le 10^{15}$ times is impossible.
>
> The count is $5^{\lceil n/2\rceil}\cdot 4^{\lfloor n/2\rfloor}$, evaluated with modular fast exponentiation in $O(\log n)$.

For a "good number" of length $n$, the even-indexed positions have $\lceil \frac{n}{2} \rceil = \lfloor \frac{n + 1}{2} \rfloor$ digits, and these positions can be filled with $5$ different digits ($0, 2, 4, 6, 8$). The odd-indexed positions have $\lfloor \frac{n}{2} \rfloor$ digits, and these positions can be filled with $4$ different digits ($2, 3, 5, 7$). Therefore, the total number of "good numbers" of length $n$ is:

$$
\textit{ans} = 5^{\lceil \frac{n}{2} \rceil} \times 4^{\lfloor \frac{n}{2} \rfloor}
$$

We can use fast exponentiation to compute $5^{\lceil \frac{n}{2} \rceil}$ and $4^{\lfloor \frac{n}{2} \rfloor}$. The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字长度 n"]) --> A["计算偶下标数 even = ⌈n/2⌉ 与奇下标数 odd = ⌊n/2⌋"]
    A --> B["快速幂求模下 a = 5^even mod (10^9+7)"]
    B --> C["快速幂求模下 b = 4^odd mod (10^9+7)"]
    C --> D["计算乘积 (a × b) mod (10^9+7)"]
    D --> Z(["返回好数字总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1922 Count Good Numbers.js](./1922%20Count%20Good%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-numbers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countGoodNumbers(n) {
    const mod = 1000000007n;
    const qpow = (x, n)=>{
        let res = 1n;
        while(n > 0n){
            if (n & 1n) {
                res = res * x % mod;
            }
            x = x * x % mod;
            n >>= 1n;
        }
        return res;
    };
    const a = qpow(5n, BigInt(n + 1) / 2n);
    const b = qpow(4n, BigInt(n) / 2n);
    return Number(a * b % mod);
}
```

### Go

> 源码：[1922 Count Good Numbers.go](./1922%20Count%20Good%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/count-good-numbers/description/

const mod int64 = 1e9 + 7

func countGoodNumbers(n int64) int {
	return int(myPow(5, (n+1)>>1) * myPow(4, n>>1) % mod)
}

func myPow(x, n int64) int64 {
	var res int64 = 1
	for n != 0 {
		if (n & 1) == 1 {
			res = res * x % mod
		}
		x = x * x % mod
		n >>= 1
	}
	return res
}
```

### Rust

> 源码：[1922 Count Good Numbers.rs](./1922%20Count%20Good%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-numbers/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u64) -> u64 {
        let mut result = 1;

        while exponent != 0 {
            if exponent & 1 != 0 {
                result = result * base % Self::MODULUS;
            }

            base = base * base % Self::MODULUS;
            exponent >>= 1;
        }

        result
    }

    pub fn count_good_numbers(n: i64) -> i32 {
        let n = n.cast_unsigned();
        let even_count = Self::exp_mod(5, n.div_ceil(2));
        let odd_count = Self::exp_mod(4, n / 2);

        ((even_count * odd_count) % Self::MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1922](https://leetcode.cn/problems/count-good-numbers/description/) · [LeetCode #1922](https://leetcode.com/problems/count-good-numbers/description/)。
