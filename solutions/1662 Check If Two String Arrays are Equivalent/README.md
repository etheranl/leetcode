# [1662. 检查两个字符串数组是否相等 (Check If Two String Arrays are Equivalent)](https://leetcode.cn/problems/check-if-two-string-arrays-are-equivalent/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-two-string-arrays-are-equivalent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/) | 源码：[JavaScript](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.js) · [Go](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.go) · [Rust](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.rs)

## 题目描述

<p>给你两个字符串数组 <code>word1</code> 和 <code>word2</code> 。如果两个数组表示的字符串相同，返回<em> </em><code>true</code><em> </em>；否则，返回 <code>false</code><em> 。</em></p>

<p><strong>数组表示的字符串</strong> 是由数组中的所有元素 <strong>按顺序</strong> 连接形成的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word1 = ["ab", "c"], word2 = ["a", "bc"]
<strong>输出：</strong>true
<strong>解释：</strong>
word1 表示的字符串为 "ab" + "c" -> "abc"
word2 表示的字符串为 "a" + "bc" -> "abc"
两个字符串相同，返回 true</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word1 = ["a", "cb"], word2 = ["ab", "c"]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word1  = ["abc", "d", "defg"], word2 = ["abcddefg"]
<strong>输出：</strong>true
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= word1.length, word2.length <= 10<sup>3</sup></code></li>
	<li><code>1 <= word1[i].length, word2[i].length <= 10<sup>3</sup></code></li>
	<li><code>1 <= sum(word1[i].length), sum(word2[i].length) <= 10<sup>3</sup></code></li>
	<li><code>word1[i]</code> 和 <code>word2[i]</code> 由小写字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符串拼接

> **思考**
>
> 两个数组拼接后是否相等。总长很小，直接 $\texttt{join}$ 再比较即可。

将两个数组中的字符串拼接成两个字符串，然后比较两个字符串是否相等。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 为数组中字符串的总长度。

## Solution Explanation (English)

### Solution 1: String Concatenation

> **Thinking**
>
> We ask whether concatenating the two arrays yields the same string. The total length is tiny, so $\texttt{join}$ and compare.

Concatenate the strings in the two arrays into two strings, then compare whether the two strings are equal.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the total length of the strings in the arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 word1 与 word2"]) --> A["顺序拼接 word1 中所有元素成串 s1"]
    A --> B["顺序拼接 word2 中所有元素成串 s2"]
    B --> C{"s1 与 s2 是否完全相同?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1662 Check If Two String Arrays are Equivalent.js](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/
 */

/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */
function arrayStringsAreEqual(word1, word2) {
    return word1.join('') === word2.join('');
}
```

### Go

> 源码：[1662 Check If Two String Arrays are Equivalent.go](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.go)

```go
// @desc see:https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/

func arrayStringsAreEqual(word1 []string, word2 []string) bool {
	return strings.Join(word1, "") == strings.Join(word2, "")
}
```

### Rust

> 源码：[1662 Check If Two String Arrays are Equivalent.rs](./1662%20Check%20If%20Two%20String%20Arrays%20are%20Equivalent.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/

impl Solution {
    pub fn array_strings_are_equal(word1: Vec<String>, word2: Vec<String>) -> bool {
        word1.join("") == word2.join("")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1662](https://leetcode.cn/problems/check-if-two-string-arrays-are-equivalent/description/) · [LeetCode #1662](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/)。
