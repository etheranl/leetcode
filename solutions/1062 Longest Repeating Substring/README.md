# [1062. 最长重复子串的长度 (Longest Repeating Substring) 🔒](https://leetcode.cn/problems/longest-repeating-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`动态规划`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-repeating-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-repeating-substring/description/) | 源码：[JavaScript](./1062%20Longest%20Repeating%20Substring.js) · [Go](./1062%20Longest%20Repeating%20Substring.go) · [Rust](./1062%20Longest%20Repeating%20Substring.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，找出并返回&nbsp;<strong>最长重复子串</strong> 的长度。如果不存在重复子串，返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd"
<strong>输出：</strong>0
<strong>解释：</strong>没有重复子串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abbaba"
<strong>输出：</strong>2
<strong>解释：</strong>最长的重复子串为 "ab" 和 "ba"，每个出现 2 次。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aabcaabdaab"
<strong>输出：</strong>3
<strong>解释：</strong>最长的重复子串为 "aab"，出现 3 次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li>字符串&nbsp;<code>s</code>&nbsp;仅包含从&nbsp;<code>'a'</code> 到&nbsp;<code>'z'</code>&nbsp;的小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 最长重复子串可用后缀数组或二分哈希， $n\le 2000$ 时 $O(n^2)$ 的 DP 更直接。以不同位置 $i>j$ 结尾的公共后缀长度，在 $s[i]=s[j]$ 时比以 $i-1,j-1$ 结尾的长度多 $1$。
>
> 令 $f[i][j]$ 为该公共后缀长，枚举 $i$ 与 $j<i$，相等则转移并更新全局最大。
>
> 答案即最大的 $f[i][j]$。

我们定义 $f[i][j]$ 表示以 $s[i]$ 和 $s[j]$ 结尾的最长重复子串的长度，初始时 $f[i][j]=0$。

我们在 $[1, n)$ 的区间内枚举 $i$，在 $[0, i)$ 的区间内枚举 $j$，如果 $s[i]=s[j]$，那么有：

$$
f[i][j]=
\begin{cases}
f[i-1][j-1]+1, & j>0 \\
1, & j=0
\end{cases}
$$

我们求出所有 $f[i][j]$ 的最大值即为答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

相似题目：

- [1044. 最长重复子串 🔒](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1044.Longest%20Duplicate%20Substring/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A longest repeated substring can use a suffix array or hashed binary search; $n\le 2000$ also allows an $O(n^2)$ DP. The common suffix ending at distinct $i>j$ grows by one when $s[i]=s[j]$.
>
> $f[i][j]$ is that length. Enumerate $i$ and $j<i$, transfer on equality, and track the global maximum.
>
> The answer is the largest $f[i][j]$.

We define $f[i][j]$ to represent the length of the longest repeating substring ending with $s[i]$ and $s[j]$. Initially, $f[i][j]=0$.

We enumerate $i$ in the range $[1, n)$ and enumerate $j$ in the range $[0, i)$. If $s[i]=s[j]$, then we have:

$$
f[i][j]=
\begin{cases}
f[i-1][j-1]+1, & j>0 \\
1, & j=0
\end{cases}
$$

The answer is the maximum value of all $f[i][j]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

Similar problems:

- [1044. Longest Duplicate Substring 🔒](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1044.Longest%20Duplicate%20Substring/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 DP 表 f[n][n] = 0 与 ans = 0"]
    A --> B["枚举 i = 1..n - 1 与 j = 0..i - 1"]
    B --> C{"s[i] == s[j]?"}
    C -->|"是"| D["f[i][j] = 1 + f[i - 1][j - 1] 并更新 ans"]
    C -->|"否"| E["跳过（保持 f[i][j] = 0）"]
    D --> B
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1062 Longest Repeating Substring.js](./1062%20Longest%20Repeating%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-repeating-substring/description/
 */

function longestRepeatingSubstring(s) {
    const n = s.length;
    const f = Array.from({
        length: n
    }).map(()=>Array(n).fill(0));
    let ans = 0;
    for(let i = 1; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (s[i] === s[j]) {
                f[i][j] = 1 + (f[i - 1][j - 1] || 0);
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1062 Longest Repeating Substring.go](./1062%20Longest%20Repeating%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/longest-repeating-substring/description/

func longestRepeatingSubstring(s string) (ans int) {
	n := len(s)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
	}
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if s[i] == s[j] {
				if j > 0 {
					f[i][j] = f[i-1][j-1]
				}
				f[i][j]++
				ans = max(ans, f[i][j])
			}
		}
	}
	return
}
```

### Rust

> 源码：[1062 Longest Repeating Substring.rs](./1062%20Longest%20Repeating%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-repeating-substring/description/

impl Solution {
    pub fn longest_repeating_substring(s: String) -> i32 {
        let n = s.len();
        let mut f = vec![vec![0; n]; n];
        let mut ans = 0;
        let s = s.as_bytes();

        for i in 1..n {
            for j in 0..i {
                if s[i] == s[j] {
                    f[i][j] = if j > 0 { f[i - 1][j - 1] + 1 } else { 1 };
                    ans = ans.max(f[i][j]);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1062](https://leetcode.cn/problems/longest-repeating-substring/description/) · [LeetCode #1062](https://leetcode.com/problems/longest-repeating-substring/description/)。
