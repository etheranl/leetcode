# [2730. 找到最长的半重复子字符串 (Find the Longest Semi-Repetitive Substring)](https://leetcode.cn/problems/find-the-longest-semi-repetitive-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-longest-semi-repetitive-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/) | 源码：[JavaScript](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.js) · [Go](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.go) · [Rust](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;，这个字符串只包含&nbsp;<code>0</code>&nbsp;到&nbsp;<code>9</code>&nbsp;的数字字符。</p>

<p>如果一个字符串&nbsp;<code>t</code>&nbsp;中至多有一对相邻字符是相等的，那么称这个字符串 <code>t</code> 是 <strong>半重复的</strong>&nbsp;。例如，<code>"0010"</code>&nbsp;、<code>"002020"</code>&nbsp;、<code>"0123"</code>&nbsp;、<code>"2002"</code>&nbsp;和 <code>"54944"</code>&nbsp;是半重复字符串，而 <code>"00101022"</code>&nbsp;（相邻的相同数字对是 00 和 22）和 <code>"1101234883"</code>&nbsp;（相邻的相同数字对是 11 和 88）不是半重复字符串。</p>

<p>请你返回 <code>s</code>&nbsp;中最长 <strong>半重复</strong>&nbsp;<span data-keyword="substring-nonempty">子字符串</span> 的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "52233"</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最长的半重复子字符串是 "5223"。整个字符串 "52233" 有两个相邻的相同数字对 22 和 33，但最多只能选取一个。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "5494"</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;是一个半重复字符串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "1111111"</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最长的半重复子字符串是 "11"。子字符串 "111" 有两个相邻的相同数字对，但最多允许选取一个。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>'0' &lt;= s[i] &lt;= '9'</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 半重复串至多有一对相邻相同字符，求最长长度。枚举左右端点再检查相邻对，在 $n\le 10^5$ 时不可行。
>
> 右端点右移时累计相邻相等的次数；次数超过 $1$ 则左端点右移直至合法。窗口内始终最多一对重复，长度的最大值即为答案。

我们用双指针维护一个区间 $s[j..i]$，使得区间内最多只有一个相邻字符相等，初始时 $j = 0$, $i = 1$。初始化答案 $\textit{ans} = 1$。

我们用 $\textit{cnt}$ 记录区间内相邻字符相等的个数，如果 $\textit{cnt} \gt 1$，那么我们就需要移动左指针 $j$，直到 $\textit{cnt} \le 1$。每一次，我们更新答案为 $\textit{ans} = \max(\textit{ans}, i - j + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A semi-repetitive string has at most one pair of equal adjacent characters; we want its maximum length. Checking every pair of endpoints is impossible at $n\le 10^5$.
>
> Move the right end and count equal adjacent pairs. When the count exceeds $1$, advance the left end until the window is legal. The longest such window is the answer.

We use two pointers to maintain a range $s[j..i]$ such that there is at most one pair of adjacent characters that are equal, initially $j = 0$, $i = 1$. Initialize the answer $\textit{ans} = 1$.

We use $\textit{cnt}$ to record the number of pairs of adjacent characters that are equal in the range. If $\textit{cnt} > 1$, then we need to move the left pointer $j$ until $\textit{cnt} \le 1$. Each time, we update the answer as $\textit{ans} = \max(\textit{ans}, i - j + 1)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["初始化左指针 j = 0，相邻重复计数 cnt = 0，ans = 1"]
    A --> B["右指针 i 从 1 向右滑动，若 s[i] == s[i-1] 则 cnt++"]
    B --> C{"窗口内相邻重复 cnt 大于 1?"}
    C -->|"是"| D["右移左指针 j 并扣减对应相邻重复直至 cnt ≤ 1"]
    D --> C
    C -->|"否"| E["更新最大长度 ans = max(ans, i - j + 1)"]
    E --> Z(["遍历完返回最长半重复子串长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2730 Find the Longest Semi-Repetitive Substring.js](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestSemiRepetitiveSubstring(s) {
    const n = s.length;
    let ans = 1;
    for(let i = 1, j = 0, cnt = 0; i < n; ++i){
        cnt += s[i] === s[i - 1] ? 1 : 0;
        for(; cnt > 1; ++j){
            cnt -= s[j] === s[j + 1] ? 1 : 0;
        }
        ans = Math.max(ans, i - j + 1);
    }
    return ans;
}
```

### Go

> 源码：[2730 Find the Longest Semi-Repetitive Substring.go](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/

func longestSemiRepetitiveSubstring(s string) (ans int) {
	ans = 1
	for i, j, cnt := 1, 0, 0; i < len(s); i++ {
		if s[i] == s[i-1] {
			cnt++
		}
		for ; cnt > 1; j++ {
			if s[j] == s[j+1] {
				cnt--
			}
		}
		ans = max(ans, i-j+1)
	}
	return
}
```

### Rust

> 源码：[2730 Find the Longest Semi-Repetitive Substring.rs](./2730%20Find%20the%20Longest%20Semi-Repetitive%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/

impl Solution {
    pub fn longest_semi_repetitive_substring(s: String) -> i32 {
        let mut prev = 0;
        let mut max_length_1 = 0;
        let mut max_length_2 = 0;

        s.bytes().fold(0_u32, |result, c| {
            (max_length_1, max_length_2) = if c == prev {
                (1, max_length_1 + 1)
            } else {
                (max_length_1 + 1, max_length_2 + 1)
            };

            prev = c;

            result.max(max_length_2)
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2730](https://leetcode.cn/problems/find-the-longest-semi-repetitive-substring/description/) · [LeetCode #2730](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/)。
