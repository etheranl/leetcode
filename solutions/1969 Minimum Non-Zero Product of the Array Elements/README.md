# [1969. 数组元素的最小非零乘积 (Minimum Non-Zero Product of the Array Elements)](https://leetcode.cn/problems/minimum-non-zero-product-of-the-array-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-non-zero-product-of-the-array-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/) | 源码：[JavaScript](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.js) · [Go](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.go) · [Rust](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>p</code>&nbsp;。你有一个下标从 <strong>1</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，这个数组包含范围&nbsp;<code>[1, 2<sup>p</sup> - 1]</code>&nbsp;内所有整数的二进制形式（两端都 <strong>包含</strong>）。你可以进行以下操作 <strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>从 <code>nums</code>&nbsp;中选择两个元素&nbsp;<code>x</code>&nbsp;和&nbsp;<code>y</code>&nbsp; 。</li>
	<li>选择 <code>x</code>&nbsp;中的一位与 <code>y</code>&nbsp;对应位置的位交换。对应位置指的是两个整数 <strong>相同位置</strong>&nbsp;的二进制位。</li>
</ul>

<p>比方说，如果&nbsp;<code>x = 11<em><strong>0</strong></em>1</code>&nbsp;且&nbsp;<code>y = 00<em><strong>1</strong></em>1</code>&nbsp;，交换右边数起第 <code>2</code>&nbsp;位后，我们得到&nbsp;<code>x = 11<em><strong>1</strong></em>1</code> 和&nbsp;<code>y = 00<em><strong>0</strong></em>1</code>&nbsp;。</p>

<p>请你算出进行以上操作 <strong>任意次</strong>&nbsp;以后，<code>nums</code>&nbsp;能得到的 <strong>最小非零</strong>&nbsp;乘积。将乘积对<em>&nbsp;</em><code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong> 后返回。</p>

<p><strong>注意：</strong>答案应为取余 <strong>之前</strong>&nbsp;的最小值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>p = 1
<b>输出：</b>1
<b>解释：</b>nums = [1] 。
只有一个元素，所以乘积为该元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>p = 2
<b>输出：</b>6
<b>解释：</b>nums = [01, 10, 11] 。
所有交换要么使乘积变为 0 ，要么乘积与初始乘积相同。
所以，数组乘积 1 * 2 * 3 = 6 已经是最小值。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>p = 3
<b>输出：</b>1512
<b>解释：</b>nums = [001, 010, 011, 100, 101, 110, 111]
- 第一次操作中，我们交换第二个和第五个元素最左边的数位。
    - 结果数组为 [001, <em><strong>1</strong></em>10, 011, 100, <em><strong>0</strong></em>01, 110, 111] 。
- 第二次操作中，我们交换第三个和第四个元素中间的数位。
    - 结果数组为 [001, 110, 0<em><strong>0</strong></em>1, 1<em><strong>1</strong></em>0, 001, 110, 111] 。
数组乘积 1 * 6 * 1 * 6 * 1 * 6 * 7 = 1512 是最小乘积。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= p &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 快速幂

> **思考**
>
> 允许交换两个数的二进制位，总和不变。总和固定时，乘积在把数尽量两极分化后最小，且不能出现 $0$。
>
> 最大元 $2^p-1$ 不必动；其余配成 $(1,2^p-2)$ 各 $2^{p-1}-1$ 对。答案为 $(2^p-1)(2^p-2)^{2^{p-1}-1}$，用快速幂取模。

我们注意到，每一次操作，并不会改变元素的和，而在元素和不变的情况下，要想使得乘积最小，应该尽可能最大化元素的差值。

由于最大的元素为 $2^p - 1$，无论与哪个元素交换，都不会使得差值变大，因此我们不需要考虑与最大元素交换的情况。

对于其它的 $[1,..2^p-2]$ 的元素，我们依次将首尾元素两两配对，即 $x$ 与 $2^p-1-x$ 进行配置，那么经过若干次操作过后，每一对元素都变成了 $(1, 2^p-2)$，那么最终的乘积为 $(2^p-1) \times (2^p-2)^{2^{p-1}-1}$。

时间复杂度 $O(p)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy + Fast Power

> **Thinking**
>
> We may swap bits between two numbers, preserving the total sum. For a fixed sum the product is minimized by polarizing values without creating a zero.
>
> Leave $2^p-1$ unchanged and pair the rest into $(1,2^p-2)$ repeated $2^{p-1}-1$ times. The product is $(2^p-1)(2^p-2)^{2^{p-1}-1}$ via modular fast exponentiation.

We notice that each operation does not change the sum of the elements. When the sum of the elements remains unchanged, to minimize the product, we should maximize the difference between the elements as much as possible.

Since the largest element is $2^p - 1$, no matter which element it exchanges with, it will not increase the difference. Therefore, we do not need to consider the case of exchanging with the largest element.

For the other elements in $[1,..2^p-2]$, we pair the first and last elements one by one, that is, pair $x$ with $2^p-1-x$. After several operations, each pair of elements becomes $(1, 2^p-2)$. The final product is $(2^p-1) \times (2^p-2)^{2^{p-1}-1}$.

The time complexity is $O(p)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 p"]) --> A["计算最大数 a = (2^p - 1) mod M"]
    A --> B["其余配对底数为 b = (2^p - 2) mod M"]
    B --> C["配对组数指数 e = 2^(p - 1) - 1"]
    C --> D["快速幂计算 res = b^e mod M"]
    D --> Z(["返回 (a × res) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1969 Minimum Non-Zero Product of the Array Elements.js](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/
 */

/**
 * @param {number} p
 * @return {number}
 */
function minNonZeroProduct(p) {
    const mod = BigInt(1e9 + 7);
    const qpow = (a, n)=>{
        let ans = BigInt(1);
        for(; n; n >>= BigInt(1)){
            if (n & BigInt(1)) {
                ans = ans * a % mod;
            }
            a = a * a % mod;
        }
        return ans;
    };
    const a = (2n ** BigInt(p) - 1n) % mod;
    const b = qpow((2n ** BigInt(p) - 2n) % mod, 2n ** (BigInt(p) - 1n) - 1n);
    return Number(a * b % mod);
}
```

### Go

> 源码：[1969 Minimum Non-Zero Product of the Array Elements.go](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/

func minNonZeroProduct(p int) int {
	const mod int = 1e9 + 7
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
	a := ((1 << p) - 1) % mod
	b := qpow(((1<<p)-2)%mod, (1<<(p-1))-1)
	return a * b % mod
}
```

### Rust

> 源码：[1969 Minimum Non-Zero Product of the Array Elements.rs](./1969%20Minimum%20Non-Zero%20Product%20of%20the%20Array%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn mul(lhs: u64, rhs: u64) -> u64 {
        (lhs * rhs) % Self::MODULUS
    }

    /// Calculates `base.pow(2.pow(x) - 1) % Self::MODULUS`.
    fn exp(mut base: u64, x: u32) -> u64 {
        let mut result = 1;

        for _ in 0..x {
            result = Self::mul(result, base);
            base = Self::mul(base, base);
        }

        result
    }

    pub fn min_non_zero_product(p: i32) -> i32 {
        let p = p.cast_unsigned();
        let max = (1 << p) - 1;

        Self::mul(max % Self::MODULUS, Self::exp((max - 1) % Self::MODULUS, p - 1)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1969](https://leetcode.cn/problems/minimum-non-zero-product-of-the-array-elements/description/) · [LeetCode #1969](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/)。
