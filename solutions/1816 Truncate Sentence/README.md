# [1816. 截断句子 (Truncate Sentence)](https://leetcode.cn/problems/truncate-sentence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/truncate-sentence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/truncate-sentence/description/) | 源码：[JavaScript](./1816%20Truncate%20Sentence.js) · [Go](./1816%20Truncate%20Sentence.go) · [Rust](./1816%20Truncate%20Sentence.rs)

## 题目描述

<p><strong>句子</strong> 是一个单词列表，列表中的单词之间用单个空格隔开，且不存在前导或尾随空格。每个单词仅由大小写英文字母组成（不含标点符号）。</p>

<ul>
	<li>例如，<code>"Hello World"</code>、<code>"HELLO"</code> 和 <code>"hello world hello world"</code> 都是句子。</li>
</ul>

<p>给你一个句子 <code>s</code>​​​​​​ 和一个整数 <code>k</code>​​​​​​ ，请你将 <code>s</code>​​ <strong>截断</strong> ​，​​​使截断后的句子仅含 <strong>前</strong> <code>k</code>​​​​​​ 个单词。返回 <strong>截断</strong> <code>s</code>​​​​<em>​​ </em>后得到的句子<em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "Hello how are you Contestant", k = 4
<strong>输出：</strong>"Hello how are you"
<strong>解释：</strong>
s 中的单词为 ["Hello", "how" "are", "you", "Contestant"]
前 4 个单词为 ["Hello", "how", "are", "you"]
因此，应当返回 "Hello how are you"
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "What is the solution to this problem", k = 4
<strong>输出：</strong>"What is the solution"
<strong>解释：</strong>
s 中的单词为 ["What", "is" "the", "solution", "to", "this", "problem"]
前 4 个单词为 ["What", "is", "the", "solution"]
因此，应当返回 "What is the solution"</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = "chopper is not a tanuki", k = 5
<strong>输出：</strong>"chopper is not a tanuki"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>k</code> 的取值范围是 <code>[1,  s 中单词的数目]</code></li>
	<li><code>s</code> 仅由大小写英文字母和空格组成</li>
	<li><code>s</code> 中的单词之间由单个空格隔开</li>
	<li>不存在前导或尾随空格</li>
</ul>

## 解题思路（中文）

### 方法一：字符串分割

> **思考**
>
> 要从句子中保留前 $k$ 个单词。按空格切分再拼接，逻辑直接，额外需要存放单词列表的空间。
>
> 语言自带的 $\textit{split}$ 已按空白切开单词，取前 $k$ 个再以空格连接即可，实现与题意一一对应。

将句子按空格拆成单词，再取前 $k$ 个单词拼接回去。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: String Split

> **Thinking**
>
> We must keep the first $k$ words of a sentence. Splitting on spaces and joining them back is direct, at the cost of an intermediate word list.
>
> The language's $\textit{split}$ already tokenizes on whitespace; taking the first $k$ tokens and joining with spaces matches the statement exactly.

Split the sentence by spaces, then join the first $k$ words.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 s 与整数 k"]) --> A["遍历字符串下标 i = 0 到 s.length - 1"]
    A --> B{"s[i] 是空格且递减后 k == 0?"}
    B -->|"是"| C(["截取返回 s.slice(0, i)"])
    B -->|"否"| D{"遍历结束?"}
    D -->|"否"| A
    D -->|"是"| Z(["词数不足或恰好 k 个，返回完整 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1816 Truncate Sentence.js](./1816%20Truncate%20Sentence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/truncate-sentence/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var truncateSentence = function (s, k) {
    for (let i = 0; i < s.length; ++i) {
        if (s[i] === ' ' && --k === 0) {
            return s.slice(0, i);
        }
    }
    return s;
};
```

### Go

> 源码：[1816 Truncate Sentence.go](./1816%20Truncate%20Sentence.go)

```go
// @desc see:https://leetcode.com/problems/truncate-sentence/description/

func truncateSentence(s string, k int) string {
	for i, c := range s {
		if c == ' ' {
			k--
		}
		if k == 0 {
			return s[:i]
		}
	}
	return s
}
```

### Rust

> 源码：[1816 Truncate Sentence.rs](./1816%20Truncate%20Sentence.rs)

```rust
// @desc see:https://leetcode.com/problems/truncate-sentence/description/

impl Solution {
    pub fn truncate_sentence(s: String, k: i32) -> String {
        let mut s = s;
        let bytes = s.as_bytes();
        let mut i = 0;
        let mut k = k;

        while let Some(&c) = bytes.get(i) {
            if c == b' ' {
                k -= 1;

                if k == 0 {
                    s.truncate(i);

                    break;
                }
            }

            i += 1;
        }

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1816](https://leetcode.cn/problems/truncate-sentence/description/) · [LeetCode #1816](https://leetcode.com/problems/truncate-sentence/description/)。
