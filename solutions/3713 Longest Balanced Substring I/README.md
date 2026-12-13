# [3713. 最长的平衡子串 I (Longest Balanced Substring I)](https://leetcode.cn/problems/longest-balanced-substring-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-balanced-substring-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-balanced-substring-i/description/) | 源码：[JavaScript](./3713%20Longest%20Balanced%20Substring%20I.js) · [Go](./3713%20Longest%20Balanced%20Substring%20I.go) · [Rust](./3713%20Longest%20Balanced%20Substring%20I.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>如果一个&nbsp;<strong>子串&nbsp;</strong>中所有&nbsp;<strong>不同&nbsp;</strong>字符出现的次数都&nbsp;<strong>相同&nbsp;</strong>，则称该子串为&nbsp;<strong>平衡</strong> 子串。</p>

<p>请返回 <code>s</code> 的&nbsp;<strong>最长平衡子串&nbsp;</strong>的&nbsp;<strong>长度&nbsp;</strong>。</p>

<p><strong>子串&nbsp;</strong>是字符串中连续的、<b>非空&nbsp;</b>的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abbac"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串是 <code>"abba"</code>，因为不同字符 <code>'a'</code> 和 <code>'b'</code> 都恰好出现了 2 次。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "zzabccy"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串是 <code>"zabc"</code>，因为不同字符 <code>'z'</code>、<code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 都恰好出现了 1 次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串之一是 <code>"ab"</code>，因为不同字符 <code>'a'</code> 和 <code>'b'</code> 都恰好出现了 1 次。另一个最长的平衡子串是 <code>"ba"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> $n\le 1000$，枚举所有子串可行。平衡意味着每种出现过的字符次数相同，即「最大频次 $\times$ 种类数 $=$ 长度」。固定左端点向右扫描并维护频次与种类数，即可在 $O(n^2)$ 内更新答案。

我们可以在 $[0,..n-1]$ 范围内枚举子串的起始位置 $i$，然后在 $[i,..,n-1]$ 范围内枚举子串的结束位置 $j$，并使用哈希表 $\textit{cnt}$ 记录子串 $s[i..j]$ 中每个字符出现的次数。我们使用变量 $mx$ 记录子串中出现次数最多的字符的出现次数，使用变量 $v$ 记录子串中不同字符的个数。如果在某个位置 $j$，满足 $mx \times v = j - i + 1$，则说明子串 $s[i..j]$ 是一个平衡子串，我们更新答案 $\textit{ans} = \max(\textit{ans}, j - i + 1)$。

时间复杂度 $O(n^2)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> $n\le 1000$ allows enumerating all substrings. Balance means every character that appears has the same count, i.e. $\textit{maxFreq}\times\textit{kinds}=\textit{length}$. Fixing the left end and scanning right while maintaining frequencies and the kind count updates the answer in $O(n^2)$.

We can enumerate the starting position $i$ of substrings in the range $[0,..n-1]$, then enumerate the ending position $j$ of substrings in the range $[i,..,n-1]$, and use a hash table $\textit{cnt}$ to record the frequency of each character in substring $s[i..j]$. We use variable $mx$ to record the maximum frequency of characters in the substring, and use variable $v$ to record the number of distinct characters in the substring. If at some position $j$, we have $mx \times v = j - i + 1$, it means substring $s[i..j]$ is a balanced substring, and we update the answer $\textit{ans} = \max(\textit{ans}, j - i + 1)$.

The time complexity is $O(n^2)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set, which is $|\Sigma| = 26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A{"枚举子串左端点 i?"}
    A -->|"继续"| B["重置 cnt[26], mx=0, v=0，扫描右端点 j"]
    B --> C["cnt[c]++，若首次出现则 v++，更新 mx"]
    C --> D{"mx * v == j - i + 1?"}
    D -->|"是"| E["更新 ans = max(ans, j - i + 1)"]
    E --> B
    D -->|"否"| B
    B -->|"j 越界"| A
    A -->|"结束"| Z(["返回最长平衡长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3713 Longest Balanced Substring I.js](./3713%20Longest%20Balanced%20Substring%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-balanced-substring-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestBalanced(s) {
    const n = s.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const cnt = Array(26).fill(0);
        let [mx, v] = [
            0,
            0
        ];
        for(let j = i; j < n; ++j){
            const c = s[j].charCodeAt(0) - 97;
            if (++cnt[c] === 1) {
                ++v;
            }
            mx = Math.max(mx, cnt[c]);
            if (mx * v === j - i + 1) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3713 Longest Balanced Substring I.go](./3713%20Longest%20Balanced%20Substring%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-balanced-substring-i/description/

func longestBalanced(s string) (ans int) {
	n := len(s)
	for i := 0; i < n; i++ {
		cnt := [26]int{}
		mx, v := 0, 0
		for j := i; j < n; j++ {
			c := s[j] - 'a'
			cnt[c]++
			if cnt[c] == 1 {
				v++
			}
			mx = max(mx, cnt[c])
			if mx*v == j-i+1 {
				ans = max(ans, j-i+1)
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3713 Longest Balanced Substring I.rs](./3713%20Longest%20Balanced%20Substring%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-balanced-substring-i/description/

impl Solution {
    pub fn longest_balanced(s: String) -> i32 {
        let n: i32 = s.len() as i32;
        let bytes = s.as_bytes();
        let mut ans: i32 = 0;

        for i in 0..n {
            let mut cnt: [i32; 26] = [0; 26];
            let mut mx: i32 = 0;
            let mut v: i32 = 0;

            for j in i..n {
                let c: usize = (bytes[j as usize] - b'a') as usize;
                cnt[c] += 1;

                if cnt[c] == 1 {
                    v += 1;
                }

                mx = mx.max(cnt[c]);

                if mx * v == j - i + 1 {
                    ans = ans.max(j - i + 1);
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
- 题目来源：[力扣中文 #3713](https://leetcode.cn/problems/longest-balanced-substring-i/description/) · [LeetCode #3713](https://leetcode.com/problems/longest-balanced-substring-i/description/)。
