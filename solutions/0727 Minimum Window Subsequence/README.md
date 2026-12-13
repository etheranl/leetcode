# [727. 最小窗口子序列 (Minimum Window Subsequence) 🔒](https://leetcode.cn/problems/minimum-window-subsequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-window-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-window-subsequence/description/) | 源码：[JavaScript](./727%20Minimum%20Window%20Subsequence.js) · [Go](./727%20Minimum%20Window%20Subsequence.go) · [Rust](./727%20Minimum%20Window%20Subsequence.rs)

## 题目描述

<p>给定字符串 <code>s1</code> 和&nbsp;<code>s2</code>，找出 <code>s1</code> 中最短的连续&nbsp;<strong>子串</strong>，使得 <code>s2</code> 是该子串的 <strong>子序列</strong> 。</p>

<p>如果 <code>s1</code> 中没有窗口可以包含 <code>s2</code> 中的所有字符，返回空字符串 <code>""</code>。如果有不止一个最短长度的窗口，返回 <strong>开始位置最靠左</strong> 的那个。</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
s1 = "abcdebdde", s2 = "bde"
<strong>输出：</strong>"bcde"
<strong>解释：</strong>
"bcde" 是答案，因为它在相同长度的字符串 "bdde" 出现之前。
"deb" 不是一个更短的答案，因为在窗口中必须按顺序出现 T 中的元素。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "jmeqksfrsdcmsiwvaovztaqenprpvnbstl", s2 = "u"
<b>输出：</b>""
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= s2.length &lt;= 100</code></li>
	<li><code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;只包含小写英文字母。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 在 $s_1$ 中找最短窗口，使其为 $s_2$ 的超序列。 $s_1$ 长至 $2\times 10^4$、 $s_2$ 长至 $100$，枚举窗口再双指针匹配偏慢，也难以保证最短。
>
> 一旦匹配到 $s_2$ 的末字符，真正决定窗口长度的是「这个匹配从 $s_1$ 的哪一格开始」。把该起点随匹配进度传下去，即可在每个结束位置还原窗口。
>
> $f[i][j]$ 表示 $s_1$ 前 $i$ 个字符匹配 $s_2$ 前 $j$ 个字符时的起点：字符相等则继承 $f[i-1][j-1]$（ $j=1$ 时起点就是 $i$），否则继承 $f[i-1][j]$。扫到 $f[i][n]>0$ 时更新最短区间。

我们定义 $f[i][j]$ 表示字符串 $\textit{s1}$ 的前 $i$ 个字符包含字符串 $\textit{s2}$ 的前 $j$ 个字符时的最短子串的起始位置，如果不存在则为 $0$。

我们可以得到状态转移方程：

$$
f[i][j] = \begin{cases}
i, & j = 1 \text{ and } \textit{s1}[i-1] = \textit{s2}[j] \\
f[i - 1][j - 1], & j > 1 \text{ and } \textit{s1}[i-1] = \textit{s2}[j-1] \\
f[i - 1][j], & \textit{s1}[i-1] \ne \textit{s2}[j-1]
\end{cases}
$$

接下来我们只需要遍历 $\textit{s1}$，如果 $f[i][n] \gt 0$，则更新最短子串的起始位置和长度。最后返回最短子串即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为字符串 $\textit{s1}$ 和 $\textit{s2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Find the shortest window of $s_1$ that contains $s_2$ as a subsequence. $|s_1|\le 2\times 10^4$ and $|s_2|\le 100$ make “try every window” unattractive.
>
> When $s_2$'s last character is matched, the window length is determined by where that match started. Threading the start index through the DP recovers every candidate.
>
> $f[i][j]$ is that start: on a match it inherits $f[i-1][j-1]$ (or $i$ when $j=1$), otherwise $f[i-1][j]$. Whenever $f[i][n]>0$ we update the shortest slice.

We define $f[i][j]$ to represent the starting position of the shortest substring of the first $i$ characters of string $\textit{s1}$ that contains the first $j$ characters of string $\textit{s2}$. If it does not exist, it is $0$.

We can derive the state transition equation:

$$
f[i][j] = \begin{cases}
i, & j = 1 \text{ and } \textit{s1}[i-1] = \textit{s2}[j] \\
f[i - 1][j - 1], & j > 1 \text{ and } \textit{s1}[i-1] = \textit{s2}[j-1] \\
f[i - 1][j], & \textit{s1}[i-1] \ne \textit{s2}[j-1]
\end{cases}
$$

Next, we only need to traverse $\textit{s1}$. If $f[i][n] \gt 0$, update the starting position and length of the shortest substring. Finally, return the shortest substring.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of strings $\textit{s1}$ and $\textit{s2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s1 与 s2"]) --> A["定义 f[i][j] 为匹配 s2 前 j 字符在 s1 的起点"]
    A --> B{"s1[i-1] 等于 s2[j-1]?"}
    B -->|"是"| C["j=1 时起点记 i，否则继承 f[i-1][j-1]"]
    B -->|"否"| D["忽略 s1[i-1]，继承 f[i-1][j]"]
    C --> E["每当匹配完 s2 更新最短窗口 [f[i][n], i]"]
    D --> E
    E --> Z(["返回最短窗口子串或空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[727 Minimum Window Subsequence.js](./727%20Minimum%20Window%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-window-subsequence/description/
 */

function minWindow(s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const f = Array(m + 1).fill(0).map(()=>Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            if (s1[i - 1] === s2[j - 1]) {
                f[i][j] = j === 1 ? i : f[i - 1][j - 1];
            } else {
                f[i][j] = f[i - 1][j];
            }
        }
    }
    let p = 0;
    let k = m + 1;
    for(let i = 1; i <= m; ++i){
        if (s1[i - 1] === s2[n - 1] && f[i][n]) {
            const j = f[i][n] - 1;
            if (i - j < k) {
                k = i - j;
                p = j;
            }
        }
    }
    return k > m ? '' : s1.slice(p, p + k);
}
```

### Go

> 源码：[727 Minimum Window Subsequence.go](./727%20Minimum%20Window%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/minimum-window-subsequence/description/

func minWindow(s1 string, s2 string) string {
	m, n := len(s1), len(s2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s1[i-1] == s2[j-1] {
				if j == 1 {
					f[i][j] = i
				} else {
					f[i][j] = f[i-1][j-1]
				}
			} else {
				f[i][j] = f[i-1][j]
			}
		}
	}
	p, k := 0, m+1
	for i := 1; i <= m; i++ {
		if s1[i-1] == s2[n-1] && f[i][n] > 0 {
			j := f[i][n] - 1
			if i-j < k {
				k = i - j
				p = j
			}
		}
	}
	if k > m {
		return ""
	}
	return s1[p : p+k]
}
```

### Rust

> 源码：[727 Minimum Window Subsequence.rs](./727%20Minimum%20Window%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-window-subsequence/description/

impl Solution {
    pub fn min_window(s: String, t: String) -> String {
        let m = t.len();
        let n = s.len();
        let s: Vec<char> = s.chars().collect();
        let t: Vec<char> = t.chars().collect();
        let mut dp: Vec<Vec<usize>> = vec![vec![0; n + 1]; m + 1];
        for j in 0..=n {
            dp[0][j] = j + 1;
        }
        for i in 1..=m {
            for j in 1..=n {
                if t[i - 1] == s[j - 1] {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = dp[i][j - 1];
                }
            }
        }
        let mut start = 0;
        let mut len = std::usize::MAX;
        for j in 1..=n {
            if dp[m][j] != 0 {
                if j - dp[m][j] + 1 < len {
                    start = dp[m][j] - 1;
                    len = j - dp[m][j] + 1;
                }
            }
        }
        if len == std::usize::MAX {
            "".to_string()
        } else {
            s[start..start + len].iter().collect()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #727](https://leetcode.cn/problems/minimum-window-subsequence/description/) · [LeetCode #727](https://leetcode.com/problems/minimum-window-subsequence/description/)。
