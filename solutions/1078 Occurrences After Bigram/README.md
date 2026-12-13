# [1078. Bigram 分词 (Occurrences After Bigram)](https://leetcode.cn/problems/occurrences-after-bigram/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/occurrences-after-bigram/description/) · [LeetCode 英文题面](https://leetcode.com/problems/occurrences-after-bigram/description/) | 源码：[JavaScript](./1078%20Occurrences%20After%20Bigram.js) · [Go](./1078%20Occurrences%20After%20Bigram.go) · [Rust](./1078%20Occurrences%20After%20Bigram.rs)

## 题目描述

<p>给出第一个词&nbsp;<code>first</code> 和第二个词&nbsp;<code>second</code>，考虑在某些文本&nbsp;<code>text</code>&nbsp;中可能以 <code>"first second third"</code> 形式出现的情况，其中&nbsp;<code>second</code>&nbsp;紧随&nbsp;<code>first</code>&nbsp;出现，<code>third</code>&nbsp;紧随&nbsp;<code>second</code>&nbsp;出现。</p>

<p>对于每种这样的情况，将第三个词 "<code>third</code>" 添加到答案中，并返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>text = "alice is a good girl she is a good student", first = "a", second = "good"
<strong>输出：</strong>["girl","student"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>text = "we will we will rock you", first = "we", second = "will"
<strong>输出：</strong>["we","rock"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 1000</code></li>
	<li><code>text</code>&nbsp;由小写英文字母和空格组成</li>
	<li><code>text</code> 中的所有单词之间都由 <strong>单个空格字符</strong> 分隔</li>
	<li><code>1 &lt;= first.length, second.length &lt;= 10</code></li>
	<li><code>first</code> 和&nbsp;<code>second</code>&nbsp;由小写英文字母组成</li>
	<li><code>text</code>&nbsp;不包含任何前缀或尾随空格。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串分割

> **思考**
>
> 要找紧跟在给定二元词之后的第三个词。文本已由单空格分隔，先切成词数组再检查三元组即可，长度 $\le 1000$。
>
> 对每个 $i$ 看 $(\textit{words}[i],\textit{words}[i+1],\textit{words}[i+2])$，前两个分别等于 $\textit{first},\textit{second}$ 则收集第三个。
>
> 一次线性扫描得到全部出现。

我们可以将字符串 $\textit{text}$ 按照空格分割成字符串数组 $\textit{words}$，然后遍历 $\textit{words}$，如果 $\textit{words}[i]$ 和 $\textit{words}[i+1]$ 分别等于 $\textit{first}$ 和 $\textit{second}$，那么就将 $\textit{words}[i+2]$ 添加到答案中。

遍历结束后，返回答案列表。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是 $\textit{text}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the word that follows a given bigram. The text is single-space separated, so splitting and checking triples is enough at length $\le 1000$.
>
> Each $i$ looks at $(\textit{words}[i],\textit{words}[i+1],\textit{words}[i+2])$ and collects the third word when the first two match.
>
> One linear scan finds every occurrence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 text, first, second"]) --> A["按空格将 text 分割为单词数组 words"]
    A --> B["遍历下标 i = 0 到 len(words) - 3"]
    B --> C{"words[i] == first 且 words[i + 1] == second?"}
    C -->|"是"| D["将 words[i + 2] 加入结果 ans"]
    C -->|"否"| B
    D -->|"继续扫描"| B
    B -->|"扫描完毕"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1078 Occurrences After Bigram.js](./1078%20Occurrences%20After%20Bigram.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/occurrences-after-bigram/description/
 */

/**
 * @param {string} text
 * @param {string} first
 * @param {string} second
 * @return {string[]}
 */
function findOcurrences(text, first, second) {
    const words = text.split(' ');
    const n = words.length;
    const ans = [];
    for(let i = 0; i < n - 2; i++){
        if (words[i] === first && words[i + 1] === second) {
            ans.push(words[i + 2]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1078 Occurrences After Bigram.go](./1078%20Occurrences%20After%20Bigram.go)

```go
// @desc see:https://leetcode.com/problems/occurrences-after-bigram/description/

func findOcurrences(text string, first string, second string) (ans []string) {
	words := strings.Split(text, " ")
	n := len(words)
	for i := 0; i < n-2; i++ {
		if words[i] == first && words[i+1] == second {
			ans = append(ans, words[i+2])
		}
	}
	return
}
```

### Rust

> 源码：[1078 Occurrences After Bigram.rs](./1078%20Occurrences%20After%20Bigram.rs)

```rust
// @desc see:https://leetcode.com/problems/occurrences-after-bigram/description/

impl Solution {
    pub fn find_ocurrences(text: String, first: String, second: String) -> Vec<String> {
        let mut iter = text.split(' ');
        let mut prev_2 = iter.next().unwrap();
        let mut prev_1 = iter.next().unwrap();

        iter.filter_map(|word| {
            let result = (prev_2 == first && prev_1 == second).then(|| word.to_string());

            prev_2 = prev_1;
            prev_1 = word;

            result
        })
        .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1078](https://leetcode.cn/problems/occurrences-after-bigram/description/) · [LeetCode #1078](https://leetcode.com/problems/occurrences-after-bigram/description/)。
