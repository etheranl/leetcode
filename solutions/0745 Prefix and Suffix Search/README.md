# [745. 前缀和后缀搜索 (Prefix and Suffix Search)](https://leetcode.cn/problems/prefix-and-suffix-search/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/prefix-and-suffix-search/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prefix-and-suffix-search/description/) | 源码：[JavaScript](./745%20Prefix%20and%20Suffix%20Search.js) · [Go](./745%20Prefix%20and%20Suffix%20Search.go) · [Rust](./745%20Prefix%20and%20Suffix%20Search.rs)

## 题目描述

<p>设计一个包含一些单词的特殊词典，并能够通过前缀和后缀来检索单词。</p>

<p>实现 <code>WordFilter</code> 类：</p>

<ul>
	<li><code>WordFilter(string[] words)</code> 使用词典中的单词 <code>words</code> 初始化对象。</li>
	<li><code>f(string pref, string suff)</code> 返回词典中具有前缀&nbsp;<code>pref</code>&nbsp;和后缀 <code>suff</code>&nbsp;的单词的下标。如果存在不止一个满足要求的下标，返回其中 <strong>最大的下标</strong> 。如果不存在这样的单词，返回 <code>-1</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["WordFilter", "f"]
[[["apple"]], ["a", "e"]]
<strong>输出</strong>
[null, 0]
<strong>解释</strong>
WordFilter wordFilter = new WordFilter(["apple"]);
wordFilter.f("a", "e"); // 返回 0 ，因为下标为 0 的单词：前缀 prefix = "a" 且 后缀 suffix = "e" 。
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 7</code></li>
	<li><code>1 &lt;= pref.length, suff.length &lt;= 7</code></li>
	<li><code>words[i]</code>、<code>pref</code> 和 <code>suff</code> 仅由小写英文字母组成</li>
	<li>最多对函数 <code>f</code> 执行 <code>10<sup>4</sup></code> 次调用</li>
</ul>

## 解题思路（中文）

### 方法一：暴力哈希

> **思考**
>
> 询问同时匹配前缀与后缀的最大下标。词长不超过 $7$，词数与询问均为 $10^4$，把每个词的全部前缀–后缀对预先存起来，询问即可 $O(1)$。
>
> 后出现的词下标更大，按顺序覆盖哈希表即可保留最大下标。空前缀、空后缀也要存，以支持整词匹配的边界。
>
> 键为 $(\textit{pref},\textit{suff})$，值为下标。 $f$ 查表，缺失返回 $-1$。

遍历 $\textit{words}$ 的每个单词 $w$，将 $w$ 的所有前缀、后缀对存放到哈希表中。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Return the largest index whose word has a given prefix and suffix. Words are at most length $7$, so every prefix–suffix pair of every word can be stored, and a query is $O(1)$.
>
> Later words overwrite earlier ones, so the map keeps the largest index. Empty prefix and suffix are stored as well.
>
> Keys are $(\textit{pref},\textit{suff})$. $f$ looks up or returns $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入词典 words"]) --> A["枚举每个词 w[i] 的全部前缀与后缀组合"]
    A --> B["以 pref#suff 为键存入哈希表并覆盖为下标 i"]
    B --> C["接收查询 f(pref, suff)"]
    C --> D["哈希表查询对应键，存在返回下标否则 -1"]
    D --> Z(["输出查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[745 Prefix and Suffix Search.js](./745%20Prefix%20and%20Suffix%20Search.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prefix-and-suffix-search/description/
 */

/**
 * @param {string[]} words
 */
var WordFilter = function(words) {
  this.map = new Map();

  for (let i = 0; i < words.length; i++) {
    let prefix = '';

    for (let j = 0; j <= words[i].length; j++) {
      let suffix = '';

      for (let k = 0; k <= words[i].length; k++) {
        suffix = words[i].slice(k);
        this.map.set(prefix + '#' + suffix, i);
      }

      prefix += words[i][j];
    }
  }
};

/**
 * @param {string} pref
 * @param {string} suff
 * @return {number}
 */
WordFilter.prototype.f = function(pref, suff) {
  const target = `${pref}#${suff}`;
  return this.map.has(target) ? this.map.get(target) : -1;
};
```

### Go

> 源码：[745 Prefix and Suffix Search.go](./745%20Prefix%20and%20Suffix%20Search.go)

```go
// @desc see:https://leetcode.com/problems/prefix-and-suffix-search/description/

type WordFilter struct {
	d map[string]int
}

func Constructor(words []string) WordFilter {
	d := map[string]int{}
	for k, w := range words {
		n := len(w)
		for i := 0; i <= n; i++ {
			a := w[:i]
			for j := 0; j <= n; j++ {
				b := w[j:]
				d[a+"."+b] = k
			}
		}
	}
	return WordFilter{d}
}

func (this *WordFilter) F(pref string, suff string) int {
	if v, ok := this.d[pref+"."+suff]; ok {
		return v
	}
	return -1
}

/**
 * Your WordFilter object will be instantiated and called as such:
 * obj := Constructor(words);
 * param_1 := obj.F(pref,suff);
 */
```

### Rust

> 源码：[745 Prefix and Suffix Search.rs](./745%20Prefix%20and%20Suffix%20Search.rs)

```rust
// @desc see:https://leetcode.com/problems/prefix-and-suffix-search/description/

#[derive(Default)]
struct Node {
    index: u16,
    children: [Option<Box<Self>>; 27],
}

pub struct WordFilter {
    trie: Node,
}

impl WordFilter {
    fn trie_insert(mut node: &mut Node, s: impl IntoIterator<Item = u8>) -> &mut Node {
        for c in s {
            node = node.children[usize::from(c - b'a')].get_or_insert_with(Box::default);
        }

        node
    }

    fn trie_insert_with_index(mut node: &mut Node, s: impl IntoIterator<Item = u8>, index: u16) -> &mut Node {
        node.index = node.index.max(index);

        for c in s {
            node = node.children[usize::from(c - b'a')].get_or_insert_with(Box::default);
            node.index = node.index.max(index);
        }

        node
    }

    fn new(words: Vec<String>) -> Self {
        let mut result = Self { trie: Node::default() };

        for (i, word) in (0..).zip(words) {
            let word = word.into_bytes();

            for suffix_length in 0..=word.len() {
                let suffix = &word[word.len() - suffix_length..];
                let node = Self::trie_insert(&mut result.trie, suffix.iter().copied());
                let node = Self::trie_insert(node, Some(b'z' + 1));
                Self::trie_insert_with_index(node, word.iter().copied(), i);
            }
        }

        result
    }

    fn trie_search(mut node: &Node, s: impl IntoIterator<Item = u8>) -> Option<&Node> {
        for c in s {
            node = node.children[usize::from(c - b'a')].as_deref()?;
        }

        Some(node)
    }

    fn helper(&self, prefix: &str, suffix: &str) -> Option<u16> {
        let node = Self::trie_search(&self.trie, suffix.bytes())?;
        let node = Self::trie_search(node, Some(b'z' + 1))?;

        Self::trie_search(node, prefix.bytes()).map(|node| node.index)
    }

    fn f(&self, prefix: String, suffix: String) -> i32 {
        self.helper(&prefix, &suffix).map_or(-1, Into::into)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #745](https://leetcode.cn/problems/prefix-and-suffix-search/description/) · [LeetCode #745](https://leetcode.com/problems/prefix-and-suffix-search/description/)。
