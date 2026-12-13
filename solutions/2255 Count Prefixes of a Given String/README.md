# [2255. 统计是给定字符串前缀的字符串数目 (Count Prefixes of a Given String)](https://leetcode.cn/problems/count-prefixes-of-a-given-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-prefixes-of-a-given-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-prefixes-of-a-given-string/description/) | 源码：[JavaScript](./2255%20Count%20Prefixes%20of%20a%20Given%20String.js) · [Go](./2255%20Count%20Prefixes%20of%20a%20Given%20String.go) · [Rust](./2255%20Count%20Prefixes%20of%20a%20Given%20String.rs)

## 题目描述

<p>给你一个字符串数组&nbsp;<code>words</code>&nbsp;和一个字符串&nbsp;<code>s</code>&nbsp;，其中&nbsp;<code>words[i]</code> 和&nbsp;<code>s</code>&nbsp;只包含 <strong>小写英文字母</strong>&nbsp;。</p>

<p>请你返回 <code>words</code>&nbsp;中是字符串 <code>s</code>&nbsp;<strong>前缀&nbsp;</strong>的 <strong>字符串数目</strong>&nbsp;。</p>

<p>一个字符串的 <strong>前缀</strong>&nbsp;是出现在字符串开头的子字符串。<strong>子字符串</strong>&nbsp;是一个字符串中的连续一段字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>words = ["a","b","c","ab","bc","abc"], s = "abc"
<b>输出：</b>3
<strong>解释：</strong>
words 中是 s = "abc" 前缀的字符串为：
"a" ，"ab" 和 "abc" 。
所以 words 中是字符串 s 前缀的字符串数目为 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>words = ["a","a"], s = "aa"
<b>输出：</b>2
<strong>解释：
</strong>两个字符串都是 s 的前缀。
注意，相同的字符串可能在 words 中出现多次，它们应该被计数多次。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length, s.length &lt;= 10</code></li>
	<li><code>words[i]</code> 和&nbsp;<code>s</code>&nbsp;<strong>只</strong>&nbsp;包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 统计 $\textit{words}$ 中有多少个串是 $s$ 的前缀。词数与串长均不超过 $10^3$ 与 $10$，对每个词判断 $s$ 是否以其开头即可，无需字典树。
>
> 直接调用 $\textit{startswith}$，命中则计入。总比较次数与词数乘 $s$ 长度同阶。

我们直接遍历数组 $\textit{words}$，对于每个字符串 $w$，判断 $s$ 是否以 $w$ 为前缀，如果是则答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是数组 $\textit{words}$ 的长度和字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal Counting

> **Thinking**
>
> Count how many words are prefixes of $s$. There are at most $10^3$ words and length at most $10$, so a prefix test per word is enough; a trie is unnecessary.
>
> $\textit{startswith}$ returns whether $s$ begins with $w$. The work is proportional to the number of words times $|s|$.

We directly traverse the array words, and for each string w, we check if s starts with w as a prefix. If it does, we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the array words and the string s, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words 与串 s"]) --> A["初始化前缀计数 ans = 0"]
    A --> B["依次取出单词 w"]
    B --> C{"s 以 w 为前缀?"}
    C -->|"是"| D["ans 加一"]
    C -->|"否"| B
    D --> B
    B -->|"遍历完成"| Z(["返回总前缀数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2255 Count Prefixes of a Given String.js](./2255%20Count%20Prefixes%20of%20a%20Given%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-prefixes-of-a-given-string/description/
 */

/**
 * @param {string[]} words
 * @param {string} s
 * @return {number}
 */
function countPrefixes(words, s) {
    return words.filter((w)=>s.startsWith(w)).length;
}
```

### Go

> 源码：[2255 Count Prefixes of a Given String.go](./2255%20Count%20Prefixes%20of%20a%20Given%20String.go)

```go
// @desc see:https://leetcode.com/problems/count-prefixes-of-a-given-string/description/

func countPrefixes(words []string, s string) (ans int) {
	for _, w := range words {
		if strings.HasPrefix(s, w) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2255 Count Prefixes of a Given String.rs](./2255%20Count%20Prefixes%20of%20a%20Given%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/count-prefixes-of-a-given-string/description/

impl Solution {
    pub fn count_prefixes(words: Vec<String>, s: String) -> i32 {
        words.iter().filter(|w| s.starts_with(w.as_str())).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2255](https://leetcode.cn/problems/count-prefixes-of-a-given-string/description/) · [LeetCode #2255](https://leetcode.com/problems/count-prefixes-of-a-given-string/description/)。
