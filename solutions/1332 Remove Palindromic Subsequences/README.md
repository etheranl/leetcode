# [1332. 删除回文子序列 (Remove Palindromic Subsequences)](https://leetcode.cn/problems/remove-palindromic-subsequences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-palindromic-subsequences/description/) | 源码：[JavaScript](./1332%20Remove%20Palindromic%20Subsequences.js) · [Go](./1332%20Remove%20Palindromic%20Subsequences.go) · [Rust](./1332%20Remove%20Palindromic%20Subsequences.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，它仅由字母&nbsp;<code>'a'</code> 和 <code>'b'</code>&nbsp;组成。每一次删除操作都可以从 <code>s</code> 中删除一个回文 <strong>子序列</strong>。</p>

<p>返回删除给定字符串中所有字符（字符串为空）的最小删除次数。</p>

<p>「子序列」定义：如果一个字符串可以通过删除原字符串某些字符而不改变原字符顺序得到，那么这个字符串就是原字符串的一个子序列。</p>

<p>「回文」定义：如果一个字符串向后和向前读是一致的，那么这个字符串就是一个回文。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ababa"
<strong>输出：</strong>1
<strong>解释：</strong>字符串本身就是回文序列，只需要删除一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abb"
<strong>输出：</strong>2
<strong>解释：</strong>"<strong>a</strong>bb" -&gt; "<strong>bb</strong>" -&gt; "". 
先删除回文子序列 "a"，然后再删除 "bb"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "baabb"
<strong>输出：</strong>2
<strong>解释：</strong>"<strong>baa</strong>b<strong>b</strong>" -&gt; "b" -&gt; "". 
先删除回文子序列 "baab"，然后再删除 "b"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 仅包含字母&nbsp;<code>'a'</code>&nbsp; 和 <code>'b'</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每次删除一个回文子序列，字符只有 `'a'`、`'b'`。任意同字母子序列都是回文，故至多两次（先删完 `'a'` 再删完 `'b'`）。若 $s$ 本身已是回文，一次即可。判断 $s$ 是否等于其反转即可在两者之间抉择。

如果字符串 $s$ 本身是个回文串，那么只需要删除 $1$ 次。

如果字符串 $s$ 不是个回文串，那么先删除所有的 `'a'`，再删除所有的 `'b'`，总共需要删除 $2$ 次。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each deletion removes a palindromic subsequence, and the alphabet is only `'a'` and `'b'`. Any monochromatic subsequence is a palindrome, so two deletions always suffice. If $s$ itself is a palindrome, one deletion is enough. Comparing $s$ with its reverse decides between $1$ and $2$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入仅含 a 和 b 的字符串 s"]) --> A["双指针 i, j 从两端向中间比对"]
    A --> B{"s[i] 与 s[j] 全相等?"}
    B -->|"是"| C(["s 为回文串, 返回 1"])
    B -->|"否"| D(["先删全 a 再删全 b, 返回 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1332 Remove Palindromic Subsequences.js](./1332%20Remove%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function removePalindromeSub(s) {
    for(let i = 0, j = s.length - 1; i < j; ++i, --j){
        if (s[i] !== s[j]) {
            return 2;
        }
    }
    return 1;
}
```

### Go

> 源码：[1332 Remove Palindromic Subsequences.go](./1332%20Remove%20Palindromic%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/remove-palindromic-subsequences/description/

func removePalindromeSub(s string) int {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			return 2
		}
	}
	return 1
}
```

### Rust

> 源码：[1332 Remove Palindromic Subsequences.rs](./1332%20Remove%20Palindromic%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-palindromic-subsequences/description/

impl Solution {
    pub fn remove_palindrome_sub(s: String) -> i32 {
        let mut l = 0;
        let mut r = s.len() - 1;
        let s: Vec<char> = s.chars().collect();
        while l < r {
            if s[l] != s[r] {
                return 2;
            }
            l += 1;
            r -= 1;
        }
        1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1332](https://leetcode.cn/problems/remove-palindromic-subsequences/description/) · [LeetCode #1332](https://leetcode.com/problems/remove-palindromic-subsequences/description/)。
