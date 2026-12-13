# [642. 设计搜索自动补全系统 (Design Search Autocomplete System) 🔒](https://leetcode.cn/problems/design-search-autocomplete-system/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`设计`、`字典树`、`字符串`、`数据流`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-search-autocomplete-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-search-autocomplete-system/description/) | 源码：[JavaScript](./642%20Design%20Search%20Autocomplete%20System.js) · [Go](./642%20Design%20Search%20Autocomplete%20System.go) · [Rust](./642%20Design%20Search%20Autocomplete%20System.rs)

## 题目描述

<p>为搜索引擎设计一个搜索自动补全系统。用户会输入一条语句（最少包含一个字母，以特殊字符 <code>'#'</code> 结尾）。</p>

<p>给定一个字符串数组&nbsp;<code>sentences</code>&nbsp;和一个整数数组&nbsp;<code>times</code>&nbsp;，长度都为&nbsp;<code>n</code>&nbsp;，其中&nbsp;<code>sentences[i]</code>&nbsp;是之前输入的句子，&nbsp;<code>times[i]</code>&nbsp;是该句子输入的相应次数。对于除 <code>‘#’</code>&nbsp;以外的每个输入字符，返回前 <code>3</code> 个历史热门句子，这些句子的前缀与已经输入的句子的部分相同。</p>

<p>下面是详细规则：</p>

<ul>
	<li>一条句子的热度定义为历史上用户输入这个句子的总次数。</li>
	<li>返回前 <code>3</code> 的句子需要按照热度从高到低排序（第一个是最热门的）。如果有多条热度相同的句子，请按照 ASCII 码的顺序输出（ASCII 码越小排名越前）。</li>
	<li>如果满足条件的句子个数少于 <code>3</code>&nbsp;，将它们全部输出。</li>
	<li>如果输入了特殊字符，意味着句子结束了，请返回一个空集合。</li>
</ul>

<p>实现&nbsp;<code>AutocompleteSystem</code>&nbsp;类：</p>

<ul>
	<li><code>AutocompleteSystem(String[] sentences, int[] times):</code>&nbsp;使用数组<code>sentences</code>&nbsp;和&nbsp;<code>times</code>&nbsp;对对象进行初始化。</li>
	<li><code>List&lt;String&gt; input(char c)</code>&nbsp;表示用户输入了字符&nbsp;<code>c</code>&nbsp;。
	<ul>
		<li>如果&nbsp;<code>c == '#'</code>&nbsp;，则返回空数组&nbsp;<code>[]</code> ，并将输入的语句存储在系统中。</li>
		<li>返回前 <code>3</code> 个历史热门句子，这些句子的前缀与已经输入的句子的部分相同。如果少于 <code>3</code> 个匹配项，则全部返回。</li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入</strong>
["AutocompleteSystem", "input", "input", "input", "input"]
[[["i love you", "island", "iroman", "i love leetcode"], [5, 3, 2, 2]], ["i"], [" "], ["a"], ["#"]]
<b>输出</b>
[null, ["i love you", "island", "i love leetcode"], ["i love you", "i love leetcode"], [], []]

<strong>解释</strong>
AutocompleteSystem obj = new AutocompleteSystem(["i love you", "island", "iroman", "i love leetcode"], [5, 3, 2, 2]);
obj.input("i"); // 返回 ["i love you", "island", "i love leetcode"]。有四个句子以"i"开头。其中，"ironman"和"i love leetcode"的热度相同。由于空格的 ASCII 码是 32，而 r 的 ASCII 码是 114，所以“i love leetcode”应排在“ironman”前面。同时我们只需要输出前三句热门句子，因此“ironman”会被忽略。
obj.input(" "); // 返回 ["i love you", "i love leetcode"]。只有两个句子以“i ”为前缀。
obj.input("a"); // 返回 []。没有以“i a”为前缀的句子。
obj.input("#"); // 返回 []。用户完成输入，句子 "i a" 应该被保存为系统中的历史句子。接下来的输入将被视为新的搜索。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == sentences.length</code></li>
	<li><code>n == times.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= sentences[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= times[i] &lt;= 50</code></li>
	<li><code>c</code>&nbsp;是小写英文字母，&nbsp;<code>'#'</code>, 或空格&nbsp;<code>' '</code></li>
	<li>每个被测试的句子将是一个以字符 <code>'#'</code>&nbsp;结尾的字符 <code>c</code> 序列。</li>
	<li>每个被测试的句子的长度范围为 <code>[1,200]</code>&nbsp;</li>
	<li>每个输入句子中的单词用单个空格隔开。</li>
	<li><code>input</code>&nbsp;最多被调用 <code>5000</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + 排序/优先队列

> **思考**
>
> 每次输入一个字符，要返回当前前缀下热度最高的三句。对全部句子做前缀扫描，句子数与长度都会让延迟变大。
>
> 字典树节点记下句子与热度；`input` 沿当前前缀走到节点后 DFS 收集子树，按 $(-\text{热度}, \text{字典序})$ 排序取前三。`#` 把刚输入的句子写回树中。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each typed character must yield the three hottest sentences with that prefix. Scanning every sentence on every keystroke is slow.
>
> A trie stores sentence and heat. After walking the current prefix, DFS the subtree, sort by $(-\textit{heat}, \textit{lex})$, and keep three. `#` inserts the finished sentence back.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符 c"]) --> A{"c == '#'?"}
    A -->|"是"| B["将当前累积串写入 Trie 热度加 1"]
    B --> C(["重置当前串与节点指针，返回空列表"])
    A -->|"否"| D["将 c 拼入当前串并沿 Trie 下移"]
    D --> E{"当前节点存在?"}
    E -->|"否"| F(["返回空列表"])
    E -->|"是"| G(["DFS 收集子树句子按(-热度, 字典序)排序取前 3"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[642 Design Search Autocomplete System.js](./642%20Design%20Search%20Autocomplete%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-search-autocomplete-system/description/
 */

/**
 * @param {string[]} sentences
 * @param {number[]} times
 */
var AutocompleteSystem = function(sentences, times) {
  this.trie = {};
  this.current = '';
  this.root = this.trie;

  for (let i = 0; i < sentences.length; i++) {
    this.insert(sentences[i], times[i]);
  }
};

/**
 * @param {character} c
 * @return {string[]}
 */
AutocompleteSystem.prototype.input = function(c) {
  if (c === '#') {
    this.insert(this.current, 1);
    this.current = '';
    this.root = this.trie;
    return [];
  }

  this.current += c;
  if (!this.root[c]) {
    this.root[c] = {};
    this.root = this.root[c];
    return [];
  }

  this.root = this.root[c];
  const candidates = [];
  this.search(this.root, this.current, candidates);

  candidates.sort((a, b) => {
    if (a.count !== b.count) return b.count - a.count;
    return a.sentence < b.sentence ? -1 : 1;
  });

  return candidates.slice(0, 3).map(item => item.sentence);
};

AutocompleteSystem.prototype.insert = function(sentence, count) {
  let node = this.trie;
  for (const char of sentence) {
    if (!node[char]) node[char] = {};
    node = node[char];
  }
  node.isEnd = (node.isEnd || 0) + count;
};

AutocompleteSystem.prototype.search = function(node, prefix, candidates) {
  if (node.isEnd) {
    candidates.push({ sentence: prefix, count: node.isEnd });
  }

  for (const char in node) {
    if (char !== 'isEnd') {
      this.search(node[char], prefix + char, candidates);
    }
  }
};
```

### Go

> 源码：[642 Design Search Autocomplete System.go](./642%20Design%20Search%20Autocomplete%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-search-autocomplete-system/description/

import "sort"

type acTrieNode struct {
	children map[byte]*acTrieNode
	count    int
}

type acCandidate struct {
	sentence string
	count    int
}

type AutocompleteSystem struct {
	trie    *acTrieNode
	cur     *acTrieNode
	current []byte
}

func Constructor(sentences []string, times []int) AutocompleteSystem {
	root := &acTrieNode{children: make(map[byte]*acTrieNode)}
	sys := AutocompleteSystem{
		trie: root,
		cur:  root,
	}
	for i, s := range sentences {
		sys.insert(s, times[i])
	}
	return sys
}

func (this *AutocompleteSystem) insert(sentence string, count int) {
	node := this.trie
	for i := 0; i < len(sentence); i++ {
		ch := sentence[i]
		if node.children[ch] == nil {
			node.children[ch] = &acTrieNode{children: make(map[byte]*acTrieNode)}
		}
		node = node.children[ch]
	}
	node.count += count
}

func (this *AutocompleteSystem) search(node *acTrieNode, prefix []byte, candidates *[]acCandidate) {
	if node.count > 0 {
		*candidates = append(*candidates, acCandidate{
			sentence: string(prefix),
			count:    node.count,
		})
	}
	for ch, child := range node.children {
		prefix = append(prefix, ch)
		this.search(child, prefix, candidates)
		prefix = prefix[:len(prefix)-1]
	}
}

func (this *AutocompleteSystem) Input(c byte) []string {
	if c == '#' {
		this.insert(string(this.current), 1)
		this.current = this.current[:0]
		this.cur = this.trie
		return []string{}
	}

	this.current = append(this.current, c)
	if this.cur != nil {
		this.cur = this.cur.children[c]
	}
	if this.cur == nil {
		return []string{}
	}

	var candidates []acCandidate
	buf := append([]byte(nil), this.current...)
	this.search(this.cur, buf, &candidates)

	sort.Slice(candidates, func(i, j int) bool {
		if candidates[i].count != candidates[j].count {
			return candidates[i].count > candidates[j].count
		}
		return candidates[i].sentence < candidates[j].sentence
	})

	limit := len(candidates)
	if limit > 3 {
		limit = 3
	}
	res := make([]string, limit)
	for i := 0; i < limit; i++ {
		res[i] = candidates[i].sentence
	}
	return res
}
```

### Rust

> 源码：[642 Design Search Autocomplete System.rs](./642%20Design%20Search%20Autocomplete%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-search-autocomplete-system/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::collections::HashMap;
use std::collections::VecDeque;

type Pair = (Reverse<usize>, String);

#[derive(Default, Debug)]
struct Trie {
    children: HashMap<char, Trie>,
    count: usize,
}

impl Trie {
    fn new() -> Self {
        Trie::default()
    }

    fn insert(&mut self, s: String, time: usize) {
        let mut link = self;
        for c in s.chars() {
            link = link.children.entry(c).or_default();
        }
        link.count += time;
    }

    fn search(&self, s: &mut Vec<char>, top3: &mut BinaryHeap<Pair>) {
        if self.count > 0 {
            top3.push((Reverse(self.count), s.iter().copied().collect()));
        }
        if top3.len() > 3 {
            top3.pop();
        }
        for (&k, v) in &self.children {
            s.push(k);
            v.search(s, top3);
            s.pop();
        }
    }
}

struct AutocompleteSystem {
    buffer: Vec<char>,
    trie: Trie,
}

impl AutocompleteSystem {
    fn new(sentences: Vec<String>, times: Vec<i32>) -> Self {
        let mut trie = Trie::default();
        for (i, s) in sentences.into_iter().enumerate() {
            trie.insert(s, times[i] as usize);
        }
        let buffer: Vec<char> = vec![];
        AutocompleteSystem { buffer, trie }
    }

    fn input(&mut self, c: char) -> Vec<String> {
        if c == '#' {
            let s: String = self.buffer.drain(..).collect();
            self.trie.insert(s, 1);
            vec![]
        } else {
            let mut top3: BinaryHeap<Pair> = BinaryHeap::new();
            self.buffer.push(c);
            let mut link = &mut self.trie;
            for &c in self.buffer.iter() {
                link = link.children.entry(c).or_default();
            }
            link.search(&mut self.buffer, &mut top3);
            let mut res: VecDeque<String> = VecDeque::new();
            while let Some((_, s)) = top3.pop() {
                res.push_front(s);
            }
            res.into_iter().collect()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #642](https://leetcode.cn/problems/design-search-autocomplete-system/description/) · [LeetCode #642](https://leetcode.com/problems/design-search-autocomplete-system/description/)。
