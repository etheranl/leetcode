# [521. 最长特殊序列 Ⅰ (Longest Uncommon Subsequence I)](https://leetcode.cn/problems/longest-uncommon-subsequence-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-uncommon-subsequence-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-uncommon-subsequence-i/description/) | 源码：[JavaScript](./521%20Longest%20Uncommon%20Subsequence%20I.js) · [Go](./521%20Longest%20Uncommon%20Subsequence%20I.go) · [Rust](./521%20Longest%20Uncommon%20Subsequence%20I.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>a</code>&nbsp;和&nbsp;<code>b</code>，请返回 <em>这两个字符串中 <strong>最长的特殊序列</strong>&nbsp;</em> 的长度。如果不存在，则返回 <code>-1</code>&nbsp;。</p>

<p><strong>「最长特殊序列」</strong>&nbsp;定义如下：该序列为&nbsp;<strong>某字符串独有的最长<span data-keyword="subsequence-array">子序列</span>（即不能是其他字符串的子序列）</strong>&nbsp;。</p>

<p>字符串&nbsp;<code>s</code>&nbsp;的子序列是在从&nbsp;<code>s</code>&nbsp;中删除任意数量的字符后可以获得的字符串。</p>

<ul>
	<li>例如，<code>"abc"</code> 是 <code>"aebdc"</code> 的子序列，因为删除 <code>"a<em><strong>e</strong></em>b<strong><em>d</em></strong>c"</code> 中斜体加粗的字符可以得到 <code>"abc"</code> 。 <code>"aebdc"</code> 的子序列还包括 <code>"aebdc"</code> 、 <code>"aeb"</code> 和 <code>""</code> (空字符串)。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> a = "aba", b = "cdc"
<strong>输出:</strong> 3
<strong>解释:</strong> 最长特殊序列可为 "aba" (或 "cdc")，两者均为自身的子序列且不是对方的子序列。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = "aaa", b = "bbb"
<strong>输出：</strong>3
<strong>解释:</strong> 最长特殊序列是 "aaa" 和 "bbb" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>a = "aaa", b = "aaa"
<strong>输出：</strong>-1
<strong>解释:</strong> 字符串 a 的每个子序列也是字符串 b 的每个子序列。同样，字符串 b 的每个子序列也是字符串 a 的子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length, b.length &lt;= 100</code></li>
	<li><code>a</code>&nbsp;和&nbsp;<code>b</code>&nbsp;由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 子序列通过删字符得到。两串若完全相同，删完后仍彼此是对方的子序列，不存在「独有」的非空子序列。
>
> 若两串不等，较长者本身不可能是较短者的子序列，其长度就是最长独有子序列。比较长度并判断相等即可，不必枚举子序列。

如果字符串 `a` 和 `b` 相等，那么它们没有特殊序列，返回 `-1`；否则，返回长度较长的字符串的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $a$ 和 $b$ 中较长的字符串的长度。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> A subsequence is formed by deletions. If the two strings are equal, each remains a subsequence of the other, so no uncommon subsequence exists.
>
> If they differ, the longer string cannot be a subsequence of the shorter one, so its length is the answer. Equality and length suffice; there is no need to enumerate subsequences.

If strings `a` and `b` are equal, then they have no special sequences, return `-1`; otherwise, return the length of the longer string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the longer string among $a$ and $b$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 a 与 b"]) --> A["比较两字符串内容是否相同"]
    A --> B{"a == b?"}
    B -->|"是"| C(["彼此互为子序列, 不存在独有序列返回 -1"])
    B -->|"否"| D(["较长串必非较短串子序列, 返回 max(len(a), len(b))"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[521 Longest Uncommon Subsequence I.js](./521%20Longest%20Uncommon%20Subsequence%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-i/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var findLUSlength = function (a, b) {
  return a === b ? -1 : Math.max(a.length, b.length);
};
```

### Go

> 源码：[521 Longest Uncommon Subsequence I.go](./521%20Longest%20Uncommon%20Subsequence%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-i/description/

func findLUSlength(a string, b string) int {
	if a == b {
		return -1
	}
	if len(a) > len(b) {
		return len(a)
	}
	return len(b)
}
```

### Rust

> 源码：[521 Longest Uncommon Subsequence I.rs](./521%20Longest%20Uncommon%20Subsequence%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-i/description/

impl Solution {
    pub fn find_lu_slength(a: String, b: String) -> i32 {
        if a == b {
            return -1;
        }
        a.len().max(b.len()) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #521](https://leetcode.cn/problems/longest-uncommon-subsequence-i/description/) · [LeetCode #521](https://leetcode.com/problems/longest-uncommon-subsequence-i/description/)。
