# [2788. 按分隔符拆分字符串 (Split Strings by Separator)](https://leetcode.cn/problems/split-strings-by-separator/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/split-strings-by-separator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-strings-by-separator/description/) | 源码：[JavaScript](./2788%20Split%20Strings%20by%20Separator.js) · [Go](./2788%20Split%20Strings%20by%20Separator.go) · [Rust](./2788%20Split%20Strings%20by%20Separator.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> 和一个字符 <code>separator</code> ，请你按 <code>separator</code> 拆分 <code>words</code> 中的每个字符串。</p>

<p>返回一个由拆分后的新字符串组成的字符串数组，<strong>不包括空字符串</strong> 。</p>

<p><strong>注意</strong></p>

<ul>
	<li><code>separator</code> 用于决定拆分发生的位置，但它不包含在结果字符串中。</li>
	<li>拆分可能形成两个以上的字符串。</li>
	<li>结果字符串必须保持初始相同的先后顺序。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["one.two.three","four.five","six"], separator = "."
<strong>输出：</strong>["one","two","three","four","five","six"]
<strong>解释：</strong>在本示例中，我们进行下述拆分：

"one.two.three" 拆分为 "one", "two", "three"
"four.five" 拆分为 "four", "five"
"six" 拆分为 "six" 

因此，结果数组为 ["one","two","three","four","five","six"] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["$easy$","$problem$"], separator = "$"
<strong>输出：</strong>["easy","problem"]
<strong>解释：</strong>在本示例中，我们进行下述拆分：

"$easy$" 拆分为 "easy"（不包括空字符串）
"$problem$" 拆分为 "problem"（不包括空字符串）

因此，结果数组为 ["easy","problem"] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["|||"], separator = "|"
<strong>输出：</strong>[]
<strong>解释：</strong>在本示例中，"|||" 的拆分结果将只包含一些空字符串，所以我们返回一个空数组 [] 。 </pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>
	<li><code>words[i]</code> 中的字符要么是小写英文字母，要么就是字符串 <code>".,|$#@"</code> 中的字符（不包括引号）</li>
	<li><code>separator</code> 是字符串 <code>".,|$#@"</code> 中的某个字符（不包括引号）</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 用给定分隔符拆分每个字符串，丢掉空段。手写扫描找分隔符与调用 $\textit{split}$ 后过滤空串等价，后者更短。
>
> 对 $\textit{words}$ 中每个串 $\textit{split}(\textit{separator})$，只保留非空片段。

我们遍历字符串数组 $\textit{words}$，对于每个字符串 $w$，我们使用 $\textit{separator}$ 作为分隔符进行拆分，如果拆分后的字符串不为空，则将其加入答案数组。

时间复杂度 $O(nm)$，空间复杂度 $O(m)$。其中 $n$ 是字符串数组 $\textit{words}$ 的长度，而 $m$ 是字符串数组 $\textit{words}$ 中字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split every string on a given separator and drop empty pieces. A handwritten scan is equivalent to $\textit{split}$ plus a nonempty filter.
>
> For each word, $\textit{split}$ on the separator and keep nonempty fragments.

We traverse the string array $\textit{words}$. For each string $w$, we use `separator` as the delimiter to split it. If the split string is not empty, we add it to the answer array.

The time complexity is $O(nm)$, and the space complexity is $O(m)$, where $n$ is the length of the string array $\textit{words}$, and $m$ is the maximum length of the strings in the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words 与分隔符 separator"]) --> A["遍历每个字符串 w"]
    A --> B["调用 w.split(separator) 切分片段"]
    B --> C["过滤保留长度大于 0 的非空字符串"]
    C --> D{"是否遍历完 words?"}
    D -->|"否"| A
    D -->|"是"| Z(["扁平拼接所有片段并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2788 Split Strings by Separator.js](./2788%20Split%20Strings%20by%20Separator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-strings-by-separator/description/
 */

/**
 * @param {string[]} words
 * @param {character} separator
 * @return {string[]}
 */
function splitWordsBySeparator(words, separator) {
    return words.flatMap((w)=>w.split(separator).filter((s)=>s.length > 0));
}
```

### Go

> 源码：[2788 Split Strings by Separator.go](./2788%20Split%20Strings%20by%20Separator.go)

```go
// @desc see:https://leetcode.com/problems/split-strings-by-separator/description/

func splitWordsBySeparator(words []string, separator byte) (ans []string) {
	for _, w := range words {
		for _, s := range strings.Split(w, string(separator)) {
			if s != "" {
				ans = append(ans, s)
			}
		}
	}
	return
}
```

### Rust

> 源码：[2788 Split Strings by Separator.rs](./2788%20Split%20Strings%20by%20Separator.rs)

```rust
// @desc see:https://leetcode.com/problems/split-strings-by-separator/description/

impl Solution {
    pub fn split_words_by_separator(words: Vec<String>, separator: char) -> Vec<String> {
        let mut result = Vec::new();

        for word in words {
            result.extend(
                word.split(separator)
                    .filter(|&word| !word.is_empty())
                    .map(str::to_string),
            );
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2788](https://leetcode.cn/problems/split-strings-by-separator/description/) · [LeetCode #2788](https://leetcode.com/problems/split-strings-by-separator/description/)。
