# [1910. 删除一个字符串中所有出现的给定子字符串 (Remove All Occurrences of a Substring)](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/) | 源码：[JavaScript](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.js) · [Go](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.go) · [Rust](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>part</code> ，请你对 <code>s</code> 反复执行以下操作直到 <b>所有</b> 子字符串 <code>part</code> 都被删除：</p>

<ul>
	<li>找到 <code>s</code> 中 <strong>最左边</strong> 的子字符串 <code>part</code> ，并将它从 <code>s</code> 中删除。</li>
</ul>

<p>请你返回从 <code>s</code> 中删除所有 <code>part</code> 子字符串以后得到的剩余字符串。</p>

<p>一个 <strong>子字符串</strong> 是一个字符串中连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "daabcbaabcbc", part = "abc"
<b>输出：</b>"dab"
<b>解释：</b>以下操作按顺序执行：
- s = "da<strong>abc</strong>baabcbc" ，删除下标从 2 开始的 "abc" ，得到 s = "dabaabcbc" 。
- s = "daba<strong>abc</strong>bc" ，删除下标从 4 开始的 "abc" ，得到 s = "dababc" 。
- s = "dab<strong>abc</strong>" ，删除下标从 3 开始的 "abc" ，得到 s = "dab" 。
此时 s 中不再含有子字符串 "abc" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "axxxxyyyyb", part = "xy"
<b>输出：</b>"ab"
<b>解释：</b>以下操作按顺序执行：
- s = "axxx<strong>xy</strong>yyyb" ，删除下标从 4 开始的 "xy" ，得到 s = "axxxyyyb" 。
- s = "axx<strong>xy</strong>yyb" ，删除下标从 3 开始的 "xy" ，得到 s = "axxyyb" 。
- s = "ax<strong>xy</strong>yb" ，删除下标从 2 开始的 "xy" ，得到 s = "axyb" 。
- s = "a<strong>xy</strong>b" ，删除下标从 1 开始的 "xy" ，得到 s = "ab" 。
此时 s 中不再含有子字符串 "xy" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>1 &lt;= part.length &lt;= 1000</code></li>
	<li><code>s</code>​​​​​​ 和 <code>part</code> 只包小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力替换

> **思考**
>
> $s$ 与 $\textit{part}$ 长度分别不超过 $10^3$，反复寻找并删除一次出现的代价可接受，不必先构造自动机。
>
> 每次用库函数替换最左侧的 $\textit{part}$，直到不再出现。删除后可能拼出新的 $\textit{part}$，因此必须循环而非只扫一遍。
>
> 总长度每次至少缩短 $|\textit{part}|$，循环次数有上界，实现与题意一致。

我们循环判断 $s$ 中是否存在字符串 $\textit{part}$，是则进行一次替换，继续循环此操作，直至 $s$ 中不存在字符串 $\textit{part}$，返回此时的 $s$ 作为答案字符串。

时间复杂度 $O(n^2 + nm)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和字符串 $\textit{part}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force

> **Thinking**
>
> Both $s$ and $\textit{part}$ are at most $10^3$ long, so repeatedly locating and erasing one occurrence is acceptable.
>
> Each step replaces the leftmost $\textit{part}$. A later concatenation may recreate $\textit{part}$, so the loop continues until none remain.
>
> Every replacement shortens $s$, so the process terminates and matches the required leftmost-first order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与子串 part"]) --> A{"s 中是否包含 part?"}
    A -->|"否"| Z(["返回最终字符串 s"])
    A -->|"是"| B["替换 s 中最左侧出现的 part 为空串"]
    B --> C["删后可能拼出新 part，回到条件重新检测"]
    C --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1910 Remove All Occurrences of a Substring.js](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/
 */

/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
function removeOccurrences(s, part) {
    while(s.includes(part)){
        s = s.replace(part, '');
    }
    return s;
}
```

### Go

> 源码：[1910 Remove All Occurrences of a Substring.go](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/

func removeOccurrences(s string, part string) string {
	for strings.Contains(s, part) {
		s = strings.Replace(s, part, "", 1)
	}
	return s
}
```

### Rust

> 源码：[1910 Remove All Occurrences of a Substring.rs](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/

impl Solution {
    fn compute_kmp_table(s: &[u8]) -> Box<[u16]> {
        let mut result = vec![0; s.len()].into_boxed_slice();
        let mut matched = 0;
        let mut i = 1;

        while let Some(&c) = s.get(i) {
            loop {
                if c == s[matched] {
                    matched += 1;
                    result[i] = matched as _;

                    break;
                } else if let Some(&next_matched) = result.get(matched.wrapping_sub(1)) {
                    matched = usize::from(next_matched);
                } else {
                    break;
                }
            }

            i += 1;
        }

        result
    }

    pub fn remove_occurrences(s: String, part: String) -> String {
        let mut s = s.into_bytes();
        let part = part.as_bytes();
        let kmp_table = Self::compute_kmp_table(part);
        let mut matched = 0;
        let mut match_history = Vec::<u16>::with_capacity(s.len());
        let mut i = 0;

        while let Some(&c) = s.get(i) {
            loop {
                if c == part[matched] {
                    matched += 1;

                    break;
                } else if let Some(&next_matched) = kmp_table.get(matched.wrapping_sub(1)) {
                    matched = usize::from(next_matched);
                } else {
                    break;
                }
            }

            if matched == part.len() {
                match_history.truncate(match_history.len() - (part.len() - 1));
                matched = usize::from(match_history.last().copied().unwrap_or_default());
            } else {
                s[match_history.len()] = c;
                match_history.push(matched as _);
            }

            i += 1;
        }

        s.truncate(match_history.len());

        String::from_utf8(s).ok().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1910](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/) · [LeetCode #1910](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/)。
