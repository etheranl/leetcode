# [50. Pow(x, n)](https://leetcode.cn/problems/powx-n/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/powx-n/description/) · [LeetCode 英文题面](https://leetcode.com/problems/powx-n/description/) | 源码：[JavaScript](./50%20Pow%28x%2C%20n%29.js) · [Go](./50%20Pow%28x%2C%20n%29.go) · [Rust](./50%20Pow%28x%2C%20n%29.rs)

## 题目描述

<p>实现&nbsp;<a href="https://www.cplusplus.com/reference/valarray/pow/" target="_blank">pow(<em>x</em>, <em>n</em>)</a>&nbsp;，即计算 <code>x</code> 的整数&nbsp;<code>n</code> 次幂函数（即，<code>x<sup>n</sup></code><sup><span style="font-size:10.8333px"> </span></sup>）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 2.00000, n = 10
<strong>输出：</strong>1024.00000
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>x = 2.10000, n = 3
<strong>输出：</strong>9.26100
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>x = 2.00000, n = -2
<strong>输出：</strong>0.25000
<strong>解释：</strong>2<sup>-2</sup> = 1/2<sup>2</sup> = 1/4 = 0.25
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-100.0 &lt; x &lt; 100.0</code></li>
	<li><code>-2<sup>31</sup> &lt;= n &lt;= 2<sup>31</sup>-1</code></li>
	<li><code>n</code>&nbsp;是一个整数</li>
	<li>要么 <code>x</code> 不为零，要么 <code>n &gt; 0</code> 。</li>
	<li><code>-10<sup>4</sup> &lt;= x<sup>n</sup> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学（快速幂）

> **思考**
>
> 若把 $x$ 连乘 $|n|$ 次， $|n|$ 最大约 $2^{31}$，线性乘法容易超时；还要单独处理 $n < 0$ 时取倒数。
>
> 一次只乘一个 $x$ 没有利用幂的倍增结构。注意到 $x^{2k} = (x^k)^2$， $x^{2k+1} = x \cdot (x^k)^2$，指数每次可以折半。
>
> 因此按 $n$ 的二进制位累乘：当前底不断平方，遇到 $1$ 位就乘进答案。负数指数先算正幂再取倒数。快速幂把 $O(|n|)$ 压成 $O(\log |n|)$。

快速幂算法的核心思想是将幂指数 $n$ 拆分为若干个二进制位上的 $1$ 的和，然后将 $x$ 的 $n$ 次幂转化为 $x$ 的若干个幂的乘积。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为幂指数。

## Solution Explanation (English)

### Solution 1: Mathematics (Fast Powering)

> **Thinking**
>
> The first idea is multiply $x$ by itself $|n|$ times. $|n|$ reaches $2^{31}$, so a linear loop times out; negative $n$ also needs a reciprocal.
>
> The bottleneck is multiplying by one $x$ at a time. $x^{2k} = (x^k)^2$ and $x^{2k+1} = x \cdot (x^k)^2$ — the exponent halves each step.
>
> Walk the bits of $n$: square the base, and when a bit is $1$ multiply into the answer. For negative $n$, compute the positive power then take the reciprocal. Fast powering drops $O(|n|)$ to $O(\log |n|)$.

The core idea of the fast powering algorithm is to decompose the exponent $n$ into the sum of $1$s on several binary bits, and then transform the $n$th power of $x$ into the product of several powers of $x$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the exponent.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入底数 x 与指数 n"]) --> A["取指数绝对值 exp = abs(n), result = 1"]
    A --> B{"exp 大于 0?"}
    B -->|"是"| C{"exp 为奇数 (最低位为 1)?"}
    C -->|"是"| D["result *= x"]
    C -->|"否"| E["保持 result"]
    D --> F["底数自乘 x *= x, exp 折半"]
    E --> F
    F --> B
    B -->|"否"| Z(["n 为负返回 1/result, 否则返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[50 Pow(x, n).js](./50%20Pow%28x%2C%20n%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/powx-n/description/
 */

/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function (x, n) {
  let exp = Math.abs(n), result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= x;
    x *= x;
    exp = Math.floor(exp / 2);
  }
  return n < 0 ? 1 / result : result;
};
```

### Go

> 源码：[50 Pow(x, n).go](./50%20Pow%28x%2C%20n%29.go)

```go
// @desc see:https://leetcode.com/problems/powx-n/description/

func myPow(x float64, n int) float64 {
	qpow := func(a float64, n int) float64 {
		ans := 1.0
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans *= a
			}
			a *= a
		}
		return ans
	}
	if n >= 0 {
		return qpow(x, n)
	}
	return 1 / qpow(x, -n)
}
```

### Rust

> 源码：[50 Pow(x, n).rs](./50%20Pow%28x%2C%20n%29.rs)

```rust
// @desc see:https://leetcode.com/problems/powx-n/description/

impl Solution {
    #[allow(dead_code)]
    pub fn my_pow(x: f64, n: i32) -> f64 {
        let mut x = x;
        let n = n as i64;
        if n >= 0 {
            Self::quick_pow(&mut x, n)
        } else {
            1.0 / Self::quick_pow(&mut x, -n)
        }
    }

    #[allow(dead_code)]
    fn quick_pow(x: &mut f64, mut n: i64) -> f64 {
        // `n` should greater or equal to zero
        let mut ret = 1.0;
        while n != 0 {
            if (n & 0x1) == 1 {
                ret *= *x;
            }
            *x *= *x;
            n >>= 1;
        }
        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #50](https://leetcode.cn/problems/powx-n/description/) · [LeetCode #50](https://leetcode.com/problems/powx-n/description/)。
