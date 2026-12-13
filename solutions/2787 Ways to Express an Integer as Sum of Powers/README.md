# [2787. 将一个数字表示成幂的和的方案数 (Ways to Express an Integer as Sum of Powers)](https://leetcode.cn/problems/ways-to-express-an-integer-as-sum-of-powers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/ways-to-express-an-integer-as-sum-of-powers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/description/) | 源码：[JavaScript](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.js) · [Go](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.go) · [Rust](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.rs)

## 题目描述

<p>给你两个 <strong>正</strong>&nbsp;整数&nbsp;<code>n</code> 和&nbsp;<code>x</code>&nbsp;。</p>

<p>请你返回将<em>&nbsp;</em><code>n</code>&nbsp;表示成一些&nbsp;<strong>互不相同</strong>&nbsp;正整数的<em>&nbsp;</em><code>x</code>&nbsp;次幂之和的方案数。换句话说，你需要返回互不相同整数&nbsp;<code>[n<sub>1</sub>, n<sub>2</sub>, ..., n<sub>k</sub>]</code>&nbsp;的集合数目，满足&nbsp;<code>n = n<sub>1</sub><sup>x</sup> + n<sub>2</sub><sup>x</sup> + ... + n<sub>k</sub><sup>x</sup></code>&nbsp;。</p>

<p>由于答案可能非常大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后返回。</p>

<p>比方说，<code>n = 160</code> 且&nbsp;<code>x = 3</code>&nbsp;，一个表示&nbsp;<code>n</code>&nbsp;的方法是&nbsp;<code>n = 2<sup>3</sup> + 3<sup>3</sup> + 5<sup>3</sup></code><sup>&nbsp;</sup>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 10, x = 2
<b>输出：</b>1
<b>解释：</b>我们可以将 n 表示为：n = 3<sup>2</sup> + 1<sup>2</sup> = 10 。
这是唯一将 10 表达成不同整数 2 次方之和的方案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 4, x = 1
<b>输出：</b>2
<b>解释：</b>我们可以将 n 按以下方案表示：
- n = 4<sup>1</sup> = 4 。
- n = 3<sup>1</sup> + 1<sup>1</sup> = 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>1 &lt;= x &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把 $n$ 写成若干互不相同正整数的 $x$ 次幂之和，求方案数。幂次增长很快，可用的底数不超过 $n$，但选或不选仍是子集问题。
>
> 这是以 $i^x$ 为物品、容量为 $n$ 的 $0$-$1$ 背包。 $f[i][j]$ 表示考虑前 $i$ 个底数、和为 $j$ 的方案，转移为不选或选 $i^x$。答案为 $f[n][n]$，对 $10^9+7$ 取模。

我们定义 $f[i][j]$ 表示在前 $i$ 个正整数中选取一些数的 $x$ 次幂之和等于 $j$ 的方案数，初始时 $f[0][0] = 1$，其余均为 $0$。答案为 $f[n][n]$。

对于每个正整数 $i$，我们可以选择不选它或者选它：

- 不选它：此时方案数为 $f[i-1][j]$；
- 选它：此时方案数为 $f[i-1][j-i^x]$（前提是 $j \geq i^x$）。

因此状态转移方程为：

$$
f[i][j] = f[i-1][j] + (j \geq i^x ? f[i-1][j-i^x] : 0)
$$

注意到答案可能非常大，我们需要对 $10^9 + 7$ 取余。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是题目中给定的整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Write $n$ as a sum of distinct $x$-th powers and count the ways. The bases that fit are at most $n$, but the subset of bases is still exponential to list.
>
> This is a $0$-$1$ knapsack with items $i^x$ and capacity $n$. $f[i][j]$ is the number of ways using the first $i$ bases to sum to $j$, taking or skipping $i^x$. The answer is $f[n][n]$ modulo $10^9+7$.

We define $f[i][j]$ as the number of ways to select some numbers from the first $i$ positive integers such that the sum of their $x$-th powers equals $j$. Initially, $f[0][0] = 1$, and all others are $0$. The answer is $f[n][n]$.

For each positive integer $i$, we can choose to either include it or not:

- Not include it: the number of ways is $f[i-1][j]$;
- Include it: the number of ways is $f[i-1][j-i^x]$ (provided that $j \geq i^x$).

Therefore, the state transition equation is:

$$
f[i][j] = f[i-1][j] + (j \geq i^x ? f[i-1][j-i^x] : 0)
$$

Note that the answer can be very large, so we need to take modulo $10^9 + 7$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the given integer in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与幂次 x"]) --> A["0-1 背包初始化 f[0][0] = 1"]
    A --> B["外层枚举底数 i = 1..n，计算物品体积 k = i^x"]
    B --> C["内层枚举和 j = 0..n：先继承不选方案 f[i-1][j]"]
    C --> D{"j ≥ k?"}
    D -->|"是"| E["累加选入方案 f[i][j] += f[i-1][j-k] 并取模"]
    D -->|"否"| F{"是否枚举完所有底数与和?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 f[n][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2787 Ways to Express an Integer as Sum of Powers.js](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
var numberOfWays = function (n, x) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
    f[0][0] = 1;
    for (let i = 1; i <= n; ++i) {
        const k = Math.pow(i, x);
        for (let j = 0; j <= n; ++j) {
            f[i][j] = f[i - 1][j];
            if (k <= j) {
                f[i][j] = (f[i][j] + f[i - 1][j - k]) % mod;
            }
        }
    }
    return f[n][n];
};
```

### Go

> 源码：[2787 Ways to Express an Integer as Sum of Powers.go](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.go)

```go
// @desc see:https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/description/

func numberOfWays(n int, x int) int {
	const mod int = 1e9 + 7
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		k := int(math.Pow(float64(i), float64(x)))
		for j := 0; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if k <= j {
				f[i][j] = (f[i][j] + f[i-1][j-k]) % mod
			}
		}
	}
	return f[n][n]
}
```

### Rust

> 源码：[2787 Ways to Express an Integer as Sum of Powers.rs](./2787%20Ways%20to%20Express%20an%20Integer%20as%20Sum%20of%20Powers.rs)

```rust
// @desc see:https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/description/

impl Solution {
    pub fn number_of_ways(n: i32, x: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let x = x as u32;
        let mut f = vec![vec![0; n + 1]; n + 1];
        f[0][0] = 1;
        for i in 1..=n {
            let k = (i as i64).pow(x);
            for j in 0..=n {
                f[i][j] = f[i - 1][j];
                if j >= k as usize {
                    f[i][j] = (f[i][j] + f[i - 1][j - k as usize]) % MOD;
                }
            }
        }
        f[n][n] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2787](https://leetcode.cn/problems/ways-to-express-an-integer-as-sum-of-powers/description/) · [LeetCode #2787](https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/description/)。
