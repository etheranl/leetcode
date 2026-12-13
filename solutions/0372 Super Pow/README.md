# [372. 超级次方 (Super Pow)](https://leetcode.cn/problems/super-pow/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`分治`、`欧拉函数`、`欧拉定理`
>
> [力扣中文题面](https://leetcode.cn/problems/super-pow/description/) · [LeetCode 英文题面](https://leetcode.com/problems/super-pow/description/) | 源码：[JavaScript](./372%20Super%20Pow.js) · [Go](./372%20Super%20Pow.go) · [Rust](./372%20Super%20Pow.rs)

## 题目描述

<p>你的任务是计算&nbsp;<code>a<sup>b</sup></code>&nbsp;对&nbsp;<code>1337</code> 取模，<code>a</code> 是一个正整数，<code>b</code> 是一个非常大的正整数且会以数组形式给出。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 2, b = [3]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>b = [3]</code> 表示指数 3。因此，<code>a<sup>3</sup> = 2<sup>3</sup> = 8</code>，所以结果为 8。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 2, b = [1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1024</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>b = [1, 0]</code> 表示指数 10。因此，<code>a<sup>10</sup> = 2<sup>10</sup> = 1024</code>，所以结果为 1024。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 1, b = [4,3,3,8,5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>b = [4, 3, 3, 8, 5, 2]</code> 表示一个正整数指数。由于 <code>a = 1</code>，1 的任意正整数次幂都等于 1。因此，结果为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>1 &lt;= b.length &lt;= 2000</code></li>
	<li><code>0 &lt;= b[i] &lt;= 9</code></li>
	<li><code>b</code> 不含前导 0</li>
</ul>

## 解题思路（中文）

### 方法一：快速幂

> **思考**
>
> $a$ 的指数是大整数 $b$ 的十进制数组，求 $a^b \bmod 1337$。直接把 $b$ 拼成整数再幂在语言限制下不便。按位展开 $b=\cdots+e_i\cdot 10^i$。
>
> 自低位向高位：答案乘 $a^{e}$，再把底数换成 $a^{10}$。快速幂取模保证每步 $O(\log e)$。

我们初始化答案变量 $\textit{ans} = 1$。

接下来，倒序遍历数组 $b$，每次遍历到一个元素 $e$，我们将答案变量 $\textit{ans}$ 自乘 $a^e$ 并对 $1337$ 取模，然后将 $a$ 自乘 $10$ 次并对 $1337$ 取模。这里需要用到快速幂。

遍历完数组后，返回答案即可。

时间复杂度 $O(\sum_{i=0}^{n-1} \log b_i)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $a$ is raised to a huge decimal $b$ given as digits; return $a^b\bmod 1337$. Building $b$ as one integer is awkward. Write $b=\cdots+e_i\cdot 10^i$.
>
> From low digit to high: multiply by $a^{e}$, then replace the base with $a^{10}$. Modular fast pow keeps each step $O(\log e)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入底数 a 与指数数组 b"]) --> A["初始化结果 result = 1 与模数 1337"]
    A --> B["从高位向低位遍历指数数组元素 digit"]
    B --> C["快速幂计算 result^10 mod 1337"]
    C --> D["再乘以 a^digit mod 1337 更新 result"]
    D --> E{"是否还有下一位 digit?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回模 1337 后的最终幂次"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[372 Super Pow.js](./372%20Super%20Pow.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/super-pow/description/
 */

/**
 * @param {number} a
 * @param {number[]} b
 * @return {number}
 */
var superPow = function (a, b) {
  const MOD = 1337;
  const pow = (base, exp) => {
    let result = 1;
    base %= MOD;
    for (let i = 0; i < exp; i++) result = (result * base) % MOD;
    return result;
  };
  let result = 1;
  for (const digit of b) result = (pow(result, 10) * pow(a, digit)) % MOD;
  return result;
};
```

### Go

> 源码：[372 Super Pow.go](./372%20Super%20Pow.go)

```go
// @desc see:https://leetcode.com/problems/super-pow/description/

func superPow(a int, b []int) int {
	const mod int = 1337
	ans := 1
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
	for i := len(b) - 1; i >= 0; i-- {
		ans = ans * qpow(a, b[i]) % mod
		a = qpow(a, 10)
	}
	return ans
}
```

### Rust

> 源码：[372 Super Pow.rs](./372%20Super%20Pow.rs)

```rust
// @desc see:https://leetcode.com/problems/super-pow/description/

impl Solution {
    fn pow_mod(base: u32, exponent: u32, modulus: u32) -> u32 {
        let mut result = 1;

        for i in (0..32 - exponent.leading_zeros()).rev() {
            if exponent & (1 << i) == 0 {
                result = (result * result) % modulus;
            } else {
                result = (result * result * base) % modulus;
            }
        }

        result
    }

    pub fn super_pow(a: i32, b: Vec<i32>) -> i32 {
        const M: u32 = 1337;

        let a = a.cast_unsigned() % M;
        let mut result = 1;

        for digit in b {
            result = (Self::pow_mod(result, 10, M) * Self::pow_mod(a, digit.cast_unsigned(), M)) % M;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #372](https://leetcode.cn/problems/super-pow/description/) · [LeetCode #372](https://leetcode.com/problems/super-pow/description/)。
