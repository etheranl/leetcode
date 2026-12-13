# [520. 检测大写字母 (Detect Capital)](https://leetcode.cn/problems/detect-capital/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/detect-capital/description/) · [LeetCode 英文题面](https://leetcode.com/problems/detect-capital/description/) | 源码：[JavaScript](./520%20Detect%20Capital.js) · [Go](./520%20Detect%20Capital.go) · [Rust](./520%20Detect%20Capital.rs)

## 题目描述

<p>我们定义，在以下情况时，单词的大写用法是正确的：</p>

<ul>
	<li>全部字母都是大写，比如 <code>"USA"</code> 。</li>
	<li>所有字母都不是大写，比如 <code>"leetcode"</code> 。</li>
	<li>只有首字母大写，&nbsp;比如&nbsp;<code>"Google"</code> 。</li>
</ul>

<p>给你一个字符串 <code>word</code> 。如果大写用法正确，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "USA"
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "FlaG"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code> 由小写和大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：统计大写字母的个数

> **思考**
>
> 合法大小写只有三种：全小写、全大写、或仅首字母大写。扫描一遍统计大写个数即可区分。
>
> 大写个数为 $0$ 或等于长度，或恰好为 $1$ 且首字母大写，三者之一即合法。无需多次正则或复制字符串。

我们可以统计字符串中大写字母的个数，然后根据大写字母的个数判断是否符合题目要求。

- 如果大写字母的个数为 0 或者等于字符串的长度，那么返回 `true`。
- 如果大写字母的个数为 1 并且第一个字母是大写字母，那么返回 `true`。
- 否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Count the Number of Uppercase Letters

> **Thinking**
>
> Valid capital use is all-lowercase, all-uppercase, or only the first letter uppercase. One pass that counts uppercase letters distinguishes the three.
>
> The count is $0$, equal to the length, or exactly $1$ with an uppercase first letter. No extra copies or regular expressions are required.

We can count the number of uppercase letters in the string, and then determine whether it meets the requirements of the problem based on the number of uppercase letters.

- If the number of uppercase letters is 0 or equal to the length of the string, then return `true`.
- If the number of uppercase letters is 1 and the first letter is an uppercase letter, then return `true`.
- Otherwise, return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word"]) --> A{"word 是否全为大写?"}
    A -->|"是"| Z(["返回 true"])
    A -->|"否"| B{"除首字母外其余子串 word[1..] 是否全为小写?"}
    B -->|"是"| Z
    B -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[520 Detect Capital.js](./520%20Detect%20Capital.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/detect-capital/description/
 */

/**
 * @param {string} word
 * @return {boolean}
 */
var detectCapitalUse = function (word) {
  return word === word.toUpperCase() || word.slice(1) === word.slice(1).toLowerCase();
};
```

### Go

> 源码：[520 Detect Capital.go](./520%20Detect%20Capital.go)

```go
// @desc see:https://leetcode.com/problems/detect-capital/description/

func detectCapitalUse(word string) bool {
	cnt := 0
	for _, c := range word {
		if unicode.IsUpper(c) {
			cnt++
		}
	}
	return cnt == 0 || cnt == len(word) || (cnt == 1 && unicode.IsUpper(rune(word[0])))
}
```

### Rust

> 源码：[520 Detect Capital.rs](./520%20Detect%20Capital.rs)

```rust
// @desc see:https://leetcode.com/problems/detect-capital/description/

impl Solution {
    pub fn detect_capital_use(word: String) -> bool {
        let mut iter = word.as_bytes().iter();
        if iter.next().unwrap().is_ascii_uppercase() {
            iter.next().is_none_or(|second| {
                if second.is_ascii_uppercase() {
                    iter.all(u8::is_ascii_uppercase)
                } else {
                    iter.all(u8::is_ascii_lowercase)
                }
            })
        } else {
            iter.all(u8::is_ascii_lowercase)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #520](https://leetcode.cn/problems/detect-capital/description/) · [LeetCode #520](https://leetcode.com/problems/detect-capital/description/)。
