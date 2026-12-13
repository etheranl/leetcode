# [1808. 好因子的最大数目 (Maximize Number of Nice Divisors)](https://leetcode.cn/problems/maximize-number-of-nice-divisors/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-number-of-nice-divisors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-number-of-nice-divisors/description/) | 源码：[JavaScript](./1808%20Maximize%20Number%20of%20Nice%20Divisors.js) · [Go](./1808%20Maximize%20Number%20of%20Nice%20Divisors.go) · [Rust](./1808%20Maximize%20Number%20of%20Nice%20Divisors.rs)

## 题目描述

<p>给你一个正整数 <code>primeFactors</code> 。你需要构造一个正整数 <code>n</code> ，它满足以下条件：</p>

<ul>
	<li><code>n</code> 质因数（质因数需要考虑重复的情况）的数目 <strong>不超过 </strong><code>primeFactors</code> 个。</li>
	<li><code>n</code> 好因子的数目最大化。如果 <code>n</code> 的一个因子可以被 <code>n</code> 的每一个质因数整除，我们称这个因子是 <strong>好因子</strong> 。比方说，如果 <code>n = 12</code> ，那么它的质因数为 <code>[2,2,3]</code> ，那么 <code>6</code> 和 <code>12</code> 是好因子，但 <code>3</code> 和 <code>4</code> 不是。</li>
</ul>

<p>请你返回 <code>n</code> 的好因子的数目。由于答案可能会很大，请返回答案对 <code>10<sup>9</sup> + 7</code> <b>取余</b> 的结果。</p>

<p>请注意，一个质数的定义是大于 <code>1</code> ，且不能被分解为两个小于该数的自然数相乘。一个数 <code>n</code> 的质因子是将 <code>n</code> 分解为若干个质因子，且它们的乘积为 <code>n</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>primeFactors = 5
<strong>输出：</strong>6
<b>解释：</b>200 是一个可行的 n 。
它有 5 个质因子：[2,2,2,5,5] ，且有 6 个好因子：[10,20,40,50,100,200] 。
不存在别的 n 有至多 5 个质因子，且同时有更多的好因子。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>primeFactors = 8
<b>输出：</b>18
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= primeFactors <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：问题转换 + 快速幂

> **思考**
>
> 好因子必须含全部质因子各至少一次，其个数等于各质因子指数的乘积，且指数之和不超过 $\textit{primeFactors}$。直接枚举分拆方案的数量随 $n$ 增长过快。
>
> 问题化为：把整数拆成若干正整数使乘积最大。由整数拆分的经典结论，应尽量拆成 $3$，并避开单独的 $1$（余 $1$ 时改为两个 $2$）。对 $n<4$ 直接返回；否则按 $n\bmod 3$ 分类，用快速幂计算 $3$ 的幂并对 $10^9+7$ 取模。

我们可以将 $n$ 进行质因数分解，即 $n = a_1^{k_1} \times a_2^{k_2} \times\cdots \times a_m^{k_m}$，其中 $a_i$ 为质因子，而 $k_i$ 为质因子 $a_i$ 的指数。由于 $n$ 的质因子个数不超过 $\textit{primeFactors}$ 个，因此 $k_1 + k_2 + \cdots + k_m \leq \textit{primeFactors}$。

而根据题意描述，我们知道 $n$ 的好因子要满足能被所有的质因子整除，也即是说 $n$ 的好因子需要包含 $a_1 \times a_2 \times \cdots \times a_m$ 作为因数。那么好因子的个数 $k= k_1 \times k_2 \times \cdots \times k_m$，即 $k$ 为 $k_1, k_2, \cdots, k_m$ 的乘积。要最大化好因子的个数，也即是说我们要将 $\textit{primeFactors}$ 拆分成 $k_1, k_2, \cdots, k_m$，使得 $k_1 \times k_2 \times \cdots \times k_m$ 最大。因此问题转换为：将整数 $\textit{primeFactors}$ 拆分成若干个整数的乘积，使得乘积最大。

接下来，我们只需要分情况讨论。

- 如果 $\textit{primeFactors} \lt 4$，那么直接返回 $\textit{primeFactors}$ 即可。
- 如果 $\textit{primeFactors}$ 为 $3$ 的倍数，那么我们将 $\textit{primeFactors}$ 拆分成 $3$ 的倍数个 $3$，即 $3^{\frac{\textit{primeFactors}}{3}}$。
- 如果 $\textit{primeFactors}$ 除以 $3$ 余 $1$，那么我们将 $\textit{primeFactors}$ 拆分成 $\frac{\textit{primeFactors}}{3} - 1$ 个 $3$，再乘以 $4$，即 $3^{\frac{\textit{primeFactors}}{3} - 1} \times 4$。
- 如果 $\textit{primeFactors}$ 除以 $3$ 余 $2$，那么我们将 $\textit{primeFactors}$ 拆分成 $\frac{\textit{primeFactors}}{3}$ 个 $3$，再乘以 $2$，即 $3^{\frac{\textit{primeFactors}}{3}} \times 2$。

以上过程中，我们利用快速幂取模求解。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Problem Transformation + Fast Power

> **Thinking**
>
> A nice divisor must include every prime at least once, so the count equals the product of the exponents, whose sum is at most $\textit{primeFactors}$. Enumerating partitions grows too quickly.
>
> The task is to split an integer into positive parts with maximum product. The classic split uses as many $3$s as possible and avoids a leftover $1$ (replace $3+1$ by $2+2$). Return $n$ itself when $n<4$; otherwise branch on $n\bmod 3$ and compute the power of $3$ with fast exponentiation modulo $10^9+7$.

We can factorize $n$ into prime factors, i.e., $n = a_1^{k_1} \times a_2^{k_2} \times\cdots \times a_m^{k_m}$, where $a_i$ is a prime factor and $k_i$ is the exponent of the prime factor $a_i$. Since the number of prime factors of $n$ does not exceed $\textit{primeFactors}$, we have $k_1 + k_2 + \cdots + k_m \leq \textit{primeFactors}$.

According to the problem description, we know that a good factor of $n$ must be divisible by all prime factors, which means that a good factor of $n$ needs to include $a_1 \times a_2 \times \cdots \times a_m$ as a factor. Then the number of good factors $k= k_1 \times k_2 \times \cdots \times k_m$, i.e., $k$ is the product of $k_1, k_2, \cdots, k_m$. To maximize the number of good factors, we need to split $\textit{primeFactors}$ into $k_1, k_2, \cdots, k_m$ to make $k_1 \times k_2 \times \cdots \times k_m$ the largest. Therefore, the problem is transformed into: split the integer $\textit{primeFactors}$ into the product of several integers to maximize the product.

Next, we just need to discuss different cases.

- If $\textit{primeFactors} \lt 4$, then directly return $\textit{primeFactors}$.
- If $\textit{primeFactors}$ is a multiple of $3$, then we split $\textit{primeFactors}$ into multiples of $3$, i.e., $3^{\frac{\textit{primeFactors}}{3}}$.
- If $\textit{primeFactors}$ modulo $3$ equals $1$, then we split $\textit{primeFactors}$ into $\frac{\textit{primeFactors}}{3} - 1$ multiples of $3$, and then multiply by $4$, i.e., $3^{\frac{\textit{primeFactors}}{3} - 1} \times 4$.
- If $\textit{primeFactors}$ modulo $3$ equals $2$, then we split $\textit{primeFactors}$ into $\frac{\textit{primeFactors}}{3}$ multiples of $3$, and then multiply by $2$, i.e., $3^{\frac{\textit{primeFactors}}{3}} \times 2$.

In the above process, we use fast power to calculate the modulus.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入质因子总数 n"]) --> A{"n 小于 4?"}
    A -->|"是"| Z(["直接返回 n"])
    A -->|"否"| B["按 n % 3 分类拆分为尽量多的 3"]
    B --> C{"n % 3 等于几?"}
    C -->|"余 0"| D["快速幂计算 3^(n/3) 取模"]
    C -->|"余 1"| E["留出一个 4，计算 3^((n-4)/3) * 4 取模"]
    C -->|"余 2"| F["留出一个 2，计算 3^((n-2)/3) * 2 取模"]
    D --> G(["返回模 10^9 + 7 后的最大好因子数"])
    E --> G
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1808 Maximize Number of Nice Divisors.js](./1808%20Maximize%20Number%20of%20Nice%20Divisors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-number-of-nice-divisors/description/
 */

/**
 * @param {number} primeFactors
 * @return {number}
 */
var maxNiceDivisors = function (primeFactors) {
    if (primeFactors < 4) {
        return primeFactors;
    }
    const mod = 1e9 + 7;
    const qpow = (a, n) => {
        let ans = 1;
        for (; n; n >>= 1) {
            if (n & 1) {
                ans = Number((BigInt(ans) * BigInt(a)) % BigInt(mod));
            }
            a = Number((BigInt(a) * BigInt(a)) % BigInt(mod));
        }
        return ans;
    };
    const k = Math.floor(primeFactors / 3);
    if (primeFactors % 3 === 0) {
        return qpow(3, k);
    }
    if (primeFactors % 3 === 1) {
        return (4 * qpow(3, k - 1)) % mod;
    }
    return (2 * qpow(3, k)) % mod;
};
```

### Go

> 源码：[1808 Maximize Number of Nice Divisors.go](./1808%20Maximize%20Number%20of%20Nice%20Divisors.go)

```go
// @desc see:https://leetcode.com/problems/maximize-number-of-nice-divisors/description/

func maxNiceDivisors(primeFactors int) int {
	if primeFactors < 4 {
		return primeFactors
	}
	const mod = 1e9 + 7
	qpow := func(a, n int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	if primeFactors%3 == 0 {
		return qpow(3, primeFactors/3)
	}
	if primeFactors%3 == 1 {
		return qpow(3, primeFactors/3-1) * 4 % mod
	}
	return qpow(3, primeFactors/3) * 2 % mod
}
```

### Rust

> 源码：[1808 Maximize Number of Nice Divisors.rs](./1808%20Maximize%20Number%20of%20Nice%20Divisors.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-number-of-nice-divisors/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u64) -> u64 {
        let mut result = 1;

        while exponent != 0 {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;
            }

            base = (base * base) % Self::MODULUS;
            exponent >>= 1;
        }

        result
    }

    pub fn max_nice_divisors(prime_factors: i32) -> i32 {
        let prime_factors = prime_factors.cast_unsigned();

        (if prime_factors < 5 {
            prime_factors
        } else {
            let prime_factors_div_3 = u64::from(prime_factors / 3);

            (match prime_factors % 3 {
                0 => Self::exp_mod(3, prime_factors_div_3),
                1 => (Self::exp_mod(3, prime_factors_div_3 - 1) * 4) % Self::MODULUS,
                _ => (Self::exp_mod(3, prime_factors_div_3) * 2) % Self::MODULUS,
            }) as _
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1808](https://leetcode.cn/problems/maximize-number-of-nice-divisors/description/) · [LeetCode #1808](https://leetcode.com/problems/maximize-number-of-nice-divisors/description/)。
