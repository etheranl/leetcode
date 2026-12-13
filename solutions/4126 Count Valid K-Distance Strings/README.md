# [4126. 统计有效的 K 距离字符串数目 (Count Valid K-Distance Strings)](https://leetcode.cn/problems/count-valid-k-distance-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-k-distance-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-k-distance-strings/description/) | 源码：[JavaScript](./4126%20Count%20Valid%20K-Distance%20Strings.js) · [Go](./4126%20Count%20Valid%20K-Distance%20Strings.go) · [Rust](./4126%20Count%20Valid%20K-Distance%20Strings.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>对于一个由小写英文字母组成、长度为 <code>n</code> 的字符串 <code>s</code>，如果对于每个满足 <code>0 &lt;= i &lt; n - k</code> 的下标 <code>i</code>，<code>s[i]</code> 和 <code>s[i + k]</code> 都 <strong>不同</strong>，则称 <code>s</code> 是 <strong>有效</strong>&nbsp;字符串。</p>

<p>返回长度为 <code>n</code> 的有效字符串的 <strong>数量</strong> 对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">16250</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 0 处字符以外的任意字母，共有 25 种选择。</li>
	<li>下标 2 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 中除下标 1 处字符以外的任意字母，共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 25 * 25 = 16250</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">16900</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 1 处可以选择从 <code>'a'</code> 到 <code>'z'</code> 的任意字母，共有 26 种选择。</li>
	<li>下标 2 处的字符必须与下标 0 处的字符不同，因此共有 25 种选择。</li>
	<li>有效字符串的总数为 <code>26 * 26 * 25 = 16900</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：快速幂

> **思考**
>
> $n$ 达到 $10^5$，不能枚举字符串。按位置累乘也可以：前 $k$ 个位置各有 $26$ 种选法，之后每个位置只须与下标减 $k$ 的字符不同，各有 $25$ 种选法。这一遍扫描是 $O(n)$，限制内能够通过。
>
> 乘积里真正变化的只有两类因子。从第 $k$ 位起，每一位都是再乘一个 $25$，把它们逐个乘完并没有新的信息。
>
> 约束只连接距离为 $k$ 的下标，所以下标按模 $k$ 分成 $k$ 条互不影响的链。每条链的首字符有 $26$ 种选法，链上其余每个位置有 $25$ 种选法。链的条数是 $k$，其余位置一共 $n-k$ 个，答案就是 $26^k \times 25^{n-k}$。
>
> 因此不必沿下标扫描，答案只由两个幂决定。先算 $26^k$，再算 $25^{n-k}$，最后在模 $10^9+7$ 下相乘。Python 交给内置的三参数幂，其余语言按二进制拆分指数。

我们在模 $10^9+7$ 下计算 $26^k \times 25^{n-k}$。距离为 $k$ 的约束只作用于下标差为 $k$ 的位置，下标模 $k$ 相同的位置连成一条链，不同链互不影响。由于 $k<n$，每个余数都至少出现一次，这样的链恰有 $k$ 条。一条链的第一个字符可以任选，有 $26$ 种选法；其后每个字符都不能与链上前一个字符相同，有 $25$ 种选法。首字符以外的位置共有 $n-k$ 个，因此总数就是上述乘积。

$26^k$ 与 $25^{n-k}$ 用快速幂计算。Python 调用三个参数的内置幂，直接得到取模后的结果。其余语言把指数从低位拆开：当前最低位为 $1$ 时把底数乘进结果，然后底数自乘，指数右移一位，直到指数变为 $0$。两个幂相乘后再对 $10^9+7$ 取模。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Fast Exponentiation

> **Thinking**
>
> $n$ reaches $10^5$, so the strings themselves cannot be listed. Counting position by position still fits: each of the first $k$ positions has $26$ choices, and every later position has $25$ choices because it only has to differ from the character $k$ places earlier. That scan is $O(n)$ and passes the limit.
>
> After the first $k$ positions the factor no longer changes. Multiplying by $25$ once per index adds no new information.
>
> A constraint only joins indices $k$ apart, so the indices split into $k$ independent chains, one for each residue modulo $k$. The first character of a chain has $26$ choices, and every later character on that chain has $25$. There are $k$ chains and $n-k$ later positions, so the answer is $26^k \times 25^{n-k}$.
>
> The result is therefore two modular powers rather than a scan. Compute $26^k$, then $25^{n-k}$, and multiply them modulo $10^9+7$. Python uses the builtin three-argument power. The other languages evaluate the same powers by binary exponentiation.

Modulo $10^9+7$, the number of valid strings is $26^k \times 25^{n-k}$. A constraint of distance $k$ only joins positions whose indices differ by $k$. Positions with the same residue modulo $k$ form a chain, and distinct chains do not affect each other. Since $k<n$, every residue appears at least once, so there are exactly $k$ chains. The first character of a chain may be any letter, which gives $26$ choices. Each later character must differ from the previous character on that chain, which gives $25$ choices. There are $n-k$ positions after those first characters, so the product above is the total.

$26^k$ and $25^{n-k}$ are computed by fast exponentiation. Python calls the builtin three-argument power and gets the value already reduced modulo $10^9+7$. The other languages split the exponent from the low bit: if the lowest bit is $1$, multiply the base into the result, then square the base and shift the exponent right, until the exponent becomes $0$. The two powers are multiplied and reduced modulo $10^9+7$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与间距 k"]) --> A["按下标模 k 拆分为 k 条互不干扰的独立链"]
    A --> B["每条链首字符 26 种选法、其余位置 25 种选法"]
    B --> C["快速幂计算 26^k 与 25^(n-k) 模 10^9 + 7"]
    C --> Z(["返回两者乘积取模结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4126 Count Valid K-Distance Strings.js](./4126%20Count%20Valid%20K-Distance%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-k-distance-strings/description/
 */

const MOD = 1_000_000_007n;
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function countValidStrings(n, k) {
    return Number(pow(26n, k) * pow(25n, n - k) % MOD);
}
function pow(x, n) {
    let res = 1n;
    while(n > 0){
        if (n & 1) {
            res = res * x % MOD;
        }
        x = x * x % MOD;
        n >>= 1;
    }
    return res;
}
```

### Go

> 源码：[4126 Count Valid K-Distance Strings.go](./4126%20Count%20Valid%20K-Distance%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-k-distance-strings/description/

const mod = 1_000_000_007

func countValidStrings(n int, k int) int {
	return pow(26, k) * pow(25, n-k) % mod
}

func pow(x, n int) int {
	res := 1
	for n > 0 {
		if n&1 == 1 {
			res = res * x % mod
		}
		x = x * x % mod
		n >>= 1
	}
	return res
}
```

### Rust

> 源码：[4126 Count Valid K-Distance Strings.rs](./4126%20Count%20Valid%20K-Distance%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-k-distance-strings/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u32) -> u64 {
        let mut result = 1;

        if exponent != 0 {
            loop {
                if exponent & 1 != 0 {
                    result = result * base % Self::MODULUS;

                    if exponent == 1 {
                        break;
                    }
                }

                exponent >>= 1;
                base = base * base % Self::MODULUS;
            }
        }

        result
    }

    fn count(n: u32) -> u64 {
        26 * Self::exp_mod(25, n - 1) % Self::MODULUS
    }

    pub fn count_valid_strings(n: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let base = n / k;
        let extra = n % k;
        let count_1 = Self::exp_mod(Self::count(base), k - extra);
        let count_2 = Self::exp_mod(Self::count(base + 1), extra);

        ((count_1 * count_2) % Self::MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4126](https://leetcode.cn/problems/count-valid-k-distance-strings/description/) · [LeetCode #4126](https://leetcode.com/problems/count-valid-k-distance-strings/description/)。
