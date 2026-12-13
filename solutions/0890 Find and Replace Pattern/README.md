# [890. 查找和替换模式 (Find and Replace Pattern)](https://leetcode.cn/problems/find-and-replace-pattern/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-and-replace-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-and-replace-pattern/description/) | 源码：[JavaScript](./890%20Find%20and%20Replace%20Pattern.js) · [Go](./890%20Find%20and%20Replace%20Pattern.go) · [Rust](./890%20Find%20and%20Replace%20Pattern.rs)

## 题目描述

<p>你有一个单词列表&nbsp;<code>words</code>&nbsp;和一个模式&nbsp;&nbsp;<code>pattern</code>，你想知道 <code>words</code> 中的哪些单词与模式匹配。</p>

<p>如果存在字母的排列 <code>p</code>&nbsp;，使得将模式中的每个字母 <code>x</code> 替换为 <code>p(x)</code> 之后，我们就得到了所需的单词，那么单词与模式是匹配的。</p>

<p><em>（回想一下，字母的排列是从字母到字母的双射：每个字母映射到另一个字母，没有两个字母映射到同一个字母。）</em></p>

<p>返回 <code>words</code> 中与给定模式匹配的单词列表。</p>

<p>你可以按任何顺序返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>words = ["abc","deq","mee","aqq","dkd","ccc"], pattern = "abb"
<strong>输出：</strong>["mee","aqq"]
<strong>解释：
</strong>"mee" 与模式匹配，因为存在排列 {a -&gt; m, b -&gt; e, ...}。
"ccc" 与模式不匹配，因为 {a -&gt; c, b -&gt; c, ...} 不是排列。
因为 a 和 b 映射到同一个字母。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt;= 20</code></li>
	<li><code>1 &lt;= words.length &lt;= 50</code></li>
	<li><code>words[i].length == pattern.length</code></li>
	<li><code>pattern</code> 和&nbsp;<code>words[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 判断单词与模式是否存在双射。词数与长度都很小，对每个词做一次映射检查即可。
>
> 同步扫描两串，用两个数组记下字母首次绑定的位置编号；编号不同则不是同一映射。双向同时记录可避免多对一。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A word matches the pattern iff there is a bijection between letters. Words are few and short, so one mapping check per word is enough.
>
> Scan both strings and store the first-binding index of each letter in two arrays; unequal indices mean the mapping disagrees. Recording both directions blocks many-to-one maps.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words 与模式串 pattern"]) --> A["遍历每个候选单词 word"]
    A --> B["初始化双向映射表 map1, map2，同步扫描下标 i"]
    B --> C{"map1[word[i]] == map2[pattern[i]]?"}
    C -->|"否"| D["映射冲突，淘汰当前单词"]
    C -->|"是"| E["更新双向映射为当前下标 i，继续下一位"]
    E -->|"全串匹配"| F["将 word 加入结果集 ans"]
    D --> A
    F --> Z(["返回所有匹配模式串的单词 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[890 Find and Replace Pattern.js](./890%20Find%20and%20Replace%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-and-replace-pattern/description/
 */

/**
 * @param {string[]} words
 * @param {string} pattern
 * @return {string[]}
 */
function findAndReplacePattern(words, pattern) {
    return words.filter((word)=>{
        const map1 = new Map();
        const map2 = new Map();
        for(let i = 0; i < word.length; i++){
            if (map1.get(word[i]) !== map2.get(pattern[i])) {
                return false;
            }
            map1.set(word[i], i);
            map2.set(pattern[i], i);
        }
        return true;
    });
}
```

### Go

> 源码：[890 Find and Replace Pattern.go](./890%20Find%20and%20Replace%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/find-and-replace-pattern/description/

func findAndReplacePattern(words []string, pattern string) []string {
	match := func(s, t string) bool {
		m1, m2 := make([]int, 128), make([]int, 128)
		for i := 0; i < len(s); i++ {
			if m1[s[i]] != m2[t[i]] {
				return false
			}
			m1[s[i]] = i + 1
			m2[t[i]] = i + 1
		}
		return true
	}
	var ans []string
	for _, word := range words {
		if match(word, pattern) {
			ans = append(ans, word)
		}
	}
	return ans
}
```

### Rust

> 源码：[890 Find and Replace Pattern.rs](./890%20Find%20and%20Replace%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/find-and-replace-pattern/description/

use std::collections::HashMap;
impl Solution {
    pub fn find_and_replace_pattern(words: Vec<String>, pattern: String) -> Vec<String> {
        let pattern = pattern.as_bytes();
        let n = pattern.len();
        words
            .into_iter()
            .filter(|word| {
                let word = word.as_bytes();
                let mut map1 = HashMap::new();
                let mut map2 = HashMap::new();
                for i in 0..n {
                    if map1.get(&word[i]).unwrap_or(&n) != map2.get(&pattern[i]).unwrap_or(&n) {
                        return false;
                    }
                    map1.insert(word[i], i);
                    map2.insert(pattern[i], i);
                }
                true
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #890](https://leetcode.cn/problems/find-and-replace-pattern/description/) · [LeetCode #890](https://leetcode.com/problems/find-and-replace-pattern/description/)。
