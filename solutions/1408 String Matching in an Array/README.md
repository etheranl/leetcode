# [1408. 数组中的字符串匹配 (String Matching in an Array)](https://leetcode.cn/problems/string-matching-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/string-matching-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-matching-in-an-array/description/) | 源码：[JavaScript](./1408%20String%20Matching%20in%20an%20Array.js) · [Go](./1408%20String%20Matching%20in%20an%20Array.go) · [Rust](./1408%20String%20Matching%20in%20an%20Array.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> ，数组中的每个字符串都可以看作是一个单词。请你按 <strong>任意</strong> 顺序返回 <code>words</code> 中是其他单词的 <span data-keyword="substring-nonempty">子字符串</span> 的所有单词。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["mass","as","hero","superhero"]
<strong>输出：</strong>["as","hero"]
<strong>解释：</strong>"as" 是 "mass" 的子字符串，"hero" 是 "superhero" 的子字符串。
["hero","as"] 也是有效的答案。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["leetcode","et","code"]
<strong>输出：</strong>["et","code"]
<strong>解释：</strong>"et" 和 "code" 都是 "leetcode" 的子字符串。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["blue","green","bu"]
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 30</code></li>
	<li><code>words[i]</code> 仅包含小写英文字母。</li>
	<li>题目数据 <strong>保证</strong> <code>words</code>&nbsp;的每个字符串都是独一无二的。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n\le 100$ 且每个词长度不超过 $30$，对每个词检查它是否出现在其余某个词中，时间约为 $O(n^2L^2)$，约束下可以接受。
>
> 不必构造字典树或 KMP：词互不相同，直接双重枚举并用子串判定即可收集答案。

我们直接枚举所有的字符串 $\textit{words}[i]$，判断其是否为其他字符串的子串，如果是，将其加入答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(n)$。其中 $n$ 为字符串数组的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> $n\le 100$ and each word has length at most $30$, so testing whether each word occurs in another is about $O(n^2L^2)$ and fits the limits.
>
> Words are unique, so a double loop with a substring test is enough; a trie or KMP is unnecessary.

We directly enumerate all strings $\textit{words}[i]$, and check whether it is a substring of other strings. If it is, we add it to the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(n)$, where $n$ is the length of the string array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化结果列表 ans"]
    A --> B["外层枚举待检验字符串 words[i]"]
    B --> C["内层枚举另一字符串 words[j]（j ≠ i）"]
    C --> D{"words[i] 是 words[j] 的子串?"}
    D -->|"是"| E["将 words[i] 加入 ans 并跳出内层"]
    D -->|"否"| F{"内层 j 未遍历完?"}
    F -->|"是"| C
    E --> G{"还有下一个 i?"}
    F -->|"否"| G
    G -->|"是"| B
    G -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1408 String Matching in an Array.js](./1408%20String%20Matching%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-matching-in-an-array/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
function stringMatching(words) {
    const ans = [];
    const n = words.length;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (words[j].includes(words[i]) && i !== j) {
                ans.push(words[i]);
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1408 String Matching in an Array.go](./1408%20String%20Matching%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/string-matching-in-an-array/description/

func stringMatching(words []string) []string {
	ans := []string{}
	for i, w1 := range words {
		for j, w2 := range words {
			if i != j && strings.Contains(w2, w1) {
				ans = append(ans, w1)
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1408 String Matching in an Array.rs](./1408%20String%20Matching%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/string-matching-in-an-array/description/

impl Solution {
    pub fn string_matching(words: Vec<String>) -> Vec<String> {
        let mut ans = Vec::new();
        let n = words.len();
        for i in 0..n {
            for j in 0..n {
                if i != j && words[j].contains(&words[i]) {
                    ans.push(words[i].clone());
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1408](https://leetcode.cn/problems/string-matching-in-an-array/description/) · [LeetCode #1408](https://leetcode.com/problems/string-matching-in-an-array/description/)。
