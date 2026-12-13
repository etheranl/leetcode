# [2825. 循环增长使字符串子序列等于另一个字符串 (Make String a Subsequence Using Cyclic Increments)](https://leetcode.cn/problems/make-string-a-subsequence-using-cyclic-increments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/make-string-a-subsequence-using-cyclic-increments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/) | 源码：[JavaScript](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.js) · [Go](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.go) · [Rust](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>str1</code> 和&nbsp;<code>str2</code>&nbsp;。</p>

<p>一次操作中，你选择&nbsp;<code>str1</code>&nbsp;中的若干下标。对于选中的每一个下标&nbsp;<code>i</code>&nbsp;，你将&nbsp;<code>str1[i]</code>&nbsp;<strong>循环</strong>&nbsp;递增，变成下一个字符。也就是说&nbsp;<code>'a'</code>&nbsp;变成&nbsp;<code>'b'</code>&nbsp;，<code>'b'</code> 变成&nbsp;<code>'c'</code>&nbsp;，以此类推，<code>'z'</code> 变成&nbsp;<code>'a'</code>&nbsp;。</p>

<p>如果执行以上操作 <strong>至多一次</strong>&nbsp;，可以让 <code>str2</code>&nbsp;成为 <code>str1</code>&nbsp;的子序列，请你返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p><b>注意：</b>一个字符串的子序列指的是从原字符串中删除一些（可以一个字符也不删）字符后，剩下字符按照原本先后顺序组成的新字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>str1 = "abc", str2 = "ad"
<b>输出：</b>true
<b>解释：</b>选择 str1 中的下标 2 。
将 str1[2] 循环递增，得到 'd' 。
因此，str1 变成 "abd" 且 str2 现在是一个子序列。所以返回 true 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>str1 = "zc", str2 = "ad"
<b>输出：</b>true
<b>解释：</b>选择 str1 中的下标 0 和 1 。
将 str1[0] 循环递增得到 'a' 。
将 str1[1] 循环递增得到 'd' 。
因此，str1 变成 "ad" 且 str2 现在是一个子序列。所以返回 true 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>str1 = "ab", str2 = "d"
<b>输出：</b>false
<b>解释：</b>这个例子中，没法在执行一次操作的前提下，将 str2 变为 str1 的子序列。
所以返回 false 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= str1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= str2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>str1</code>&nbsp;和&nbsp;<code>str2</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $\textit{str2}$ 须成为 $\textit{str1}$ 的子序列，且每位至多做一次循环加一。从左到右扫描 $\textit{str1}$，若当前字符或其后继等于 $\textit{str2}$ 的待匹配位则推进指针；指针走完即成功。

本题实际上需要我们判断一个字符串 $s$ 是否为另一个字符串 $t$ 的子序列，只不过字符之间可以不完全匹配，如果两个字符相同，或者一个字符是另一个字符的下一个字符，就可以匹配。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{str1}$ 和 $\textit{str2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $\textit{str2}$ must be a subsequence of $\textit{str1}$, allowing each matched character at most one cyclic increment. Scan $\textit{str1}$ and advance in $\textit{str2}$ when the current character or its successor matches the next needed letter.

This problem actually requires us to determine whether a string $s$ is a subsequence of another string $t$. However, the characters do not have to match exactly. If two characters are the same, or one character is the next character of the other, they can match.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the strings $\textit{str1}$ and $\textit{str2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 str1 与 str2"]) --> A["初始化 str2 指针 i = 0"]
    A --> B["遍历 str1 的每个字符 c"]
    B --> C["计算循环后继字符 d (z 变为 a)"]
    C --> D{"i 小于 len(str2) 且 str2[i] 为 c 或 d?"}
    D -->|"是"| E["指针 i 前进 1"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回 i 是否等于 len(str2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2825 Make String a Subsequence Using Cyclic Increments.js](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/
 */

/**
 * @param {string} str1
 * @param {string} str2
 * @return {boolean}
 */
function canMakeSubsequence(str1, str2) {
    let i = 0;
    const n = str2.length;
    for (const c of str1){
        const d = c === 'z' ? 'a' : String.fromCharCode(c.charCodeAt(0) + 1);
        if (i < n && (str2[i] === c || str2[i] === d)) {
            ++i;
        }
    }
    return i === n;
}
```

### Go

> 源码：[2825 Make String a Subsequence Using Cyclic Increments.go](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.go)

```go
// @desc see:https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/

func canMakeSubsequence(str1 string, str2 string) bool {
	i, n := 0, len(str2)
	for _, c := range str1 {
		d := byte('a')
		if c != 'z' {
			d = byte(c + 1)
		}
		if i < n && (str2[i] == byte(c) || str2[i] == d) {
			i++
		}
	}
	return i == n
}
```

### Rust

> 源码：[2825 Make String a Subsequence Using Cyclic Increments.rs](./2825%20Make%20String%20a%20Subsequence%20Using%20Cyclic%20Increments.rs)

```rust
// @desc see:https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/

impl Solution {
    pub fn can_make_subsequence(str1: String, str2: String) -> bool {
        let mut iter = str1.bytes();

        str2.bytes()
            .all(|x| iter.any(|y| matches!(x.wrapping_sub(y), 0 | 1 | 231)))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2825](https://leetcode.cn/problems/make-string-a-subsequence-using-cyclic-increments/description/) · [LeetCode #2825](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/)。
