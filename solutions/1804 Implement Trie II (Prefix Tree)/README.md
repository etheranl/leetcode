# [1804. 实现 Trie （前缀树） II (Implement Trie II (Prefix Tree)) 🔒](https://leetcode.cn/problems/implement-trie-ii-prefix-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/implement-trie-ii-prefix-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/) | 源码：[JavaScript](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.js) · [Go](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.go) · [Rust](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.rs)

## 题目描述

<p>前缀树（<strong><a href="https://en.wikipedia.org/wiki/Trie" target="_blank">trie</a></strong> ，发音为 "try"）是一个树状的数据结构，用于高效地存储和检索一系列字符串的前缀。前缀树有许多应用，如自动补全和拼写检查。</p>

<p>实现前缀树 Trie 类：</p>

<ul>
	<li><code>Trie()</code> 初始化前缀树对象。</li>
	<li><code>void insert(String word)</code> 将字符串 <code>word</code> 插入前缀树中。</li>
	<li><code>int countWordsEqualTo(String word)</code> 返回前缀树中字符串 <code>word</code> 的实例个数。</li>
	<li><code>int countWordsStartingWith(String prefix)</code> 返回前缀树中以 <code>prefix</code> 为前缀的字符串个数。</li>
	<li><code>void erase(String word)</code> 从前缀树中移除字符串 <code>word</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre><b>输入</b>
["Trie", "insert", "insert", "countWordsEqualTo", "countWordsStartingWith", "erase", "countWordsEqualTo", "countWordsStartingWith", "erase", "countWordsStartingWith"]
[[], ["apple"], ["apple"], ["apple"], ["app"], ["apple"], ["apple"], ["app"], ["apple"], ["app"]]
<b>输出</b>
[null, null, null, 2, 2, null, 1, 1, null, 0]

<b>解释</b>
Trie trie = new Trie();
trie.insert("apple");               // 插入 "apple"。
trie.insert("apple");               // 插入另一个 "apple"。
trie.countWordsEqualTo("apple");    // 有两个 "apple" 实例，所以返回 2。
trie.countWordsStartingWith("app"); // "app" 是 "apple" 的前缀，所以返回 2。
trie.erase("apple");                // 移除一个 "apple"。
trie.countWordsEqualTo("apple");    // 现在只有一个 "apple" 实例，所以返回 1。
trie.countWordsStartingWith("app"); // 返回 1
trie.erase("apple");                // 移除 "apple"。现在前缀树是空的。
trie.countWordsStartingWith("app"); // 返回 0
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= word.length, prefix.length &lt;= 2000</code></li>
	<li><code>word</code> 和 <code>prefix</code> 只包含小写英文字母。</li>
	<li><code>insert</code>、 <code>countWordsEqualTo</code>、 <code>countWordsStartingWith</code> 和 <code>erase</code> <strong>总共</strong>调用最多 <code>3 * 10<sup>4</sup></code> 次。</li>
	<li>保证每次调用 <code>erase</code> 时，字符串 <code>word</code> 总是存在于前缀树中。</li>
</ul>

## 解题思路（中文）

### 方法一：数组实现前缀树

> **思考**
>
> 普通前缀树只回答「是否存在」，本题还要返回某单词的出现次数、某前缀下的单词个数，并支持删除。若每次查询都扫描全部已插入字符串，操作次数与串长的乘积会过大。
>
> 在每个节点额外维护两个计数： $v$ 为以此节点结尾的单词次数， $pv$ 为经过该节点的单词次数。插入时沿路径累加 $pv$，终点累加 $v$；查询单词或前缀只需走到对应节点读取计数；删除则沿路径递减，从而各操作仍与单词长度成正比。

前缀树每个节点包括三部分：

1. 指向子节点的指针数组 children，对于本题而言，数组长度为 26，即小写英文字母的数量。`children[0]` 对应小写字母 a，...，`children[25]` 对应小写字母 z。
1. int 变量 `v`，表示以该节点结尾的字符串个数。
1. int 变量 `pv`，表示以该节点作为前缀节点的字符串个数。

### 1. 插入字符串

我们从字典树的根开始，插入字符串。对于当前字符对应的子节点，有两种情况：

- 子节点存在。沿着指针移动到子节点，继续处理下一个字符。
- 子节点不存在。创建一个新的子节点，记录在 `children` 数组的对应位置上，然后沿着指针移动到子节点，让子节点的 `pv` 值加 1。继续搜索下一个字符。

重复以上步骤，直到处理字符串的最后一个字符，然后将当前节点的 `v` 值加 1。

时间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

### 2. 查找前缀

我们从字典树的根开始，查找前缀。对于当前字符对应的子节点，有两种情况：

- 子节点存在。沿着指针移动到子节点，继续搜索下一个字符。
- 子节点不存在。说明字典树中不包含该前缀，返回空指针。

重复以上步骤，直到返回空指针或搜索完前缀的最后一个字符。

时间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

### 3. 移除字符串

我们从字典树的根节点开始，依次将对应的子节点的 `pv` 值减 1，直到搜索完字符串的最后一个字符。然后将当前节点的 `v` 值减 1。

时间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Implement Trie with Array

> **Thinking**
>
> A standard trie only answers existence. Here we also need the count of a word, the count of words with a given prefix, and deletion. Scanning every inserted string on each query would be too slow given the operation limits.
>
> Store two counters on every node: $v$ for words ending here and $pv$ for words that pass through. Insertion increments $pv$ along the path and $v$ at the end; queries walk to the node and read the corresponding counter; erasure decrements along the same path. Each operation stays linear in the word length.

Each node in the Trie includes three parts:

1. An array of pointers `children` pointing to child nodes. For this problem, the array length is 26, which is the number of lowercase English letters. `children[0]` corresponds to the lowercase letter a, ..., `children[25]` corresponds to the lowercase letter z.
1. An int variable `v`, representing the number of strings ending with this node.
1. An int variable `pv`, representing the number of strings with this node as the prefix node.

### 1. Insert String

We start from the root of the Trie and insert the string. For the child node corresponding to the current character, there are two cases:

- The child node exists. Move to the child node along the pointer and continue to process the next character.
- The child node does not exist. Create a new child node, record it in the corresponding position of the `children` array, then move to the child node along the pointer, and increase the `pv` value of the child node by 1. Continue to search for the next character.

Repeat the above steps until the last character of the string is processed, then increase the `v` value of the current node by 1.

The time complexity is $O(n)$, where $n$ is the length of the string.

### 2. Search Prefix

We start from the root of the Trie and search for the prefix. For the child node corresponding to the current character, there are two cases:

- The child node exists. Move to the child node along the pointer and continue to search for the next character.
- The child node does not exist. This means that the Trie does not contain this prefix, return a null pointer.

Repeat the above steps until a null pointer is returned or the last character of the prefix is searched.

The time complexity is $O(n)$, where $n$ is the length of the string.

### 3. Remove String

We start from the root node of the Trie, and sequentially reduce the `pv` value of the corresponding child node by 1, until the last character of the string is searched. Then reduce the `v` value of the current node by 1.

The time complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化节点含 children、wordCount、prefixCount"]) --> A["按请求操作分发"]
    A -->|"insert"| B["沿字符建路径，各节点 prefixCount 加 1，终点 wordCount 加 1"]
    A -->|"countWords"| C["沿字符走至终点返回 wordCount，断路则返 0"]
    A -->|"countPrefix"| D["沿前缀走至末尾返回 prefixCount，断路则返 0"]
    A -->|"erase"| E["沿路径各节点 prefixCount 减 1，终点 wordCount 减 1"]
    B --> Z(["完成对应前缀树操作"])
    C --> Z
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1804 Implement Trie II (Prefix Tree).js](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/
 */

var Trie = function() {
  this.root = { children: {}, wordCount: 0, prefixCount: 0 };
};

/**
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    if (!currentNode.children[char]) {
      currentNode.children[char] = { children: {}, wordCount: 0, prefixCount: 0 };
    }
    currentNode = currentNode.children[char];
    currentNode.prefixCount++;
  }
  currentNode.wordCount++;
};

/**
 * @param {string} word
 * @return {number}
 */
Trie.prototype.countWordsEqualTo = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    if (!currentNode.children[char]) {
      return 0;
    }
    currentNode = currentNode.children[char];
  }
  return currentNode.wordCount;
};

/**
 * @param {string} prefix
 * @return {number}
 */
Trie.prototype.countWordsStartingWith = function(prefix) {
  let currentNode = this.root;
  for (const char of prefix) {
    if (!currentNode.children[char]) {
      return 0;
    }
    currentNode = currentNode.children[char];
  }
  return currentNode.prefixCount;
};

/**
 * @param {string} word
 * @return {void}
 */
Trie.prototype.erase = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    currentNode = currentNode.children[char];
    currentNode.prefixCount--;
  }
  currentNode.wordCount--;
};
```

### Go

> 源码：[1804 Implement Trie II (Prefix Tree).go](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.go)

```go
// @desc see:https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/

type Trie struct {
	children [26]*Trie
	v        int
	pv       int
}

func Constructor() (_ Trie) { return }

func (this *Trie) Insert(word string) {
	node := this
	for _, c := range word {
		c -= 'a'
		if node.children[c] == nil {
			node.children[c] = &Trie{}
		}
		node = node.children[c]
		node.pv++
	}
	node.v++
}

func (this *Trie) CountWordsEqualTo(word string) int {
	node := this.search(word)
	if node == nil {
		return 0
	}
	return node.v
}

func (this *Trie) CountWordsStartingWith(prefix string) int {
	node := this.search(prefix)
	if node == nil {
		return 0
	}
	return node.pv
}

func (this *Trie) Erase(word string) {
	node := this
	for _, c := range word {
		c -= 'a'
		node = node.children[c]
		node.pv--
	}
	node.v--
}

func (this *Trie) search(word string) *Trie {
	node := this
	for _, c := range word {
		c -= 'a'
		if node.children[c] == nil {
			return nil
		}
		node = node.children[c]
	}
	return node
}

/**
 * Your Trie object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Insert(word);
 * param_2 := obj.CountWordsEqualTo(word);
 * param_3 := obj.CountWordsStartingWith(prefix);
 * obj.Erase(word);
 */
```

### Rust

> 源码：[1804 Implement Trie II (Prefix Tree).rs](./1804%20Implement%20Trie%20II%20%28Prefix%20Tree%29.rs)

```rust
// @desc see:https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/

use std::collections::HashMap;

#[derive(Default)]
struct Trie {
    children: HashMap<char, Trie>,
    count: i32,
}

impl Trie {
    fn new() -> Self {
        Trie::default()
    }

    fn insert(&mut self, word: String) {
        let mut link = self;
        for c in word.chars() {
            link = link.children.entry(c).or_default();
        }
        link.count += 1;
    }

    fn count_words_equal_to(&self, word: String) -> i32 {
        let mut link = self;
        for c in word.chars() {
            if let Some(next) = link.children.get(&c) {
                link = next;
            } else {
                return 0;
            }
        }
        link.count
    }

    fn count_words_starting_with(&self, prefix: String) -> i32 {
        let mut link = self;
        for c in prefix.chars() {
            if let Some(next) = link.children.get(&c) {
                link = next;
            } else {
                return 0;
            }
        }
        link.dfs()
    }

    fn dfs(&self) -> i32 {
        let mut res = self.count;
        for next in self.children.values() {
            res += next.dfs();
        }
        res
    }

    fn erase(&mut self, word: String) {
        let mut link = self;
        for c in word.chars() {
            link = link.children.entry(c).or_default();
        }
        link.count -= 1;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1804](https://leetcode.cn/problems/implement-trie-ii-prefix-tree/description/) · [LeetCode #1804](https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/)。
