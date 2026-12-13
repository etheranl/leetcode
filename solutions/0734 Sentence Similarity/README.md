# [734. 句子相似性 (Sentence Similarity) 🔒](https://leetcode.cn/problems/sentence-similarity/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/sentence-similarity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sentence-similarity/description/) | 源码：[JavaScript](./734%20Sentence%20Similarity.js) · [Go](./734%20Sentence%20Similarity.go) · [Rust](./734%20Sentence%20Similarity.rs)

## 题目描述

<p>我们可以将一个句子表示为一个单词数组，例如，句子 <code>"I am happy with leetcode"</code> 可以表示为 <code>arr = ["I","am",happy","with","leetcode"]</code></p>

<p>给定两个句子 <code>sentence1</code> 和 <code>sentence2</code> 分别表示为一个字符串数组，并给定一个字符串对 <code>similarPairs</code> ，其中&nbsp;<code>similarPairs[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示两个单词&nbsp;<code>x<sub>i</sub></code>&nbsp;and&nbsp;<code>y<sub>i</sub></code>&nbsp;是相似的。</p>

<p>如果 <code>sentence1</code> 和 <code>sentence2</code> 相似则返回 <code>true</code> ，如果不相似则返回 <code>false</code> 。</p>

<p>两个句子是相似的，如果:</p>

<ul>
	<li>它们具有 <strong>相同的长度</strong> (即相同的字数)</li>
	<li><code>sentence1[i]</code>&nbsp;和&nbsp;<code>sentence2[i]</code>&nbsp;是相似的</li>
</ul>

<p>请注意，一个词总是与它自己相似，也请注意，相似关系是不可传递的。例如，如果单词 <code>a</code> 和 <code>b</code> 是相似的，单词&nbsp;<code>b</code> 和 <code>c</code> 也是相似的，那么 <code>a</code> 和 <code>c</code>&nbsp; <strong>不一定相似</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["great","acting","skills"], sentence2 = ["fine","drama","talent"], similarPairs = [["great","fine"],["drama","acting"],["skills","talent"]]
<strong>输出:</strong> true
<strong>解释:</strong> 这两个句子长度相同，每个单词都相似。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["great"], sentence2 = ["great"], similarPairs = []
<strong>输出:</strong> true
<strong>解释:</strong> 一个单词和它本身相似。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["great"], sentence2 = ["doubleplus","good"], similarPairs = [["great","doubleplus"]]
<strong>输出:</strong> false
<strong>解释: </strong>因为它们长度不同，所以返回false。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= sentence1.length, sentence2.length &lt;= 1000</code></li>
	<li><code>1 &lt;= sentence1[i].length, sentence2[i].length &lt;= 20</code></li>
	<li><code>sentence1[i]</code>&nbsp;和&nbsp;<code>sentence2[i]</code>&nbsp;只包含大小写英文字母</li>
	<li><code>0 &lt;= similarPairs.length &lt;= 2000</code></li>
	<li><code>similarPairs[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>.length, y<sub>i</sub>.length &lt;= 20</code></li>
	<li>所有对&nbsp;<code>(xi, yi)</code>&nbsp;都是 <strong>不同</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 两句等长时，对应位置要么相同，要么是给定的相似对。相似关系不传递。线性扫一遍即可，需要快速判断一对词是否相似。
>
> 把 $\textit{similarPairs}$ 放进集合，查询为 $O(1)$。对无序对要同时存放两种顺序，或查询时试两个方向。
>
> 长度不同直接否；否则逐位比较，既不相同也不在集合中则失败。

我们首先判断 $\textit{sentence1}$ 和 $\textit{sentence2}$ 的长度是否相等，如果不相等则返回 $\textit{false}$。

然后我们使用一个哈希表 $s$ 来存储所有相似的单词对，对于 $\textit{similarPairs}$ 中的每一个单词对 $[x, y]$，我们将 $x$ 和 $y$ 加入到哈希表 $s$ 中。

接下来我们遍历 $\textit{sentence1}$ 和 $\textit{sentence2}$，对于每一个位置 $i$，如果 $\textit{sentence1}[i]$ 不等于 $\textit{sentence2}[i]$，并且 $(\textit{sentence1}[i], \textit{sentence2}[i])$ 和 $(\textit{sentence2}[i], \textit{sentence1}[i])$ 都不在哈希表 $s$ 中，那么返回 $\textit{false}$。

如果遍历结束后都没有返回 $\textit{false}$，说明 $\textit{sentence1}$ 和 $\textit{sentence2}$ 是相似的，返回 $\textit{true}$。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为题目中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Two sentences are similar when they have equal length and each aligned pair is equal or listed. Similarity is not transitive. We only need a fast pair test.
>
> Store $\textit{similarPairs}$ in a set. Because pairs are unordered, keep both directions or probe both.
>
> Reject unequal lengths; then zip the sentences and fail if a pair is neither equal nor stored.

First, we check if the lengths of $\textit{sentence1}$ and $\textit{sentence2}$ are equal. If they are not equal, return $\textit{false}$.

Then we use a hash table $s$ to store all similar word pairs. For each word pair $[x, y]$ in $\textit{similarPairs}$, we add $x$ and $y$ to the hash table $s$.

Next, we traverse $\textit{sentence1}$ and $\textit{sentence2}$. For each position $i$, if $\textit{sentence1}[i]$ is not equal to $\textit{sentence2}[i]$, and $(\textit{sentence1}[i], \textit{sentence2}[i])$ and $(\textit{sentence2}[i], \textit{sentence1}[i])$ are not in the hash table $s$, then return $\textit{false}$.

If the traversal ends without returning $\textit{false}$, it means $\textit{sentence1}$ and $\textit{sentence2}$ are similar, so return $\textit{true}$.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all strings in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两句子与相似词对"]) --> A{"两句子单词数相等?"}
    A -->|"否"| B(["返回 false"])
    A -->|"是"| C["将相似词对双向存入哈希集合"]
    C --> D["逐位置比较词 w1 与 w2"]
    D --> E{"w1 等于 w2 或词对在集合中?"}
    E -->|"否"| B
    E -->|"是"| F(["全部位置匹配则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[734 Sentence Similarity.js](./734%20Sentence%20Similarity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sentence-similarity/description/
 */

/**
 * @param {string[]} sentence1
 * @param {string[]} sentence2
 * @param {string[][]} similarPairs
 * @return {boolean}
 */
var areSentencesSimilar = function (sentence1, sentence2, similarPairs) {
    if (sentence1.length !== sentence2.length) {
        return false;
    }
    const s = new Set();
    for (const [x, y] of similarPairs) {
        s.add(x + '#' + y);
        s.add(y + '#' + x);
    }
    for (let i = 0; i < sentence1.length; i++) {
        if (sentence1[i] !== sentence2[i] && !s.has(sentence1[i] + '#' + sentence2[i])) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[734 Sentence Similarity.go](./734%20Sentence%20Similarity.go)

```go
// @desc see:https://leetcode.com/problems/sentence-similarity/description/

func areSentencesSimilar(sentence1 []string, sentence2 []string, similarPairs [][]string) bool {
	if len(sentence1) != len(sentence2) {
		return false
	}
	s := map[string]bool{}
	for _, p := range similarPairs {
		s[p[0]+"#"+p[1]] = true
	}
	for i, x := range sentence1 {
		y := sentence2[i]
		if x != y && !s[x+"#"+y] && !s[y+"#"+x] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[734 Sentence Similarity.rs](./734%20Sentence%20Similarity.rs)

```rust
// @desc see:https://leetcode.com/problems/sentence-similarity/description/

use std::collections::HashSet;

impl Solution {
    pub fn are_sentences_similar(
        sentence1: Vec<String>,
        sentence2: Vec<String>,
        similar_pairs: Vec<Vec<String>>,
    ) -> bool {
        if sentence1.len() != sentence2.len() {
            return false;
        }

        let s: HashSet<(String, String)> = similar_pairs
            .into_iter()
            .map(|pair| (pair[0].clone(), pair[1].clone()))
            .collect();

        for (x, y) in sentence1.iter().zip(sentence2.iter()) {
            if x != y
                && !s.contains(&(x.clone(), y.clone()))
                && !s.contains(&(y.clone(), x.clone()))
            {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #734](https://leetcode.cn/problems/sentence-similarity/description/) · [LeetCode #734](https://leetcode.com/problems/sentence-similarity/description/)。
