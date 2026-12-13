# [557. 反转字符串中的单词 III (Reverse Words in a String III)](https://leetcode.cn/problems/reverse-words-in-a-string-iii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-words-in-a-string-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-words-in-a-string-iii/description/) | 源码：[JavaScript](./557%20Reverse%20Words%20in%20a%20String%20III.js) · [Go](./557%20Reverse%20Words%20in%20a%20String%20III.go) · [Rust](./557%20Reverse%20Words%20in%20a%20String%20III.rs)

## 题目描述

<p>给定一个字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;，你需要反转字符串中每个单词的字符顺序，同时仍保留空格和单词的初始顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "Let's take LeetCode contest"
<strong>输出：</strong>"s'teL ekat edoCteeL tsetnoc"
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong> s = "Mr Ding"
<strong>输出：</strong>"rM gniD"
</pre>

<p>&nbsp;</p>

<p><strong><strong><strong><strong>提示：</strong></strong></strong></strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;包含可打印的 <strong>ASCII</strong> 字符。</li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;不包含任何开头或结尾空格。</li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;里 <strong>至少</strong> 有一个词。</li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;中的所有单词都用一个空格隔开。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要反转每个单词，单词之间的空格保留。按空格切开、逐词反转再拼回即可。
>
> `split` 得到单词数组，每个单词 `[::-1]` 后用空格连接。不必自己维护双指针，除非题目禁止库函数。

我们可以将字符串 $s$ 按照空格分割成单词数组 $\textit{words}$，然后将每个单词反转后再拼接成字符串。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Reverse each word and keep the spaces. Split, reverse, and join.
>
> `split` yields the words; reverse each and join with spaces. Manual two-pointers are unnecessary unless library helpers are forbidden.

We can split the string $s$ into an array of words $\textit{words}$ by spaces, then reverse each word and concatenate them back into a string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子字符串 s"]) --> A["按空格切分字符串为单词数组 words"]
    A --> B["遍历每个单词并将其字符序列原地或拆数组反转"]
    B --> C["使用单个空格重新拼接所有反转后的单词"]
    C --> Z(["返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[557 Reverse Words in a String III.js](./557%20Reverse%20Words%20in%20a%20String%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string-iii/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  return s.split(' ').map((word) => word.split('').reverse().join('')).join(' ');
};
```

### Go

> 源码：[557 Reverse Words in a String III.go](./557%20Reverse%20Words%20in%20a%20String%20III.go)

```go
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string-iii/description/

func reverseWords(s string) string {
	words := strings.Fields(s)
	for i, w := range words {
		t := []byte(w)
		slices.Reverse(t)
		words[i] = string(t)
	}
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[557 Reverse Words in a String III.rs](./557%20Reverse%20Words%20in%20a%20String%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string-iii/description/

impl Solution {
    pub fn reverse_words(s: String) -> String {
        s.split(' ')
            .map(|s| s.chars().rev().collect::<String>())
            .collect::<Vec<_>>()
            .join(" ")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #557](https://leetcode.cn/problems/reverse-words-in-a-string-iii/description/) · [LeetCode #557](https://leetcode.com/problems/reverse-words-in-a-string-iii/description/)。
