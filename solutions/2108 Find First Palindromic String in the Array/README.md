# [2108. 找出数组中的第一个回文字符串 (Find First Palindromic String in the Array)](https://leetcode.cn/problems/find-first-palindromic-string-in-the-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-first-palindromic-string-in-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/) | 源码：[JavaScript](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.js) · [Go](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.go) · [Rust](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> ，找出并返回数组中的 <strong>第一个回文字符串</strong> 。如果不存在满足要求的字符串，返回一个 <strong>空字符串</strong><em> </em><code>""</code> 。</p>

<p><strong>回文字符串</strong> 的定义为：如果一个字符串正着读和反着读一样，那么该字符串就是一个 <strong>回文字符串</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>words = ["abc","car","ada","racecar","cool"]
<strong>输出：</strong>"ada"
<strong>解释：</strong>第一个回文字符串是 "ada" 。
注意，"racecar" 也是回文字符串，但它不是第一个。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>words = ["notapalindrome","racecar"]
<strong>输出：</strong>"racecar"
<strong>解释：</strong>第一个也是唯一一个回文字符串是 "racecar" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>words = ["def","ghi"]
<strong>输出：</strong>""
<strong>解释：</strong>不存在回文字符串，所以返回一个空字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 需要返回数组中第一个回文串。单词总长有限，按顺序检查即可，无需预处理。
>
> 判断回文可将串与其反转比较，或用首尾双指针；任一处不等即否。
>
> 我们从左到右遍历 $\textit{words}$，返回第一个满足 $w=w[::-1]$ 的单词，若都不回文则返回空串。

我们遍历数组 $\textit{words}$，对于每个字符串 `w`，判断其是否为回文字符串，如果是，则返回 `w`，否则继续遍历。

判断一个字符串是否为回文字符串，可以使用双指针，分别指向字符串的首尾，向中间移动，判断对应的字符是否相等。如果遍历完整个字符串，都没有发现不相等的字符，则该字符串为回文字符串。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 为数组 $\textit{words}$ 中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We need the first palindrome in the array. The total length of the words is modest, so a left-to-right check is enough.
>
> A word is a palindrome if it equals its reverse, or if two pointers from the ends always match.
>
> We scan $\textit{words}$ and return the first $w$ with $w=w[::-1]$, or an empty string if none exists.

We iterate through the array $\textit{words}$, for each string `w`, we determine if it is a palindrome. If it is, then we return `w`; otherwise, we continue to iterate.

To determine if a string is a palindrome, we can use two pointers, one pointing to the start and the other to the end of the string, moving towards the center, and checking if the corresponding characters are equal. If, after traversing the entire string, no unequal characters are found, then the string is a palindrome.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the sum of the lengths of all strings in the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["从左到右遍历单词 w"]
    A --> B["首尾双指针向中间移动验证字符对称相等"]
    B --> C{"w 是否为回文串?"}
    C -->|"是"| D(["立即返回第一个回文串 w"])
    C -->|"否"| E{"是否还有剩余单词?"}
    E -->|"是"| A
    E -->|"否"| Z(["无回文串, 返回空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2108 Find First Palindromic String in the Array.js](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
function firstPalindrome(words) {
    return words.find((w)=>w === w.split('').reverse().join('')) || '';
}
```

### Go

> 源码：[2108 Find First Palindromic String in the Array.go](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/

func firstPalindrome(words []string) string {
	for _, w := range words {
		ok := true
		for i, j := 0, len(w)-1; i < j && ok; i, j = i+1, j-1 {
			if w[i] != w[j] {
				ok = false
			}
		}
		if ok {
			return w
		}
	}
	return ""
}
```

### Rust

> 源码：[2108 Find First Palindromic String in the Array.rs](./2108%20Find%20First%20Palindromic%20String%20in%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/

impl Solution {
    pub fn first_palindrome(words: Vec<String>) -> String {
        for w in words {
            if w == w.chars().rev().collect::<String>() {
                return w;
            }
        }
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2108](https://leetcode.cn/problems/find-first-palindromic-string-in-the-array/description/) · [LeetCode #2108](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/)。
