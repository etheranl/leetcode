# [1930. 长度为 3 的不同回文子序列 (Unique Length-3 Palindromic Subsequences)](https://leetcode.cn/problems/unique-length-3-palindromic-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-length-3-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/description/) | 源码：[JavaScript](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.js) · [Go](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.go) · [Rust](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，返回 <code>s</code> 中 <strong>长度为 3 </strong>的<strong>不同回文子序列</strong> 的个数。</p>

<p>即便存在多种方法来构建相同的子序列，但相同的子序列只计数一次。</p>

<p><strong>回文</strong> 是正着读和反着读一样的字符串。</p>

<p><strong>子序列</strong> 是由原字符串删除其中部分字符（也可以不删除）且不改变剩余字符之间相对顺序形成的一个新字符串。</p>

<ul>
	<li>例如，<code>"ace"</code> 是 <code>"<strong><em>a</em></strong>b<strong><em>c</em></strong>d<strong><em>e</em></strong>"</code> 的一个子序列。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aabca"
<strong>输出：</strong>3
<strong>解释：</strong>长度为 3 的 3 个回文子序列分别是：
- "aba" ("<strong><em>a</em></strong>a<strong><em>b</em></strong>c<strong><em>a</em></strong>" 的子序列)
- "aaa" ("<strong><em>aa</em></strong>bc<strong><em>a</em></strong>" 的子序列)
- "aca" ("<strong><em>a</em></strong>ab<strong><em>ca</em></strong>" 的子序列)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "adc"
<strong>输出：</strong>0
<strong>解释：</strong>"adc" 不存在长度为 3 的回文子序列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "bbcbaba"
<strong>输出：</strong>4
<strong>解释：</strong>长度为 3 的 4 个回文子序列分别是：
- "bbb" ("<strong><em>bb</em></strong>c<strong><em>b</em></strong>aba" 的子序列)
- "bcb" ("<strong><em>b</em></strong>b<strong><em>cb</em></strong>aba" 的子序列)
- "bab" ("<strong><em>b</em></strong>bcb<strong><em>ab</em></strong>a" 的子序列)
- "aba" ("bbcb<strong><em>aba</em></strong>" 的子序列)
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 <= s.length <= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：枚举两端字符 + 哈希表

> **思考**
>
> 长度为 $3$ 的回文子序列形如 $\textit{c\_c}$，中间字符任意。 $n\le 10^5$，枚举全部三元组不可行。
>
> 字母仅 $26$ 种，两端字符可枚举。对固定 $c$，取其首次与末次出现之间的不同字符个数，即为以 $c$ 为两端的不同回文个数。
>
> $\texttt{find}/\texttt{rfind}$ 定位两端，中间用集合去重，总时间 $O(n|\Sigma|)$。

由于字符串中只包含小写字母，因此我们可以直接枚举所有的两端字符。对于每一对两端字符 $c$，我们找出它们在字符串中第一次和最后一次出现的位置 $l$ 和 $r$，如果 $r - l > 1$，说明找到了满足条件的回文序列，我们将 $[l+1,..r-1]$ 之间的字符去重后统计个数，即为以 $c$ 为两端字符的回文序列个数，加入答案中。

枚举结束后，即可得到答案。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(|\Sigma|)$ 或 $O(1)$。其中 $n$ 为字符串长度，而 $\Sigma$ 为字符集大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Enumerate Both End Characters + Hash Table

> **Thinking**
>
> A length-$3$ palindromic subsequence has the form $\textit{c\_c}$. Enumerating triples is impossible for $n\le 10^5$.
>
> There are only $26$ letters, so we enumerate the two ends. For a fixed $c$, the number of distinct characters strictly between its first and last occurrence is the number of distinct palindromes with those ends.
>
> $\texttt{find}/\texttt{rfind}$ locate the ends and a set counts the middle, in $O(n|\Sigma|)$ time.

Since the string contains only lowercase letters, we can directly enumerate all pairs of end characters. For each pair of end characters $c$, we find their first and last occurrence positions $l$ and $r$ in the string. If $r - l > 1$, it means we have found a palindromic subsequence that meets the conditions. We then count the number of unique characters between $[l+1,..r-1]$, which gives the number of palindromic subsequences with $c$ as the end characters, and add it to the answer.

After enumerating all pairs, we get the answer.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(|\Sigma|)$ or $O(1)$, where $n$ is the length of the string and $\Sigma$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字母串 s"]) --> A["枚举两端字符 c 从 'a' 到 'z'"]
    A --> B["查找 c 首次出现下标 l 与末次出现下标 r"]
    B --> C{"l ≥ 0 且 r 大于 l + 1?"}
    C -->|"是"| D["用集合或位掩码统计区间 (l, r) 内不同字符数并累加"]
    C -->|"否"| E["跳过当前字母"]
    D --> F{"枚举完 26 个字母?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回不同回文子序列总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1930 Unique Length-3 Palindromic Subsequences.js](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-length-3-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequence = function (s) {
    let ans = 0;
    const a = 'a'.charCodeAt(0);
    for (let ch = 0; ch < 26; ++ch) {
        const c = String.fromCharCode(ch + a);
        const l = s.indexOf(c);
        const r = s.lastIndexOf(c);
        let mask = 0;
        for (let i = l + 1; i < r; ++i) {
            const j = s.charCodeAt(i) - a;
            if (((mask >> j) & 1) ^ 1) {
                mask |= 1 << j;
                ++ans;
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[1930 Unique Length-3 Palindromic Subsequences.go](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/unique-length-3-palindromic-subsequences/description/

func countPalindromicSubsequence(s string) (ans int) {
	for c := 'a'; c <= 'z'; c++ {
		l, r := strings.Index(s, string(c)), strings.LastIndex(s, string(c))
		mask := 0
		for i := l + 1; i < r; i++ {
			j := int(s[i] - 'a')
			if mask>>j&1 == 0 {
				mask |= 1 << j
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[1930 Unique Length-3 Palindromic Subsequences.rs](./1930%20Unique%20Length-3%20Palindromic%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-length-3-palindromic-subsequences/description/

impl Solution {
    pub fn count_palindromic_subsequence(s: String) -> i32 {
        let s_bytes = s.as_bytes();
        let mut ans = 0;
        for c in b'a'..=b'z' {
            if let (Some(l), Some(r)) = (
                s_bytes.iter().position(|&ch| ch == c),
                s_bytes.iter().rposition(|&ch| ch == c),
            ) {
                let mut mask = 0u32;
                for i in (l + 1)..r {
                    let j = (s_bytes[i] - b'a') as u32;
                    if (mask >> j & 1) == 0 {
                        mask |= 1 << j;
                        ans += 1;
                    }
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
- 题目来源：[力扣中文 #1930](https://leetcode.cn/problems/unique-length-3-palindromic-subsequences/description/) · [LeetCode #1930](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/description/)。
