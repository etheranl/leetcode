# [1784. 检查二进制字符串字段 (Check if Binary String Has at Most One Segment of Ones)](https://leetcode.cn/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/) | 源码：[JavaScript](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.js) · [Go](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.go) · [Rust](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> ，该字符串 <strong>不含前导零</strong> 。</p>

<p>如果 <code>s</code> 包含 <strong>零个或一个由连续的 <code>'1'</code> 组成的字段</strong> ，返回 <code>true</code>​​​ 。否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1001"
<strong>输出：</strong>false
<strong>解释：</strong>由连续若干个&nbsp;<code>'1'</code> 组成的字段数量为 2，返回 false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "110"
<strong>输出：</strong>true</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s[i]</code>​​​​ 为 <code>'0'</code> 或 <code>'1'</code></li>
	<li><code>s[0]</code> 为 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 串以 $1$ 开头且无前导零。多于一段 $1$ 当且仅当中间出现过 $0$ 之后又出现 $1$，即存在子串 $01$。
>
> 判断 $01$ 是否出现即可，不必分段计数。

注意到字符串 $s$ 不含前导零，说明 $s$ 以 '1' 开头。

若字符串 $s$ 存在 "01" 串，那么 $s$ 就是形如 "1...01..." 的字符串，此时 $s$ 出现了至少两个连续的 '1' 片段，不满足题意，返回 $\textit{false}$。

若字符串 $s$ 不存在 "01" 串，那么 $s$ 只能是形如 "1..1000..." 的字符串，此时 $s$ 只有一个连续的 '1' 片段，满足题意，返回 $\textit{true}$。

因此，只需要判断字符串 $s$ 是否存在 "01" 串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> The string starts with $1$ and has no leading zeros. A second run of ones appears iff a $0$ is later followed by a $1$, i.e. the substring $01$ occurs.
>
> Testing for $01$ is enough; we need not count runs.

Since the string $s$ has no leading zeros, $s$ starts with `'1'`.

If the string $s$ contains the substring `"01"`, then $s$ is of the form `"1...01..."`, which means $s$ has at least two separate segments of consecutive `'1'`s, violating the condition — return $\textit{false}$.

If the string $s$ does not contain the substring `"01"`, then $s$ can only be of the form `"1..1000..."`, which means $s$ has exactly one segment of consecutive `'1'`s, satisfying the condition — return $\textit{true}$.

Therefore, we only need to check whether the string $s$ contains the substring `"01"`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无前导零二进制串 s"]) --> A["s 必然以字符 '1' 开头"]
    A --> B["检索 s 中是否包含子串 '01'"]
    B --> C{"存在子串 '01'?"}
    C -->|"是"| D(["出现至少两段连续 1，返回 false"])
    C -->|"否"| Z(["至多一段连续 1，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1784 Check if Binary String Has at Most One Segment of Ones.js](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkOnesSegment = function (s) {
    return !s.includes('01');
};
```

### Go

> 源码：[1784 Check if Binary String Has at Most One Segment of Ones.go](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/

func checkOnesSegment(s string) bool {
	return !strings.Contains(s, "01")
}
```

### Rust

> 源码：[1784 Check if Binary String Has at Most One Segment of Ones.rs](./1784%20Check%20if%20Binary%20String%20Has%20at%20Most%20One%20Segment%20of%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/

impl Solution {
    pub fn check_ones_segment(s: String) -> bool {
        !s.contains("01")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1784](https://leetcode.cn/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/) · [LeetCode #1784](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/)。
