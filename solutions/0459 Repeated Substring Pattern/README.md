# [459. 重复的子字符串 (Repeated Substring Pattern)](https://leetcode.cn/problems/repeated-substring-pattern/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`KMP 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/repeated-substring-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/repeated-substring-pattern/description/) | 源码：[JavaScript](./459%20Repeated%20Substring%20Pattern.js) · [Go](./459%20Repeated%20Substring%20Pattern.go) · [Rust](./459%20Repeated%20Substring%20Pattern.rs)

## 题目描述

<p>给定一个非空的字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;，检查是否可以通过由它的一个子串重复多次构成。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "abab"
<strong>输出:</strong> true
<strong>解释:</strong> 可由子串 "ab" 重复两次构成。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "aba"
<strong>输出:</strong> false
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> s = "abcabcabcabc"
<strong>输出:</strong> true
<strong>解释:</strong> 可由子串 "abc" 重复四次构成。 (或子串 "abcabc" 重复两次构成。)
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双倍字符串

> **思考**
>
> 判断 $s$ 是否由某一真前缀重复而成。枚举前缀长度并比较是 $O(n^2)$。
>
> 构造 $s+s$，从下标 $1$ 起查找 $s$：若第一次出现的位置小于 $n$，说明 $s$ 在拼接串内部对齐，即存在周期。
>
> 查找从 $1$ 开始是为了避开开头的平凡匹配；位置等于 $n$ 表示只在正中间对齐，没有更小周期。

若长度为 $n$ 的字符串 $s$ 由 $m$ 个重复子串组成，将 $s$ 拼接在自身上，得到字符串 $ss$，长度为 $2n$，此时若从下标 $1$ 开始查找 $s$，那么查找到的下标一定小于 $s$ 的长度。

若长度为 $n$ 的字符串 $s$ 不由重复子串组成，将 $s$ 拼接在自身上，得到字符串 $ss$，长度为 $2n$，此时若从下标 $1$ 开始查找 $s$，那么查找到的下标一定等于 $s$ 的长度。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We ask whether $s$ is a proper prefix repeated. Trying every prefix length is $O(n^2)$.
>
> Build $s+s$ and search for $s$ starting at index $1$. A hit before $n$ means $s$ lines up inside the concatenation, hence a period exists.
>
> Starting at $1$ skips the trivial match at $0$; a hit at $n$ is only the middle copy, so there is no smaller period.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["构造拼接串 doubled = s + s"]
    A --> B["去掉 doubled 首尾各一个字符得到子串"]
    B --> C{"该子串中是否包含 s?"}
    C -->|"是"| D(["存在重复周期返回 true"])
    C -->|"否"| E(["无重复周期返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[459 Repeated Substring Pattern.js](./459%20Repeated%20Substring%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/repeated-substring-pattern/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function (s) {
  return (s + s).slice(1, -1).includes(s);
};
```

### Go

> 源码：[459 Repeated Substring Pattern.go](./459%20Repeated%20Substring%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/repeated-substring-pattern/description/

func repeatedSubstringPattern(s string) bool {
	return strings.Index(s[1:]+s, s) < len(s)-1
}
```

### Rust

> 源码：[459 Repeated Substring Pattern.rs](./459%20Repeated%20Substring%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/repeated-substring-pattern/description/

impl Solution {
    pub fn repeated_substring_pattern(s: String) -> bool {
        (s.clone() + &s)[1..s.len() * 2 - 1].contains(&s)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #459](https://leetcode.cn/problems/repeated-substring-pattern/description/) · [LeetCode #459](https://leetcode.com/problems/repeated-substring-pattern/description/)。
