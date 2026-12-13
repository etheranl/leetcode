# [3926. 有效单词计数 (Count Valid Word Occurrences)](https://leetcode.cn/problems/count-valid-word-occurrences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-word-occurrences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-word-occurrences/description/) | 源码：[JavaScript](./3926%20Count%20Valid%20Word%20Occurrences.js) · [Go](./3926%20Count%20Valid%20Word%20Occurrences.go) · [Rust](./3926%20Count%20Valid%20Word%20Occurrences.rs)

## 题目描述

<p>给你一个字符串数组 <code>chunks</code>。按顺序将这些字符串拼接起来，形成一个字符串 <code>s</code>。</p>

<p>另给定一个字符串数组 <code>queries</code>。</p>

<p><strong>单词&nbsp;</strong>定义为 <code>s</code> 的一个&nbsp;<strong>子串</strong>，并满足：</p>

<ul>
	<li>由小写英文字母（<code>'a'</code> 到 <code>'z'</code>）组成；</li>
	<li>可以包含连字符（<code>'-'</code>），但仅当每个连字符两侧都被小写英文字母包围时才允许；</li>
	<li>它不是某个同样满足上述条件更长子串的一部分。</li>
</ul>

<p>任何不是小写英文字母或合法连字符的字符都会作为分隔符。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 表示 <code>queries[i]</code> 作为单词在 <code>s</code> 中出现的次数。</p>

<p><strong>子串&nbsp;</strong>是字符串中一个连续的&nbsp;<strong>非空</strong>&nbsp;字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">chunks = ["hello wor","ld hello"], queries = ["hello","world","wor"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>chunks</code> 中的所有字符串拼接后，得到 <code>s = "hello world hello"</code>。</li>
	<li><code>s</code> 中的有效单词为 <code>"hello"</code>（出现两次）和 <code>"world"</code>（出现一次）。</li>
	<li>因此，<code>ans = [2, 1, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">chunks = ["a--b a-","-c"], queries = ["a","b","c"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>chunks</code> 中的所有字符串拼接后，得到 <code>s = "a--b a--c"</code>。</li>
	<li><code>s</code> 中的有效单词为 <code>"a"</code>（出现两次）、<code>"b"</code>（出现一次）和 <code>"c"</code>（出现一次）。</li>
	<li>因此，<code>ans = [2, 1, 1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">chunks = ["hello"], queries = ["hello","ell"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 中唯一的有效单词是 <code>"hello"</code>，出现一次。</li>
	<li>因此，<code>ans = [1, 0]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= chunks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= chunks[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>chunks[i]</code> 可以由小写英文字母、空格和连字符组成。</li>
	<li>所有 <code>chunks</code> 中字符串的总长度不超过 <code>10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i]</code> 是一个有效单词</li>
	<li>所有 <code>queries</code> 中字符串的总长度不超过 <code>10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 块与询问总长均为 $10^5$，不能对每个询问再扫全文。单词由小写字母开头，并以空格或非法连字符结束，因此可在拼接后的文本上一次切分。
>
> 将 $\textit{chunks}$ 拼成 $s$ 后线性扫描：跳过分隔符，向右延伸到空格或「连字符后不再接字母」为止，用哈希表累计单词出现次数。询问只需查表。
>
> 切分与查询均为总长的线性。

我们首先将 $\textit{chunks}$ 中的所有字符串拼接起来，得到字符串 $s$。

由于单词的第一个字母必须是小写英文字母，因此我们可以从左到右扫描字符串 $s$，当遇到一个小写英文字母时，继续向右扫描，如果遇到一个空格或者一个不合法的连字符，则说明我们找到了一个单词。我们将这个单词加入哈希表中，并统计它出现的次数。最后，我们遍历 $\textit{queries}$ 中的每个字符串，查询哈希表中对应的单词出现的次数，并将结果加入答案数组中。

时间复杂度 $O(n + m)$。其中 $n$ 是 $\textit{chunks}$ 中所有字符串的总长度，而 $m$ 是 $\textit{queries}$ 中所有字符串的总长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Chunks and queries each total $10^5$ characters, so we cannot rescan the text per query. A word starts with a letter and ends at a space or an illegal hyphen, so the concatenated text can be tokenized once.
>
> Join $\textit{chunks}$ into $s$ and scan: skip separators, extend until a space or a hyphen that is not followed by a letter, and count tokens in a hash map. Each query is a lookup.
>
> Tokenization and answering are both linear in the total length.

First, we concatenate all strings in $\textit{chunks}$ to obtain a single string $s$.

Since the first character of a valid word must be a lowercase English letter, we scan $s$ from left to right. When we encounter a lowercase English letter, we continue scanning to the right. If we encounter a space or an invalid hyphen, it means we have found a word. We add this word to a hash table and count its occurrences. Finally, we iterate through each string in $\textit{queries}$, look up its count in the hash table, and append the result to the answer array.

The time complexity is $O(n + m)$, where $n$ is the total length of all strings in $\textit{chunks}$, and $m$ is the total length of all strings in $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本块 chunks 与 queries"]) --> A["将 chunks 拼接为完整串 s"]
    A --> B["双指针跳过空格与连字符"]
    B --> C["向右延伸切分合法单词至空格或非法连字符"]
    C --> D["在哈希表 cnt 中累加该单词频次"]
    D --> B
    B -->|"扫描完毕"| Z(["按 queries 查表返回频次数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3926 Count Valid Word Occurrences.js](./3926%20Count%20Valid%20Word%20Occurrences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-word-occurrences/description/
 */

/**
 * @param {string[]} chunks
 * @param {string[]} queries
 * @return {number[]}
 */
function countWordOccurrences(chunks, queries) {
    const s = chunks.join('');
    const n = s.length;
    const cnt = new Map();
    let i = 0;
    while(i < n){
        if (s[i] === ' ' || s[i] === '-') {
            i++;
            continue;
        }
        let j = i;
        while(j < n && s[j] !== ' ' && (s[j] !== '-' || j + 1 < n && s[j + 1] !== ' ' && s[j + 1] !== '-')){
            j++;
        }
        const word = s.substring(i, j);
        cnt.set(word, (cnt.get(word) || 0) + 1);
        i = j;
    }
    return queries.map((q)=>cnt.get(q) || 0);
}
```

### Go

> 源码：[3926 Count Valid Word Occurrences.go](./3926%20Count%20Valid%20Word%20Occurrences.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-word-occurrences/description/

func countWordOccurrences(chunks []string, queries []string) []int {
	s := strings.Join(chunks, "")
	n := len(s)
	cnt := make(map[string]int)
	i := 0
	for i < n {
		if s[i] == ' ' || s[i] == '-' {
			i++
			continue
		}
		j := i
		for j < n && s[j] != ' ' && (s[j] != '-' || (j+1 < n && s[j+1] != ' ' && s[j+1] != '-')) {
			j++
		}
		cnt[s[i:j]]++
		i = j
	}
	ans := make([]int, len(queries))
	for k, q := range queries {
		ans[k] = cnt[q]
	}
	return ans
}
```

### Rust

> 源码：[3926 Count Valid Word Occurrences.rs](./3926%20Count%20Valid%20Word%20Occurrences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-word-occurrences/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_word_occurrences(chunks: Vec<String>, queries: Vec<String>) -> Vec<i32> {
        let s: String = chunks.concat();
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut cnt: HashMap<&str, i32> = HashMap::new();
        let mut i = 0;
        while i < n {
            if bytes[i] == b' ' || bytes[i] == b'-' {
                i += 1;
                continue;
            }
            let mut j = i;
            while j < n
                && bytes[j] != b' '
                && (bytes[j] != b'-'
                    || (j + 1 < n && bytes[j + 1] != b' ' && bytes[j + 1] != b'-'))
            {
                j += 1;
            }
            *cnt.entry(&s[i..j]).or_insert(0) += 1;
            i = j;
        }
        queries
            .iter()
            .map(|q| *cnt.get(q.as_str()).unwrap_or(&0))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3926](https://leetcode.cn/problems/count-valid-word-occurrences/description/) · [LeetCode #3926](https://leetcode.com/problems/count-valid-word-occurrences/description/)。
