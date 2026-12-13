# [2781. 最长合法子字符串的长度 (Length of the Longest Valid Substring)](https://leetcode.cn/problems/length-of-the-longest-valid-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-the-longest-valid-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-the-longest-valid-substring/description/) | 源码：[JavaScript](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.js) · [Go](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.go) · [Rust](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>word</code>&nbsp;和一个字符串数组&nbsp;<code>forbidden</code>&nbsp;。</p>

<p>如果一个字符串不包含&nbsp;<code>forbidden</code>&nbsp;中的任何字符串，我们称这个字符串是&nbsp;<strong>合法</strong>&nbsp;的。</p>

<p>请你返回字符串 <code>word</code>&nbsp;的一个 <strong>最长合法子字符串</strong>&nbsp;的长度。</p>

<p><strong>子字符串</strong> 指的是一个字符串中一段连续的字符，它可以为空。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>word = "cbaaaabc", forbidden = ["aaa","cb"]
<b>输出：</b>4
<b>解释：</b>总共有 11 个合法子字符串："c", "b", "a", "ba", "aa", "bc", "baa", "aab", "ab", "abc" 和 "aabc"。最长合法子字符串的长度为 4 。
其他子字符串都要么包含 "aaa" ，要么包含 "cb" 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>word = "leetcode", forbidden = ["de","le","e"]
<strong>输出：</strong>4
<b>解释：</b>总共有 11 个合法子字符串："l" ，"t" ，"c" ，"o" ，"d" ，"tc" ，"co" ，"od" ，"tco" ，"cod" 和 "tcod" 。最长合法子字符串的长度为 4 。
所有其他子字符串都至少包含 "de" ，"le" 和 "e" 之一。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 10<sup>5</sup></code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= forbidden.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= forbidden[i].length &lt;= 10</code></li>
	<li><code>forbidden[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 合法子串不含 $\textit{forbidden}$ 中的任一串为子串，求最长长度。禁用串长度不超过 $10$，但 $\textit{word}$ 长达 $10^5$，枚举全部子串不可行。
>
> 右端点 $j$ 向右时，只需检查以 $j$ 结尾、长度不超过 $10$ 且仍落在当前左端右侧的后缀是否落在禁用集合中；一旦命中就把左端收到禁串之后。窗口长度的最大值即为答案。

我们用哈希表 $s$ 记录所有禁止的字符串，然后用双指针 $i$ 和 $j$ 遍历字符串 $\textit{word}$，其中 $i$ 和 $j$ 分别表示当前合法子字符串的左右边界。

接下来，我们枚举子字符串的右端点 $j$，判断此时 $\textit{word}[k..j]$ 是否合法，如果不合法，那么我们更新 $i = k + 1$。接下来更新答案 $\textit{ans} = \max(\textit{ans}, j - i + 1)$。

时间复杂度 $O(n \max(|\textit{forbidden}[i]|^2) + m)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别表示字符串 $\textit{word}$ 和 $\textit{forbidden}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A valid substring contains no forbidden string as a contiguous piece; we want the maximum length. Forbidden strings have length at most $10$, but $\textit{word}$ can be $10^5$, so every substring cannot be tested.
>
> As the right end $j$ advances, only suffixes that end at $j$, have length at most $10$, and still start to the right of the current left end need a set lookup. A hit moves the left end just past that forbidden piece. The longest window is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word 与禁用数组 forbidden"]) --> A["将 forbidden 全部存入哈希集合 s"]
    A --> B["右指针 j 遍历 word，从 j 向前检查至多 10 字符"]
    B --> C{"子串 word[k..j] 命中禁用集合 s?"}
    C -->|"是"| D["将左指针收缩为 i = max(i, k + 1) 并跳出内层"]
    C -->|"否"| E["继续向前缩减 k 直到 max(j - 10, i - 1)"]
    D --> F["用 j - i + 1 更新最大长度 ans"]
    E --> F
    F --> G{"j 是否到达串尾?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回最长合法子串长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2781 Length of the Longest Valid Substring.js](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-the-longest-valid-substring/description/
 */

/**
 * @param {string} word
 * @param {string[]} forbidden
 * @return {number}
 */
function longestValidSubstring(word, forbidden) {
    const s = new Set(forbidden);
    const n = word.length;
    let ans = 0;
    for(let i = 0, j = 0; j < n; ++j){
        for(let k = j; k > Math.max(j - 10, i - 1); --k){
            if (s.has(word.substring(k, j + 1))) {
                i = k + 1;
                break;
            }
        }
        ans = Math.max(ans, j - i + 1);
    }
    return ans;
}
```

### Go

> 源码：[2781 Length of the Longest Valid Substring.go](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/length-of-the-longest-valid-substring/description/

func longestValidSubstring(word string, forbidden []string) (ans int) {
	s := map[string]bool{}
	for _, x := range forbidden {
		s[x] = true
	}
	n := len(word)
	for i, j := 0, 0; j < n; j++ {
		for k := j; k > max(j-10, i-1); k-- {
			if s[word[k:j+1]] {
				i = k + 1
				break
			}
		}
		ans = max(ans, j-i+1)
	}
	return
}
```

### Rust

> 源码：[2781 Length of the Longest Valid Substring.rs](./2781%20Length%20of%20the%20Longest%20Valid%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-the-longest-valid-substring/description/

use std::collections::HashSet;

impl Solution {
    pub fn longest_valid_substring(word: String, forbidden: Vec<String>) -> i32 {
        let set: HashSet<&[u8]> = forbidden.iter().map(|s| s.as_bytes()).collect();
        let bytes = word.as_bytes();
        let n = bytes.len();
        let mut i = 0usize;
        let mut ans = 0usize;
        for j in 0..n {
            let start = i.max(j.saturating_sub(9));
            for k in (start..=j).rev() {
                if set.contains(&bytes[k..=j]) {
                    i = k + 1;
                    break;
                }
            }
            ans = ans.max(j - i + 1);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2781](https://leetcode.cn/problems/length-of-the-longest-valid-substring/description/) · [LeetCode #2781](https://leetcode.com/problems/length-of-the-longest-valid-substring/description/)。
