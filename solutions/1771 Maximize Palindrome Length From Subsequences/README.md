# [1771. 由子序列构造的最长回文串的长度 (Maximize Palindrome Length From Subsequences)](https://leetcode.cn/problems/maximize-palindrome-length-from-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-palindrome-length-from-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/) | 源码：[JavaScript](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.js) · [Go](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.go) · [Rust](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.rs)

## 题目描述

<p>给你两个字符串 <code>word1</code> 和 <code>word2</code> ，请你按下述方法构造一个字符串：</p>

<ul>
	<li>从 <code>word1</code> 中选出某个 <strong>非空</strong> 子序列 <code>subsequence1</code> 。</li>
	<li>从 <code>word2</code> 中选出某个 <strong>非空</strong> 子序列 <code>subsequence2</code> 。</li>
	<li>连接两个子序列 <code>subsequence1 + subsequence2</code> ，得到字符串。</li>
</ul>

<p>返回可按上述方法构造的最长 <strong>回文串</strong> 的 <strong>长度</strong> 。如果无法构造回文串，返回 <code>0</code> 。</p>

<p>字符串 <code>s</code> 的一个 <strong>子序列</strong> 是通过从 <code>s</code> 中删除一些（也可能不删除）字符而不更改其余字符的顺序生成的字符串。</p>

<p><strong>回文串</strong> 是正着读和反着读结果一致的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>word1 = "cacb", word2 = "cbba"
<strong>输出：</strong>5
<strong>解释：</strong>从 word1 中选出 "ab" ，从 word2 中选出 "cba" ，得到回文串 "abcba" 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>word1 = "ab", word2 = "ab"
<strong>输出：</strong>3
<strong>解释：</strong>从 word1 中选出 "ab" ，从 word2 中选出 "a" ，得到回文串 "aba" 。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>word1 = "aa", word2 = "bb"
<strong>输出：</strong>0
<strong>解释：</strong>无法按题面所述方法构造回文串，所以返回 0 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word1.length, word2.length &lt;= 1000</code></li>
	<li><code>word1</code> 和 <code>word2</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从两串各取非空子序列拼接成回文，求最长长度。拼接后即在 $s=\textit{word1}+\textit{word2}$ 上求最长回文子序列，但两端必须分属两串。
>
> $f[i][j]$ 为 $s[i..j]$ 的 LPS。 $s[i]=s[j]$ 时长度为内部加 $2$，且若 $i$ 在第一串、 $j$ 在第二串则更新答案；否则取少一端的较大者。

我们首先将字符串 $\textit{word1}$ 和 $\textit{word2}$ 连接起来，得到字符串 $s$，然后我们可以将问题转化为求字符串 $s$ 的最长回文子序列的长度。只不过这里在算最后的答案时，需要保证回文字符串中，至少有一个字符来自 $\textit{word1}$，另一个字符来自 $\textit{word2}$。

我们定义 $f[i][j]$ 表示字符串 $s$ 中下标范围在 $[i, j]$ 内的子串的最长回文子序列的长度。

如果 $s[i] = s[j]$，那么 $s[i]$ 和 $s[j]$ 一定在最长回文子序列中，此时 $f[i][j] = f[i + 1][j - 1] + 2$，这时候我们还需要判断 $s[i]$ 和 $s[j]$ 是否来自 $\textit{word1}$ 和 $\textit{word2}$，如果是，我们将答案的最大值更新为 $\textit{ans}=\max(\textit{ans}, f[i][j])$。

如果 $s[i] \neq s[j]$，那么 $s[i]$ 和 $s[j]$ 一定不会同时出现在最长回文子序列中，此时 $f[i][j] = \max(f[i + 1][j], f[i][j - 1])$。

最后我们返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Pick a nonempty subsequence from each word and concatenate them into a palindrome. That is LPS on $s=\textit{word1}+\textit{word2}$, with the two ends coming from different words.
>
> $f[i][j]$ is the LPS of $s[i..j]$. Equal ends add $2$ to the inside, and we record the length when $i$ is in the first word and $j$ in the second; unequal ends take the better one-sided state.

First, we concatenate strings $\textit{word1}$ and $\textit{word2}$ to get string $s$. Then we can transform the problem into finding the length of the longest palindromic subsequence in string $s$. However, when calculating the final answer, we need to ensure that at least one character in the palindrome string comes from $\textit{word1}$ and another character comes from $\textit{word2}$.

We define $f[i][j]$ as the length of the longest palindromic subsequence in the substring of string $s$ with index range $[i, j]$.

If $s[i] = s[j]$, then $s[i]$ and $s[j]$ must be in the longest palindromic subsequence, at this time $f[i][j] = f[i + 1][j - 1] + 2$. At this point, we also need to judge whether $s[i]$ and $s[j]$ come from $\textit{word1}$ and $\textit{word2}$. If so, we update the maximum value of the answer to $\textit{ans}=\max(\textit{ans}, f[i][j])$.

If $s[i] \neq s[j]$, then $s[i]$ and $s[j]$ will definitely not appear in the longest palindromic subsequence at the same time, at this time $f[i][j] = \max(f[i + 1][j], f[i][j - 1])$.

Finally, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A["拼接 s = word1 + word2，初始化 f[i][i] = 1"]
    A --> B["区间 DP 枚举左端 i 与右端 j"]
    B --> C{"s[i] == s[j]?"}
    C -->|"是"| D["f[i][j] = f[i+1][j-1] + 2"]
    D --> E{"i 属 word1 且 j 属 word2?"}
    E -->|"是"| F["更新 ans = max(ans, f[i][j])"]
    C -->|"否"| G["f[i][j] = max(f[i+1][j], f[i][j-1])"]
    F --> Z(["枚举结束返回 ans"])
    E -->|"否"| Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1771 Maximize Palindrome Length From Subsequences.js](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function longestPalindrome(word1, word2) {
    const s = word1 + word2;
    const n = s.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < n; ++i){
        f[i][i] = 1;
    }
    let ans = 0;
    for(let i = n - 2; ~i; --i){
        for(let j = i + 1; j < n; ++j){
            if (s[i] === s[j]) {
                f[i][j] = f[i + 1][j - 1] + 2;
                if (i < word1.length && j >= word1.length) {
                    ans = Math.max(ans, f[i][j]);
                }
            } else {
                f[i][j] = Math.max(f[i + 1][j], f[i][j - 1]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1771 Maximize Palindrome Length From Subsequences.go](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/

func longestPalindrome(word1 string, word2 string) (ans int) {
	s := word1 + word2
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
				if i < len(word1) && j >= len(word1) && ans < f[i][j] {
					ans = f[i][j]
				}
			} else {
				f[i][j] = max(f[i+1][j], f[i][j-1])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1771 Maximize Palindrome Length From Subsequences.rs](./1771%20Maximize%20Palindrome%20Length%20From%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/

impl Solution {
    pub fn longest_palindrome(word1: String, word2: String) -> i32 {
        let s: Vec<char> = format!("{}{}", word1, word2).chars().collect();
        let n = s.len();
        let mut f = vec![vec![0; n]; n];
        for i in 0..n {
            f[i][i] = 1;
        }
        let mut ans = 0;
        for i in (0..n - 1).rev() {
            for j in i + 1..n {
                if s[i] == s[j] {
                    f[i][j] = f[i + 1][j - 1] + 2;
                    if i < word1.len() && j >= word1.len() {
                        ans = ans.max(f[i][j]);
                    }
                } else {
                    f[i][j] = f[i + 1][j].max(f[i][j - 1]);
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
- 题目来源：[力扣中文 #1771](https://leetcode.cn/problems/maximize-palindrome-length-from-subsequences/description/) · [LeetCode #1771](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/)。
