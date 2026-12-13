# [516. 最长回文子序列 (Longest Palindromic Subsequence)](https://leetcode.cn/problems/longest-palindromic-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindromic-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindromic-subsequence/description/) | 源码：[JavaScript](./516%20Longest%20Palindromic%20Subsequence.js) · [Go](./516%20Longest%20Palindromic%20Subsequence.go) · [Rust](./516%20Longest%20Palindromic%20Subsequence.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，找出其中最长的回文子序列，并返回该序列的长度。</p>

<p>子序列定义为：不改变剩余字符顺序的情况下，删除某些字符或者不删除任何字符形成的一个序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "bbbab"
<strong>输出：</strong>4
<strong>解释：</strong>一个可能的最长回文子序列为 "bbbb" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "cbbd"
<strong>输出：</strong>2
<strong>解释：</strong>一个可能的最长回文子序列为 "bb" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 1000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 最长回文子序列不是子串，不能只扩中心。枚举所有子序列再判断回文，数量过多。
>
> 设 $f[i][j]$ 为 $s[i..j]$ 的最长回文子序列长度。两端相等则由内段加 $2$，否则取丢掉左端或右端的较优者。按区间长度从短到长（代码中 $i$ 从右向左、 $j$ 向右）填表，保证转移依赖已算出。 $f[0][n-1]$ 即为答案。

我们定义 $f[i][j]$ 表示字符串 $s$ 的第 $i$ 个字符到第 $j$ 个字符之间的最长回文子序列的长度。初始时 $f[i][i] = 1$，其余位置的值均为 $0$。

如果 $s[i] = s[j]$，那么 $f[i][j] = f[i + 1][j - 1] + 2$；否则 $f[i][j] = \max(f[i + 1][j], f[i][j - 1])$。

由于 $f[i][j]$ 的值与 $f[i + 1][j - 1]$, $f[i + 1][j]$, $f[i][j - 1]$ 有关，所以我们应该从大到小枚举 $i$，从小到大枚举 $j$。

答案即为 $f[0][n - 1]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A palindromic subsequence need not be contiguous, so center expansion is not enough, and listing all subsequences is too many.
>
> Let $f[i][j]$ be the LPS length of $s[i..j]$. Equal ends add $2$ to the inner interval; otherwise drop one end. Fill by increasing interval length ($i$ right to left, $j$ to the right) so dependencies are ready. $f[0][n-1]$ is the answer.

We define $f[i][j]$ as the length of the longest palindromic subsequence from the $i$-th character to the $j$-th character in string $s$. Initially, $f[i][i] = 1$, and the values of other positions are all $0$.

If $s[i] = s[j]$, then $f[i][j] = f[i + 1][j - 1] + 2$; otherwise, $f[i][j] = \max(f[i + 1][j], f[i][j - 1])$.

Since the value of $f[i][j]$ is related to $f[i + 1][j - 1]$, $f[i + 1][j]$, and $f[i][j - 1]$, we should enumerate $i$ from large to small, and enumerate $j$ from small to large.

The answer is $f[0][n - 1]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化二维或滚动 DP, 对角线 dp[i][i] = 1"]
    A --> B["外层 i 从 n - 1 倒序到 0, 内层 j 从 i + 1 到 n - 1"]
    B --> C{"s[i] == s[j]?"}
    C -->|"是"| D["状态转移 dp[i][j] = dp[i+1][j-1] + 2"]
    C -->|"否"| E["状态转移 dp[i][j] = max(dp[i+1][j], dp[i][j-1])"]
    D --> Z(["填表结束返回 dp[0][n-1]"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[516 Longest Palindromic Subsequence.js](./516%20Longest%20Palindromic%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-subsequence/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestPalindromeSubseq = function (s) {
  const n = s.length;
  let dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const cur = new Array(n).fill(0);
    cur[i] = 1;
    for (let j = i + 1; j < n; j++) cur[j] = s[i] === s[j] ? dp[j - 1] + 2 : Math.max(dp[j], cur[j - 1]);
    dp = cur;
  }
  return dp[n - 1];
};
```

### Go

> 源码：[516 Longest Palindromic Subsequence.go](./516%20Longest%20Palindromic%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence/description/

func longestPalindromeSubseq(s string) int {
	n := len(s)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		f[i][i] = 1
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				f[i][j] = f[i+1][j-1] + 2
			} else {
				f[i][j] = max(f[i+1][j], f[i][j-1])
			}
		}
	}
	return f[0][n-1]
}
```

### Rust

> 源码：[516 Longest Palindromic Subsequence.rs](./516%20Longest%20Palindromic%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence/description/

use std::{iter, mem};

impl Solution {
    pub fn longest_palindrome_subseq(s: String) -> i32 {
        let s = s.as_bytes();

        let mut cache = iter::repeat_n(0, s.len())
            .chain(iter::repeat_n(1, s.len()))
            .collect::<Box<_>>();

        let (mut cache_1, mut cache_2) = cache.split_at_mut(s.len());

        for length in 2..=s.len() {
            for i in 0..=s.len() - length {
                cache_1[i] = if s[i] == s[i + (length - 1)] {
                    cache_1[i + 1] + 2
                } else {
                    cache_2[i].max(cache_2[i + 1])
                };
            }

            mem::swap(&mut cache_1, &mut cache_2);
        }

        cache_2.first().copied().unwrap_or(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #516](https://leetcode.cn/problems/longest-palindromic-subsequence/description/) · [LeetCode #516](https://leetcode.com/problems/longest-palindromic-subsequence/description/)。
