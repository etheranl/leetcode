# [1451. 重新排列句子中的单词 (Rearrange Words in a Sentence)](https://leetcode.cn/problems/rearrange-words-in-a-sentence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-words-in-a-sentence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-words-in-a-sentence/description/) | 源码：[JavaScript](./1451%20Rearrange%20Words%20in%20a%20Sentence.js) · [Go](./1451%20Rearrange%20Words%20in%20a%20Sentence.go) · [Rust](./1451%20Rearrange%20Words%20in%20a%20Sentence.rs)

## 题目描述

<p>「句子」是一个用空格分隔单词的字符串。给你一个满足下述格式的句子 <code>text</code> :</p>

<ul>
	<li>句子的首字母大写</li>
	<li><code>text</code> 中的每个单词都用单个空格分隔。</li>
</ul>

<p>请你重新排列 <code>text</code> 中的单词，使所有单词按其长度的升序排列。如果两个单词的长度相同，则保留其在原句子中的相对顺序。</p>

<p>请同样按上述格式返回新的句子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>text = &quot;Leetcode is cool&quot;
<strong>输出：</strong>&quot;Is cool leetcode&quot;
<strong>解释：</strong>句子中共有 3 个单词，长度为 8 的 &quot;Leetcode&quot; ，长度为 2 的 &quot;is&quot; 以及长度为 4 的 &quot;cool&quot; 。
输出需要按单词的长度升序排列，新句子中的第一个单词首字母需要大写。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>text = &quot;Keep calm and code on&quot;
<strong>输出：</strong>&quot;On and keep calm code&quot;
<strong>解释：</strong>输出的排序情况如下：
&quot;On&quot; 2 个字母。
&quot;and&quot; 3 个字母。
&quot;keep&quot; 4 个字母，因为存在长度相同的其他单词，所以它们之间需要保留在原句子中的相对顺序。
&quot;calm&quot; 4 个字母。
&quot;code&quot; 4 个字母。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>text = &quot;To be or not to be&quot;
<strong>输出：</strong>&quot;To be or to be not&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>text</code> 以大写字母开头，然后包含若干小写字母以及单词间的单个空格。</li>
	<li><code>1 &lt;= text.length &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 按单词长度升序重排，长度相同保持原相对顺序，且句首仍需大写。 $|\textit{text}|\le 10^5$，切开后把首词小写，按 `len` 稳定排序，再把新的首词标题化。

将 $\textit{text}$ 按空格切分为字符串数组 `words`，并将 `words[0]` 转为小写。然后对 `words` 进行排序（这里需要确保长度相同的情况下，相对顺序保持不变，因此是一种稳定排序）。

排完序后，对 `words[0]` 首字母转为大写。最后将 `words` 所有字符串用空格拼接成一个字符串。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sort words by length, keep equal lengths in original order, and recapitalize the sentence. Split, lowercase the first word, stable-sort by `len`, then title-case the new first word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子字符串 text"]) --> A["按空格切分为单词数组 arr，将首词 arr[0] 转为小写"]
    A --> B["按单词长度 len 升序稳定排序（同长保留原相对顺序）"]
    B --> C["将排序后新首词 arr[0] 的首字母转为大写"]
    C --> D["使用空格将 arr 所有单词重新连接为字符串"]
    D --> Z(["返回重新排列后的句子"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1451 Rearrange Words in a Sentence.js](./1451%20Rearrange%20Words%20in%20a%20Sentence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-words-in-a-sentence/description/
 */

/**
 * @param {string} text
 * @return {string}
 */
var arrangeWords = function (text) {
    let arr = text.split(' ');
    arr[0] = arr[0].toLocaleLowerCase();
    arr.sort((a, b) => a.length - b.length);
    arr[0] = arr[0][0].toLocaleUpperCase() + arr[0].substr(1);
    return arr.join(' ');
};
```

### Go

> 源码：[1451 Rearrange Words in a Sentence.go](./1451%20Rearrange%20Words%20in%20a%20Sentence.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-words-in-a-sentence/description/

func arrangeWords(text string) string {
	words := strings.Split(text, " ")
	words[0] = strings.ToLower(words[0])
	sort.SliceStable(words, func(i, j int) bool { return len(words[i]) < len(words[j]) })
	words[0] = strings.Title(words[0])
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[1451 Rearrange Words in a Sentence.rs](./1451%20Rearrange%20Words%20in%20a%20Sentence.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-words-in-a-sentence/description/

impl Solution {
    pub fn arrange_words(text: String) -> String {
        let mut text = text.into_bytes();

        text[0].make_ascii_lowercase();

        let mut words = text.split(|&c| c == b' ').collect::<Vec<_>>();

        words.sort_unstable_by_key(|word| (word.len(), word.as_ptr()));

        let mut result = words.join(&b' ');

        result[0].make_ascii_uppercase();

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1451](https://leetcode.cn/problems/rearrange-words-in-a-sentence/description/) · [LeetCode #1451](https://leetcode.com/problems/rearrange-words-in-a-sentence/description/)。
