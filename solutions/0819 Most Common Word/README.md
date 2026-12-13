# [819. 最常见的单词 (Most Common Word)](https://leetcode.cn/problems/most-common-word/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/most-common-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-common-word/description/) | 源码：[JavaScript](./819%20Most%20Common%20Word.js) · [Go](./819%20Most%20Common%20Word.go) · [Rust](./819%20Most%20Common%20Word.rs)

## 题目描述

<p>给你一个字符串 <code>paragraph</code> 和一个表示禁用词的字符串数组 <code>banned</code> ，返回出现频率最高的非禁用词。题目数据 <strong>保证 </strong>至少存在一个非禁用词，且答案<strong> 唯一 </strong>。</p>

<p><code>paragraph</code> 中的单词 <strong>不区分大小写</strong> ，答案应以 <strong>小写 </strong>形式返回。</p>

<p><b>注意</b>&nbsp;单词不包含标点符号。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>paragraph = "Bob hit a ball, the hit BALL flew far after it was hit.", banned = ["hit"]
<strong>输出：</strong>"ball"
<strong>解释：</strong>
"hit" 出现了 3 次，但它是禁用词。
"ball" 出现了两次（没有其他单词出现这么多次），因此它是段落中出现频率最高的非禁用词。
请注意，段落中的单词不区分大小写，
标点符号会被忽略（即使它们紧挨着单词，如 "ball,"），
并且尽管 "hit" 出现的次数更多，但它不能作为答案，因为它是禁用词。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>paragraph = "a.", banned = []
<strong>输出：</strong>"a"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= paragraph.length &lt;= 1000</code></li>
	<li><code>paragraph</code> 由英文字母、空格 <code>' '</code>、和以下符号组成：<code>"!?',;."</code></li>
	<li><code>0 &lt;= banned.length &lt;= 100</code></li>
	<li><code>1 &lt;= banned[i].length &lt;= 10</code></li>
	<li><code>banned[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：正则匹配/双指针 + 哈希表

> **思考**
>
> 要在段落中统计单词频率并排除禁用表，同时标点视为分隔符。段落长度 $\le 1000$，先规范化再计数即可。
>
> 将段落转小写后用正则取出连续字母作为单词，计数后按频率从高到低跳过禁用词，返回第一个合法单词。

正则匹配（或双指针）找出所有单词，用哈希表统计每个单词出现的频率，找到出现未在 banned 中出现且频率最大的单词。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need word frequencies in the paragraph, ignoring punctuation and a banned list. The paragraph is at most $1000$ characters, so normalize then count.
>
> Lowercase the text, extract alphabetic tokens, and return the most frequent word that is not banned.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入段落 paragraph 与禁用词 banned"]) --> A["banned 存入集合，段落转小写并切分出单词"]
    A --> B["遍历每个非空单词 word"]
    B --> C{"word 是否在 banned 中?"}
    C -->|"是"| D["忽略该禁用词"]
    C -->|"否"| E["哈希表计数 + 1 并同步维护最高频词"]
    D --> F{"全部单词处理完成?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回出现次数最多的合法单词"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[819 Most Common Word.js](./819%20Most%20Common%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-common-word/description/
 */

/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
function mostCommonWord(paragraph, banned) {
    const s = paragraph.toLocaleLowerCase();
    const map = new Map();
    const set = new Set(banned);
    for (const word of s.split(/[^A-z]/)){
        if (word === '' || set.has(word)) {
            continue;
        }
        map.set(word, (map.get(word) ?? 0) + 1);
    }
    return [
        ...map.entries()
    ].reduce((r, v)=>v[1] > r[1] ? v : r, [
        '',
        0
    ])[0];
}
```

### Go

> 源码：[819 Most Common Word.go](./819%20Most%20Common%20Word.go)

```go
// @desc see:https://leetcode.com/problems/most-common-word/description/

func mostCommonWord(paragraph string, banned []string) string {
	s := make(map[string]bool)
	for _, w := range banned {
		s[w] = true
	}
	counter := make(map[string]int)
	var ans string
	for i, mx, n := 0, 0, len(paragraph); i < n; {
		if !unicode.IsLetter(rune(paragraph[i])) {
			i++
			continue
		}
		j := i
		var word []byte
		for j < n && unicode.IsLetter(rune(paragraph[j])) {
			word = append(word, byte(unicode.ToLower(rune(paragraph[j]))))
			j++
		}
		i = j + 1
		t := string(word)
		if s[t] {
			continue
		}
		counter[t]++
		if counter[t] > mx {
			ans = t
			mx = counter[t]
		}
	}
	return ans
}
```

### Rust

> 源码：[819 Most Common Word.rs](./819%20Most%20Common%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/most-common-word/description/

use std::collections::{HashMap, HashSet};
impl Solution {
    pub fn most_common_word(mut paragraph: String, banned: Vec<String>) -> String {
        paragraph.make_ascii_lowercase();
        let banned: HashSet<&str> = banned.iter().map(String::as_str).collect();
        let mut map = HashMap::new();
        for word in paragraph.split(|c| !matches!(c, 'a'..='z')) {
            if word.is_empty() || banned.contains(word) {
                continue;
            }
            let val = map.get(&word).unwrap_or(&0) + 1;
            map.insert(word, val);
        }
        map.into_iter()
            .max_by_key(|&(_, v)| v)
            .unwrap()
            .0
            .to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #819](https://leetcode.cn/problems/most-common-word/description/) · [LeetCode #819](https://leetcode.com/problems/most-common-word/description/)。
