# [3855. 给定范围内 K 位数字之和 (Sum of K-Digit Numbers in a Range)](https://leetcode.cn/problems/sum-of-k-digit-numbers-in-a-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`分治`、`组合数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-k-digit-numbers-in-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/) | 源码：[JavaScript](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.js) · [Go](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.go) · [Rust](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.rs)

## 题目描述

<p>给你三个整数 <code>l</code>、<code>r</code> 和 <code>k</code>。</p>

<p>考虑所有由 <strong>恰好</strong> <code>k</code> 位数字组成的整数里，每一位数字都是从整数范围 <code>[l, r]</code>（闭区间）中独立选择的。如果该范围内包含 0，则允许出现前导零。</p>

<p>返回一个整数，代表 <strong>所有此类数字之和</strong>。由于答案可能很大，请将其对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 1, r = 2, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">66</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用范围 <code>[1, 2]</code> 内的 <code>k = 2</code> 位数字形成的所有数字为 <code>11, 12, 21, 22</code>。</li>
	<li>总和为 <code>11 + 12 + 21 + 22 = 66</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 0, r = 1, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">444</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用范围 <code>[0, 1]</code> 内的 <code>k = 3</code> 位数字形成的所有数字为 <code>000, 001, 010, 011, 100, 101, 110, 111</code>。</li>
	<li>这些去掉前导零后的数字为 <code>0, 1, 10, 11, 100, 101, 110, 111</code>。</li>
	<li>总和为 444。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 5, r = 5, k = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">555555520</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>5555555555 是唯一一个由范围 <code>[5, 5]</code> 内 <code>k = 10</code> 位数字组成的有效数字。</li>
	<li>总和为 <code>5555555555 % (10<sup>9</sup> + 7) = 555555520</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= l &lt;= r &lt;= 9</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 快速幂

> **思考**
>
> 每位独立取 $[l,r]$ 的 $k$ 位数（允许前导零）求和。 $k \le 10^9$，不能枚举数字。
>
> 各位对称：第 $i$ 位（权 $10^i$）上每个可选数字出现次数相同，均为 $n^{k-1}$，其中 $n=r-l+1$。
>
> 数字和为 $(l+r)n/2$，再乘几何级数 $(10^k-1)/9$。大指数用快速幂，除 $9$ 用模逆。
>
> 全部在模 $10^9+7$ 下计算。

我们从低位到高位枚举每一位数字 $x$，假设当前为第 $i$ 位（ $i$ 从 $0$ 开始），相当于填了一个数字 $x \cdot 10^i$，其余的 $k - 1$ 位数字，每一位都有 $r - l + 1$ 个选择，所以当前位的贡献为 $x \cdot 10^i \cdot (r - l + 1)^{k - 1}$。对于 $x$ 的选择范围是 $[l, r]$，所以 $x$ 的总和为 $\frac{(l + r) \cdot (r - l + 1)}{2}$，因此所有数字的总和为：

$$
\begin{aligned}
&\sum_{i = 0}^{k - 1} \frac{(l + r) \cdot (r - l + 1)}{2} \cdot (r - l + 1)^{k - 1} \cdot 10^i \\
= &\frac{(l + r) \cdot (r - l + 1)}{2} \cdot (r - l + 1)^{k - 1} \cdot \frac{10^k - 1}{9}
\end{aligned}
$$

由于 $k$ 的范围是 $[1, 10^9]$，我们需要使用快速幂来计算 $(r - l + 1)^{k - 1}$ 和 $10^k$，另外除法需要使用费马小定理来计算 $9$ 的逆元。

时间复杂度 $O(\log k)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Math + Fast Power

> **Thinking**
>
> Sum all $k$-digit strings whose digits lie in $[l,r]$, leading zeros allowed. $k \le 10^9$ forbids enumeration.
>
> Positions are symmetric: on place $10^i$ each allowed digit appears $n^{k-1}$ times for $n=r-l+1$.
>
> The digit sum is $(l+r)n/2$, times the geometric factor $(10^k-1)/9$. Fast pow handles the exponents; division by $9$ uses a modular inverse.
>
> Everything is taken modulo $10^9+7$.

We enumerate each digit $x$ from the lowest position to the highest. Suppose the current position is the $i$-th digit (0-indexed), which contributes $x \cdot 10^i$ to the number. The remaining $k - 1$ digits each have $r - l + 1$ choices, so the contribution of the current position is $x \cdot 10^i \cdot (r - l + 1)^{k - 1}$. Since $x$ ranges over $[l, r]$, the sum of all values of $x$ is $\frac{(l + r) \cdot (r - l + 1)}{2}$. Therefore, the total sum of all such numbers is:

$$
\begin{aligned}
&\sum_{i = 0}^{k - 1} \frac{(l + r) \cdot (r - l + 1)}{2} \cdot (r - l + 1)^{k - 1} \cdot 10^i \\
= &\frac{(l + r) \cdot (r - l + 1)}{2} \cdot (r - l + 1)^{k - 1} \cdot \frac{10^k - 1}{9}
\end{aligned}
$$

Since $k$ can be up to $10^9$, we use fast power (binary exponentiation) to compute $(r - l + 1)^{k - 1}$ and $10^k$. Division by $9$ is handled using the modular inverse of $9$ via Fermat's little theorem.

The time complexity is $O(\log k)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围 [l, r] 与位数 k"]) --> A["计算可选数字个数 n = r - l + 1"]
    A --> B["单位置数字和 sum = (l + r) × n / 2 mod M"]
    B --> C["快速幂求每位出现次数 part1 = n^(k-1) mod M"]
    C --> D["等比数列和乘逆元 part2 = (10^k - 1) × inv(9) mod M"]
    D --> Z(["返回 sum × part1 × part2 mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3855 Sum of K-Digit Numbers in a Range.js](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
function sumOfNumbers(l, r, k) {
    const mod = 1_000_000_007n;
    const n = BigInt(r - l + 1);
    const sum = BigInt(l + r) * n / 2n % mod;
    const part1 = qpow(n % mod, BigInt(k - 1), mod);
    const part2 = (qpow(10n, BigInt(k), mod) - 1n + mod) % mod;
    const inv9 = qpow(9n, mod - 2n, mod);
    let ans = sum;
    ans = ans * part1 % mod;
    ans = ans * part2 % mod;
    ans = ans * inv9 % mod;
    return Number(ans);
}
function qpow(a, n, mod) {
    a %= mod;
    let ans = 1n;
    while(n > 0n){
        if ((n & 1n) === 1n) {
            ans = ans * a % mod;
        }
        a = a * a % mod;
        n >>= 1n;
    }
    return ans;
}
```

### Go

> 源码：[3855 Sum of K-Digit Numbers in a Range.go](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/

func sumOfNumbers(l int, r int, k int) int {
	const mod int64 = 1_000_000_007

	n := int64(r - l + 1)

	// ((l + r) * (r - l + 1) / 2) % mod
	sum := int64(l+r) * n / 2 % mod

	// pow(r - l + 1, k - 1, mod)
	part1 := qpow(n%mod, int64(k-1), mod)

	// (pow(10, k, mod) - 1)
	part2 := (qpow(10, int64(k), mod) - 1 + mod) % mod

	// Fermat inverse of 9
	inv9 := qpow(9, mod-2, mod)

	ans := sum
	ans = ans * part1 % mod
	ans = ans * part2 % mod
	ans = ans * inv9 % mod

	return int(ans)
}

func qpow(a int64, n int64, mod int64) int64 {
	a %= mod
	var ans int64 = 1
	for n > 0 {
		if n&1 == 1 {
			ans = ans * a % mod
		}
		a = a * a % mod
		n >>= 1
	}
	return ans
}
```

### Rust

> 源码：[3855 Sum of K-Digit Numbers in a Range.rs](./3855%20Sum%20of%20K-Digit%20Numbers%20in%20a%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/

impl Solution {
    pub fn sum_of_numbers(l: i32, r: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
            a %= MOD;
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let n = (r - l + 1) as i64;
        let sum = (l as i64 + r as i64) * n / 2 % MOD;
        let part1 = qpow(n, (k - 1) as i64);
        let part2 = (qpow(10, k as i64) - 1 + MOD) % MOD;
        let inv9 = qpow(9, MOD - 2);

        (sum * part1 % MOD * part2 % MOD * inv9 % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3855](https://leetcode.cn/problems/sum-of-k-digit-numbers-in-a-range/description/) · [LeetCode #3855](https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/)。
