# [966. 元音拼写检查器 (Vowel Spellchecker)](https://leetcode.cn/problems/vowel-spellchecker/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/vowel-spellchecker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/vowel-spellchecker/description/) | 源码：[JavaScript](./966%20Vowel%20Spellchecker.js) · [Go](./966%20Vowel%20Spellchecker.go) · [Rust](./966%20Vowel%20Spellchecker.rs)

## 题目描述

<p>在给定单词列表&nbsp;<code>wordlist</code>&nbsp;的情况下，我们希望实现一个拼写检查器，将查询单词转换为正确的单词。</p>

<p>对于给定的查询单词&nbsp;<code>query</code>，拼写检查器将会处理两类拼写错误：</p>

<ul>
	<li>大小写：如果查询匹配单词列表中的某个单词（<strong>不区分大小写</strong>），则返回的正确单词与单词列表中的大小写相同。
    <ul>
    	<li>例如：<code>wordlist = ["yellow"]</code>, <code>query = "YellOw"</code>: <code>correct = "yellow"</code></li>
    	<li>例如：<code>wordlist = ["Yellow"]</code>, <code>query = "yellow"</code>: <code>correct = "Yellow"</code></li>
    	<li>例如：<code>wordlist = ["yellow"]</code>, <code>query = "yellow"</code>: <code>correct = "yellow"</code></li>
    </ul>
    </li>
    <li>元音错误：如果在将查询单词中的元音 <code>('a', 'e', 'i', 'o', 'u')</code>&nbsp;&nbsp;分别替换为任何元音后，能与单词列表中的单词匹配（<strong>不区分大小写</strong>），则返回的正确单词与单词列表中的匹配项大小写相同。
    <ul>
    	<li>例如：<code>wordlist = ["YellOw"]</code>, <code>query = "yollow"</code>: <code>correct = "YellOw"</code></li>
    	<li>例如：<code>wordlist = ["YellOw"]</code>, <code>query = "yeellow"</code>: <code>correct = ""</code> （无匹配项）</li>
    	<li>例如：<code>wordlist = ["YellOw"]</code>, <code>query = "yllw"</code>: <code>correct = ""</code> （无匹配项）</li>
    </ul>
    </li>
</ul>

<p>此外，拼写检查器还按照以下优先级规则操作：</p>

<ul>
	<li>当查询完全匹配单词列表中的某个单词（<strong>区分大小写</strong>）时，应返回相同的单词。</li>
	<li>当查询匹配到大小写问题的单词时，您应该返回单词列表中的第一个这样的匹配项。</li>
	<li>当查询匹配到元音错误的单词时，您应该返回单词列表中的第一个这样的匹配项。</li>
	<li>如果该查询在单词列表中没有匹配项，则应返回空字符串。</li>
</ul>

<p>给出一些查询 <code>queries</code>，返回一个单词列表 <code>answer</code>，其中 <code>answer[i]</code> 是由查询 <code>query = queries[i]</code> 得到的正确单词。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>wordlist = ["KiTe","kite","hare","Hare"], queries = ["kite","Kite","KiTe","Hare","HARE","Hear","hear","keti","keet","keto"]
<strong>输出：</strong>["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>wordlist = ["yellow"], queries = ["YellOw"]
<b>输出：</b>["yellow"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= wordlist.length, queries.length &lt;= 5000</code></li>
	<li><code>1 &lt;= wordlist[i].length, queries[i].length &lt;= 7</code></li>
	<li><code>wordlist[i]</code>&nbsp;和&nbsp;<code>queries[i]</code>&nbsp;只包含英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 查询按“完全匹配、忽略大小写、元音视为相同”三级规则映射到词表，同级取词表中最先出现者。预处理三张表：原词集合、小写首次出现、元音替换为 `*` 后的首次出现。查询依次查三张表。

我们遍历 $\textit{wordlist}$，将单词按照大小写不敏感、元音不敏感的规则分别存入哈希表 $\textit{low}$ 和 $\textit{pat}$ 中，其中 $\textit{low}$ 的键为单词的小写形式， $\textit{pat}$ 的键为将单词的元音字母替换为 `*` 后的字符串，值为单词本身。用哈希表 $s$ 存储 $\textit{wordlist}$ 中的单词。

遍历 $\textit{queries}$，对于每个单词 $q$，如果 $q$ 在 $s$ 中，说明 $q$ 在 $\textit{wordlist}$ 中，直接将 $q$ 加入答案数组 $\textit{ans}$ 中。

否则，如果 $q$ 的小写形式在 $\textit{low}$ 中，说明 $q$ 在 $\textit{wordlist}$ 中，且大小写不敏感，将 $\textit{low}[q.\textit{lower}()]$ 加入答案数组 $\textit{ans}$ 中。

否则，如果将 $q$ 的元音字母替换为 `*` 后的字符串在 $\textit{pat}$ 中，说明 $q$ 在 $\textit{wordlist}$ 中，且元音不敏感，将 $\textit{pat}[f(q)]$ 加入答案数组 $\textit{ans}$ 中。

否则，说明 $q$ 在 $\textit{wordlist}$ 中，且大小写和元音都不敏感，将空字符串加入答案数组 $\textit{ans}$ 中。

最后返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为 $\textit{wordlist}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A query maps to the word list by exact match, then case-insensitive match, then vowel-insensitive match, taking the earliest word at that level. Build three tables: the original set, the first lowercase occurrence, and the first occurrence after vowels become `*`. Each query probes the tables in that order.

We traverse the $\textit{wordlist}$ and store the words in hash tables $\textit{low}$ and $\textit{pat}$ according to case-insensitive and vowel-insensitive rules, respectively. The key of $\textit{low}$ is the lowercase form of the word, and the key of $\textit{pat}$ is the string obtained by replacing the vowels of the word with `*`, with the value being the word itself. We use the hash table $s$ to store the words in $\textit{wordlist}$.

We traverse $\textit{queries}$, for each word $q$, if $q$ is in $s$, it means $q$ is in $\textit{wordlist}$, and we directly add $q$ to the answer array $\textit{ans}$; otherwise, if the lowercase form of $q$ is in $\textit{low}$, it means $q$ is in $\textit{wordlist}$ and is case-insensitive, and we add $\textit{low}[q.\textit{lower}()]$ to the answer array $\textit{ans}$; otherwise, if the string obtained by replacing the vowels of $q$ with `*` is in $\textit{pat}$, it means $q$ is in $\textit{wordlist}$ and is vowel-insensitive, and we add $\textit{pat}[f(q)]$ to the answer array $\textit{ans}$; otherwise, it means $q$ is not in $\textit{wordlist}$, and we add an empty string to the answer array $\textit{ans}$.

Finally, we return the answer array $\textit{ans}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of $\textit{wordlist}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入词表 wordlist 与 queries"]) --> A["预处理原词集合 exact、小写表 low、元音通配表 pat"]
    A --> B["遍历每个查询词 q"]
    B --> C{"q 在 exact 集合中?"}
    C -->|"是"| G["取原词 q 作为匹配结果"]
    C -->|"否"| D{"q.lower() 在 low 表中?"}
    D -->|"是"| G
    D -->|"否"| E{"元音替 * 后在 pat 表中?"}
    E -->|"是"| G
    E -->|"否"| H["匹配结果为空串"]
    G --> Z(["返回全部查询结果列表"])
    H --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[966 Vowel Spellchecker.js](./966%20Vowel%20Spellchecker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/vowel-spellchecker/description/
 */

/**
 * @param {string[]} wordlist
 * @param {string[]} queries
 * @return {string[]}
 */
function spellchecker(wordlist, queries) {
    const s = new Set(wordlist);
    const low = new Map();
    const pat = new Map();
    const f = (w)=>{
        let res = '';
        for (const c of w){
            if ('aeiou'.includes(c)) {
                res += '*';
            } else {
                res += c;
            }
        }
        return res;
    };
    for (const w of wordlist){
        let t = w.toLowerCase();
        if (!low.has(t)) {
            low.set(t, w);
        }
        t = f(t);
        if (!pat.has(t)) {
            pat.set(t, w);
        }
    }
    const ans = [];
    for (let q of queries){
        if (s.has(q)) {
            ans.push(q);
            continue;
        }
        q = q.toLowerCase();
        if (low.has(q)) {
            ans.push(low.get(q));
            continue;
        }
        q = f(q);
        if (pat.has(q)) {
            ans.push(pat.get(q));
            continue;
        }
        ans.push('');
    }
    return ans;
}
```

### Go

> 源码：[966 Vowel Spellchecker.go](./966%20Vowel%20Spellchecker.go)

```go
// @desc see:https://leetcode.com/problems/vowel-spellchecker/description/

func spellchecker(wordlist []string, queries []string) (ans []string) {
	s := map[string]bool{}
	low := map[string]string{}
	pat := map[string]string{}
	f := func(w string) string {
		res := []byte(w)
		for i := range res {
			if res[i] == 'a' || res[i] == 'e' || res[i] == 'i' || res[i] == 'o' || res[i] == 'u' {
				res[i] = '*'
			}
		}
		return string(res)
	}
	for _, w := range wordlist {
		s[w] = true
		t := strings.ToLower(w)
		if _, ok := low[t]; !ok {
			low[t] = w
		}
		if _, ok := pat[f(t)]; !ok {
			pat[f(t)] = w
		}
	}
	for _, q := range queries {
		if s[q] {
			ans = append(ans, q)
			continue
		}
		q = strings.ToLower(q)
		if s, ok := low[q]; ok {
			ans = append(ans, s)
			continue
		}
		q = f(q)
		if s, ok := pat[q]; ok {
			ans = append(ans, s)
			continue
		}
		ans = append(ans, "")
	}
	return
}
```

### Rust

> 源码：[966 Vowel Spellchecker.rs](./966%20Vowel%20Spellchecker.rs)

```rust
// @desc see:https://leetcode.com/problems/vowel-spellchecker/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn spellchecker(wordlist: Vec<String>, queries: Vec<String>) -> Vec<String> {
        let s: HashSet<String> = wordlist.iter().cloned().collect();
        let mut low: HashMap<String, String> = HashMap::new();
        let mut pat: HashMap<String, String> = HashMap::new();

        let f = |w: &str| -> String {
            w.chars()
                .map(|c| match c {
                    'a' | 'e' | 'i' | 'o' | 'u' => '*',
                    _ => c,
                })
                .collect()
        };

        for w in &wordlist {
            let mut t = w.to_lowercase();
            if !low.contains_key(&t) {
                low.insert(t.clone(), w.clone());
            }
            t = f(&t);
            if !pat.contains_key(&t) {
                pat.insert(t.clone(), w.clone());
            }
        }

        let mut ans: Vec<String> = Vec::new();
        for query in queries {
            if s.contains(&query) {
                ans.push(query);
                continue;
            }
            let mut q = query.to_lowercase();
            if let Some(v) = low.get(&q) {
                ans.push(v.clone());
                continue;
            }
            q = f(&q);
            if let Some(v) = pat.get(&q) {
                ans.push(v.clone());
                continue;
            }
            ans.push("".to_string());
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #966](https://leetcode.cn/problems/vowel-spellchecker/description/) · [LeetCode #966](https://leetcode.com/problems/vowel-spellchecker/description/)。
