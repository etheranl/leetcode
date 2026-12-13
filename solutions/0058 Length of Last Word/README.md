# [58. 最后一个单词的长度 (Length of Last Word)](https://leetcode.cn/problems/length-of-last-word/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-last-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-last-word/description/) | 源码：[JavaScript](./58%20Length%20of%20Last%20Word.js) · [Go](./58%20Length%20of%20Last%20Word.go) · [Rust](./58%20Length%20of%20Last%20Word.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，由若干单词组成，单词前后用一些空格字符隔开。返回字符串中 <strong>最后一个</strong> 单词的长度。</p>

<p><strong>单词</strong> 是指仅由字母组成、不包含任何空格字符的最大<span data-keyword="substring-nonempty">子字符串</span>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "Hello World"
<strong>输出：</strong>5
<strong>解释：</strong>最后一个单词是“World”，长度为 5。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "   fly me   to   the moon  "
<strong>输出：</strong>4<strong>
解释：</strong>最后一个单词是“moon”，长度为 4。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "luffy is still joyboy"
<strong>输出：</strong>6
<strong>解释：</strong>最后一个单词是长度为 6 的“joyboy”。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅有英文字母和空格 <code>' '</code> 组成</li>
	<li><code>s</code> 中至少存在一个单词</li>
</ul>

## 解题思路（中文）

### 方法一：逆向遍历 + 双指针

> **思考**
>
> 题目保证至少有一个单词，答案只取决于最后一个单词的长度。若按空格切分再取末段， $n \le 10^4$ 可以通过，但会扫完整串并分配若干子串。
>
> 中间的单词无需处理。最后一个单词贴在串尾，其右侧可能还有空格。
>
> 因此从右向左先跳过尾部空格，再继续走到该单词的左边界，两端下标之差即为长度。

我们从字符串 $s$ 末尾开始遍历，找到第一个不为空格的字符，即为最后一个单词的最后一个字符，下标记为 $i$。然后继续向前遍历，找到第一个为空格的字符，即为最后一个单词的第一个字符的前一个字符，记为 $j$。那么最后一个单词的长度即为 $i - j$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal + Two Pointers

> **Thinking**
>
> The first idea is to split on spaces and take the last token. $n \le 10^4$ would pass, but we scan the whole string and allocate substrings.
>
> The waste is every earlier word. The last word sits at the end (possibly behind trailing spaces).
>
> So scan from the right: skip trailing spaces to get $i$, then walk to the word's left edge $j$; the length is $i-j$.

We start traversing from the end of the string $s$, find the first character that is not a space, which is the last character of the last word, and mark the index as $i$. Then continue to traverse forward, find the first character that is a space, which is the character before the first character of the last word, and mark it as $j$. Then the length of the last word is $i - j$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化尾指针 end = s.length - 1"]
    A --> B{"end ≥ 0 且 s[end] 为空格?"}
    B -->|"是"| C["左移跳过末尾空格 end--"]
    C --> B
    B -->|"否"| D["设 start = end 向左扫描直到空格或越界"]
    D --> Z(["返回末尾单词长度 end - start"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[58 Length of Last Word.js](./58%20Length%20of%20Last%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-last-word/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  let end = s.length - 1;
  while (end >= 0 && s[end] === ' ') end--;
  let start = end;
  while (start >= 0 && s[start] !== ' ') start--;
  return end - start;
};
```

### Go

> 源码：[58 Length of Last Word.go](./58%20Length%20of%20Last%20Word.go)

```go
// @desc see:https://leetcode.com/problems/length-of-last-word/description/

func lengthOfLastWord(s string) int {
	i := len(s) - 1
	for i >= 0 && s[i] == ' ' {
		i--
	}
	j := i
	for j >= 0 && s[j] != ' ' {
		j--
	}
	return i - j
}
```

### Rust

> 源码：[58 Length of Last Word.rs](./58%20Length%20of%20Last%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-last-word/description/

impl Solution {
    pub fn length_of_last_word(s: String) -> i32 {
        let s = s.trim_end();
        let n = s.len();
        for (i, c) in s.char_indices().rev() {
            if c == ' ' {
                return (n - i - 1) as i32;
            }
        }
        n as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #58](https://leetcode.cn/problems/length-of-last-word/description/) · [LeetCode #58](https://leetcode.com/problems/length-of-last-word/description/)。
