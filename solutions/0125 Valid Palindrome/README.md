# [125. 验证回文串 (Valid Palindrome)](https://leetcode.cn/problems/valid-palindrome/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-palindrome/description/) | 源码：[JavaScript](./125%20Valid%20Palindrome.js) · [Go](./125%20Valid%20Palindrome.go) · [Rust](./125%20Valid%20Palindrome.rs)

## 题目描述

<p>如果在将所有大写字符转换为小写字符、并移除所有非字母和非数字字符之后，短语正着读和反着读都一样。则可以认为该短语是一个 <strong>回文串</strong> 。</p>

<p>字母和数字都属于字母数字字符。</p>

<p>给你一个字符串 <code>s</code>，如果它是 <strong>回文串</strong> ，返回 <code>true</code><em> </em>；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> s = "A man, a plan, a canal: Panama"
<strong>输出：</strong>true
<strong>解释：</strong>"amanaplanacanalpanama" 是回文串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "race a car"
<strong>输出：</strong>false
<strong>解释：</strong>"raceacar" 不是回文串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = " "
<strong>输出：</strong>true
<strong>解释：</strong>在移除非字母数字字符之后，s 是一个空字符串 "" 。
由于空字符串正着反着读都一样，所以是回文串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由可打印的 ASCII 字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 判断忽略大小写与非字母数字后的串是否回文。先筛出合法字符再反转比较， $n \le 2\times 10^5$ 时间可以，但要额外 $O(n)$ 空间。
>
> 回文只需对称位置相等。两端指针同时向中间走：遇到非法字符就跳过，合法字符则忽略大小写比较。一次扫描、常数空间即可。

我们用双指针 $i$ 和 $j$ 分别指向字符串 $s$ 的两端，接下来循环以下过程，直至 $i \geq j$：

1. 如果 $s[i]$ 不是字母或数字，指针 $i$ 右移一位，继续下一次循环；
1. 如果 $s[j]$ 不是字母或数字，指针 $j$ 左移一位，继续下一次循环；
1. 如果 $s[i]$ 和 $s[j]$ 的小写形式不相等，返回 `false`；
1. 否则，指针 $i$ 右移一位，指针 $j$ 左移一位，继续下一次循环。

循环结束，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Check whether the string is a palindrome after ignoring case and non-alphanumeric characters. Filtering into a new string and reversing works at $n \le 2\times 10^5$, but uses $O(n)$ extra space.
>
> A palindrome only needs matching pairs. Two pointers walk inward: skip illegal characters, compare legal ones case-insensitively. One pass, constant space.

We use two pointers $i$ and $j$ to point to the two ends of the string $s$, and then loop through the following process until $i \geq j$:

1. If $s[i]$ is not a letter or a number, move the pointer $i$ one step to the right and continue to the next loop.
2. If $s[j]$ is not a letter or a number, move the pointer $j$ one step to the left and continue to the next loop.
3. If the lowercase form of $s[i]$ and $s[j]$ are not equal, return `false`.
4. Otherwise, move the pointer $i$ one step to the right and the pointer $j$ one step to the left, and continue to the next loop.

At the end of the loop, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化首尾双指针 l = 0, r = n - 1"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回 true"])
    B -->|"是"| C{"s[l] 或 s[r] 非字母数字?"}
    C -->|"是"| D["跳过非字母数字移动对应指针"]
    C -->|"否"| E{"忽略大小写后 s[l] 等于 s[r]?"}
    E -->|"是"| F["双指针同时向中间收缩 l++, r--"]
    E -->|"否"| G(["返回 false"])
    D --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[125 Valid Palindrome.js](./125%20Valid%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-palindrome/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
  const isAlnum = (ch) => /[a-z0-9]/i.test(ch);
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (!isAlnum(s[l])) l++;
    else if (!isAlnum(s[r])) r--;
    else if (s[l++].toLowerCase() !== s[r--].toLowerCase()) return false;
  }
  return true;
};
```

### Go

> 源码：[125 Valid Palindrome.go](./125%20Valid%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/valid-palindrome/description/

func isPalindrome(s string) bool {
	i, j := 0, len(s)-1
	for i < j {
		if !isalnum(s[i]) {
			i++
		} else if !isalnum(s[j]) {
			j--
		} else if tolower(s[i]) != tolower(s[j]) {
			return false
		} else {
			i, j = i+1, j-1
		}
	}
	return true
}

func isalnum(ch byte) bool {
	return (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9')
}

func tolower(ch byte) byte {
	if ch >= 'A' && ch <= 'Z' {
		return ch + 32
	}
	return ch
}
```

### Rust

> 源码：[125 Valid Palindrome.rs](./125%20Valid%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-palindrome/description/

impl Solution {
    pub fn is_palindrome(s: String) -> bool {
        let s = s.to_lowercase();
        let s = s.as_bytes();
        let n = s.len();
        let (mut l, mut r) = (0, n - 1);
        while l < r {
            while l < r && !s[l].is_ascii_alphanumeric() {
                l += 1;
            }
            while l < r && !s[r].is_ascii_alphanumeric() {
                r -= 1;
            }
            if s[l] != s[r] {
                return false;
            }
            l += 1;
            if r != 0 {
                r -= 1;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #125](https://leetcode.cn/problems/valid-palindrome/description/) · [LeetCode #125](https://leetcode.com/problems/valid-palindrome/description/)。
