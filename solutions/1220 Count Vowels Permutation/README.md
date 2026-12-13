# [1220. 统计元音字母序列的数目 (Count Vowels Permutation)](https://leetcode.cn/problems/count-vowels-permutation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-vowels-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-vowels-permutation/description/) | 源码：[JavaScript](./1220%20Count%20Vowels%20Permutation.js) · [Go](./1220%20Count%20Vowels%20Permutation.go) · [Rust](./1220%20Count%20Vowels%20Permutation.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>，请你帮忙统计一下我们可以按下述规则形成多少个长度为&nbsp;<code>n</code>&nbsp;的字符串：</p>

<ul>
	<li>字符串中的每个字符都应当是小写元音字母（<code>&#39;a&#39;</code>, <code>&#39;e&#39;</code>, <code>&#39;i&#39;</code>, <code>&#39;o&#39;</code>, <code>&#39;u&#39;</code>）</li>
	<li>每个元音&nbsp;<code>&#39;a&#39;</code>&nbsp;后面都只能跟着&nbsp;<code>&#39;e&#39;</code></li>
	<li>每个元音&nbsp;<code>&#39;e&#39;</code>&nbsp;后面只能跟着&nbsp;<code>&#39;a&#39;</code>&nbsp;或者是&nbsp;<code>&#39;i&#39;</code></li>
	<li>每个元音&nbsp;<code>&#39;i&#39;</code>&nbsp;后面&nbsp;<strong>不能</strong> 再跟着另一个&nbsp;<code>&#39;i&#39;</code></li>
	<li>每个元音&nbsp;<code>&#39;o&#39;</code>&nbsp;后面只能跟着&nbsp;<code>&#39;i&#39;</code>&nbsp;或者是&nbsp;<code>&#39;u&#39;</code></li>
	<li>每个元音&nbsp;<code>&#39;u&#39;</code>&nbsp;后面只能跟着&nbsp;<code>&#39;a&#39;</code></li>
</ul>

<p>由于答案可能会很大，所以请你返回 模&nbsp;<code>10^9 + 7</code>&nbsp;之后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>5
<strong>解释：</strong>所有可能的字符串分别是：&quot;a&quot;, &quot;e&quot;, &quot;i&quot; , &quot;o&quot; 和 &quot;u&quot;。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>10
<strong>解释：</strong>所有可能的字符串分别是：&quot;ae&quot;, &quot;ea&quot;, &quot;ei&quot;, &quot;ia&quot;, &quot;ie&quot;, &quot;io&quot;, &quot;iu&quot;, &quot;oi&quot;, &quot;ou&quot; 和 &quot;ua&quot;。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 5
<strong>输出：</strong>68</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 长度为 $n$ 的元音串须满足邻接规则， $n$ 达 $2\times 10^4$，不能逐串枚举。只须记录以各元音结尾的方案数：下一字母的合法前驱是固定的五种转移。
>
> 用长度为 $5$ 的数组 $f$ 表示当前长度下各结尾的个数，按前驱关系滚到下一长度，共 $n-1$ 轮。状态只依赖上一长度，模 $10^9+7$ 防止溢出。

根据题目描述，我们先列出每个元音字母的后一个字母：

```
a [e]
e [a|i]
i [a|e|o|u]
o [i|u]
u [a]
```

那么我们可以推出每个元音字母的前一个字母：

```
[e|i|u]	a
[a|i]	e
[e|o]	i
[i]	o
[i|o]	u
```

我们定义 $f[i]$ 表示当前长度以第 $i$ 个元音字母结尾的字符串的个数，如果长度为 $1$，那么 $f[i]=1$。

当长度大于 $1$ 时，我们定义 $g[i]$ 表示当前长度以第 $i$ 个元音字母结尾的字符串的个数，那么 $g[i]$ 可以由 $f$ 转移而来，即：

$$
g[i]=
\begin{cases}
f[1]+f[2]+f[4] & i=0 \\
f[0]+f[2] & i=1 \\
f[1]+f[3] & i=2 \\
f[2] & i=3 \\
f[2]+f[3] & i=4
\end{cases}
$$

最终答案为 $\sum_{i=0}^{4}f[i]$。注意由于答案可能会很大，所以需要对 $10^9+7$ 取模。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串的长度，而 $C$ 是元音字母的个数。本题中 $C=5$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Vowel strings of length $n$ obey adjacency rules. $n$ reaches $2\times 10^4$, so we cannot list strings. It suffices to count strings by last vowel: each letter has a fixed set of legal predecessors.
>
> An array $f$ of length $5$ stores counts by ending letter; we roll it $n-1$ times by those predecessors. Only the previous length is needed. We reduce modulo $10^9+7$.

Based on the problem description, we can list the possible subsequent vowels for each vowel:

```bash
a [e]
e [a|i]
i [a|e|o|u]
o [i|u]
u [a]
```

From this, we can deduce the possible preceding vowels for each vowel:

```bash
[e|i|u]	a
[a|i]	e
[e|o]	i
[i]	o
[i|o]	u
```

We define $f[i]$ as the number of strings of the current length ending with the $i$-th vowel. If the length is $1$, then $f[i]=1$.

When the length is greater than $1$, we define $g[i]$ as the number of strings of the current length ending with the $i$-th vowel. Then $g[i]$ can be derived from $f$, that is:

$$
g[i]=
\begin{cases}
f[1]+f[2]+f[4] & i=0 \\
f[0]+f[2] & i=1 \\
f[1]+f[3] & i=2 \\
f[2] & i=3 \\
f[2]+f[3] & i=4
\end{cases}
$$

The final answer is $\sum_{i=0}^{4}f[i]$. Note that the answer may be very large, so we need to take the modulus of $10^9+7$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string, and $C$ is the number of vowels. In this problem, $C=5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入序列长度 n"]) --> A["初始化五元音结尾计数 f = [1,1,1,1,1]"]
    A --> B{"当前轮数小于 n - 1?"}
    B -->|"是"| C["按元音邻接规则由 f 推算下一长度 g"]
    C --> D["对 g 各项模 1e9+7 并滚动赋值给 f"]
    D --> B
    B -->|"否"| Z(["返回 f 之和模 1e9+7"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1220 Count Vowels Permutation.js](./1220%20Count%20Vowels%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-vowels-permutation/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countVowelPermutation = function (n) {
    const mod = 1e9 + 7;
    const f = Array(5).fill(1);
    for (let i = 1; i < n; ++i) {
        const g = Array(5).fill(0);
        g[0] = (f[1] + f[2] + f[4]) % mod;
        g[1] = (f[0] + f[2]) % mod;
        g[2] = (f[1] + f[3]) % mod;
        g[3] = f[2];
        g[4] = (f[2] + f[3]) % mod;
        f.splice(0, 5, ...g);
    }
    return f.reduce((a, b) => (a + b) % mod);
};
```

### Go

> 源码：[1220 Count Vowels Permutation.go](./1220%20Count%20Vowels%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/count-vowels-permutation/description/

func countVowelPermutation(n int) (ans int) {
	const mod int = 1e9 + 7
	f := make([]int, 5)
	for i := range f {
		f[i] = 1
	}
	for i := 1; i < n; i++ {
		g := make([]int, 5)
		g[0] = (f[1] + f[2] + f[4]) % mod
		g[1] = (f[0] + f[2]) % mod
		g[2] = (f[1] + f[3]) % mod
		g[3] = f[2] % mod
		g[4] = (f[2] + f[3]) % mod
		f = g
	}
	for _, x := range f {
		ans = (ans + x) % mod
	}
	return
}
```

### Rust

> 源码：[1220 Count Vowels Permutation.rs](./1220%20Count%20Vowels%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/count-vowels-permutation/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn matrix_multiply(lhs: &[[u64; 5]; 5], rhs: &[[u64; 5]; 5]) -> [[u64; 5]; 5] {
        let mut result = [[0; 5]; 5];

        for (target_row, lhs_row) in result.iter_mut().zip(lhs) {
            for (i, target) in target_row.iter_mut().enumerate() {
                for (lhs_value, rhs_row) in lhs_row.iter().zip(rhs) {
                    *target += lhs_value * rhs_row[i];
                }

                *target %= Self::MODULUS;
            }
        }

        result
    }

    pub fn count_vowel_permutation(n: i32) -> i32 {
        let base = [
            [0, 1, 0, 0, 0],
            [1, 0, 1, 0, 0],
            [1, 1, 0, 1, 1],
            [0, 0, 1, 0, 1],
            [1, 0, 0, 0, 0],
        ];

        let mut matrix = [
            [1, 0, 0, 0, 0],
            [0, 1, 0, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 0, 1, 0],
            [0, 0, 0, 0, 1],
        ];

        let n = n - 1;

        for i in (0..32 - n.leading_zeros()).rev() {
            matrix = Self::matrix_multiply(&matrix, &matrix);

            if n & (1 << i) != 0 {
                matrix = Self::matrix_multiply(&matrix, &base);
            }
        }

        (matrix.iter().map(|row| row.iter().sum::<u64>()).sum::<u64>() % Self::MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1220](https://leetcode.cn/problems/count-vowels-permutation/description/) · [LeetCode #1220](https://leetcode.com/problems/count-vowels-permutation/description/)。
