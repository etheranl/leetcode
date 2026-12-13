# [29. 两数相除 (Divide Two Integers)](https://leetcode.cn/problems/divide-two-integers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-two-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-two-integers/description/) | 源码：[JavaScript](./29%20Divide%20Two%20Integers.js) · [Go](./29%20Divide%20Two%20Integers.go) · [Rust](./29%20Divide%20Two%20Integers.rs)

## 题目描述

<p>给你两个整数，被除数&nbsp;<code>dividend</code>&nbsp;和除数&nbsp;<code>divisor</code>。将两数相除，要求 <strong>不使用</strong> 乘法、除法和取余运算。</p>

<p>整数除法应该向零截断，也就是截去（<code>truncate</code>）其小数部分。例如，<code>8.345</code> 将被截断为 <code>8</code> ，<code>-2.7335</code> 将被截断至 <code>-2</code> 。</p>

<p>返回被除数&nbsp;<code>dividend</code>&nbsp;除以除数&nbsp;<code>divisor</code>&nbsp;得到的 <strong>商</strong> 。</p>

<p><strong>注意：</strong>假设我们的环境只能存储 <strong>32 位</strong> 有符号整数，其数值范围是 <code>[−2<sup>31</sup>,&nbsp; 2<sup>31&nbsp;</sup>− 1]</code> 。本题中，如果商 <strong>严格大于</strong> <code>2<sup>31&nbsp;</sup>− 1</code> ，则返回 <code>2<sup>31&nbsp;</sup>− 1</code> ；如果商 <strong>严格小于</strong> <code>-2<sup>31</sup></code> ，则返回 <code>-2<sup>31</sup></code><sup> </sup>。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> dividend = 10, divisor = 3
<strong>输出:</strong> 3
<strong>解释: </strong>10/3 = 3.33333.. ，向零截断后得到 3 。</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> dividend = 7, divisor = -3
<strong>输出:</strong> -2
<strong>解释:</strong> 7/-3 = -2.33333.. ，向零截断后得到 -2 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= dividend, divisor &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>divisor != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 快速幂

> **思考**
>
> 除法可以看成反复减法，但若每次只从被除数中减去 $1$ 倍除数、商加 $1$，当 $|a|$ 接近 $2^{31}$ 时循环次数过大，无法通过。题目同时禁止乘法、除法与取余运算。
>
> 在剩余量仍够的前提下将除数不断左移加倍，即可一次扣掉 $2^k$ 倍，商按二进制累加。这与快速幂的思想一致。左移时还需防止溢出：若再翻倍会超出 $32$ 位范围，则停止倍增。
>
> 注意到环境只能存储 $32$ 位有符号整数，将负数取相反数可能溢出（例如 $a=-2^{31}$）。因此符号单独记录，运算全程在负数上进行；并特判 $b=1$，以及 $a=-2^{31}$ 且 $b=-1$ 时返回 $2^{31}-1$。

除法本质上就是减法，题目要求我们计算出两个数相除之后的取整结果，其实就是计算被除数是多少个除数加上一个小于除数的数构成的。但是一次循环只能做一次减法，效率太低会导致超时，可借助快速幂的思想进行优化。

需要注意的是，由于题目明确要求最大只能使用 32 位有符号整数，所以需要将除数和被除数同时转换为负数进行计算。因为转换正数可能会导致溢出，如当被除数为 `INT32_MIN` 时，转换为正数时会大于 `INT32_MAX`。

假设被除数为 $a$，除数为 $b$，则时间复杂度为 $O(\log a \log b)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation + Fast Power

> **Thinking**
>
> The first idea is repeated subtraction: each time the dividend still covers the divisor, add $1$ to the quotient. $|a|$ can be about $2^{31}$, so this times out, and we cannot use multiply, divide, or mod.
>
> The bottleneck is removing only $1\times b$ per step. If we can remove $2^k \times b$ at once, the quotient jumps in binary.
>
> That is the same idea as fast exponentiation: while the remainder still fits, left-shift $b$ to double it, subtract the largest such chunk, and repeat on what is left.
>
> Record the sign separately and compute on negatives so negating $a= -2^{31}$ cannot overflow. Special-case $b=1$ and $a= -2^{31},\, b=-1$, clamping to $2^{31}-1$.

Division is essentially subtraction. The problem requires us to calculate the integer result after dividing two numbers, which is actually calculating how many divisors and a number less than the divisor constitute the dividend. However, only one subtraction can be done in one loop, which is too inefficient and will lead to timeout. This can be optimized by using the idea of fast power.

It should be noted that since the problem explicitly requires that only 32-bit signed integers can be used at most, the divisor and dividend need to be converted to negative numbers for calculation. Because converting to positive numbers may cause overflow, such as when the dividend is `INT32_MIN`, it will be greater than `INT32_MAX` when converted to a positive number.

Assuming the dividend is $a$ and the divisor is $b$, the time complexity is $O(\log a \log b)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 dividend 与 divisor"]) --> A["处理 MIN/-1 溢出特例并记录结果符号"]
    A --> B["转为绝对值或同号 a, b, 置商 ans = 0"]
    B --> C{"剩余被除数 a ≥ b?"}
    C -->|"是"| D["将除数 temp = b 与步数 step 不断翻倍逼近 a"]
    D --> E["扣减 a -= temp 并累加商 ans += step"]
    E --> C
    C -->|"否"| Z(["按符号还原并返回商 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[29 Divide Two Integers.js](./29%20Divide%20Two%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-two-integers/description/
 */

/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {
  const MAX = 2 ** 31 - 1, MIN = -(2 ** 31);
  if (dividend === MIN && divisor === -1) return MAX;
  const negative = (dividend < 0) !== (divisor < 0);
  let a = Math.abs(dividend), quotient = 0;
  const b = Math.abs(divisor);
  while (a >= b) {
    let chunk = b, count = 1;
    while (a >= chunk + chunk) {
      chunk += chunk;
      count += count;
    }
    a -= chunk;
    quotient += count;
  }
  return negative ? -quotient : quotient;
};
```

### Go

> 源码：[29 Divide Two Integers.go](./29%20Divide%20Two%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/divide-two-integers/description/

func divide(a int, b int) int {
	if b == 1 {
		return a
	}
	if a == math.MinInt32 && b == -1 {
		return math.MaxInt32
	}

	sign := (a > 0 && b > 0) || (a < 0 && b < 0)
	if a > 0 {
		a = -a
	}
	if b > 0 {
		b = -b
	}
	ans := 0

	for a <= b {
		x := b
		cnt := 1
		for x >= (math.MinInt32>>1) && a <= (x<<1) {
			x <<= 1
			cnt <<= 1
		}
		ans += cnt
		a -= x
	}

	if sign {
		return ans
	}
	return -ans
}
```

### Rust

> 源码：[29 Divide Two Integers.rs](./29%20Divide%20Two%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-two-integers/description/

use std::iter;

impl Solution {
    fn divide_negative(mut dividend: i32, divisor: i32) -> i32 {
        let mut result = 0;

        while dividend <= divisor {
            dividend -= divisor;
            result -= 1;

            for (x, i) in iter::successors(divisor.checked_add(divisor).map(|x| (x, -2)), |(x, i)| {
                x.checked_add(*x).map(|x| (x, i + i))
            }) {
                if dividend <= x {
                    dividend -= x;
                    result += i;
                } else {
                    break;
                }
            }
        }

        result
    }

    pub fn divide(dividend: i32, divisor: i32) -> i32 {
        if dividend == i32::MIN && divisor == -1 {
            i32::MAX
        } else if dividend < 0 {
            if divisor < 0 {
                -Self::divide_negative(dividend, divisor)
            } else {
                Self::divide_negative(dividend, -divisor)
            }
        } else if divisor < 0 {
            Self::divide_negative(-dividend, divisor)
        } else {
            -Self::divide_negative(-dividend, -divisor)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #29](https://leetcode.cn/problems/divide-two-integers/description/) · [LeetCode #29](https://leetcode.com/problems/divide-two-integers/description/)。
