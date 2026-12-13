# [1143. 最长公共子序列 (Longest Common Subsequence)](https://leetcode.cn/problems/longest-common-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-subsequence/description/) | 源码：[JavaScript](./1143%20Longest%20Common%20Subsequence.js) · [Go](./1143%20Longest%20Common%20Subsequence.go) · [Rust](./1143%20Longest%20Common%20Subsequence.rs)

## 题目描述

<p>给定两个字符串 <code>text1</code> 和 <code>text2</code>，返回这两个字符串的最长 <strong>公共子序列</strong> 的长度。如果不存在 <strong>公共子序列</strong> ，返回 <code>0</code> 。</p>

<p>一个字符串的 <strong>子序列</strong><em> </em>是指这样一个新的字符串：它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。</p>

<ul>
	<li>例如，<code>"ace"</code> 是 <code>"abcde"</code> 的子序列，但 <code>"aec"</code> 不是 <code>"abcde"</code> 的子序列。</li>
</ul>

<p>两个字符串的 <strong>公共子序列</strong> 是这两个字符串所共同拥有的子序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>text1 = "abcde", text2 = "ace" 
<strong>输出：</strong>3  
<strong>解释：</strong>最长公共子序列是 "ace" ，它的长度为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>text1 = "abc", text2 = "abc"
<strong>输出：</strong>3
<strong>解释：</strong>最长公共子序列是 "abc" ，它的长度为 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>text1 = "abc", text2 = "def"
<strong>输出：</strong>0
<strong>解释：</strong>两个字符串没有公共子序列，返回 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= text1.length, text2.length <= 1000</code></li>
	<li><code>text1</code> 和 <code>text2</code> 仅由小写英文字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 公共子序列不必连续，枚举所有子序列再匹配代价过高。 $f[i][j]$ 表示两串前缀的 LCS 长度：末字符相同则由 $f[i-1][j-1]$ 加一，否则取少用一侧字符的较大值。按前缀长度递推，每个格子只依赖更短前缀。

我们定义 $f[i][j]$ 表示 $\textit{text1}$ 的前 $i$ 个字符和 $\textit{text2}$ 的前 $j$ 个字符的最长公共子序列的长度。那么答案为 $f[m][n]$，其中 $m$ 和 $n$ 分别为 $\textit{text1}$ 和 $\textit{text2}$ 的长度。

如果 $\textit{text1}$ 的第 $i$ 个字符和 $\textit{text2}$ 的第 $j$ 个字符相同，则 $f[i][j] = f[i - 1][j - 1] + 1$；如果 $\textit{text1}$ 的第 $i$ 个字符和 $\textit{text2}$ 的第 $j$ 个字符不同，则 $f[i][j] = \max(f[i - 1][j], f[i][j - 1])$。即状态转移方程为：

$$
f[i][j] =
\begin{cases}
f[i - 1][j - 1] + 1, & \textit{text1}[i - 1] = \textit{text2}[j - 1] \\
\max(f[i - 1][j], f[i][j - 1]), & \textit{text1}[i - 1] \neq \textit{text2}[j - 1]
\end{cases}
$$

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为 $\textit{text1}$ 和 $\textit{text2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A common subsequence need not be contiguous; enumerating subsequences is too costly. $f[i][j]$ is the LCS of the two prefixes: matching last characters add one to $f[i-1][j-1]$, otherwise take the better of dropping one character. Filling by prefix length uses only shorter prefixes.

We define $f[i][j]$ as the length of the longest common subsequence of the first $i$ characters of $\textit{text1}$ and the first $j$ characters of $\textit{text2}$. Therefore, the answer is $f[m][n]$, where $m$ and $n$ are the lengths of $\textit{text1}$ and $\textit{text2}$, respectively.

If the $i$th character of $\textit{text1}$ and the $j$th character of $\textit{text2}$ are the same, then $f[i][j] = f[i - 1][j - 1] + 1$; if the $i$th character of $\textit{text1}$ and the $j$th character of $\textit{text2}$ are different, then $f[i][j] = \max(f[i - 1][j], f[i][j - 1])$. The state transition equation is:

$$
f[i][j] =
\begin{cases}
f[i - 1][j - 1] + 1, & \text{if } \textit{text1}[i - 1] = \textit{text2}[j - 1] \\
\max(f[i - 1][j], f[i][j - 1]), & \text{if } \textit{text1}[i - 1] \neq \textit{text2}[j - 1]
\end{cases}
$$

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $\textit{text1}$ and $\textit{text2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text1 与 text2"]) --> A["初始化二维 DP 表 f[m+1][n+1] 为 0"]
    A --> B["双重循环枚举前缀长度 i, j"]
    B --> C{"text1[i-1] = text2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1] + 1"]
    C -->|"否"| E["f[i][j] = max(f[i-1][j], f[i][j-1])"]
    D --> F{"遍历完所有状态?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1143 Longest Common Subsequence.js](./1143%20Longest%20Common%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-subsequence/description/
 */

/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var longestCommonSubsequence = function (text1, text2) {
    const m = text1.length;
    const n = text2.length;
    const f = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
            } else {
                f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
            }
        }
    }
    return f[m][n];
};
```

### Go

> 源码：[1143 Longest Common Subsequence.go](./1143%20Longest%20Common%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-subsequence/description/

func longestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				f[i][j] = f[i-1][j-1] + 1
			} else {
				f[i][j] = max(f[i-1][j], f[i][j-1])
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[1143 Longest Common Subsequence.rs](./1143%20Longest%20Common%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-subsequence/description/

impl Solution {
    pub fn longest_common_subsequence(text1: String, text2: String) -> i32 {
        let (m, n) = (text1.len(), text2.len());
        let (text1, text2) = (text1.as_bytes(), text2.as_bytes());
        let mut f = vec![vec![0; n + 1]; m + 1];
        for i in 1..=m {
            for j in 1..=n {
                f[i][j] = if text1[i - 1] == text2[j - 1] {
                    f[i - 1][j - 1] + 1
                } else {
                    f[i - 1][j].max(f[i][j - 1])
                };
            }
        }
        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1143](https://leetcode.cn/problems/longest-common-subsequence/description/) · [LeetCode #1143](https://leetcode.com/problems/longest-common-subsequence/description/)。
