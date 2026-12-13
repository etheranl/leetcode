# [1392. 最长快乐前缀 (Longest Happy Prefix)](https://leetcode.cn/problems/longest-happy-prefix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`哈希函数`、`滚动哈希`、`KMP 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-happy-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-happy-prefix/description/) | 源码：[JavaScript](./1392%20Longest%20Happy%20Prefix.js) · [Go](./1392%20Longest%20Happy%20Prefix.go) · [Rust](./1392%20Longest%20Happy%20Prefix.rs)

## 题目描述

<p><strong>「快乐前缀」</strong>&nbsp;是在原字符串中既是&nbsp;<strong>非空</strong> 前缀也是后缀（不包括原字符串自身）的字符串。</p>

<p>给你一个字符串 <code>s</code>，请你返回它的 <strong>最长快乐前缀</strong>。如果不存在满足题意的前缀，则返回一个空字符串<meta charset="UTF-8" />&nbsp;<code>""</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "level"
<strong>输出：</strong>"l"
<strong>解释：</strong>不包括 s 自己，一共有 4 个前缀（"l", "le", "lev", "leve"）和 4 个后缀（"l", "el", "vel", "evel"）。最长的既是前缀也是后缀的字符串是 "l" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ababab"
<strong>输出：</strong>"abab"
<strong>解释：</strong>"abab" 是最长的既是前缀也是后缀的字符串。题目允许前后缀在原字符串中重叠。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只含有小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希

> **思考**
>
> 最长真前缀且同时为后缀。 $n \le 10^5$ 时从短到长逐一比较是平方级。从最长的真前缀开始，检查 $s[:-i]$ 是否等于 $s[i:]$，第一次相等即为最长快乐前缀；若都不相等则空串。

**字符串哈希**是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。

取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。

一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。

除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。

## Solution Explanation (English)

### Solution 1: String Hashing

> **Thinking**
>
> The longest proper prefix that is also a suffix. Comparing every length from short to long is quadratic for $n \le 10^5$. Starting from the longest proper prefix, $s[:-i] = s[i:]$ yields that prefix as soon as it holds; otherwise the answer is empty.

**String Hashing** is a method to map a string of any length to a non-negative integer, with the probability of collision being almost zero. String hashing is used to calculate the hash value of a string, which allows for quick determination of whether two strings are equal.

We choose a fixed value BASE, and consider the string as a number in BASE radix, assigning a value greater than 0 to represent each character. Generally, the values we assign are much smaller than BASE. For example, for strings composed of lowercase letters, we can assign a=1, b=2, ..., z=26. We choose a fixed value MOD, and calculate the remainder of the BASE radix number divided by MOD, which is used as the hash value of the string.

Generally, we choose BASE=131 or BASE=13331, at which point the probability of hash value collision is extremely low. As long as the hash values of two strings are the same, we consider the two strings to be equal. Usually, MOD is chosen as $2^{64}$. In C++, we can directly use the unsigned long long type to store this hash value. When calculating, we do not handle arithmetic overflow. When overflow occurs, it is equivalent to automatically taking the modulus of $2^{64}$, which can avoid inefficient modulus operations.

Except for extremely specially constructed data, the above hash algorithm is unlikely to produce collisions. In general, the above hash algorithm can appear in the standard answers of the problem. We can also choose some appropriate values of BASE and MOD (such as large prime numbers), and perform several groups of hash operations. Only when the results are all the same do we consider the original strings to be equal, making it even more difficult to construct data that causes this hash to produce errors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["使用滚动哈希预计算前缀哈希（或从最长真前缀检查）"]
    A --> B["长度 i 从 n - 1 向下枚举"]
    B --> C{"前 i 位前缀哈希与后 i 位后缀哈希相等（且串相等）?"}
    C -->|"是"| D(["返回最长快乐前缀 s[0..i)"])
    C -->|"否"| B
    B -->|"枚举至 0"| E(["无快乐前缀, 返回空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1392 Longest Happy Prefix.js](./1392%20Longest%20Happy%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-happy-prefix/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function longestPrefix(s) {
    const n = s.length;
    for(let i = n - 1; i >= 0; i--){
        if (s.slice(0, i) === s.slice(n - i, n)) {
            return s.slice(0, i);
        }
    }
    return '';
}
```

### Go

> 源码：[1392 Longest Happy Prefix.go](./1392%20Longest%20Happy%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/longest-happy-prefix/description/

func longestPrefix(s string) string {
	base := 131
	n := len(s)
	p := make([]int, n+10)
	h := make([]int, n+10)
	p[0] = 1
	for i, c := range s {
		p[i+1] = p[i] * base
		h[i+1] = h[i]*base + int(c)
	}
	for l := n - 1; l > 0; l-- {
		prefix, suffix := h[l], h[n]-h[n-l]*p[l]
		if prefix == suffix {
			return s[:l]
		}
	}
	return ""
}
```

### Rust

> 源码：[1392 Longest Happy Prefix.rs](./1392%20Longest%20Happy%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-happy-prefix/description/

impl Solution {
    pub fn longest_prefix(s: String) -> String {
        let n = s.len();
        for i in (0..n).rev() {
            if s[0..i] == s[n - i..n] {
                return s[0..i].to_string();
            }
        }
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1392](https://leetcode.cn/problems/longest-happy-prefix/description/) · [LeetCode #1392](https://leetcode.com/problems/longest-happy-prefix/description/)。
