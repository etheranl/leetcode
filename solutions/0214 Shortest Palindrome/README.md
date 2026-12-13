# [214. 最短回文串 (Shortest Palindrome)](https://leetcode.cn/problems/shortest-palindrome/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`Manacher 算法`、`哈希函数`、`滚动哈希`、`KMP 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-palindrome/description/) | 源码：[JavaScript](./214%20Shortest%20Palindrome.js) · [Go](./214%20Shortest%20Palindrome.go) · [Rust](./214%20Shortest%20Palindrome.rs)

## 题目描述

<p>给定一个字符串 <em><strong>s</strong></em>，你可以通过在字符串前面添加字符将其转换为<span data-keyword="palindrome-string">回文串</span>。找到并返回可以用这种方式转换的最短回文串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aacecaaa"
<strong>输出：</strong>"aaacecaaa"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd"
<strong>输出：</strong>"dcbabcd"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希

> **思考**
>
> 在 $s$ 前面补最少字符使其回文，等价于找出 $s$ 的最长回文前缀，再把剩余后缀反转接到前面。枚举前缀并判回文偏慢。
>
> 滚动维护前缀哈希与其反转哈希，二者相等则更新最长回文前缀长度；最后把未覆盖的后缀反转拼到 $s$ 前。

**字符串哈希**是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。

取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。

一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。

除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。

对于本题，问题等价于**找到字符串 s 的最长回文前缀**。

记 s 的长度为 n，其最长回文前缀的长度为 m，将 s 的后 n-m 个字符反序并添加到 s 的前面即可构成最短回文串。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The fewest characters to prepend so that $s$ becomes a palindrome are the reverse of the suffix after the longest palindromic prefix. Testing every prefix is slow.
>
> We roll a prefix hash and its reverse; equality updates the longest palindromic prefix. The leftover suffix is reversed and prepended.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化正序前缀哈希与逆序后缀哈希"]
    A --> B["从左到右滚动更新两类哈希值"]
    B --> C{"正逆哈希相等?"}
    C -->|"是"| D["更新最长回文前缀右边界 best"]
    C -->|"否"| E["继续扫描下一字符"]
    D --> E
    E --> F["截取 s[best+1..] 反转并拼接到 s 前端"]
    F --> Z(["返回最短回文串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[214 Shortest Palindrome.js](./214%20Shortest%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-palindrome/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var shortestPalindrome = function (s) {
  const reversed = s.split('').reverse().join('');
  const combined = s + '#' + reversed;
  const fail = new Array(combined.length).fill(0);
  for (let i = 1, k = 0; i < combined.length; i++) {
    while (k > 0 && combined[i] !== combined[k]) k = fail[k - 1];
    if (combined[i] === combined[k]) k++;
    fail[i] = k;
  }
  return reversed.slice(0, s.length - fail[combined.length - 1]) + s;
};
```

### Go

> 源码：[214 Shortest Palindrome.go](./214%20Shortest%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/shortest-palindrome/description/

func shortestPalindrome(s string) string {
	n := len(s)
	base, mod := 131, int(1e9)+7
	prefix, suffix, mul := 0, 0, 1
	idx := 0
	for i, c := range s {
		t := int(c-'a') + 1
		prefix = (prefix*base + t) % mod
		suffix = (suffix + t*mul) % mod
		mul = (mul * base) % mod
		if prefix == suffix {
			idx = i + 1
		}
	}
	if idx == n {
		return s
	}
	x := []byte(s[idx:])
	for i, j := 0, len(x)-1; i < j; i, j = i+1, j-1 {
		x[i], x[j] = x[j], x[i]
	}
	return string(x) + s
}
```

### Rust

> 源码：[214 Shortest Palindrome.rs](./214%20Shortest%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-palindrome/description/

impl Solution {
    pub fn shortest_palindrome(s: String) -> String {
        let base = 131;
        let (mut idx, mut prefix, mut suffix, mut mul) = (0, 0, 0, 1);
        for (i, c) in s.chars().enumerate() {
            let t = (c as u64) - ('0' as u64) + 1;
            prefix = prefix * base + t;
            suffix = suffix + t * mul;
            mul *= base;
            if prefix == suffix {
                idx = i + 1;
            }
        }
        if idx == s.len() {
            s
        } else {
            let x: String = (&s[idx..]).chars().rev().collect();
            String::from(x + &s)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #214](https://leetcode.cn/problems/shortest-palindrome/description/) · [LeetCode #214](https://leetcode.com/problems/shortest-palindrome/description/)。
