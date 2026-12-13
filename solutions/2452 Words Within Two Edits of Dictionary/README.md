# [2452. 距离字典两次编辑以内的单词 (Words Within Two Edits of Dictionary)](https://leetcode.cn/problems/words-within-two-edits-of-dictionary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/words-within-two-edits-of-dictionary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/) | 源码：[JavaScript](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.js) · [Go](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.go) · [Rust](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.rs)

## 题目描述

<p>给你两个字符串数组&nbsp;<code>queries</code> 和&nbsp;<code>dictionary</code>&nbsp;。数组中所有单词都只包含小写英文字母，且长度都相同。</p>

<p>一次 <strong>编辑</strong>&nbsp;中，你可以从 <code>queries</code>&nbsp;中选择一个单词，将任意一个字母修改成任何其他字母。从&nbsp;<code>queries</code>&nbsp;中找到所有满足以下条件的字符串：<strong>不超过</strong>&nbsp;两次编辑内，字符串与&nbsp;<code>dictionary</code>&nbsp;中某个字符串相同。</p>

<p>请你返回<em>&nbsp;</em><code>queries</code>&nbsp;中的单词列表，这些单词距离&nbsp;<code>dictionary</code>&nbsp;中的单词&nbsp;<strong>编辑次数</strong>&nbsp;不超过&nbsp;<strong>两次</strong>&nbsp;。单词返回的顺序需要与&nbsp;<code>queries</code>&nbsp;中原本顺序相同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>queries = ["word","note","ants","wood"], dictionary = ["wood","joke","moat"]
<b>输出：</b>["word","note","wood"]
<strong>解释：</strong>
- 将 "word" 中的 'r' 换成 'o' ，得到 dictionary 中的单词 "wood" 。
- 将 "note" 中的 'n' 换成 'j' 且将 't' 换成 'k' ，得到 "joke" 。
- "ants" 需要超过 2 次编辑才能得到 dictionary 中的单词。
- "wood" 不需要修改（0 次编辑），就得到 dictionary 中相同的单词。
所以我们返回 ["word","note","wood"] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>queries = ["yes"], dictionary = ["not"]
<b>输出：</b>[]
<strong>解释：</strong>
"yes" 需要超过 2 次编辑才能得到 "not" 。
所以我们返回空数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length, dictionary.length &lt;= 100</code></li>
	<li><code>n == queries[i].length == dictionary[j].length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li>所有&nbsp;<code>queries[i]</code> 和&nbsp;<code>dictionary[j]</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 两组各至多 $100$、单词长至多 $100$，对每个查询扫描词典，统计对应位置不等的个数，小于 $3$ 即合法。找到一个匹配即可收入答案并跳出。

我们直接遍历数组 $\textit{queries}$ 中的每个单词 $s$，再遍历数组 $\textit{dictionary}$ 中的每个单词 $t$，如果存在一个单词 $t$ 与 $s$ 的编辑距离小于 $3$，则将 $s$ 加入答案数组中，然后退出内层循环的遍历。如果不存在这样的单词 $t$，则继续遍历下一个单词 $s$。

时间复杂度 $O(mnl)$。其中 $m$ 和 $n$ 分别是数组 $\textit{queries}$ 和 $\textit{dictionary}$ 的长度，而 $l$ 是单词的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> At most $100$ queries and dictionary words of length $\le 100$. For each query, count mismatches against each dictionary word; fewer than three is allowed. Accept the query on the first hit.

We directly traverse each word $s$ in the array $\textit{queries}$, and then traverse each word $t$ in the array $\textit{dictionary}$. If there exists a word $t$ whose edit distance from $s$ is less than $3$, we add $s$ to the answer array and then exit the inner loop. If there is no such word $t$, we continue to traverse the next word $s$.

The time complexity is $O(mnl)$, where $m$ and $n$ are the lengths of the arrays $\textit{queries}$ and $\textit{dictionary}$ respectively, and $l$ is the length of the word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 queries 与 dictionary"]) --> A["遍历查询单词 s"]
    A --> B["依次扫描词典单词 t 统计失配数 diff"]
    B --> C{"存在 t 使 diff 小于 3?"}
    C -->|"是"| D["将 s 加入答案数组并跳出内层循环"]
    C -->|"否"| E["跳过当前 s 继续下一查询"]
    D --> A
    E --> A
    A -->|"遍历结束"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2452 Words Within Two Edits of Dictionary.js](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/
 */

/**
 * @param {string[]} queries
 * @param {string[]} dictionary
 * @return {string[]}
 */
function twoEditWords(queries, dictionary) {
    const n = queries[0].length;
    return queries.filter((s)=>{
        for (const t of dictionary){
            let diff = 0;
            for(let i = 0; i < n; ++i){
                if (s[i] !== t[i]) {
                    ++diff;
                }
            }
            if (diff < 3) {
                return true;
            }
        }
        return false;
    });
}
```

### Go

> 源码：[2452 Words Within Two Edits of Dictionary.go](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.go)

```go
// @desc see:https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/

func twoEditWords(queries []string, dictionary []string) (ans []string) {
	for _, s := range queries {
		for _, t := range dictionary {
			cnt := 0
			for i := range s {
				if s[i] != t[i] {
					cnt++
				}
			}
			if cnt < 3 {
				ans = append(ans, s)
				break
			}
		}
	}
	return
}
```

### Rust

> 源码：[2452 Words Within Two Edits of Dictionary.rs](./2452%20Words%20Within%20Two%20Edits%20of%20Dictionary.rs)

```rust
// @desc see:https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/

impl Solution {
    pub fn two_edit_words(queries: Vec<String>, dictionary: Vec<String>) -> Vec<String> {
        queries
            .into_iter()
            .filter(|s| {
                dictionary
                    .iter()
                    .any(|t| s.chars().zip(t.chars()).filter(|&(a, b)| a != b).count() < 3)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2452](https://leetcode.cn/problems/words-within-two-edits-of-dictionary/description/) · [LeetCode #2452](https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/)。
