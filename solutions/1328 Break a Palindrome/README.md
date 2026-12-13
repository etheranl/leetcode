# [1328. 破坏回文串 (Break a Palindrome)](https://leetcode.cn/problems/break-a-palindrome/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/break-a-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/break-a-palindrome/description/) | 源码：[JavaScript](./1328%20Break%20a%20Palindrome.js) · [Go](./1328%20Break%20a%20Palindrome.go) · [Rust](./1328%20Break%20a%20Palindrome.rs)

## 题目描述

<p>给你一个由小写英文字母组成的回文字符串&nbsp;<code>palindrome</code> ，请你将其中&nbsp;<strong>一个</strong> 字符用任意小写英文字母替换，使得结果字符串的 <strong>字典序最小</strong> ，且&nbsp;<strong>不是</strong>&nbsp;回文串。</p>

<p>请你返回结果字符串。如果无法做到，则返回一个 <strong>空串</strong> 。</p>

<p>如果两个字符串长度相同，那么字符串 <code>a</code> 字典序比字符串 <code>b</code> 小可以这样定义：在 <code>a</code> 和 <code>b</code> 出现不同的第一个位置上，字符串 <code>a</code> 中的字符严格小于 <code>b</code> 中的对应字符。例如，<code>"abcc”</code> 字典序比 <code>"abcd"</code> 小，因为不同的第一个位置是在第四个字符，显然 <code>'c'</code> 比 <code>'d'</code> 小。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>palindrome = "abccba"
<strong>输出：</strong>"aaccba"
<strong>解释：</strong>存在多种方法可以使 "abccba" 不是回文，例如 "<em><strong>z</strong></em>bccba", "a<em><strong>a</strong></em>ccba", 和 "ab<em><strong>a</strong></em>cba" 。
在所有方法中，"aaccba" 的字典序最小。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>palindrome = "a"
<strong>输出：</strong>""
<strong>解释：</strong>不存在替换一个字符使 "a" 变成非回文的方法，所以返回空字符串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= palindrome.length &lt;= 1000</code></li>
	<li><code>palindrome</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 改动恰好一个字符，使结果不是回文且字典序最小；长度为 $1$ 时无法做到。在前半段把某个非 `'a'` 改成 `'a'` 既破坏对称，又尽量靠左、尽量变小。若前半全是 `'a'`，只能把最后一个字符改成 `'b'`，否则改完仍是回文。

我们先判断字符串的长度是否为 $1$，若是则直接返回空串。

否则，我们从左到右遍历字符串的前半部分，找到第一个不为 `'a'` 的字符，将其改为 `'a'` 即可。如果不存在这样的字符，那么我们将最后一个字符改为 `'b'` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Change exactly one character so the string is no longer a palindrome and is lexicographically smallest; length $1$ is impossible. Replacing the leftmost non-`'a'` in the first half with `'a'` breaks symmetry as early and as cheaply as possible. If that half is all `'a'`, the last character must become `'b'`, or the string would stay a palindrome.

First, we check if the length of the string is $1$. If it is, we directly return an empty string.

Otherwise, we traverse the first half of the string from left to right, find the first character that is not `'a'`, and change it to `'a'`. If no such character exists, we change the last character to `'b'`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入回文串 palindrome"]) --> A{"长度 n = 1?"}
    A -->|"是"| B(["返回空串"])
    A -->|"否"| C["指针 i 扫描前半段 0..floor(n/2)-1"]
    C --> D{"找到首个非 a 字符 s[i] ≠ a?"}
    D -->|"是"| E["将 s[i] 改为 a"]
    D -->|"否"| F["前半全 a, 将末位 s[n-1] 改为 b"]
    E --> Z(["拼接字符串并返回"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1328 Break a Palindrome.js](./1328%20Break%20a%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/break-a-palindrome/description/
 */

/**
 * @param {string} palindrome
 * @return {string}
 */
function breakPalindrome(palindrome) {
    const n = palindrome.length;
    if (n === 1) {
        return '';
    }
    const s = palindrome.split('');
    let i = 0;
    while(i < n >> 1 && s[i] === 'a'){
        i++;
    }
    if (i == n >> 1) {
        s[n - 1] = 'b';
    } else {
        s[i] = 'a';
    }
    return s.join('');
}
```

### Go

> 源码：[1328 Break a Palindrome.go](./1328%20Break%20a%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/break-a-palindrome/description/

func breakPalindrome(palindrome string) string {
	n := len(palindrome)
	if n == 1 {
		return ""
	}
	i := 0
	s := []byte(palindrome)
	for i < n/2 && s[i] == 'a' {
		i++
	}
	if i == n/2 {
		s[n-1] = 'b'
	} else {
		s[i] = 'a'
	}
	return string(s)
}
```

### Rust

> 源码：[1328 Break a Palindrome.rs](./1328%20Break%20a%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/break-a-palindrome/description/

impl Solution {
    pub fn break_palindrome(palindrome: String) -> String {
        let n = palindrome.len();
        if n == 1 {
            return "".to_string();
        }
        let mut s: Vec<char> = palindrome.chars().collect();
        let mut i = 0;

        while i < n / 2 && s[i] == 'a' {
            i += 1;
        }

        if i == n / 2 {
            s[n - 1] = 'b';
        } else {
            s[i] = 'a';
        }

        s.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1328](https://leetcode.cn/problems/break-a-palindrome/description/) · [LeetCode #1328](https://leetcode.com/problems/break-a-palindrome/description/)。
