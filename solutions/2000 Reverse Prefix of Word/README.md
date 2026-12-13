# [2000. 反转单词前缀 (Reverse Prefix of Word)](https://leetcode.cn/problems/reverse-prefix-of-word/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-prefix-of-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-prefix-of-word/description/) | 源码：[JavaScript](./2000%20Reverse%20Prefix%20of%20Word.js) · [Go](./2000%20Reverse%20Prefix%20of%20Word.go) · [Rust](./2000%20Reverse%20Prefix%20of%20Word.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>word</code> 和一个字符 <code>ch</code> 。找出 <code>ch</code> 第一次出现的下标 <code>i</code> ，<strong>反转 </strong><code>word</code> 中从下标 <code>0</code> 开始、直到下标 <code>i</code> 结束（含下标 <code>i</code> ）的那段字符。如果 <code>word</code> 中不存在字符 <code>ch</code> ，则无需进行任何操作。</p>

<ul>
	<li>例如，如果 <code>word = "abcdefd"</code> 且 <code>ch = 'd'</code>&nbsp;，那么你应该 <strong>反转</strong> 从下标 0 开始、直到下标 <code>3</code> 结束（含下标 <code>3</code> ）。结果字符串将会是 <code>"<em><strong>dcba</strong></em>efd"</code> 。</li>
</ul>

<p>返回 <strong>结果字符串</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "<em><strong>abcd</strong></em>efd", ch = 'd'
<strong>输出：</strong>"<em><strong>dcba</strong></em>efd"
<strong>解释：</strong>"d" 第一次出现在下标 3 。 
反转从下标 0 到下标 3（含下标 3）的这段字符，结果字符串是 "dcbaefd" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "<em><strong>xyxz</strong></em>xe", ch = 'z'
<strong>输出：</strong>"<em><strong>zxyx</strong></em>xe"
<strong>解释：</strong>"z" 第一次也是唯一一次出现是在下标 3 。
反转从下标 0 到下标 3（含下标 3）的这段字符，结果字符串是 "zxyxxe" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word = "abcd", ch = 'z'
<strong>输出：</strong>"abcd"
<strong>解释：</strong>"z" 不存在于 word 中。
无需执行反转操作，结果字符串是 "abcd" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 250</code></li>
	<li><code>word</code> 由小写英文字母组成</li>
	<li><code>ch</code> 是一个小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 字符串长度 $n \le 250$，线性定位 $ch$ 并反转前缀即可。若 $ch$ 不出现，则结果就是原串，无需额外处理。
>
> 关键在于只翻转「首次出现位置」及其左侧，右侧保持不动。`find` 一次扫描得到下标 $i$；若 $i=-1$ 则直接返回。
>
> 因此用切片 $\textit{word}[i::-1]$ 得到含 $ch$ 的反转前缀，再拼接 $\textit{word}[i+1:]$。

我们先找到字符 $ch$ 第一次出现的下标 $i$，然后反转从下标 $0$ 开始、直到下标 $i$ 结束（含下标 $i$）的那段字符，最后将反转后的字符串与下标 $i + 1$ 开始的字符串拼接即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The string length satisfies $n \le 250$, so locating $ch$ and reversing the prefix is linear. If $ch$ is absent, the original string is already the answer.
>
> Only the segment through the first occurrence should flip; the suffix stays unchanged. A single `find` yields index $i$, or $-1$ when missing.
>
> Hence slice $\textit{word}[i::-1]$ for the reversed prefix and concatenate $\textit{word}[i+1:]$.

First, we find the index $i$ where the character $ch$ first appears. Then, we reverse the characters from index $0$ to index $i$ (including index $i$). Finally, we concatenate the reversed string with the string starting from index $i + 1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word 与字符 ch"]) --> A["一次扫描查找 ch 首次出现的下标 i"]
    A --> B{"是否找到 ch（i ≠ -1）?"}
    B -->|"否"| C(["无需反转，直接返回原串 word"])
    B -->|"是"| D["切片并反转前缀 word[0..i]"]
    D --> E["拼接未动后缀 word[i+1..]"]
    E --> Z(["返回拼接后的新字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2000 Reverse Prefix of Word.js](./2000%20Reverse%20Prefix%20of%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-prefix-of-word/description/
 */

/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
function reversePrefix(word, ch) {
    const i = word.indexOf(ch) + 1;
    if (!i) {
        return word;
    }
    return [
        ...word.slice(0, i)
    ].reverse().join('') + word.slice(i);
}
```

### Go

> 源码：[2000 Reverse Prefix of Word.go](./2000%20Reverse%20Prefix%20of%20Word.go)

```go
// @desc see:https://leetcode.com/problems/reverse-prefix-of-word/description/

func reversePrefix(word string, ch byte) string {
	j := strings.IndexByte(word, ch)
	if j < 0 {
		return word
	}
	s := []byte(word)
	for i := 0; i < j; i++ {
		s[i], s[j] = s[j], s[i]
		j--
	}
	return string(s)
}
```

### Rust

> 源码：[2000 Reverse Prefix of Word.rs](./2000%20Reverse%20Prefix%20of%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-prefix-of-word/description/

impl Solution {
    pub fn reverse_prefix(word: String, ch: char) -> String {
        match word.find(ch) {
            Some(i) => word[..=i].chars().rev().collect::<String>() + &word[i + 1..],
            None => word,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2000](https://leetcode.cn/problems/reverse-prefix-of-word/description/) · [LeetCode #2000](https://leetcode.com/problems/reverse-prefix-of-word/description/)。
