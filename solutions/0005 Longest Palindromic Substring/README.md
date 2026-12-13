# [5. 最长回文子串 (Longest Palindromic Substring)](https://leetcode.cn/problems/longest-palindromic-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`、`Manacher 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindromic-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindromic-substring/description/) | 源码：[JavaScript](./5%20Longest%20Palindromic%20Substring.js) · [Go](./5%20Longest%20Palindromic%20Substring.go) · [Rust](./5%20Longest%20Palindromic%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，找到 <code>s</code> 中最长的 <span data-keyword="palindromic-string">回文</span> <span data-keyword="substring-nonempty">子串</span>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "babad"
<strong>输出：</strong>"bab"
<strong>解释：</strong>"aba" 同样是符合题意的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "cbbd"
<strong>输出：</strong>"bb"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 仅由数字和英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 若枚举所有子串 $s[i..j]$ 再逐一判断是否回文，时间复杂度为 $O(n^3)$。 $n \le 10^3$，无法通过。
>
> 每个子串若都从两端重新比较，内层更短的区间会被反复判断。回文具有最优子结构： $s[i..j]$ 为回文，当且仅当两端字符相同且 $s[i+1..j-1]$ 已是回文；长度为 $1$ 的区间显然成立。
>
> 因此可以按区间依赖填表，而不必反复扫描。 $f[i][j]$ 依赖于更短的内层，枚举顺序须保证内层先算完；填表过程中记录当前最长回文的起点与长度即可。

我们定义 $f[i][j]$ 表示字符串 $s[i..j]$ 是否为回文串，初始时 $f[i][j] = \textit{true}$。

接下来，我们定义变量 $k$ 和 $mx$，其中 $k$ 表示最长回文串的起始位置， $mx$ 表示最长回文串的长度。初始时 $k = 0$, $mx = 1$。

考虑 $f[i][j]$，如果 $s[i] = s[j]$，那么 $f[i][j] = f[i + 1][j - 1]$；否则 $f[i][j] = \textit{false}$。如果 $f[i][j] = \textit{true}$ 并且 $mx \lt j - i + 1$，那么我们更新 $k = i$, $mx = j - i + 1$。

由于 $f[i][j]$ 依赖于 $f[i + 1][j - 1]$，因此我们需要保证 $i + 1$ 在 $j - 1$ 之前，因此我们需要从大到小地枚举 $i$，从小到大地枚举 $j$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Checking every $s[i..j]$ from the ends is $O(n^3)$. $n \le 10^3$ is tight and often times out.
>
> The waste is rescanning each substring. A palindrome has optimal substructure: $s[i..j]$ is a palindrome iff the two ends match and the inner $s[i+1..j-1]$ already is one. Single characters are palindromes for free.
>
> So we fill an interval table in dependency order instead of scanning repeatedly. $f[i][j]$ reads a shorter inner cell, so that cell must already be known; while filling, $k$ and $mx$ remember the start and length of the best palindrome so far.

We define $f[i][j]$ to represent whether the string $s[i..j]$ is a palindrome, initially $f[i][j] = \textit{true}$.

Next, we define variables $k$ and $mx$, where $k$ represents the starting position of the longest palindrome, and $mx$ represents the length of the longest palindrome. Initially, $k = 0$, $mx = 1$.

Considering $f[i][j]$, if $s[i] = s[j]$, then $f[i][j] = f[i + 1][j - 1]$; otherwise, $f[i][j] = \textit{false}$. If $f[i][j] = \textit{true}$ and $mx < j - i + 1$, then we update $k = i$, $mx = j - i + 1$.

Since $f[i][j]$ depends on $f[i + 1][j - 1]$, we need to ensure that $i + 1$ is before $j - 1$, so we need to enumerate $i$ from large to small, and enumerate $j$ from small to large.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化状态表 f[i][i] = true"]
    A --> B["按区间长度由短到长枚举子串 [i, j]"]
    B --> C{"s[i] = s[j] 且内层 f[i+1][j-1] 为真?"}
    C -->|"是"| D["置 f[i][j] = true 并更新最长起点与长度"]
    C -->|"否"| E["继续枚举下一子串"]
    D --> B
    E --> B
    B -->|"枚举完成"| Z(["返回最长回文子串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[5 Longest Palindromic Substring.js](./5%20Longest%20Palindromic%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-substring/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  let start = 0, len = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > len) { len = r - l - 1; start = l + 1; }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(start, start + len);
};
```

### Go

> 源码：[5 Longest Palindromic Substring.go](./5%20Longest%20Palindromic%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindromic-substring/description/

func longestPalindrome(s string) string {
	n := len(s)
	f := make([][]bool, n)
	for i := range f {
		f[i] = make([]bool, n)
		for j := range f[i] {
			f[i][j] = true
		}
	}
	k, mx := 0, 1
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			f[i][j] = false
			if s[i] == s[j] {
				f[i][j] = f[i+1][j-1]
				if f[i][j] && mx < j-i+1 {
					mx = j - i + 1
					k = i
				}
			}
		}
	}
	return s[k : k+mx]
}
```

### Rust

> 源码：[5 Longest Palindromic Substring.rs](./5%20Longest%20Palindromic%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindromic-substring/description/

impl Solution {
    pub fn longest_palindrome(s: String) -> String {
        let (n, mut ans) = (s.len(), &s[..1]);
        let mut dp = vec![vec![false; n]; n];
        let data: Vec<char> = s.chars().collect();

        for end in 1..n {
            for start in 0..=end {
                if data[start] == data[end] {
                    dp[start][end] = end - start < 2 || dp[start + 1][end - 1];
                    if dp[start][end] && end - start + 1 > ans.len() {
                        ans = &s[start..=end];
                    }
                }
            }
        }
        ans.to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #5](https://leetcode.cn/problems/longest-palindromic-substring/description/) · [LeetCode #5](https://leetcode.com/problems/longest-palindromic-substring/description/)。
