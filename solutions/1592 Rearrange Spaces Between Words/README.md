# [1592. 重新排列单词间的空格 (Rearrange Spaces Between Words)](https://leetcode.cn/problems/rearrange-spaces-between-words/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-spaces-between-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-spaces-between-words/description/) | 源码：[JavaScript](./1592%20Rearrange%20Spaces%20Between%20Words.js) · [Go](./1592%20Rearrange%20Spaces%20Between%20Words.go) · [Rust](./1592%20Rearrange%20Spaces%20Between%20Words.rs)

## 题目描述

<p>给你一个字符串 <code>text</code> ，该字符串由若干被空格包围的单词组成。每个单词由一个或者多个小写英文字母组成，并且两个单词之间至少存在一个空格。题目测试用例保证 <code>text</code> <strong>至少包含一个单词</strong> 。</p>

<p>请你重新排列空格，使每对相邻单词之间的空格数目都 <strong>相等</strong> ，并尽可能 <strong>最大化</strong> 该数目。如果不能重新平均分配所有空格，请 <strong>将多余的空格放置在字符串末尾</strong> ，这也意味着返回的字符串应当与原 <code>text</code> 字符串的长度相等。</p>

<p>返回 <strong>重新排列空格后的字符串</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>text = &quot;  this   is  a sentence &quot;
<strong>输出：</strong>&quot;this   is   a   sentence&quot;
<strong>解释：</strong>总共有 9 个空格和 4 个单词。可以将 9 个空格平均分配到相邻单词之间，相邻单词间空格数为：9 / (4-1) = 3 个。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>text = &quot; practice   makes   perfect&quot;
<strong>输出：</strong>&quot;practice   makes   perfect &quot;
<strong>解释：</strong>总共有 7 个空格和 3 个单词。7 / (3-1) = 3 个空格加上 1 个多余的空格。多余的空格需要放在字符串的末尾。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>text = &quot;hello   world&quot;
<strong>输出：</strong>&quot;hello   world&quot;
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>text = &quot;  walks  udp package   into  bar a&quot;
<strong>输出：</strong>&quot;walks  udp  package  into  bar  a &quot;
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>text = &quot;a&quot;
<strong>输出：</strong>&quot;a&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 100</code></li>
	<li><code>text</code> 由小写英文字母和 <code>&#39; &#39;</code> 组成</li>
	<li><code>text</code> 中至少包含一个单词</li>
</ul>

## 解题思路（中文）

### 方法一：字符串模拟

> **思考**
>
> 把原串里的空格尽量均分到单词之间，多出的空格放在末尾。单词数与空格数都可由一次扫描得到，无需复杂结构。
>
> 统计空格并用 $\textit{split}$ 取出单词。仅一个单词时全部空格跟在后面；否则 $\textit{divmod}$ 得到间隔空格与余数，用间隔拼接单词后再追加余数。

我们先统计字符串 $\textit{text}$ 中的空格数，记为 $\textit{spaces}$。将 $\textit{text}$ 按空格分割成字符串数组 $\textit{words}$。然后计算相邻字符串之间需要拼接的空格数，进行拼接。最后将剩余的空格拼接在末尾。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示字符串 $\textit{text}$ 的长度。

## Solution Explanation (English)

### Solution 1: String Simulation

> **Thinking**
>
> Redistribute the original spaces evenly between words and dump the remainder at the end. Both the word list and the space count come from one scan.
>
> Count spaces and $\textit{split}$ out the words. A single word takes every space as a suffix; otherwise $\textit{divmod}$ yields the gap size and the leftover, which we join and then append.

First, we count the number of spaces in the string $\textit{text}$, denoted as $\textit{spaces}$. Then, we split $\textit{text}$ by spaces into an array of strings $\textit{words}$. Next, we calculate the number of spaces that need to be inserted between adjacent words and perform the concatenation. Finally, we append the remaining spaces to the end.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of the string $\textit{text}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text"]) --> A["统计空格总数 spaces 并切分提取单词 words"]
    A --> B{"单词数等于 1?"}
    B -->|"是"| C["将全部 spaces 个空格追加到该单词末尾"]
    B -->|"否"| D["计算间隔空格 cnt = spaces/(w-1) 与尾余 mod = spaces%(w-1)"]
    D --> E["用 cnt 个空格拼接单词并在末尾补 mod 个空格"]
    C --> Z(["返回重排后字符串"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1592 Rearrange Spaces Between Words.js](./1592%20Rearrange%20Spaces%20Between%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-spaces-between-words/description/
 */

/**
 * @param {string} text
 * @return {string}
 */
function reorderSpaces(text) {
    const spaces = (text.match(/ /g) || []).length;
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length === 1) {
        return words[0] + ' '.repeat(spaces);
    }
    const cnt = Math.floor(spaces / (words.length - 1));
    const mod = spaces % (words.length - 1);
    const result = words.join(' '.repeat(cnt));
    return result + ' '.repeat(mod);
}
```

### Go

> 源码：[1592 Rearrange Spaces Between Words.go](./1592%20Rearrange%20Spaces%20Between%20Words.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-spaces-between-words/description/

func reorderSpaces(text string) string {
	cnt := strings.Count(text, " ")
	words := strings.Fields(text)
	m := len(words) - 1
	if m == 0 {
		return words[0] + strings.Repeat(" ", cnt)
	}
	return strings.Join(words, strings.Repeat(" ", cnt/m)) + strings.Repeat(" ", cnt%m)
}
```

### Rust

> 源码：[1592 Rearrange Spaces Between Words.rs](./1592%20Rearrange%20Spaces%20Between%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-spaces-between-words/description/

impl Solution {
    pub fn reorder_spaces(text: String) -> String {
        let spaces = text.chars().filter(|&c| c == ' ').count();
        let words: Vec<&str> = text.split_whitespace().collect();
        if words.len() == 1 {
            return format!("{}{}", words[0], " ".repeat(spaces));
        }
        let cnt = spaces / (words.len() - 1);
        let mod_spaces = spaces % (words.len() - 1);
        let result = words.join(&" ".repeat(cnt));
        result + &" ".repeat(mod_spaces)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1592](https://leetcode.cn/problems/rearrange-spaces-between-words/description/) · [LeetCode #1592](https://leetcode.com/problems/rearrange-spaces-between-words/description/)。
