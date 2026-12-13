# [288. 单词的唯一缩写 (Unique Word Abbreviation) 🔒](https://leetcode.cn/problems/unique-word-abbreviation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-word-abbreviation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-word-abbreviation/description/) | 源码：[JavaScript](./288%20Unique%20Word%20Abbreviation.js) · [Go](./288%20Unique%20Word%20Abbreviation.go) · [Rust](./288%20Unique%20Word%20Abbreviation.rs)

## 题目描述

<p>单词的 <strong>缩写</strong> 需要遵循 <起始字母><中间字母数><结尾字母> 这样的格式。如果单词只有两个字符，那么它就是它自身的 <strong>缩写</strong> 。</p>

<p>以下是一些单词缩写的范例：</p>

<ul>
	<li><code>dog --> d1g</code> 因为第一个字母 <code>'d'</code> 和最后一个字母 <code>'g'</code> 之间有 <code>1</code> 个字母</li>
	<li><code>internationalization --> i18n</code> 因为第一个字母 <code>'i'</code> 和最后一个字母 <code>'n'</code> 之间有 <code>18</code> 个字母</li>
	<li><code>it --> it</code> 单词只有两个字符，它就是它自身的 <strong>缩写</strong></li>
</ul>

<p> </p>

<p>实现 <code>ValidWordAbbr</code> 类：</p>

<ul>
	<li><code>ValidWordAbbr(String[] dictionary)</code> 使用单词字典 <code>dictionary</code> 初始化对象</li>
	<li><code>boolean isUnique(string word)</code> 如果满足下述任意一个条件，返回 <code>true</code> ；否则，返回 <code>false</code> ：
	<ul>
		<li>字典 <code>dictionary</code> 中没有任何其他单词的 <strong>缩写</strong> 与该单词 <code>word</code> 的 <strong>缩写</strong> 相同。</li>
		<li>字典 <code>dictionary</code> 中的所有 <strong>缩写</strong> 与该单词 <code>word</code> 的 <strong>缩写</strong> 相同的单词都与 <code>word</code> <strong>相同</strong> 。</li>
	</ul>
	</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["ValidWordAbbr", "isUnique", "isUnique", "isUnique", "isUnique", "isUnique"]
[[["deer", "door", "cake", "card"]], ["dear"], ["cart"], ["cane"], ["make"], ["cake"]]
<strong>输出
</strong>[null, false, true, false, true, true]

<strong>解释</strong>
ValidWordAbbr validWordAbbr = new ValidWordAbbr(["deer", "door", "cake", "card"]);
validWordAbbr.isUnique("dear"); // 返回 false，字典中的 "deer" 与输入 "dear" 的缩写都是 "d2r"，但这两个单词不相同
validWordAbbr.isUnique("cart"); // 返回 true，字典中不存在缩写为 "c2t" 的单词
validWordAbbr.isUnique("cane"); // 返回 false，字典中的 "cake" 与输入 "cane" 的缩写都是 "c2e"，但这两个单词不相同
validWordAbbr.isUnique("make"); // 返回 true，字典中不存在缩写为 "m2e" 的单词
validWordAbbr.isUnique("cake"); // 返回 true，因为 "cake" 已经存在于字典中，并且字典中没有其他缩写为 "c2e" 的单词
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= dictionary.length <= 3 * 10<sup>4</sup></code></li>
	<li><code>1 <= dictionary[i].length <= 20</code></li>
	<li><code>dictionary[i]</code> 由小写英文字母组成</li>
	<li><code>1 <= word <= 20</code></li>
	<li><code>word</code> 由小写英文字母组成</li>
	<li>最多调用 <code>5000</code> 次 <code>isUnique</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 缩写由首尾字母夹中间长度构成，多次查询应对字典预处理。按缩写把原词收入集合。
>
> 查询时若该缩写未出现，或集合里只有查询词本身，则唯一。

根据题目描述，我们定义一个函数 $\textit{abbr}(s)$，它的功能是计算单词 $s$ 的缩写。如果单词 $s$ 的长度小于 $3$，那么它的缩写就是它本身；否则，它的缩写是它的首字母 + (它的长度 - 2) + 它的尾字母。

接下来，我们定义一个哈希表 $d$，它的键是单词的缩写，值是一个集合，集合中的元素是所有缩写为该键的单词。我们遍历给定的单词字典，对于字典中的每个单词 $s$，我们求出它的缩写 $\textit{abbr}(s)$，并将 $s$ 添加到 $d[\textit{abbr}(s)]$ 中。

在判断单词 $\textit{word}$ 是否满足题目要求时，我们求出它的缩写 $\textit{abbr}(\textit{word})$，如果 $\textit{abbr}(\textit{word})$ 不在哈希表 $d$ 中，那么 $\textit{word}$ 满足题目要求；否则，我们判断 $d[\textit{abbr}(\textit{word})]$ 中是否只有一个元素，如果 $d[\textit{abbr}(\textit{word})]$ 中只有一个元素且该元素就是 $\textit{word}$，那么 $\textit{word}$ 满足题目要求。

时间复杂度方面，初始化哈希表的时间复杂度是 $O(n)$，其中 $n$ 是单词字典的长度；判断单词是否满足题目要求的时间复杂度是 $O(1)$。空间复杂度方面，哈希表的空间复杂度是 $O(n)$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> An abbreviation is the first and last letters with the middle length. Queries should reuse a dictionary index: map each abbreviation to the set of words.
>
> A word is unique if its abbreviation is unseen, or the set contains only that word.

According to the problem description, we define a function $\textit{abbr}(s)$, which calculates the abbreviation of the word $s$. If the length of the word $s$ is less than $3$, then its abbreviation is itself; otherwise, its abbreviation is its first letter + (its length - 2) + its last letter.

Next, we define a hash table $d$, where the key is the abbreviation of the word, and the value is a set, the elements of which are all words abbreviated as that key. We traverse the given word dictionary, and for each word $s$ in the dictionary, we calculate its abbreviation $\textit{abbr}(s)$, and add $s$ to $d[\textit{abbr}(s)]$.

When judging whether the word $\textit{word}$ meets the requirements of the problem, we calculate its abbreviation $\textit{abbr}(\textit{word})$. If $\textit{abbr}(\textit{word})$ is not in the hash table $d$, then $\textit{word}$ meets the requirements of the problem; otherwise, we judge whether there is only one element in $d[\textit{abbr}(\textit{word})]$. If there is only one element in $d[\textit{abbr}(\textit{word})]$ and that element is $\textit{word}$, then $\textit{word}$ meets the requirements of the problem.

In terms of time complexity, the time complexity of initializing the hash table is $O(n)$, where $n$ is the length of the word dictionary; the time complexity of judging whether a word meets the requirements of the problem is $O(1)$. In terms of space complexity, the space complexity of the hash table is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字典 dictionary"]) --> A["对每词生成缩写 abbr (长度小于3取原词)"]
    A --> B["哈希表 d[abbr] 收集对应原词集合"]
    B --> C(["isUnique(word): 计算 wAbbr = abbr(word)"])
    C --> D{"d 中存在 wAbbr?"}
    D -->|"否"| E(["返回 true"])
    D -->|"是"| F{"d[wAbbr] 仅含 word 本身?"}
    F -->|"是"| E
    F -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[288 Unique Word Abbreviation.js](./288%20Unique%20Word%20Abbreviation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-word-abbreviation/description/
 */

class ValidWordAbbr {
    d = new Map();
    constructor(dictionary){
        for (const s of dictionary){
            const abbr = this.abbr(s);
            if (!this.d.has(abbr)) {
                this.d.set(abbr, new Set());
            }
            this.d.get(abbr).add(s);
        }
    }
    isUnique(word) {
        const ws = this.d.get(this.abbr(word));
        return ws === undefined || ws.size === 1 && ws.has(word);
    }
    abbr(s) {
        const n = s.length;
        return n < 3 ? s : s[0] + (n - 2) + s[n - 1];
    }
}
```

### Go

> 源码：[288 Unique Word Abbreviation.go](./288%20Unique%20Word%20Abbreviation.go)

```go
// @desc see:https://leetcode.com/problems/unique-word-abbreviation/description/

type ValidWordAbbr struct {
	d map[string]map[string]bool
}

func Constructor(dictionary []string) ValidWordAbbr {
	d := make(map[string]map[string]bool)
	for _, s := range dictionary {
		abbr := abbr(s)
		if _, ok := d[abbr]; !ok {
			d[abbr] = make(map[string]bool)
		}
		d[abbr][s] = true
	}
	return ValidWordAbbr{d}
}

func (this *ValidWordAbbr) IsUnique(word string) bool {
	ws := this.d[abbr(word)]
	return ws == nil || (len(ws) == 1 && ws[word])
}

func abbr(s string) string {
	n := len(s)
	if n < 3 {
		return s
	}
	return fmt.Sprintf("%c%d%c", s[0], n-2, s[n-1])
}

/**
 * Your ValidWordAbbr object will be instantiated and called as such:
 * obj := Constructor(dictionary);
 * param_1 := obj.IsUnique(word);
 */
```

### Rust

> 源码：[288 Unique Word Abbreviation.rs](./288%20Unique%20Word%20Abbreviation.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-word-abbreviation/description/

use std::collections::hash_map::DefaultHasher;
use std::collections::HashMap;
use std::collections::HashSet;
use std::hash::Hasher;

struct ValidWordAbbr {
    abbr: HashMap<u64, HashSet<String>>,
}

impl ValidWordAbbr {
    fn new(dictionary: Vec<String>) -> Self {
        let mut abbr: HashMap<u64, HashSet<String>> = HashMap::new();
        for s in dictionary {
            let hash = Self::abbr_hash(&s);
            abbr.entry(hash).or_default().insert(s);
        }
        ValidWordAbbr { abbr }
    }

    fn abbr_hash(s: &str) -> u64 {
        let s: Vec<u8> = s.bytes().collect();
        let n = s.len();
        let mut hasher = DefaultHasher::new();
        if !s.is_empty() {
            hasher.write_u8(s[0]);
            hasher.write_usize(s.len());
            hasher.write_u8(s[n - 1]);
            hasher.finish()
        } else {
            0
        }
    }

    fn is_unique(&self, word: String) -> bool {
        let hash = Self::abbr_hash(&word);
        if let Some(set) = self.abbr.get(&hash) {
            set.contains(&word) && set.len() == 1
        } else {
            true
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #288](https://leetcode.cn/problems/unique-word-abbreviation/description/) · [LeetCode #288](https://leetcode.com/problems/unique-word-abbreviation/description/)。
