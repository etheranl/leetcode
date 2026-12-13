# [3856. 移除尾部元音字母 (Trim Trailing Vowels)](https://leetcode.cn/problems/trim-trailing-vowels/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/trim-trailing-vowels/description/) · [LeetCode 英文题面](https://leetcode.com/problems/trim-trailing-vowels/description/) | 源码：[JavaScript](./3856%20Trim%20Trailing%20Vowels.js) · [Go](./3856%20Trim%20Trailing%20Vowels.go) · [Rust](./3856%20Trim%20Trailing%20Vowels.rs)

## 题目描述

<p>给定一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>返回移除字符串 <code>s</code> 尾部<strong>&nbsp;所有</strong><strong>元音字母</strong>&nbsp;后得到的字符串。</p>

<p>元音字母包括字符 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "idea"</span></p>

<p><strong>输出：</strong> <span class="example-io">"id"</span></p>

<p><strong>解释：</strong></p>

<p>移除 <code>"id<u><strong>ea</strong></u>"</code> 后，得到字符串 <code>"id"</code>。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "day"</span></p>

<p><strong>输出：</strong> <span class="example-io">"day"</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>"day"</code>&nbsp;尾部没有元音字母。</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aeiou"</span></p>

<p><strong>输出：</strong> <span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<p>移除 <code>"<u><strong>aeiou</strong></u>"</code> 后，得到字符串 <code>""</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 去掉尾部全部元音。 $|s| \le 100$，从右扫描即可，不必正则或多次切片。
>
> 答案是某个前缀，右端为最后一个非元音；若全是元音则为空串。
>
> 自右向左跳过 $\texttt{aeiou}$，返回 $s[:i+1]$。
>
> 单指针，常数空间。

我们从字符串的末尾开始逆序遍历，直到遇到第一个非元音字母为止。然后返回从字符串开头到该位置的子字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> Remove every trailing vowel. $|s| \le 100$, so a right-to-left scan is enough.
>
> The answer is a prefix ending at the last non-vowel, or empty if every letter is a vowel.
>
> Skip $\texttt{aeiou}$ from the right and return $s[:i+1]$.
>
> One pointer and constant extra space.

We traverse the string from the end in reverse order until we encounter the first non-vowel character. Then we return the substring from the beginning of the string up to that position.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化指针 i = s.length - 1"]
    A --> B{"i ≥ 0 且 s[i] 属于元音 aeiou?"}
    B -->|"是"| C["指针左移: i 减 1"]
    C --> B
    B -->|"否"| Z(["截取并返回前缀 s[0..i]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3856 Trim Trailing Vowels.js](./3856%20Trim%20Trailing%20Vowels.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/trim-trailing-vowels/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function trimTrailingVowels(s) {
    let i = s.length - 1;
    while(i >= 0 && 'aeiou'.indexOf(s[i]) !== -1){
        i--;
    }
    return s.slice(0, i + 1);
}
```

### Go

> 源码：[3856 Trim Trailing Vowels.go](./3856%20Trim%20Trailing%20Vowels.go)

```go
// @desc see:https://leetcode.com/problems/trim-trailing-vowels/description/

func trimTrailingVowels(s string) string {
	i := len(s) - 1
	for i >= 0 && strings.IndexByte("aeiou", s[i]) != -1 {
		i--
	}
	return s[:i+1]
}
```

### Rust

> 源码：[3856 Trim Trailing Vowels.rs](./3856%20Trim%20Trailing%20Vowels.rs)

```rust
// @desc see:https://leetcode.com/problems/trim-trailing-vowels/description/

impl Solution {
    pub fn trim_trailing_vowels(s: String) -> String {
        let mut s = s;
        let n = s.trim_end_matches(['a', 'e', 'i', 'o', 'u']).len();

        s.truncate(n);

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3856](https://leetcode.cn/problems/trim-trailing-vowels/description/) · [LeetCode #3856](https://leetcode.com/problems/trim-trailing-vowels/description/)。
