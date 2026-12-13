# [1967. 作为子字符串出现在单词中的字符串数目 (Number of Strings That Appear as Substrings in Word)](https://leetcode.cn/problems/number-of-strings-that-appear-as-substrings-in-word/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-strings-that-appear-as-substrings-in-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/) | 源码：[JavaScript](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.js) · [Go](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.go) · [Rust](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.rs)

## 题目描述

<p>给你一个字符串数组 <code>patterns</code> 和一个字符串 <code>word</code> ，统计 <code>patterns</code> 中有多少个字符串是 <code>word</code> 的子字符串。返回字符串数目。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>patterns = ["a","abc","bc","d"], word = "abc"
<strong>输出：</strong>3
<strong>解释：</strong>
- "a" 是 "<em><strong>a</strong></em>bc" 的子字符串。
- "abc" 是 "<em><strong>abc</strong></em>" 的子字符串。
- "bc" 是 "a<em><strong>bc</strong></em>" 的子字符串。
- "d" 不是 "abc" 的子字符串。
patterns 中有 3 个字符串作为子字符串出现在 word 中。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>patterns = ["a","b","c"], word = "aaaaabbbbb"
<strong>输出：</strong>2
<strong>解释：</strong>
- "a" 是 "a<em><strong>a</strong></em>aaabbbbb" 的子字符串。
- "b" 是 "aaaaabbbb<em><strong>b</strong></em>" 的子字符串。
- "c" 不是 "aaaaabbbbb" 的字符串。
patterns 中有 2 个字符串作为子字符串出现在 word 中。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>patterns = ["a","a","a"], word = "ab"
<strong>输出：</strong>3
<strong>解释：</strong>patterns 中的每个字符串都作为子字符串出现在 word "<em><strong>a</strong></em>b" 中。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= patterns.length &lt;= 100</code></li>
	<li><code>1 &lt;= patterns[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>patterns[i]</code> 和 <code>word</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 模式串与文本都较短，直接判断 $p$ 是否为 $\textit{word}$ 的子串并计数即可，无需自动机。

遍历字符串数组 $\textit{patterns}$ 中的每个字符串 $p$，判断其是否为 $\textit{word}$ 的子字符串，如果是，答案加一。

遍历结束后，返回答案。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为 $\textit{patterns}$ 和 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Both the patterns and the word are short, so testing $p$ as a substring of $\textit{word}$ and summing the hits is enough.

Traverse each string $p$ in the array $\textit{patterns}$ and check if it is a substring of $\textit{word}$. If it is, increment the answer by one.

After traversing, return the answer.

The time complexity is $O(nm)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of $\textit{patterns}$ and $\textit{word}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 patterns 与 word"]) --> A["初始化计数器 ans = 0"]
    A --> B["遍历 patterns 中的模式串 p"]
    B --> C{"p 是否为 word 的子串?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回满足条件的数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1967 Number of Strings That Appear as Substrings in Word.js](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/
 */

/**
 * @param {string[]} patterns
 * @param {string} word
 * @return {number}
 */
function numOfStrings(patterns, word) {
    return patterns.filter((p)=>word.includes(p)).length;
}
```

### Go

> 源码：[1967 Number of Strings That Appear as Substrings in Word.go](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.go)

```go
// @desc see:https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/

func numOfStrings(patterns []string, word string) (ans int) {
	for _, p := range patterns {
		if strings.Contains(word, p) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1967 Number of Strings That Appear as Substrings in Word.rs](./1967%20Number%20of%20Strings%20That%20Appear%20as%20Substrings%20in%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/

impl Solution {
    pub fn num_of_strings(patterns: Vec<String>, word: String) -> i32 {
        patterns.iter().filter(|p| word.contains(&**p)).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1967](https://leetcode.cn/problems/number-of-strings-that-appear-as-substrings-in-word/description/) · [LeetCode #1967](https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/)。
