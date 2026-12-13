# [1682. 最长回文子序列 II (Longest Palindromic Subsequence II) 🔒](https://leetcode.cn/problems/longest-palindromic-subsequence-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindromic-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindromic-subsequence-ii/description/) | 源码：[JavaScript](./1682%20Longest%20Palindromic%20Subsequence%20II.js) · [Go](./1682%20Longest%20Palindromic%20Subsequence%20II.go) · [Rust](./1682%20Longest%20Palindromic%20Subsequence%20II.rs)

## 题目描述

<p>字符串&nbsp;<code>s</code>&nbsp;的某个子序列符合下列条件时，称为“<strong>好的回文子序列</strong>”：</p>

<ul>
	<li>它是&nbsp;<code>s</code>&nbsp;的子序列。</li>
	<li>它是回文序列（反转后与原序列相等）。</li>
	<li>长度为<strong>偶数</strong>。</li>
	<li>除中间的两个字符外，其余任意两个连续字符不相等。</li>
</ul>

<p>例如，若&nbsp;<code>s = "abcabcabb"</code>，则&nbsp;<code>"abba"</code>&nbsp;可称为“好的回文子序列”，而&nbsp;<code>"bcb"</code>&nbsp;（长度不是偶数）和&nbsp;<code>"bbbb"</code>&nbsp;（含有相等的连续字符）不能称为“好的回文子序列”。</p>

<p>给定一个字符串&nbsp;<code>s</code>， 返回<em>&nbsp;</em><code>s</code>&nbsp;的<strong>最长“好的回文子序列”</strong>的<strong>长度</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "bbabab"
<strong>输出:</strong> 4
<strong>解释:</strong> s 的最长“好的回文子序列”是 "baab"。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "dcbccacdb"
<strong>输出:</strong> 4
<strong>解释:</strong> s 的最长“好的回文子序列”是 "dccd"。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 250</code></li>
	<li><code>s</code>&nbsp;包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 好的回文子序列长度至少为 $2$，且相邻的「成对字符」不能相同。普通 LPS 只需区间两端，这里还要记住上一对用过的字符。
>
> $\textit{dfs}(i,j,x)$：区间 $[i,j]$、上一对字符为 $x$。两端相等且不等于 $x$ 则配对并更新 $x$，否则收缩一端。记忆化后复杂度 $O(n^2\lvert \Sigma \rvert)$。

我们设计一个函数 $\textit{dfs}(i, j, x)$ 表示字符串 $s$ 中下标范围 $[i, j]$ 内，且以字符 $x$ 结尾的最长“好的回文子序列”的长度。答案为 $\textit{dfs}(0, n - 1, 26)$。

函数 $\textit{dfs}(i, j, x)$ 的计算过程如下：

- 如果 $i \ge j$，则 $\textit{dfs}(i, j, x) = 0$；
- 如果 $s[i] = s[j]$，且 $s[i] \neq x$，那么 $\textit{dfs}(i, j, x) = \textit{dfs}(i + 1, j - 1, s[i]) + 2$；
- 如果 $s[i] \neq s[j]$，那么 $\textit{dfs}(i, j, x) = \max(\textit{dfs}(i + 1, j, x), \textit{dfs}(i, j - 1, x))$。

过程中，我们可以使用记忆化搜索的方式，避免重复计算。

时间复杂度 $O(n^2C)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 为字符集大小。本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A good palindromic subsequence has length at least $2$ and consecutive paired letters must differ. Ordinary LPS only needs the interval ends; here we also remember the last paired character.
>
> $\textit{dfs}(i,j,x)$ covers $[i,j]$ after a pair $x$. Equal ends different from $x$ form a new pair; otherwise shrink one side. Memoization is $O(n^2\lvert \Sigma \rvert)$.

We design a function $\textit{dfs}(i, j, x)$ to represent the length of the longest "good" palindrome subsequence ending with character $x$ in the index range $[i, j]$ of string $s$. The answer is $\textit{dfs}(0, n - 1, 26)$.

The calculation process of the function $\textit{dfs}(i, j, x)$ is as follows:

- If $i \ge j$, then $\textit{dfs}(i, j, x) = 0$;
- If $s[i] = s[j]$ and $s[i] \neq x$, then $\textit{dfs}(i, j, x) = \textit{dfs}(i + 1, j - 1, s[i]) + 2$;
- If $s[i] \neq s[j]$, then $\textit{dfs}(i, j, x) = \max(\textit{dfs}(i + 1, j, x), \textit{dfs}(i, j - 1, x))$.

During the process, we can use memoization search to avoid repeated calculations.

The time complexity is $O(n^2C)$, where $n$ is the length of the string $s$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["定义记忆化函数 dfs(i, j, x)"]
    A --> B{"i ≥ j?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D{"s[i] == s[j] 且 s[i] ≠ x?"}
    D -->|"是"| E["返回 2 + dfs(i + 1, j - 1, s[i])"]
    D -->|"否"| F["返回 max(dfs(i + 1, j, x), dfs(i, j - 1, x))"]
    E --> Z(["汇总记忆化结果并输出"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1682 Longest Palindromic Subsequence II.js](./1682%20Longest%20Palindromic%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestPalindromeSubseq = function(s) {
  const stringLength = s.length;
  const alphabetSize = 26;
  const baseCharCode = 97;

  const memoTable = new Array(alphabetSize + 1);
  for (let i = 0; i <= alphabetSize; i++) {
    const matrix = memoTable[i] = new Array(stringLength);
    for (let j = 0; j < stringLength; j++) {
      matrix[j] = new Array(stringLength);
    }
  }

  return findLongestPalindrome(alphabetSize, 0, stringLength - 1);

  function findLongestPalindrome(previousChar, leftIndex, rightIndex) {
    if (leftIndex >= rightIndex) return 0;

    const cachedResult = memoTable[previousChar][leftIndex][rightIndex];
    if (cachedResult !== undefined) return cachedResult;

    let maxLength = 0;
    const leftChar = s.charCodeAt(leftIndex) - baseCharCode;
    const rightChar = s.charCodeAt(rightIndex) - baseCharCode;

    if (leftChar === rightChar) {
      if (leftChar !== previousChar) {
        maxLength += 2;
      }
      maxLength += findLongestPalindrome(leftChar, leftIndex + 1, rightIndex - 1);
    } else {
      const skipLeftResult = findLongestPalindrome(previousChar, leftIndex + 1, rightIndex);
      const skipRightResult = findLongestPalindrome(previousChar, leftIndex, rightIndex - 1);
      maxLength += Math.max(skipLeftResult, skipRightResult);
    }

    return memoTable[previousChar][leftIndex][rightIndex] = maxLength;
  }
};
```

### Go

> 源码：[1682 Longest Palindromic Subsequence II.go](./1682%20Longest%20Palindromic%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-ii/description/

func longestPalindromeSubseq(s string) int {
	n := len(s)
	f := make([][][]int, n)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, 27)
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	var dfs func(i, j, x int) int
	dfs = func(i, j, x int) int {
		if i >= j {
			return 0
		}
		if f[i][j][x] != -1 {
			return f[i][j][x]
		}
		ans := 0
		if s[i] == s[j] && int(s[i]-'a') != x {
			ans = dfs(i+1, j-1, int(s[i]-'a')) + 2
		} else {
			ans = max(dfs(i+1, j, x), dfs(i, j-1, x))
		}
		f[i][j][x] = ans
		return ans
	}
	return dfs(0, n-1, 26)
}
```

### Rust

> 源码：[1682 Longest Palindromic Subsequence II.rs](./1682%20Longest%20Palindromic%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_palindrome_subseq(s: String) -> i32 {
        let n = s.len();
        let s: Vec<u8> = s.bytes().collect();
        let mut res = 0;
        let mut memo: HashMap<(usize, usize, u8), i32> = HashMap::new();
        for i in 0..26 {
            res = res.max(Self::dp(0, n - 1, i as u8 + b'a', &mut memo, &s));
        }
        res
    }
    fn dp(
        left: usize,
        right: usize,
        c: u8,
        memo: &mut HashMap<(usize, usize, u8), i32>,
        s: &[u8],
    ) -> i32 {
        if left >= right {
            return 0;
        }
        if let Some(&res) = memo.get(&(left, right, c)) {
            res
        } else {
            let mut l = left;
            while l < right && s[l] != c {
                l += 1;
            }
            let mut r = right;
            while r > l && s[r] != c {
                r -= 1;
            }
            let res = if l == r {
                0
            } else {
                let mut res = 0;
                for i in 0..26 {
                    let d = b'a' + i as u8;
                    if d != c {
                        res = res.max(2 + Self::dp(l + 1, r - 1, d, memo, s));
                    }
                }
                res
            };
            memo.insert((left, right, c), res);
            res
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1682](https://leetcode.cn/problems/longest-palindromic-subsequence-ii/description/) · [LeetCode #1682](https://leetcode.com/problems/longest-palindromic-subsequence-ii/description/)。
