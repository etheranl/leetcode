# [583. 两个字符串的删除操作 (Delete Operation for Two Strings)](https://leetcode.cn/problems/delete-operation-for-two-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-operation-for-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-operation-for-two-strings/description/) | 源码：[JavaScript](./583%20Delete%20Operation%20for%20Two%20Strings.js) · [Go](./583%20Delete%20Operation%20for%20Two%20Strings.go) · [Rust](./583%20Delete%20Operation%20for%20Two%20Strings.rs)

## 题目描述

<p>给定两个单词&nbsp;<code>word1</code>&nbsp;和<meta charset="UTF-8" />&nbsp;<code>word2</code>&nbsp;，返回使得<meta charset="UTF-8" />&nbsp;<code>word1</code>&nbsp;和&nbsp;<meta charset="UTF-8" />&nbsp;<code>word2</code><em>&nbsp;</em><strong>相同</strong>所需的<strong>最小步数</strong>。</p>

<p><strong>每步&nbsp;</strong>可以删除任意一个字符串中的一个字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> word1 = "sea", word2 = "eat"
<strong>输出:</strong> 2
<strong>解释:</strong> 第一步将 "sea" 变为 "ea" ，第二步将 "eat "变为 "ea"
</pre>

<p><strong>示例 &nbsp;2:</strong></p>

<pre>
<b>输入：</b>word1 = "leetcode", word2 = "etco"
<b>输出：</b>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= word1.length, word2.length &lt;= 500</code></li>
	<li><code>word1</code>&nbsp;和&nbsp;<code>word2</code>&nbsp;只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只能删字符，使两串相等的最少步数，等于两串长度之和减去两倍最长公共子序列。直接求 LCS 或按删除转移均可。
>
> $f[i][j]$ 为让前缀 $\textit{word1}[:i]$ 与 $\textit{word2}[:j]$ 相同的最少删除。字符相等则继承 $f[i-1][j-1]$，否则删一侧并加一。边界是删光另一串的长度。 $f[m][n]$ 即答案。

我们定义 $f[i][j]$ 表示使得字符串 $\textit{word1}$ 的前 $i$ 个字符和字符串 $\textit{word2}$ 的前 $j$ 个字符相同的最小删除步数。那么答案为 $f[m][n]$，其中 $m$ 和 $n$ 分别是字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度。

初始时，如果 $j = 0$，那么 $f[i][0] = i$；如果 $i = 0$，那么 $f[0][j] = j$。

当 $i, j > 0$ 时，如果 $\textit{word1}[i - 1] = \textit{word2}[j - 1]$，那么 $f[i][j] = f[i - 1][j - 1]$；否则 $f[i][j] = \min(f[i - 1][j], f[i][j - 1]) + 1$。

最终返回 $f[m][n]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Only deletions are allowed, so the minimum steps equal $|s|+|t|-2\cdot\textit{LCS}$. We can also write the deletion recurrence directly.
>
> $f[i][j]$ is the fewest deletions to make the two prefixes equal. Matching letters copy $f[i-1][j-1]$; otherwise delete one side and add one. The border is the length of the other prefix. $f[m][n]$ is the answer.

We define $f[i][j]$ as the minimum number of deletions required to make the first $i$ characters of the string $\textit{word1}$ and the first $j$ characters of the string $\textit{word2}$ the same. The answer is $f[m][n]$, where $m$ and $n$ are the lengths of the strings $\textit{word1}$ and $\textit{word2}$, respectively.

Initially, if $j = 0$, then $f[i][0] = i$; if $i = 0$, then $f[0][j] = j$.

When $i, j > 0$, if $\textit{word1}[i - 1] = \textit{word2}[j - 1]$, then $f[i][j] = f[i - 1][j - 1]$; otherwise, $f[i][j] = \min(f[i - 1][j], f[i][j - 1]) + 1$.

Finally, return $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of the strings $\textit{word1}$ and $\textit{word2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word1, word2"]) --> A["定义 f[i][j] 表两前缀相同的最少删除步数"]
    A --> B["双重循环枚举 i = 1..m, j = 1..n"]
    B --> C{"word1[i-1] 等于 word2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1]"]
    C -->|"否"| E["f[i][j] = min(f[i-1][j], f[i][j-1]) + 1"]
    D --> B
    E --> B
    B --> Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[583 Delete Operation for Two Strings.js](./583%20Delete%20Operation%20for%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-operation-for-two-strings/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  const m = word1.length, n = word2.length;
  let prev = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    const cur = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) cur[j] = word1[i - 1] === word2[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    prev = cur;
  }
  return m + n - 2 * prev[n];
};
```

### Go

> 源码：[583 Delete Operation for Two Strings.go](./583%20Delete%20Operation%20for%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/delete-operation-for-two-strings/description/

func minDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
        f[i][0] = i
	}
	for j := 1; j <= n; j++ {
		f[0][j] = j
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			a, b := word1[i-1], word2[j-1]
			if a == b {
				f[i][j] = f[i-1][j-1]
			} else {
				f[i][j] = 1 + min(f[i-1][j], f[i][j-1])
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[583 Delete Operation for Two Strings.rs](./583%20Delete%20Operation%20for%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-operation-for-two-strings/description/

impl Solution {
    pub fn min_distance(word1: String, word2: String) -> i32 {
        let m = word1.len();
        let n = word2.len();
        let s: Vec<char> = word1.chars().collect();
        let t: Vec<char> = word2.chars().collect();
        let mut f = vec![vec![0; n + 1]; m + 1];

        for i in 0..=m {
            f[i][0] = i as i32;
        }
        for j in 0..=n {
            f[0][j] = j as i32;
        }

        for i in 1..=m {
            for j in 1..=n {
                let a = s[i - 1];
                let b = t[j - 1];
                if a == b {
                    f[i][j] = f[i - 1][j - 1];
                } else {
                    f[i][j] = std::cmp::min(f[i - 1][j], f[i][j - 1]) + 1;
                }
            }
        }
        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #583](https://leetcode.cn/problems/delete-operation-for-two-strings/description/) · [LeetCode #583](https://leetcode.com/problems/delete-operation-for-two-strings/description/)。
