# [2114. 句子中的最多单词数 (Maximum Number of Words Found in Sentences)](https://leetcode.cn/problems/maximum-number-of-words-found-in-sentences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-words-found-in-sentences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/) | 源码：[JavaScript](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.js) · [Go](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.go) · [Rust](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.rs)

## 题目描述

<p>一个 <strong>句子</strong>&nbsp;由一些 <strong>单词</strong>&nbsp;以及它们之间的单个空格组成，句子的开头和结尾不会有多余空格。</p>

<p>给你一个字符串数组&nbsp;<code>sentences</code>&nbsp;，其中&nbsp;<code>sentences[i]</code>&nbsp;表示单个 <strong>句子</strong>&nbsp;。</p>

<p>请你返回单个句子里 <strong>单词的最多数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>sentences = ["alice and bob love leetcode", "i think so too", <em><strong>"this is great thanks very much"</strong></em>]
<b>输出：</b>6
<b>解释：</b>
- 第一个句子 "alice and bob love leetcode" 总共有 5 个单词。
- 第二个句子 "i think so too" 总共有 4 个单词。
- 第三个句子 "this is great thanks very much" 总共有 6 个单词。
所以，单个句子中有最多单词数的是第三个句子，总共有 6 个单词。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>sentences = ["please wait", <em><strong>"continue to fight"</strong></em>, <em><strong>"continue to win"</strong></em>]
<b>输出：</b>3
<b>解释：</b>可能有多个句子有相同单词数。
这个例子中，第二个句子和第三个句子（加粗斜体）有相同数目的单词数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sentences.length &lt;= 100</code></li>
	<li><code>1 &lt;= sentences[i].length &lt;= 100</code></li>
	<li><code>sentences[i]</code>&nbsp;只包含小写英文字母和&nbsp;<code>' '</code>&nbsp;。</li>
	<li><code>sentences[i]</code>&nbsp;的开头和结尾都没有空格。</li>
	<li><code>sentences[i]</code>&nbsp;中所有单词由单个空格隔开。</li>
</ul>

## 解题思路（中文）

### 方法一：空格计数

> **思考**
>
> 一句中的单词由空格分隔，单词数等于空格数加一。句子总长有限，逐句统计空格即可。
>
> 无需分词成列表，对每个句子调用计数后取最大值。
>
> 答案为 $1+\max_s s.\texttt{count}(\text{' '})$。

我们遍历数组 `sentences`，对于每个句子，我们计算其中的空格数，那么单词数就是空格数加 $1$。最后返回最大的单词数即可。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 是数组 $\textit{sentences}$ 中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Space Counting

> **Thinking**
>
> Words in a sentence are separated by spaces, so the word count is the number of spaces plus one. The total length is small enough to count spaces per sentence.
>
> There is no need to split into a list; take the maximum space count.
>
> The answer is $1+\max_s s.\texttt{count}(\text{' '})$.

We iterate through the array `sentences`. For each sentence, we count the number of spaces, then the number of words is the number of spaces plus $1$. Finally, we return the maximum number of words.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the total length of all strings in the array $\textit{sentences}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子数组 sentences, 初始化 ans = 0"]) --> A["顺序取出下一条句子 s"]
    A --> B["统计句子 s 中的空格数量 cnt"]
    B --> C["更新最大单词数 ans = max(ans, cnt + 1)"]
    C --> D{"全部句子处理完成?"}
    D -->|"否"| A
    D -->|"是"| Z(["返回最多单词数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2114 Maximum Number of Words Found in Sentences.js](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/
 */

/**
 * @param {string[]} sentences
 * @return {number}
 */
function mostWordsFound(sentences) {
    return sentences.reduce((r, s)=>Math.max(r, [
            ...s
        ].reduce((r, c)=>r + (c === ' ' ? 1 : 0), 1)), 0);
}
```

### Go

> 源码：[2114 Maximum Number of Words Found in Sentences.go](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/

func mostWordsFound(sentences []string) (ans int) {
	for _, s := range sentences {
		cnt := 1 + strings.Count(s, " ")
		if ans < cnt {
			ans = cnt
		}
	}
	return
}
```

### Rust

> 源码：[2114 Maximum Number of Words Found in Sentences.rs](./2114%20Maximum%20Number%20of%20Words%20Found%20in%20Sentences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/

impl Solution {
    pub fn most_words_found(sentences: Vec<String>) -> i32 {
        let mut ans = 0;
        for s in sentences.iter() {
            let mut count = 1;
            for c in s.as_bytes() {
                if *c == b' ' {
                    count += 1;
                }
            }
            ans = ans.max(count);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2114](https://leetcode.cn/problems/maximum-number-of-words-found-in-sentences/description/) · [LeetCode #2114](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/)。
