# [2320. 统计放置房子的方式数 (Count Number of Ways to Place Houses)](https://leetcode.cn/problems/count-number-of-ways-to-place-houses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-ways-to-place-houses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-ways-to-place-houses/description/) | 源码：[JavaScript](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.js) · [Go](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.go) · [Rust](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.rs)

## 题目描述

<p>一条街道上共有 <code>n * 2</code> 个 <strong>地块</strong> ，街道的两侧各有 <code>n</code> 个地块。每一边的地块都按从 <code>1</code> 到 <code>n</code> 编号。每个地块上都可以放置一所房子。</p>

<p>现要求街道同一侧不能存在两所房子相邻的情况，请你计算并返回放置房屋的方式数目。由于答案可能很大，需要对 <code>10<sup>9</sup> + 7</code> 取余后再返回。</p>

<p>注意，如果一所房子放置在这条街某一侧上的第 <code>i</code> 个地块，不影响在另一侧的第 <code>i</code> 个地块放置房子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>4
<strong>解释：</strong>
可能的放置方式：
1. 所有地块都不放置房子。
2. 一所房子放在街道的某一侧。
3. 一所房子放在街道的另一侧。
4. 放置两所房子，街道两侧各放置一所。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/arrangements.png" style="width: 500px; height: 500px;">
<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>9
<strong>解释：</strong>如上图所示，共有 9 种可能的放置方式。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 街道两侧独立，每侧相邻地块不能同时盖房。 $n \le 10^4$，一侧方案数平方即答案。一侧若按位置搜索，状态可压缩为「上一块是否已建」。
>
> 令 $f[i]$、 $g[i]$ 分别表示前 $i+1$ 块中最后一块建或不建的方案。建则上一块必须空，不建则上一块任意。两侧相乘取模。

由于街道两侧房子的摆放互不影响，因此，我们可以只考虑一侧的摆放情况，最后将一侧的方案数平方取模得到最终结果。

我们定义 $f[i]$ 表示放置前 $i+1$ 个地块，且最后一个地块放置房子的方案数，定义 $g[i]$ 表示放置前 $i+1$ 个地块，且最后一个地块不放置房子的方案数。初始时 $f[0] = g[0] = 1$。

当我们放置第 $i+1$ 个地块时，有两种情况：

- 如果第 $i+1$ 个地块放置房子，那么第 $i$ 个地块必须不放置房子，因此方案数 $f[i]=g[i-1]$；
- 如果第 $i+1$ 个地块不放置房子，那么第 $i$ 个地块可以放置房子，也可以不放置房子，因此方案数 $g[i]=f[i-1]+g[i-1]$。

最终，我们将 $f[n-1]+g[n-1]$ 的平方取模即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为街道的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The two sides of the street are independent, and adjacent plots on one side cannot both hold a house. $n \le 10^4$; the answer is the square of one side’s count. A side search only needs whether the previous plot is occupied.
>
> Let $f[i]$ and $g[i]$ be ways to fill the first $i+1$ plots with the last one occupied or empty. Occupied forces the previous empty; empty allows either. Multiply the two sides modulo the given constant.

Since the placement of houses on both sides of the street does not affect each other, we can consider the placement on one side only, and then square the number of ways for one side to get the final result modulo.

We define $f[i]$ to represent the number of ways to place houses on the first $i+1$ plots, with the last plot having a house. We define $g[i]$ to represent the number of ways to place houses on the first $i+1$ plots, with the last plot not having a house. Initially, $f[0] = g[0] = 1$.

When placing the $(i+1)$-th plot, there are two cases:

- If the $(i+1)$-th plot has a house, then the $i$-th plot must not have a house, so the number of ways is $f[i] = g[i-1]$;
- If the $(i+1)$-th plot does not have a house, then the $i$-th plot can either have a house or not, so the number of ways is $g[i] = f[i-1] + g[i-1]$.

Finally, we square $f[n-1] + g[n-1]$ modulo to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the street.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单侧地块数 n"]) --> A["初始化 f[0] = 1, g[0] = 1"]
    A --> B["循环 i 从 1 到 n - 1"]
    B -->|"未结束"| C["转移 f[i] = g[i-1], g[i] = (f[i-1] + g[i-1]) mod 1e9+7"]
    C --> B
    B -->|"结束"| D["单侧总数 v = f[n-1] + g[n-1]"]
    D --> Z(["返回 v 平方对 1e9+7 取模"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2320 Count Number of Ways to Place Houses.js](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-ways-to-place-houses/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countHousePlacements(n) {
    const f = new Array(n);
    const g = new Array(n);
    f[0] = g[0] = 1n;
    const mod = BigInt(10 ** 9 + 7);
    for(let i = 1; i < n; ++i){
        f[i] = g[i - 1];
        g[i] = (f[i - 1] + g[i - 1]) % mod;
    }
    const v = f[n - 1] + g[n - 1];
    return Number(v ** 2n % mod);
}
```

### Go

> 源码：[2320 Count Number of Ways to Place Houses.go](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-ways-to-place-houses/description/

func countHousePlacements(n int) int {
	const mod = 1e9 + 7
	f := make([]int, n)
	g := make([]int, n)
	f[0], g[0] = 1, 1
	for i := 1; i < n; i++ {
		f[i] = g[i-1]
		g[i] = (f[i-1] + g[i-1]) % mod
	}
	v := f[n-1] + g[n-1]
	return v * v % mod
}
```

### Rust

> 源码：[2320 Count Number of Ways to Place Houses.rs](./2320%20Count%20Number%20of%20Ways%20to%20Place%20Houses.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-ways-to-place-houses/description/

type Matrix = (u64, u64);

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn matrix_multiply(lhs: Matrix, rhs: Matrix) -> Matrix {
        (
            (lhs.0 * (rhs.0 + rhs.1) + lhs.1 * rhs.0) % Self::MODULUS,
            (lhs.0 * rhs.0 + lhs.1 * rhs.1) % Self::MODULUS,
        )
    }

    fn exp_mod(mut exponent: u32) -> Matrix {
        let mut base = (1, 0);
        let mut result = (0, 1);

        loop {
            if exponent & 1 != 0 {
                result = Self::matrix_multiply(result, base);
            }

            exponent >>= 1;

            if exponent == 0 {
                break;
            }

            base = Self::matrix_multiply(base, base);
        }

        result
    }

    pub fn count_house_placements(n: i32) -> i32 {
        let matrix = Self::exp_mod(n.cast_unsigned());

        ((matrix.0 * 2 + matrix.1).pow(2) % Self::MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2320](https://leetcode.cn/problems/count-number-of-ways-to-place-houses/description/) · [LeetCode #2320](https://leetcode.com/problems/count-number-of-ways-to-place-houses/description/)。
