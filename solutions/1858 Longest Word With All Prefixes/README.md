# [1858. 包含所有前缀的最长单词 (Longest Word With All Prefixes) 🔒](https://leetcode.cn/problems/longest-word-with-all-prefixes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-word-with-all-prefixes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-word-with-all-prefixes/description/) | 源码：[JavaScript](./1858%20Longest%20Word%20With%20All%20Prefixes.js) · [Go](./1858%20Longest%20Word%20With%20All%20Prefixes.go) · [Rust](./1858%20Longest%20Word%20With%20All%20Prefixes.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>words</code>，找出&nbsp;<code>words</code>&nbsp;中<strong>所有的前缀</strong>都在&nbsp;<code>words</code>&nbsp;中的<strong>最长</strong>字符串。</p>

<ul>
	<li>例如，令&nbsp;<code>words = ["a", "app", "ap"]</code>。字符串&nbsp;<code>"app"</code>&nbsp;含前缀&nbsp;<code>"ap"</code>&nbsp;和&nbsp;<code>"a"</code>&nbsp;，都在&nbsp;<code>words</code>&nbsp;中。</li>
</ul>

<p>返回符合上述要求的字符串。如果存在多个（符合条件的）相同长度的字符串，返回字典序中最小的字符串，如果这样的字符串不存在，返回<em>&nbsp;</em><code>""</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b> words = ["k","ki","kir","kira", "kiran"]
<b>输出：</b> "kiran"
<b>解释：</b> "kiran" 含前缀 "kira"、 "kir"、 "ki"、 和 "k"，这些前缀都出现在 words 中。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b> words = ["a", "banana", "app", "appl", "ap", "apply", "apple"]
<b>输出： </b>"apple"
<b>解释：</b> "apple" 和 "apply" 都在 words 中含有各自的所有前缀。
然而，"apple" 在字典序中更小，所以我们返回之。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<b>输入：</b> words = ["abc", "bc", "ab", "qwe"]
<b>输出：</b> ""
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= sum(words[i].length) &lt;= 10<sup>5</sup></code></li>
	<li><code>words[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 要找最长且所有前缀都在词表中的单词，并列取字典序最小。对每个词再扫描词表检查前缀， $\sum|w|$ 会重复平方。
>
> 把全部单词插入前缀树并标记结尾。查询一个词时，沿路径检查每个节点都是结尾，即其所有前缀均在词表中。再按长度与字典序更新答案。

我们定义一个前缀树，前缀树每个节点有两个属性，一个是长度为 $26$ 的子节点数组 $\textit{children}$，另一个是是否为单词结尾的标记 $\textit{isEnd}$。

我们遍历 $\textit{words}$，对于每个单词 $w$，我们从根节点开始遍历，如果当前节点的子节点数组中没有 $w$ 的第一个字符，我们就创建一个新的节点，然后继续遍历 $w$ 的下一个字符，直到遍历完 $w$，我们将当前节点的 $\textit{isEnd}$ 标记为 $\texttt{true}$。

接下来我们遍历 $\textit{words}$，对于每个单词 $w$，我们从根节点开始遍历，如果当前节点的子节点数组的 $\textit{isEnd}$ 字段为 $\texttt{false}$，说明 $w$ 的某个前缀不在 $\textit{words}$ 中，我们返回 $\texttt{false}$。否则继续遍历 $w$ 的下一个字符，直到遍历完 $w$，我们返回 $\texttt{true}$。

时间复杂度 $O(\sum_{w \in \textit{words}} |w|)$，空间复杂度 $O(\sum_{w \in \textit{words}} |w|)$。其中 $|w|$ 是单词 $w$ 的长度。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> We want the longest word whose every prefix is also in the list, breaking ties lexicographically. Rechecking the list for each prefix would square the total length.
>
> Insert every word into a trie and mark terminals. A word is valid iff every node on its path is a terminal. Compare valid words by length and then lexicographic order.

We define a Trie where each node has two attributes: a child node array $\textit{children}$ of length $26$, and a flag $\textit{isEnd}$ indicating whether the node marks the end of a word.

We iterate over $\textit{words}$, and for each word $w$, we traverse from the root node. If the child node array of the current node does not contain the first character of $w$, we create a new node, then continue traversing the next character of $w$. After traversing all characters of $w$, we set the $\textit{isEnd}$ flag of the current node to $\texttt{true}$.

Next, we iterate over $\textit{words}$ again, and for each word $w$, we traverse from the root node. If the $\textit{isEnd}$ field of a node in the child node array is $\texttt{false}$, it means some prefix of $w$ is not in $\textit{words}$, and we return $\texttt{false}$. Otherwise, we continue traversing the next character of $w$, and after traversing all characters, we return $\texttt{true}$.

The time complexity is $O(\sum_{w \in \textit{words}} |w|)$, and the space complexity is $O(\sum_{w \in \textit{words}} |w|)$, where $|w|$ is the length of word $w$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构建字典树 Trie 并插入所有单词且标记 isEnd"]) --> A["遍历 words 中每个单词 w"]
    A --> B["沿 Trie 逐字符检查 w 的所有前缀节点"]
    B --> C{"路径上每个节点 isEnd 均为 true?"}
    C -->|"是"| D["按更长或等长字典序更小更新 ans"]
    C -->|"否"| A
    D --> A
    A -->|"遍历结束"| Z(["返回最长有效单词 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1858 Longest Word With All Prefixes.js](./1858%20Longest%20Word%20With%20All%20Prefixes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-word-with-all-prefixes/description/
 */

class Trie {
    constructor() {
        this.children = new Array(26).fill(null);
        this.isEnd = false;
    }

    insert(w) {
        let node = this;
        for (const c of w) {
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }

    search(w) {
        let node = this;
        for (const c of w) {
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            node = node.children[idx];
            if (!node || !node.isEnd) {
                return false;
            }
        }
        return true;
    }
}

/**
 * @param {string[]} words
 * @return {string}
 */
var longestWord = function (words) {
    const trie = new Trie();
    for (const w of words) {
        trie.insert(w);
    }

    let ans = '';
    for (const w of words) {
        if ((w.length > ans.length || (w.length === ans.length && w < ans)) && trie.search(w)) {
            ans = w;
        }
    }
    return ans;
};
```

### Go

> 源码：[1858 Longest Word With All Prefixes.go](./1858%20Longest%20Word%20With%20All%20Prefixes.go)

```go
// @desc see:https://leetcode.com/problems/longest-word-with-all-prefixes/description/

type Trie struct {
	children [26]*Trie
	isEnd    bool
}

func newTrie() *Trie {
	return &Trie{}
}

func (t *Trie) insert(w string) {
	node := t
	for _, c := range w {
		idx := c - 'a'
		if node.children[idx] == nil {
			node.children[idx] = newTrie()
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

func (t *Trie) search(w string) bool {
	node := t
	for _, c := range w {
		idx := c - 'a'
		node = node.children[idx]
		if !node.isEnd {
			return false
		}
	}
	return true
}

func longestWord(words []string) string {
	trie := newTrie()
	for _, w := range words {
		trie.insert(w)
	}
	ans := ""
	for _, w := range words {
		if (len(w) > len(ans) || (len(w) == len(ans) && w < ans)) && trie.search(w) {
			ans = w
		}
	}
	return ans
}
```

### Rust

> 源码：[1858 Longest Word With All Prefixes.rs](./1858%20Longest%20Word%20With%20All%20Prefixes.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-word-with-all-prefixes/description/

struct Trie {
    children: [Option<Box<Trie>>; 26],
    is_end: bool,
}

impl Trie {
    fn new() -> Self {
        Trie {
            children: Default::default(),
            is_end: false,
        }
    }

    fn insert(&mut self, w: &str) {
        let mut node = self;
        for c in w.chars() {
            let idx = (c as usize) - ('a' as usize);
            node = node.children[idx].get_or_insert_with(|| Box::new(Trie::new()));
        }
        node.is_end = true;
    }

    fn search(&self, w: &str) -> bool {
        let mut node = self;
        for c in w.chars() {
            let idx = (c as usize) - ('a' as usize);
            if let Some(next_node) = &node.children[idx] {
                node = next_node.as_ref();
                if !node.is_end {
                    return false;
                }
            }
        }
        true
    }
}

impl Solution {
    pub fn longest_word(words: Vec<String>) -> String {
        let mut trie = Trie::new();
        for w in &words {
            trie.insert(w);
        }
        let mut ans = String::new();
        for w in &words {
            if (w.len() > ans.len() || (w.len() == ans.len() && w < &ans)) && trie.search(w) {
                ans = w.clone();
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1858](https://leetcode.cn/problems/longest-word-with-all-prefixes/description/) · [LeetCode #1858](https://leetcode.com/problems/longest-word-with-all-prefixes/description/)。
