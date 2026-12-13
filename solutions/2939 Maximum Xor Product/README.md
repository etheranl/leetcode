# [2939. 最大异或乘积 (Maximum Xor Product)](https://leetcode.cn/problems/maximum-xor-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-product/description/) | 源码：[JavaScript](./2939%20Maximum%20Xor%20Product.js) · [Go](./2939%20Maximum%20Xor%20Product.go) · [Rust](./2939%20Maximum%20Xor%20Product.rs)

## 题目描述

<p>给你三个整数&nbsp;<code>a</code>&nbsp;，<code>b</code>&nbsp;和&nbsp;<code>n</code>&nbsp;，请你返回&nbsp;<code>(a XOR x) * (b XOR x)</code>&nbsp;的&nbsp;<strong>最大值</strong>&nbsp;且 <code>x</code>&nbsp;需要满足 <code>0 &lt;= x &lt; 2<sup>n</sup></code>。</p>

<p>由于答案可能会很大，返回它对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p><strong>注意</strong>，<code>XOR</code>&nbsp;是按位异或操作。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>a = 12, b = 5, n = 4
<b>输出：</b>98
<b>解释：</b>当 x = 2 时，(a XOR x) = 14 且 (b XOR x) = 7 。所以，(a XOR x) * (b XOR x) = 98 。
98 是所有满足 0 &lt;= x &lt; 2<sup>n </sup>中 (a XOR x) * (b XOR x) 的最大值。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>a = 6, b = 7 , n = 5
<b>输出：</b>930
<b>解释：</b>当 x = 25 时，(a XOR x) = 31 且 (b XOR x) = 30 。所以，(a XOR x) * (b XOR x) = 930 。
930 是所有满足 0 &lt;= x &lt; 2<sup>n </sup>中 (a XOR x) * (b XOR x) 的最大值。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>a = 1, b = 6, n = 3
<b>输出：</b>12
<b>解释： </b>当 x = 5 时，(a XOR x) = 4 且 (b XOR x) = 3 。所以，(a XOR x) * (b XOR x) = 12 。
12 是所有满足 0 &lt;= x &lt; 2<sup>n </sup>中 (a XOR x) * (b XOR x) 的最大值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= a, b &lt; 2<sup>50</sup></code></li>
	<li><code>0 &lt;= n &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> 可对 $[0,n)$ 位选择 $x$，把 $a,b$ 同时异或。高于 $n$ 的位无法改动，先提取为 $ax,bx$。同一位上若 $a,b$ 已相同，则应同时置 $1$ 以增大乘积。
>
> 若该位不同，则 $x$ 只能把 $1$ 给其中一方。乘积在两因子尽量接近时更大，故把 $1$ 分给当前较小的一侧。从高位到低位贪心即可，最后取模。

根据题目描述，我们可以给 $a$ 和 $b$ 在二进制下 $[0..n)$ 位上同时分配一个数字，最终使得 $a$ 和 $b$ 的乘积最大。

因此，我们首先提取 $a$ 和 $b$ 高于 $n$ 位的部分，分别记为 $ax$ 和 $bx$。

接下来，从大到小考虑 $[0..n)$ 位上的每一位，我们将 $a$ 和 $b$ 的当前位分别记为 $x$ 和 $y$。

如果 $x = y$，那么我们可以将 $ax$ 和 $bx$ 的当前位同时置为 $1$，因此，我们更新 $ax = ax \mid 1 << i$ 和 $bx = bx \mid 1 << i$。否则，如果 $ax \lt bx$，要使得最终的乘积最大，我们应该让 $ax$ 的当前位置为 $1$，否则我们可以将 $bx$ 的当前位置为 $1$。

最后，我们返回 $ax \times bx \bmod (10^9 + 7)$ 即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Greedy + Bitwise Operation

> **Thinking**
>
> We may XOR both $a$ and $b$ with an $x$ on bits $[0,n)$. Bits above $n$ stay fixed and are peeled off as $ax,bx$. Where $a$ and $b$ already agree, set the bit in both to grow the product.
>
> Where they differ, $x$ can give the $1$ to only one side. The product is larger when the factors stay close, so give the bit to the currently smaller one. Greedy from high bits to low, then reduce modulo the given modulus.

According to the problem description, we can assign a number to the $[0..n)$ bits of $a$ and $b$ in binary at the same time, so that the product of $a$ and $b$ is maximized.

Therefore, we first extract the parts of $a$ and $b$ that are higher than the $n$ bits, denoted as $ax$ and $bx$.

Next, we consider each bit in $[0..n)$ from high to low. We denote the current bits of $a$ and $b$ as $x$ and $y$.

If $x = y$, then we can set the current bit of $ax$ and $bx$ to $1$ at the same time. Therefore, we update $ax = ax \mid 1 << i$ and $bx = bx \mid 1 << i$. Otherwise, if $ax < bx$, to maximize the final product, we should set the current bit of $ax$ to $1$. Otherwise, we can set the current bit of $bx$ to $1$.

Finally, we return $ax \times bx \bmod (10^9 + 7)$ as the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 a, b 与比特位宽 n"]) --> A["提取高于等于 n 位的固定前缀 ax, bx"]
    A --> B["从高位 n-1 到 0 逐位决策"]
    B --> C{"a 与 b 该位相同?"}
    C -->|"是"| D["x 取反使两者该位同为 1"]
    C -->|"否"| E["把该位 1 分给当前较小的 ax 或 bx"]
    D --> F["全部低位决策完毕"]
    E --> F
    F --> Z(["返回 (ax % mod) * (bx % mod) % mod"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2939 Maximum Xor Product.js](./2939%20Maximum%20Xor%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-product/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} n
 * @return {number}
 */
function maximumXorProduct(a, b, n) {
    const mod = BigInt(1e9 + 7);
    let ax = BigInt(a) >> BigInt(n) << BigInt(n);
    let bx = BigInt(b) >> BigInt(n) << BigInt(n);
    for(let i = BigInt(n - 1); ~i; --i){
        const x = BigInt(a) >> i & 1n;
        const y = BigInt(b) >> i & 1n;
        if (x === y) {
            ax |= 1n << i;
            bx |= 1n << i;
        } else if (ax < bx) {
            ax |= 1n << i;
        } else {
            bx |= 1n << i;
        }
    }
    ax %= mod;
    bx %= mod;
    return Number(ax * bx % mod);
}
```

### Go

> 源码：[2939 Maximum Xor Product.go](./2939%20Maximum%20Xor%20Product.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-product/description/

func maximumXorProduct(a int64, b int64, n int) int {
	const mod int64 = 1e9 + 7
	ax := (a >> n) << n
	bx := (b >> n) << n
	for i := n - 1; i >= 0; i-- {
		x, y := (a>>i)&1, (b>>i)&1
		if x == y {
			ax |= 1 << i
			bx |= 1 << i
		} else if ax < bx {
			ax |= 1 << i
		} else {
			bx |= 1 << i
		}
	}
	ax %= mod
	bx %= mod
	return int(ax * bx % mod)
}
```

### Rust

> 源码：[2939 Maximum Xor Product.rs](./2939%20Maximum%20Xor%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-product/description/

impl Solution {
    pub fn maximum_xor_product(a: i64, b: i64, n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ax = (a >> n) << n;
        let mut bx = (b >> n) << n;
        for i in (0..n).rev() {
            let x = (a >> i) & 1;
            let y = (b >> i) & 1;
            if x == y {
                ax |= 1i64 << i;
                bx |= 1i64 << i;
            } else if ax < bx {
                ax |= 1i64 << i;
            } else {
                bx |= 1i64 << i;
            }
        }
        ax %= MOD;
        bx %= MOD;
        (ax * bx % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2939](https://leetcode.cn/problems/maximum-xor-product/description/) · [LeetCode #2939](https://leetcode.com/problems/maximum-xor-product/description/)。
