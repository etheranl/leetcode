# [2486. 追加字符以获得子序列 (Append Characters to String to Make Subsequence)](https://leetcode.cn/problems/append-characters-to-string-to-make-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/append-characters-to-string-to-make-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/) | 源码：[JavaScript](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.js) · [Go](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.go) · [Rust](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.rs)

## 题目描述

<p>给你两个仅由小写英文字母组成的字符串 <code>s</code> 和 <code>t</code> 。</p>

<p>现在需要通过向 <code>s</code> 末尾追加字符的方式使 <code>t</code> 变成 <code>s</code> 的一个 <strong>子序列</strong> ，返回需要追加的最少字符数。</p>

<p>子序列是一个可以由其他字符串删除部分（或不删除）字符但不改变剩下字符顺序得到的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "coaching", t = "coding"
<strong>输出：</strong>4
<strong>解释：</strong>向 s 末尾追加字符串 "ding" ，s = "coachingding" 。
现在，t 是 s ("<em><strong>co</strong></em>aching<em><strong>ding</strong></em>") 的一个子序列。
可以证明向 s 末尾追加任何 3 个字符都无法使 t 成为 s 的一个子序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcde", t = "a"
<strong>输出：</strong>0
<strong>解释：</strong>t 已经是 s ("<em><strong>a</strong></em>bcde") 的一个子序列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "z", t = "abcde"
<strong>输出：</strong>5
<strong>解释：</strong>向 s 末尾追加字符串 "abcde" ，s = "zabcde" 。
现在，t 是 s ("z<em><strong>abcde</strong></em>") 的一个子序列。 
可以证明向 s 末尾追加任何 4 个字符都无法使 t 成为 s 的一个子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>t</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 只能在 $s$ 末尾追加，使 $t$ 成为子序列，追加量即 $t$ 未能被 $s$ 匹配的后缀长度。 $n \le 10^5$，双指针在 $s$ 上贪心匹配 $t$ 的前缀，返回 $n-j$。

我们定义两个指针 $i$ 和 $j$，分别指向字符串 $s$ 和 $t$ 的首字符。遍历字符串 $s$，如果 $s[i] = t[j]$，则将 $j$ 向后移动一位。最终返回 $n - j$，其中 $n$ 是字符串 $t$ 的长度。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> We may only append to $s$ so that $t$ becomes a subsequence; the extra length is the unmatched suffix of $t$. At $n\le 10^5$, greedily match $t$'s prefix inside $s$ and return $n-j$.

We define two pointers $i$ and $j$, pointing to the first characters of strings $s$ and $t$ respectively. We iterate through string $s$, if $s[i] = t[j]$, then we move $j$ one step forward. Finally, we return $n - j$, where $n$ is the length of string $t$.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of strings $s$ and $t$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["初始化 t 的匹配指针 j = 0"]
    A --> B["遍历 s 中每个字符 c"]
    B --> C{"c 等于 t[j]?"}
    C -->|"是"| D["指针 j 后移一位"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回需追加的后缀长度 t.length - j"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2486 Append Characters to String to Make Subsequence.js](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
function appendCharacters(s, t) {
    let j = 0;
    for (const c of s){
        if (c === t[j]) {
            ++j;
        }
    }
    return t.length - j;
}
```

### Go

> 源码：[2486 Append Characters to String to Make Subsequence.go](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/

func appendCharacters(s string, t string) int {
	n, j := len(t), 0
	for _, c := range s {
		if j < n && byte(c) == t[j] {
			j++
		}
	}
	return n - j
}
```

### Rust

> 源码：[2486 Append Characters to String to Make Subsequence.rs](./2486%20Append%20Characters%20to%20String%20to%20Make%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/

impl Solution {
    pub fn append_characters(s: String, t: String) -> i32 {
        let mut s_iter = s.bytes();
        let mut t_iter = t.bytes();

        while let Some(expected) = t_iter.next() {
            if s_iter.all(|actual| actual != expected) {
                return (t_iter.count() + 1) as _;
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2486](https://leetcode.cn/problems/append-characters-to-string-to-make-subsequence/description/) · [LeetCode #2486](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/)。
