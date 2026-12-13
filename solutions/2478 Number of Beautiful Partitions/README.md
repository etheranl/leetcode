# [2478. 完美分割的方案数 (Number of Beautiful Partitions)](https://leetcode.cn/problems/number-of-beautiful-partitions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-beautiful-partitions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-beautiful-partitions/description/) | 源码：[JavaScript](./2478%20Number%20of%20Beautiful%20Partitions.js) · [Go](./2478%20Number%20of%20Beautiful%20Partitions.go) · [Rust](./2478%20Number%20of%20Beautiful%20Partitions.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，每个字符是数字&nbsp;<code>'1'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;，再给你两个整数&nbsp;<code>k</code> 和&nbsp;<code>minLength</code>&nbsp;。</p>

<p>如果对 <code>s</code>&nbsp;的分割满足以下条件，那么我们认为它是一个 <strong>完美</strong>&nbsp;分割：</p>

<ul>
	<li><code>s</code>&nbsp;被分成 <code>k</code>&nbsp;段互不相交的子字符串。</li>
	<li>每个子字符串长度都 <strong>至少</strong>&nbsp;为&nbsp;<code>minLength</code>&nbsp;。</li>
	<li>每个子字符串的第一个字符都是一个 <b>质数</b> 数字，最后一个字符都是一个 <strong>非质数</strong>&nbsp;数字。质数数字为&nbsp;<code>'2'</code>&nbsp;，<code>'3'</code>&nbsp;，<code>'5'</code>&nbsp;和&nbsp;<code>'7'</code>&nbsp;，剩下的都是非质数数字。</li>
</ul>

<p>请你返回 <code>s</code>&nbsp;的 <strong>完美</strong>&nbsp;分割数目。由于答案可能很大，请返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>一个 <strong>子字符串</strong>&nbsp;是字符串中一段连续字符串序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "23542185131", k = 3, minLength = 2
<b>输出：</b>3
<b>解释：</b>存在 3 种完美分割方案：
"2354 | 218 | 5131"
"2354 | 21851 | 31"
"2354218 | 51 | 31"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "23542185131", k = 3, minLength = 3
<b>输出：</b>1
<b>解释：</b>存在一种完美分割方案："2354 | 218 | 5131" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "3312958", k = 3, minLength = 1
<b>输出：</b>1
<b>解释：</b>存在一种完美分割方案："331 | 29 | 58" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k, minLength &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;每个字符都为数字&nbsp;<code>'1'</code>&nbsp;到&nbsp;<code>'9'</code> 之一。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每段必须以质数数字开头、非质数结尾，长度至少 $\textit{minLength}$，共 $k$ 段。 $n \le 1000$，令 $f[i][j]$ 为前 $i$ 个字符分成 $j$ 段的方案。仅当 $s[i-1]$ 可作段尾时， $f[i][j]$ 等于此前合法段尾的 $f[\cdot][j-1]$ 之和。
>
> 用前缀和 $g$ 把求和变成 $g[i-\textit{minLength}][j-1]$。首字符非质数或末字符为质数则无解。

我们定义 $f[i][j]$ 表示前 $i$ 个字符分割成 $j$ 段的方案数。初始化 $f[0][0] = 1$，其余 $f[i][j] = 0$。

首先，我们需要判断第 $i$ 个字符是否能成为第 $j$ 段的最后一个字符，它需要同时满足以下条件：

1. 第 $i$ 个字符是一个非质数；
1. 第 $i+1$ 个字符是一个质数，或者第 $i$ 个字符是整个字符串的最后一个字符。

如果第 $i$ 个字符不能成为第 $j$ 段的最后一个字符，那么 $f[i][j]=0$。否则有：

$$
f[i][j]=\sum_{t=0}^{i-\textit{minLength}}f[t][j-1]
$$

也就是说，我们要枚举上一段的结尾是哪个字符。这里我们用前缀和数组 $g[i][j] = \sum_{t=0}^{i}f[t][j]$ 来优化枚举的时间复杂度。

那么有：

$$
f[i][j]=g[i-\textit{minLength}][j-1]
$$

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 分别是字符串 $s$ 的长度和分割的段数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each part starts with a prime digit and ends with a composite digit, length at least $\textit{minLength}$, $k$ parts. With $n\le 1000$, $f[i][j]$ is ways to split the first $i$ characters into $j$ parts. A position is a legal end only if it is composite and the next start is prime (or the string ends).
>
> Prefix sums $g$ collapse the previous ends to $g[i-\textit{minLength}][j-1]$. If the first digit is composite or the last is prime, the answer is $0$.

We define $f[i][j]$ as the number of schemes for dividing the first $i$ characters into $j$ sections. Initialize $f[0][0] = 1$, and the rest $f[i][j] = 0$.

First, we need to determine whether the $i$th character can be the last character of the $j$th section, it needs to meet the following conditions simultaneously:

1. The $i$th character is a non-prime number;
1. The $i+1$th character is a prime number, or the $i$th character is the last character of the entire string.

If the $i$th character cannot be the last character of the $j$th section, then $f[i][j]=0$. Otherwise, we have:

$$
f[i][j]=\sum_{t=0}^{i-\textit{minLength}}f[t][j-1]
$$

That is to say, we need to enumerate which character is the end of the previous section. Here we use the prefix sum array $g[i][j] = \sum_{t=0}^{i}f[t][j]$ to optimize the time complexity of enumeration.

Then we have:

$$
f[i][j]=g[i-\textit{minLength}][j-1]
$$

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ and $k$ are the length of the string $s$ and the number of sections to be divided, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s、段数 k、minLength"]) --> A{"首字符非质数或末字符为质数?"}
    A -->|"是"| B(["直接返回 0"])
    A -->|"否"| C["定义 DP 状态 f[i][j] 为前 i 位分 j 段方案数"]
    C --> D["用前缀和 g[i][j] 累计合法可分割位置方案"]
    D --> E{"位置 i - 1 为非质数且满足长度?"}
    E -->|"是"| F["转移 f[i][j] = g[i - minLength][j - 1]"]
    E -->|"否"| D
    F --> Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2478 Number of Beautiful Partitions.js](./2478%20Number%20of%20Beautiful%20Partitions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-beautiful-partitions/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {number} minLength
 * @return {number}
 */
function beautifulPartitions(s, k, minLength) {
    const prime = (c)=>{
        return c === '2' || c === '3' || c === '5' || c === '7';
    };
    const n = s.length;
    if (!prime(s[0]) || prime(s[n - 1])) return 0;
    const f = new Array(n + 1).fill(0).map(()=>new Array(k + 1).fill(0));
    const g = new Array(n + 1).fill(0).map(()=>new Array(k + 1).fill(0));
    const mod = 1e9 + 7;
    f[0][0] = g[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        if (i >= minLength && !prime(s[i - 1]) && (i === n || prime(s[i]))) {
            for(let j = 1; j <= k; ++j){
                f[i][j] = g[i - minLength][j - 1];
            }
        }
        for(let j = 0; j <= k; ++j){
            g[i][j] = (g[i - 1][j] + f[i][j]) % mod;
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[2478 Number of Beautiful Partitions.go](./2478%20Number%20of%20Beautiful%20Partitions.go)

```go
// @desc see:https://leetcode.com/problems/number-of-beautiful-partitions/description/

func beautifulPartitions(s string, k int, minLength int) int {
	prime := func(c byte) bool {
		return c == '2' || c == '3' || c == '5' || c == '7'
	}
	n := len(s)
	if !prime(s[0]) || prime(s[n-1]) {
		return 0
	}
	const mod int = 1e9 + 7
	f := make([][]int, n+1)
	g := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
		g[i] = make([]int, k+1)
	}
	f[0][0], g[0][0] = 1, 1
	for i := 1; i <= n; i++ {
		if i >= minLength && !prime(s[i-1]) && (i == n || prime(s[i])) {
			for j := 1; j <= k; j++ {
				f[i][j] = g[i-minLength][j-1]
			}
		}
		for j := 0; j <= k; j++ {
			g[i][j] = (g[i-1][j] + f[i][j]) % mod
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[2478 Number of Beautiful Partitions.rs](./2478%20Number%20of%20Beautiful%20Partitions.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-beautiful-partitions/description/

impl Solution {
    pub fn beautiful_partitions(s: String, k: i32, min_length: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2478](https://leetcode.cn/problems/number-of-beautiful-partitions/description/) · [LeetCode #2478](https://leetcode.com/problems/number-of-beautiful-partitions/description/)。
