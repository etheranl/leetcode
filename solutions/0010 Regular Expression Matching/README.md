# [10. 正则表达式匹配 (Regular Expression Matching)](https://leetcode.cn/problems/regular-expression-matching/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/regular-expression-matching/description/) · [LeetCode 英文题面](https://leetcode.com/problems/regular-expression-matching/description/) | 源码：[JavaScript](./10%20Regular%20Expression%20Matching.js) · [Go](./10%20Regular%20Expression%20Matching.go) · [Rust](./10%20Regular%20Expression%20Matching.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和一个字符规律&nbsp;<code>p</code>，请你来实现一个支持 <code>'.'</code>&nbsp;和&nbsp;<code>'*'</code>&nbsp;的正则表达式匹配。</p>

<ul>
	<li><code>'.'</code> 匹配任意单个字符</li>
	<li><code>'*'</code> 匹配零个或多个前面的那一个元素</li>
</ul>

<p>返回一个布尔值，表示匹配是否覆盖整个输入字符串（而非部分）。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aa", p = "a"
<strong>输出：</strong>false
<strong>解释：</strong>"a" 无法匹配 "aa" 整个字符串。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>s = "aa", p = "a*"
<strong>输出：</strong>true
<strong>解释：</strong>因为 '*' 代表可以匹配零个或多个前面的那一个元素, 在这里前面的元素就是 'a'。因此，字符串 "aa" 可被视为 'a' 重复了一次。
</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre>
<strong>输入：</strong>s = "ab", p = ".*"
<strong>输出：</strong>true
<strong>解释：</strong>".*" 表示可匹配零个或多个（'*'）任意字符（'.'）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length&nbsp;&lt;= 20</code></li>
	<li><code>1 &lt;= p.length&nbsp;&lt;= 20</code></li>
	<li><code>s</code>&nbsp;只包含从&nbsp;<code>a-z</code>&nbsp;的小写字母。</li>
	<li><code>p</code>&nbsp;只包含从&nbsp;<code>a-z</code>&nbsp;的小写字母，以及字符&nbsp;<code>.</code>&nbsp;和&nbsp;<code>*</code>。</li>
	<li>保证每次出现字符&nbsp;<code>*</code> 时，前面都匹配到有效的字符</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 若对模式中的每个 `*` 枚举它匹配 $0,1,2,\ldots$ 个字符，时间复杂度为指数级。 $s$ 与 $p$ 最长仅为 $20$，但同一对位置会被反复计算，直接枚举难以稳定通过。
>
> `*` 只作用于其前一个元素：要么匹配 $0$ 次，模式下标前进 $2$；要么当前字符与该元素相符（含 `.`），再让同一个 `*` 继续匹配 $s$ 的下一个字符。普通字符则必须与 $s$ 中对应位置一一匹配。
>
> 因此可以将状态定义为： $s$ 从下标 $i$ 起的后缀与 $p$ 从下标 $j$ 起的后缀能否匹配。递归求解时加以记忆化，即可避免同一对 $(i,j)$ 被重复计算。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从 $s$ 的第 $i$ 个字符开始，和 $p$ 的第 $j$ 个字符开始是否匹配。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $j$ 已经到达 $p$ 的末尾，那么如果 $i$ 也到达了 $s$ 的末尾，那么匹配成功，否则匹配失败。
- 如果 $j$ 的下一个字符是 `'*'`，我们可以选择匹配 $0$ 个 $s[i]$ 字符，那么就是 $\textit{dfs}(i, j + 2)$。如果此时 $i \lt m$ 并且 $s[i]$ 和 $p[j]$ 匹配，那么我们可以选择匹配 $1$ 个 $s[i]$ 字符，那么就是 $\textit{dfs}(i + 1, j)$。
- 如果 $j$ 的下一个字符不是 `'*'`，那么如果 $i \lt m$ 并且 $s[i]$ 和 $p[j]$ 匹配，那么就是 $\textit{dfs}(i + 1, j + 1)$。否则匹配失败。

过程中，我们可以使用记忆化搜索，避免重复计算。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是 $s$ 和 $p$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Matching left to right and, at each `*`, trying $0,1,2,\ldots$ repetitions is the natural search. $s$ and $p$ are at most length $20$, so exponential time sometimes passes, but the same pair of positions is recomputed over and over.
>
> A `*` applies only to the preceding token: either match it $0$ times (skip two pattern indices), or the current character fits that token (including `.`) and the same `*` consumes the next character of $s$. A plain character must be consumed one-for-one.
>
> The state is therefore “can suffix $i$ of $s$ match suffix $j$ of $p$”. Search with memoization so exponential branches collapse to $O(mn)$ pairs $(i,j)$.

We design a function $\textit{dfs}(i, j)$, which indicates whether the $i$-th character of $s$ matches the $j$-th character of $p$. The answer is $\textit{dfs}(0, 0)$.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

- If $j$ has reached the end of $p$, then if $i$ has also reached the end of $s$, the match is successful, otherwise, the match fails.
- If the next character of $j$ is `'*'`, we can choose to match $0$ $s[i]$ characters, which is $\textit{dfs}(i, j + 2)$. If $i \lt m$ and $s[i]$ matches $p[j]$, we can choose to match $1$ $s[i]$ character, which is $\textit{dfs}(i + 1, j)$.
- If the next character of $j$ is not `'*'`, then if $i \lt m$ and $s[i]$ matches $p[j]$, it is $\textit{dfs}(i + 1, j + 1)$. Otherwise, the match fails.

During the process, we can use memoization search to avoid repeated calculations.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $s$ and $p$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本 s 与模式 p"]) --> A["初始化 dp[0][0] = true 及 * 空串匹配初值"]
    A --> B["双层遍历 s 下标 i 与 p 下标 j"]
    B --> C{"p[j-1] 为 '*'?"}
    C -->|"是"| D["匹配 0 次取 dp[i][j-2] 或多次取 dp[i-1][j]"]
    C -->|"否"| E["当前字符相等或为 '.' 时转移 dp[i-1][j-1]"]
    D --> B
    E --> B
    B -->|"填表完毕"| Z(["返回 dp[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[10 Regular Expression Matching.js](./10%20Regular%20Expression%20Matching.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/regular-expression-matching/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function (s, p) {
  const m = s.length, n = p.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
  dp[0][0] = true;
  for (let j = 2; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 2];
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === '*') {
        dp[i][j] = dp[i][j - 2] || ((p[j - 2] === '.' || p[j - 2] === s[i - 1]) && dp[i - 1][j]);
      } else {
        dp[i][j] = (p[j - 1] === '.' || p[j - 1] === s[i - 1]) && dp[i - 1][j - 1];
      }
    }
  }
  return dp[m][n];
};
```

### Go

> 源码：[10 Regular Expression Matching.go](./10%20Regular%20Expression%20Matching.go)

```go
// @desc see:https://leetcode.com/problems/regular-expression-matching/description/

func isMatch(s string, p string) bool {
	m, n := len(s), len(p)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	var dfs func(i, j int) bool
	dfs = func(i, j int) bool {
		if j >= n {
			return i == m
		}
		if f[i][j] != 0 {
			return f[i][j] == 1
		}
		res := -1
		if j+1 < n && p[j+1] == '*' {
			if dfs(i, j+2) || (i < m && (s[i] == p[j] || p[j] == '.') && dfs(i+1, j)) {
				res = 1
			}
		} else if i < m && (s[i] == p[j] || p[j] == '.') && dfs(i+1, j+1) {
			res = 1
		}
		f[i][j] = res
		return res == 1
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[10 Regular Expression Matching.rs](./10%20Regular%20Expression%20Matching.rs)

```rust
// @desc see:https://leetcode.com/problems/regular-expression-matching/description/

impl Solution {
    pub fn is_match(s: String, p: String) -> bool {
        let (m, n) = (s.len(), p.len());
        let mut f = vec![vec![0; n + 1]; m + 1];

        fn dfs(
            s: &Vec<char>,
            p: &Vec<char>,
            f: &mut Vec<Vec<i32>>,
            i: usize,
            j: usize,
            m: usize,
            n: usize,
        ) -> bool {
            if j >= n {
                return i == m;
            }
            if f[i][j] != 0 {
                return f[i][j] == 1;
            }
            let mut res = -1;
            if j + 1 < n && p[j + 1] == '*' {
                if dfs(s, p, f, i, j + 2, m, n)
                    || (i < m && (s[i] == p[j] || p[j] == '.') && dfs(s, p, f, i + 1, j, m, n))
                {
                    res = 1;
                }
            } else if i < m && (s[i] == p[j] || p[j] == '.') && dfs(s, p, f, i + 1, j + 1, m, n) {
                res = 1;
            }
            f[i][j] = res;
            res == 1
        }

        dfs(
            &s.chars().collect(),
            &p.chars().collect(),
            &mut f,
            0,
            0,
            m,
            n,
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #10](https://leetcode.cn/problems/regular-expression-matching/description/) · [LeetCode #10](https://leetcode.com/problems/regular-expression-matching/description/)。
