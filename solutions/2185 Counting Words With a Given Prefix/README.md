# [2185. 统计包含给定前缀的字符串 (Counting Words With a Given Prefix)](https://leetcode.cn/problems/counting-words-with-a-given-prefix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/counting-words-with-a-given-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/counting-words-with-a-given-prefix/description/) | 源码：[JavaScript](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.js) · [Go](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.go) · [Rust](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> 和一个字符串 <code>pref</code> 。</p>

<p>返回 <code>words</code><em> </em>中以 <code>pref</code> 作为 <strong>前缀</strong> 的字符串的数目。</p>

<p>字符串 <code>s</code> 的 <strong>前缀</strong> 就是&nbsp; <code>s</code> 的任一前导连续字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>words = ["pay","<em><strong>at</strong></em>tention","practice","<em><strong>at</strong></em>tend"], <code>pref </code>= "at"
<strong>输出：</strong>2
<strong>解释：</strong>以 "at" 作为前缀的字符串有两个，分别是："<em><strong>at</strong></em>tention" 和 "<em><strong>at</strong></em>tend" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>words = ["leetcode","win","loops","success"], <code>pref </code>= "code"
<strong>输出：</strong>0
<strong>解释：</strong>不存在以 "code" 作为前缀的字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length, pref.length &lt;= 100</code></li>
	<li><code>words[i]</code> 和 <code>pref</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 统计以 $\textit{pref}$ 开头的单词个数。单词数量与长度都不大，对每个词做前缀判断即可。
>
> $\texttt{startswith}$ 比较至多 $|\textit{pref}|$ 个字符。
>
> 答案为真值之和。

根据题目描述，我们遍历字符串数组 `words` 中的每个字符串 $w$，判断其是否以 $\textit{pref}$ 作为前缀，如果是，则答案加一。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是字符串数组 $\textit{words}$ 和字符串 $\textit{pref}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count words that start with $\textit{pref}$. Both the list and the lengths are small, so a direct prefix test per word is enough.
>
> $\texttt{startswith}$ compares at most $|\textit{pref}|$ characters.
>
> The answer is the number of true tests.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words 与前缀 pref"]) --> A["初始化计数 ans = 0"]
    A --> B["遍历 words 中的每个单词 w"]
    B --> C{"w 以 pref 为前缀?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2185 Counting Words With a Given Prefix.js](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/
 */

/**
 * @param {string[]} words
 * @param {string} pref
 * @return {number}
 */
function prefixCount(words, pref) {
    return words.reduce((r, s)=>r += s.startsWith(pref) ? 1 : 0, 0);
}
```

### Go

> 源码：[2185 Counting Words With a Given Prefix.go](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/

func prefixCount(words []string, pref string) (ans int) {
	for _, w := range words {
		if strings.HasPrefix(w, pref) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2185 Counting Words With a Given Prefix.rs](./2185%20Counting%20Words%20With%20a%20Given%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/

impl Solution {
    pub fn prefix_count(words: Vec<String>, pref: String) -> i32 {
        words.iter().filter(|s| s.starts_with(&pref)).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2185](https://leetcode.cn/problems/counting-words-with-a-given-prefix/description/) · [LeetCode #2185](https://leetcode.com/problems/counting-words-with-a-given-prefix/description/)。
