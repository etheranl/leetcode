# [2942. 查找包含给定字符的单词 (Find Words Containing Character)](https://leetcode.cn/problems/find-words-containing-character/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-words-containing-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-words-containing-character/description/) | 源码：[JavaScript](./2942%20Find%20Words%20Containing%20Character.js) · [Go](./2942%20Find%20Words%20Containing%20Character.go) · [Rust](./2942%20Find%20Words%20Containing%20Character.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串数组&nbsp;<code>words</code>&nbsp;和一个字符&nbsp;<code>x</code>&nbsp;。</p>

<p>请你返回一个 <strong>下标数组</strong>&nbsp;，表示下标在数组中对应的单词包含字符 <code>x</code>&nbsp;。</p>

<p><b>注意</b>&nbsp;，返回的数组可以是&nbsp;<strong>任意</strong>&nbsp;顺序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["leet","code"], x = "e"
<b>输出：</b>[0,1]
<b>解释：</b>"e" 在两个单词中都出现了："l<em><strong>ee</strong></em>t" 和 "cod<em><strong>e</strong></em>" 。所以我们返回下标 0 和 1 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["abc","bcd","aaaa","cbc"], x = "a"
<b>输出：</b>[0,2]
<b>解释：</b>"a" 在 "<em><strong>a</strong></em>bc" 和 "<em><strong>aaaa</strong></em>" 中出现了，所以我们返回下标 0 和 2 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>words = ["abc","bcd","aaaa","cbc"], x = "z"
<b>输出：</b>[]
<b>解释：</b>"z" 没有在任何单词中出现。所以我们返回空数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 50</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 50</code></li>
	<li><code>x</code>&nbsp;是一个小写英文字母。</li>
	<li><code>words[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 返回含字符 $x$ 的单词下标。 $\textit{words}$ 长度与串长均 $\le 50$，对每个单词做一次成员判断即可。
>
> 列表推导按枚举顺序收集下标，无需额外索引结构。

我们直接遍历字符串数组 $\textit{words}$ 中的每一个字符串 $\textit{words}[i]$，如果 $x$ 在 $\textit{words}[i]$ 中出现，就将 $i$ 加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 为字符串数组 $\textit{words}$ 中所有字符串的长度和。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Return the indices of words that contain $x$. Both the list and each word are at most length $50$, so a membership test per word suffices.
>
> A comprehension collects indices in order; no extra index is required.

We directly traverse each string `words[i]` in the string array `words`. If `x` appears in `words[i]`, we add `i` to the answer array.

After the traversal, we return the answer array.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the sum of the lengths of all strings in the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words 与字符 x"]) --> A["初始化结果列表 ans=[]，下标 i=0"]
    A --> B{"i 小于 words.length?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"words[i] 包含字符 x?"}
    C -->|"是"| D["将下标 i 加入 ans"]
    C -->|"否"| E["i 自增 1"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2942 Find Words Containing Character.js](./2942%20Find%20Words%20Containing%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-words-containing-character/description/
 */

/**
 * @param {string[]} words
 * @param {character} x
 * @return {number[]}
 */
function findWordsContaining(words, x) {
    return words.flatMap((w, i)=>w.includes(x) ? [
            i
        ] : []);
}
```

### Go

> 源码：[2942 Find Words Containing Character.go](./2942%20Find%20Words%20Containing%20Character.go)

```go
// @desc see:https://leetcode.com/problems/find-words-containing-character/description/

func findWordsContaining(words []string, x byte) (ans []int) {
	for i, w := range words {
		for _, c := range w {
			if byte(c) == x {
				ans = append(ans, i)
				break
			}
		}
	}
	return
}
```

### Rust

> 源码：[2942 Find Words Containing Character.rs](./2942%20Find%20Words%20Containing%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/find-words-containing-character/description/

impl Solution {
    pub fn find_words_containing(words: Vec<String>, x: char) -> Vec<i32> {
        words
            .into_iter()
            .enumerate()
            .filter_map(|(i, w)| w.contains(x).then(|| i as i32))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2942](https://leetcode.cn/problems/find-words-containing-character/description/) · [LeetCode #2942](https://leetcode.com/problems/find-words-containing-character/description/)。
