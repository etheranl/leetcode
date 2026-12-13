# [1624. 两个相同字符之间的最长子字符串 (Largest Substring Between Two Equal Characters)](https://leetcode.cn/problems/largest-substring-between-two-equal-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-substring-between-two-equal-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-substring-between-two-equal-characters/description/) | 源码：[JavaScript](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.js) · [Go](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.go) · [Rust](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，请你返回 <strong>两个相同字符之间的最长子字符串的长度</strong> <em>，</em>计算长度时不含这两个字符。如果不存在这样的子字符串，返回 <code>-1</code> 。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "aa"
<strong>输出：</strong>0
<strong>解释：</strong>最优的子字符串是两个 'a' 之间的空子字符串。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "abca"
<strong>输出：</strong>2
<strong>解释：</strong>最优的子字符串是 "bc" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = "cbzxy"
<strong>输出：</strong>-1
<strong>解释：</strong>s 中不存在出现出现两次的字符，所以返回 -1 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = "cabbac"
<strong>输出：</strong>4
<strong>解释：</strong>最优的子字符串是 "abba" ，其他的非最优解包括 "bb" 和 "" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 300</code></li>
	<li><code>s</code> 只含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：数组

> **思考**
>
> 两个相同字符之间的子串长度，由这个字符第一次出现和某次更靠后出现的位置差决定。字符串虽然不长，但只要记下每个字母第一次出现的下标，扫一遍就能得到最大间距。
>
> 再次遇到某个字符时，用当前位置减去首次下标再减一来更新答案，并且不要覆盖第一次的下标，这样跨度才最大。
>
> 字符串只含小写字母，用长度为 $26$ 的数组记下首次位置即可；如果没有任何字符出现两次，答案保持 $-1$。

由于字符串 $s$ 只含小写英文字母，我们可以用一个长度为 $26$ 的数组 $d$ 记录每个字符第一次出现的位置，初始时数组元素均为 $-1$。

遍历字符串 $s$ 中每个下标为 $i$ 的字符 $c$，令 $j$ 为 $c$ 相对字母 `a` 的偏移。若 $d[j] = -1$，说明这是 $c$ 第一次出现，令 $d[j] = i$；否则用 $i - d[j] - 1$ 更新答案，即 $\textit{ans} = \max(\textit{ans}, i - d[j] - 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串长度， $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Array

> **Thinking**
>
> The length between two equal letters is the gap between that letter's first occurrence and a later one. The string is short, but keeping only the first index of each letter already yields a linear solution.
>
> On seeing a character again, update the answer with $i - d[j] - 1$ and do not overwrite the first index, so the span stays maximal.
>
> Because $s$ contains only lowercase letters, a length-$26$ array is enough; if nothing appears twice, the answer stays $-1$.

Since $s$ contains only lowercase English letters, we can use an array $d$ of length $26$ to store the first index of each character, initially filled with $-1$.

Traverse $s$. For the character $c$ at index $i$, let $j$ be the offset of $c$ from `a`. If $d[j] = -1$, this is the first time we see $c$, so set $d[j] = i$; otherwise update the answer with $i - d[j] - 1$, i.e. $\textit{ans} = \max(\textit{ans}, i - d[j] - 1)$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of $s$ and $C = 26$ is the size of the alphabet.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字母串 s"]) --> A["初始化长 26 数组 d 为 -1, ans = -1"]
    A --> B["遍历下标 i 与字符下标 c"]
    B --> C{"d[c] 等于 -1?"}
    C -->|"是"| D["记录首次出现位置 d[c] = i"]
    C -->|"否"| E["不覆盖 d[c], 更新 ans = max(ans, i - d[c] - 1)"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最长子串长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1624 Largest Substring Between Two Equal Characters.js](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-substring-between-two-equal-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxLengthBetweenEqualCharacters(s) {
    const d = Array(26).fill(-1);
    let ans = -1;
    for(let i = 0; i < s.length; ++i){
        const j = s.charCodeAt(i) - 97;
        if (d[j] === -1) {
            d[j] = i;
        } else {
            ans = Math.max(ans, i - d[j] - 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[1624 Largest Substring Between Two Equal Characters.go](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/largest-substring-between-two-equal-characters/description/

func maxLengthBetweenEqualCharacters(s string) int {
	d := make([]int, 26)
	for i := range d {
		d[i] = -1
	}
	ans := -1
	for i := range s {
		j := int(s[i] - 'a')
		if d[j] == -1 {
			d[j] = i
		} else {
			ans = max(ans, i-d[j]-1)
		}
	}
	return ans
}
```

### Rust

> 源码：[1624 Largest Substring Between Two Equal Characters.rs](./1624%20Largest%20Substring%20Between%20Two%20Equal%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-substring-between-two-equal-characters/description/

impl Solution {
    pub fn max_length_between_equal_characters(s: String) -> i32 {
        let s = s.as_bytes();
        let mut d = [-1; 26];
        let mut ans = -1;
        for i in 0..s.len() {
            let j = (s[i] - b'a') as usize;
            if d[j] == -1 {
                d[j] = i as i32;
            } else {
                ans = ans.max(i as i32 - d[j] - 1);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1624](https://leetcode.cn/problems/largest-substring-between-two-equal-characters/description/) · [LeetCode #1624](https://leetcode.com/problems/largest-substring-between-two-equal-characters/description/)。
