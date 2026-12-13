# [4073. 统计好字符串数目 (Count Good Strings)](https://leetcode.cn/problems/count-good-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-strings/description/) | 源码：[JavaScript](./4073%20Count%20Good%20Strings.js) · [Go](./4073%20Count%20Good%20Strings.go) · [Rust](./4073%20Count%20Good%20Strings.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>如果一个字符串仅由字符 <code>'a'</code> 和 <code>'b'</code> 组成，且满足以下条件之一，则该字符串被认为是&nbsp;<strong>好的&nbsp;</strong>：</p>

<ul>
	<li>它只包含 <strong>一种</strong>&nbsp;字符，且其长度为&nbsp;<strong>奇数&nbsp;</strong>。</li>
	<li>它可以写成 <code>s = s1 + s2</code> 的形式，其中 <code>s1</code> 和 <code>s2</code> 是&nbsp;<strong>非空的好&nbsp;</strong>字符串，且 <code>s1</code> 的最后一个字符与 <code>s2</code> 的第一个字符不同。</li>
</ul>

<p>返回长度为 <code>n</code> 的&nbsp;<strong>好的&nbsp;</strong>字符串的数量，模 <code>10<sup>9</sup> + 7</code>。</p>

<p>这里，<code>+</code> 表示字符串拼接。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>好的字符串有 <code>"aaab"</code>、<code>"abbb"</code>、<code>"baaa"</code>、<code>"bbba"</code>、<code>"abab"</code> 和 <code>"baba"</code>。</li>
	<li>例如，<code>"aaab" = "aaa" + "b"</code>。这两个部分都是好的，因为每个部分都只包含一种字符且长度为奇数，并且它们在边界处的字符不同。</li>
	<li>同样地，<code>"ab" = "a" + "b"</code> 是好的，所以 <code>"abab" = "ab" + "ab"</code> 也是好的，因为它们的边界字符不同。</li>
	<li>因此，答案为 6。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>好的字符串有 <code>"aaa"</code>、<code>"bbb"</code>、<code>"aba"</code> 和 <code>"bab"</code>。因此，答案为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>好的字符串有 <code>"ab"</code> 和 <code>"ba"</code>。因此，答案为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学推导 + 矩阵快速幂

> **思考**
>
> 把字符串按极长连续相同字符段（游程）切分。当两个好字符串拼接为 $s_1 + s_2$ 且边界字符不同时，拼接处不会合并任何游程。由结构归纳立得：一个仅含 `'a'` 和 `'b'` 的字符串是好字符串，当且仅当它的**每一段极长连续相同字符的长度都是奇数**。
>
> 固定首字符（`'a'` 或 `'b'`，共 $2$ 种对称选择），从左到右构造长度为 $i$ 的前缀，要求之前已结束的游程长度全为奇数，仅记录当前末尾游程长度为奇数（$o_i$）或偶数（$e_i$）的方案数：
>
> - 要得到长度为 $i+1$ 且末尾游程为奇数，既可在 $o_i$ 后切换字符开启新段，也可在 $e_i$ 后追加相同字符，故 $o_{i+1} = o_i + e_i$；
> - 要得到末尾游程为偶数，只能在 $o_i$ 后追加相同字符（$e_i$ 后若切换字符就会留下偶数段），故 $e_{i+1} = o_i$。
>
> 这正是斐波那契递推：$o_n = F_n$，总答案为 $2 F_n \bmod (10^9 + 7)$。由于 $n \le 10^{15}$，使用矩阵快速幂在 $O(\log n)$ 时间内计算即可。

由上述状态转移可得线性递推关系：

$$
\begin{pmatrix} o_{i+1} \\ e_{i+1} \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} o_i \\ e_i \end{pmatrix}, \quad \begin{pmatrix} o_1 \\ e_1 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$

记转移矩阵 $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$，容易验证对任意正整数 $n$ 都有：

$$
A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}
$$

其中 $F_0 = 0, F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, \ldots$ 为斐波那契数列，因此 $A^n$ 的右上角元素 $r_{01}$ 恰好等于 $F_n$。

由于 $n$ 最大可达 $10^{15}$ 且模数 $10^9 + 7$ 的平方超过 JavaScript 的安全整数上限 $2^{53} - 1$，代码全程使用 `BigInt`：将结果矩阵 $R$ 初始化为单位矩阵，按 $k = n$ 的二进制位执行 $2 \times 2$ 矩阵快速幂，每步对 $10^9 + 7$ 取模，最终返回 $(2 \cdot r_{01}) \bmod (10^9 + 7)$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematical Derivation + Matrix Exponentiation

> **Thinking**
>
> Partition the string into maximal runs of identical characters. When two good strings are concatenated as $s_1 + s_2$ with different boundary characters, no runs are merged at the boundary. By structural induction, a string consisting only of `'a'` and `'b'` is good if and only if **every maximal run of identical characters has an odd length**.
>
> Fix the first character (`'a'` or `'b'`, giving $2$ symmetric choices), and construct a prefix of length $i$ from left to right such that all completed runs have odd length. Track only the number of ways where the current trailing run has odd length ($o_i$) or even length ($e_i$):
>
> - To reach length $i + 1$ with an odd trailing run, we can either switch characters after $o_i$ to start a new run, or append the same character after $e_i$, so $o_{i+1} = o_i + e_i$;
> - To reach an even trailing run, we can only append the same character after $o_i$ (switching after $e_i$ would leave an even run behind), so $e_{i+1} = o_i$.
>
> This is precisely the Fibonacci recurrence: $o_n = F_n$, and the total answer is $2 F_n \bmod (10^9 + 7)$. Since $n \le 10^{15}$, we can compute it in $O(\log n)$ time using matrix exponentiation.

From the state transitions above, we obtain the linear recurrence:

$$
\begin{pmatrix} o_{i+1} \\ e_{i+1} \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} o_i \\ e_i \end{pmatrix}, \quad \begin{pmatrix} o_1 \\ e_1 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$

Let the transition matrix be $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. It is easy to verify that for any positive integer $n$:

$$
A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}
$$

where $F_0 = 0, F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, \ldots$ is the Fibonacci sequence, so the top-right entry $r_{01}$ of $A^n$ equals $F_n$ exactly.

Since $n$ can be up to $10^{15}$ and $(10^9 + 7)^2$ exceeds JavaScript's safe integer limit $2^{53} - 1$, the implementation uses `BigInt` throughout: initialize the result matrix $R$ as the identity matrix, perform $2 \times 2$ matrix exponentiation over the binary digits of $k = n$ modulo $10^9 + 7$ at every step, and finally return $(2 \cdot r_{01}) \bmod (10^9 + 7)$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串长度 n"]) --> A["按极长连续同字符段长度奇偶性建模"]
    A --> B["设奇数段态 o 与偶数段态 e 转移矩阵 M"]
    B --> C["初始化单位矩阵 R 与幂次 k = n"]
    C --> D{"k 大于 0?"}
    D -->|"k 为奇数"| E["R = R × M 模 10^9+7"]
    D -->|"k 为偶数"| F["M = M × M 模 10^9+7 且 k 右移一位"]
    E --> F
    F --> D
    D -->|"否"| Z(["返回首字符 2 种选择对应的方案总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4073 Count Good Strings.js](./4073%20Count%20Good%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-strings/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countGoodStrings = function(n) {
  const MOD = 1000000007n;
  let k = BigInt(n);
  let r00 = 1n, r01 = 0n, r10 = 0n, r11 = 1n;
  let a00 = 1n, a01 = 1n, a10 = 1n, a11 = 0n;
  while (k > 0n) {
    if (k & 1n) {
      const n00 = (r00 * a00 + r01 * a10) % MOD;
      const n01 = (r00 * a01 + r01 * a11) % MOD;
      const n10 = (r10 * a00 + r11 * a10) % MOD;
      const n11 = (r10 * a01 + r11 * a11) % MOD;
      r00 = n00; r01 = n01; r10 = n10; r11 = n11;
    }
    const n00 = (a00 * a00 + a01 * a10) % MOD;
    const n01 = (a00 * a01 + a01 * a11) % MOD;
    const n10 = (a10 * a00 + a11 * a10) % MOD;
    const n11 = (a10 * a01 + a11 * a11) % MOD;
    a00 = n00; a01 = n01; a10 = n10; a11 = n11;
    k >>= 1n;
  }
  return Number((2n * r01) % MOD);
};
```

### Go

> 源码：[4073 Count Good Strings.go](./4073%20Count%20Good%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-good-strings/description/

func countGoodStrings(n int64) int {
	const mod int64 = 1_000_000_007
	k := n
	var r00, r01, r10, r11 int64 = 1, 0, 0, 1
	var a00, a01, a10, a11 int64 = 1, 1, 1, 0
	for k > 0 {
		if k&1 == 1 {
			n00 := (r00*a00 + r01*a10) % mod
			n01 := (r00*a01 + r01*a11) % mod
			n10 := (r10*a00 + r11*a10) % mod
			n11 := (r10*a01 + r11*a11) % mod
			r00, r01, r10, r11 = n00, n01, n10, n11
		}
		n00 := (a00*a00 + a01*a10) % mod
		n01 := (a00*a01 + a01*a11) % mod
		n10 := (a10*a00 + a11*a10) % mod
		n11 := (a10*a01 + a11*a11) % mod
		a00, a01, a10, a11 = n00, n01, n10, n11
		k >>= 1
	}
	return int((2 * r01) % mod)
}
```

### Rust

> 源码：[4073 Count Good Strings.rs](./4073%20Count%20Good%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-strings/description/

impl Solution {
    pub fn count_good_strings(n: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut k = n;
        let (mut r00, mut r01, mut r10, mut r11) = (1i64, 0i64, 0i64, 1i64);
        let (mut a00, mut a01, mut a10, mut a11) = (1i64, 1i64, 1i64, 0i64);

        while k > 0 {
            if (k & 1) != 0 {
                let n00 = (r00 * a00 + r01 * a10) % MOD;
                let n01 = (r00 * a01 + r01 * a11) % MOD;
                let n10 = (r10 * a00 + r11 * a10) % MOD;
                let n11 = (r10 * a01 + r11 * a11) % MOD;
                r00 = n00;
                r01 = n01;
                r10 = n10;
                r11 = n11;
            }
            let n00 = (a00 * a00 + a01 * a10) % MOD;
            let n01 = (a00 * a01 + a01 * a11) % MOD;
            let n10 = (a10 * a00 + a11 * a10) % MOD;
            let n11 = (a10 * a01 + a11 * a11) % MOD;
            a00 = n00;
            a01 = n01;
            a10 = n10;
            a11 = n11;
            k >>= 1;
        }

        ((2 * r01) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4073](https://leetcode.cn/problems/count-good-strings/description/) · [LeetCode #4073](https://leetcode.com/problems/count-good-strings/description/)。
