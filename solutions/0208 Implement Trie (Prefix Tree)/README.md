# [208. 实现 Trie (前缀树) (Implement Trie (Prefix Tree))](https://leetcode.cn/problems/implement-trie-prefix-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/implement-trie-prefix-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/implement-trie-prefix-tree/description/) | 源码：[JavaScript](./208%20Implement%20Trie%20%28Prefix%20Tree%29.js) · [Go](./208%20Implement%20Trie%20%28Prefix%20Tree%29.go) · [Rust](./208%20Implement%20Trie%20%28Prefix%20Tree%29.rs)

## 题目描述

<p><strong><a href="https://baike.baidu.com/item/字典树/9825209?fr=aladdin" target="_blank">Trie</a></strong>（发音类似 "try"）或者说 <strong>前缀树</strong> 是一种树形数据结构，用于高效地存储和检索字符串数据集中的键。这一数据结构有相当多的应用情景，例如自动补全和拼写检查。</p>

<p>请你实现 Trie 类：</p>

<ul>
	<li><code>Trie()</code> 初始化前缀树对象。</li>
	<li><code>void insert(String word)</code> 向前缀树中插入字符串 <code>word</code> 。</li>
	<li><code>boolean search(String word)</code> 如果字符串 <code>word</code> 在前缀树中，返回 <code>true</code>（即，在检索之前已经插入）；否则，返回 <code>false</code> 。</li>
	<li><code>boolean startsWith(String prefix)</code> 如果之前已经插入的字符串&nbsp;<code>word</code> 的前缀之一为 <code>prefix</code> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
<strong>输出</strong>
[null, null, true, false, true, null, true]

<strong>解释</strong>
Trie trie = new Trie();
trie.insert("apple");
trie.search("apple");   // 返回 True
trie.search("app");     // 返回 False
trie.startsWith("app"); // 返回 True
trie.insert("app");
trie.search("app");     // 返回 True
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length, prefix.length &lt;= 2000</code></li>
	<li><code>word</code> 和 <code>prefix</code> 仅由小写英文字母组成</li>
	<li><code>insert</code>、<code>search</code> 和 <code>startsWith</code> 调用次数 <strong>总计</strong> 不超过 <code>3 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 多次查询公共前缀时，若对每个单词扫描全部已插入词，则会重复比较相同前缀。字符均为小写，可用 $26$ 叉树按字符分层。
>
> 插入时沿路径创建结点并在末尾置 $\textit{isEnd}$；查询前缀走同一路径，search 再检查终点是否为词尾。

前缀树每个节点包括两部分：

1. 指向子节点的指针数组 $\textit{children}$，对于本题而言，数组长度为 $26$，即小写英文字母的数量。 $\textit{children}[0]$ 对应小写字母 $a$，...， $\textit{children}[25]$ 对应小写字母 $z$。
1. 布尔字段 $\textit{isEnd}$，表示该节点是否为字符串的结尾。

### 1. 插入字符串

我们从字典树的根开始，插入字符串。对于当前字符对应的子节点，有两种情况：

- 子节点存在。沿着指针移动到子节点，继续处理下一个字符。
- 子节点不存在。创建一个新的子节点，记录在 $\textit{children}$ 数组的对应位置上，然后沿着指针移动到子节点，继续搜索下一个字符。

重复以上步骤，直到处理字符串的最后一个字符，然后将当前节点标记为字符串的结尾。

### 2. 查找前缀

我们从字典树的根开始，查找前缀。对于当前字符对应的子节点，有两种情况：

- 子节点存在。沿着指针移动到子节点，继续搜索下一个字符。
- 子节点不存在。说明字典树中不包含该前缀，返回空指针。

重复以上步骤，直到返回空指针或搜索完前缀的最后一个字符。

若搜索到了前缀的末尾，就说明字典树中存在该前缀。此外，若前缀末尾对应节点的 $\textit{isEnd}$ 为真，则说明字典树中存在该字符串。

时间复杂度方面，插入字符串的时间复杂度为 $O(m|\Sigma|)$，查找前缀的时间复杂度为 $O(m)$，其中 $m$ 为字符串的长度，而 $|\Sigma|$ 为字符集的大小（本题中为 $26$）。空间复杂度为 $O(qm|\Sigma|)$，其中 $q$ 为插入的字符串数量。

## Solution Explanation (English)

### Solution 1: Trie (Prefix Tree)

> **Thinking**
>
> Scanning every inserted word for each prefix query repeats work on shared prefixes. Letters are lowercase, so a $26$-way tree can layer characters.
>
> Insertion walks (and creates) nodes and marks $\textit{isEnd}$ at the last one. Prefix search follows the same path; full-word search also checks the end flag.

Each node in the trie contains two parts:

1. An array of pointers to child nodes `children`. For this problem, the array length is 26, representing the number of lowercase English letters. `children[0]` corresponds to lowercase letter 'a', ..., and `children[25]` corresponds to lowercase letter 'z'.
2. A boolean field $\textit{isEnd}$ indicating whether the node is the end of a string.

### 1. Insert a String

We start from the root of the trie and insert the string. For the child node corresponding to the current character, there are two cases:

- The child node exists. Move along the pointer to the child node and continue processing the next character.
- The child node does not exist. Create a new child node, record it in the corresponding position of the `children` array, then move along the pointer to the child node and continue searching for the next character.

Repeat the above steps until the last character of the string is processed, then mark the current node as the end of the string.

### 2. Search for a Prefix

We start from the root of the trie and search for the prefix. For the child node corresponding to the current character, there are two cases:

- The child node exists. Move along the pointer to the child node and continue searching for the next character.
- The child node does not exist. This means the trie does not contain the prefix, so return a null pointer.

Repeat the above steps until a null pointer is returned or the last character of the prefix is searched.

If we search to the end of the prefix, it means the trie contains the prefix. Additionally, if the $\textit{isEnd}$ of the node corresponding to the end of the prefix is true, it means the trie contains the string.

The time complexity for inserting a string is $O(m|\Sigma|)$, and the time complexity for searching a prefix is $O(m)$, where $m$ is the length of the string and $|\Sigma|$ is the size of the character set (26 in this problem). The space complexity is $O(qm|\Sigma|)$, where $q$ is the number of inserted strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["操作 Trie 前缀树"]) --> A{"调用接口?"}
    A -->|"insert"| B["沿字符下行, 缺节点则新建, 末尾置 end = true"]
    A -->|"search 或 startsWith"| C["从 root 沿字符顺次查找子节点"]
    C --> D{"中途是否缺失子节点?"}
    D -->|"是"| E(["返回 false"])
    D -->|"否"| F{"是否为 search 且需校验 end?"}
    F -->|"search"| G(["返回末节点 end 标记"])
    F -->|"startsWith"| H(["直接返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[208 Implement Trie (Prefix Tree).js](./208%20Implement%20Trie%20%28Prefix%20Tree%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/implement-trie-prefix-tree/description/
 */

var Trie = function () {
  this.root = {};
};

/** 
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function (word) {
  let node = this.root;
  for (const ch of word) node = node[ch] || (node[ch] = {});
  node.end = true;
};

Trie.prototype.find = function (word) {
  let node = this.root;
  for (const ch of word) {
    node = node[ch];
    if (!node) return null;
  }
  return node;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
Trie.prototype.search = function (word) {
  const node = this.find(word);
  return !!node && node.end === true;
};

/** 
 * @param {string} prefix
 * @return {boolean}
 */
Trie.prototype.startsWith = function (prefix) {
  return !!this.find(prefix);
};
```

### Go

> 源码：[208 Implement Trie (Prefix Tree).go](./208%20Implement%20Trie%20%28Prefix%20Tree%29.go)

```go
// @desc see:https://leetcode.com/problems/implement-trie-prefix-tree/description/

type Trie struct {
	children [26]*Trie
	isEnd    bool
}

func Constructor() Trie {
	return Trie{}
}

func (this *Trie) Insert(word string) {
	node := this
	for _, c := range word {
		idx := c - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &Trie{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

func (this *Trie) Search(word string) bool {
	node := this.SearchPrefix(word)
	return node != nil && node.isEnd
}

func (this *Trie) StartsWith(prefix string) bool {
	node := this.SearchPrefix(prefix)
	return node != nil
}

func (this *Trie) SearchPrefix(s string) *Trie {
	node := this
	for _, c := range s {
		idx := c - 'a'
		if node.children[idx] == nil {
			return nil
		}
		node = node.children[idx]
	}
	return node
}

/**
 * Your Trie object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Insert(word);
 * param_2 := obj.Search(word);
 * param_3 := obj.StartsWith(prefix);
 */
```

### Rust

> 源码：[208 Implement Trie (Prefix Tree).rs](./208%20Implement%20Trie%20%28Prefix%20Tree%29.rs)

```rust
// @desc see:https://leetcode.com/problems/implement-trie-prefix-tree/description/

use std::{cell::RefCell, collections::HashMap, rc::Rc};

struct TrieNode {
    pub val: Option<char>,
    pub flag: bool,
    pub child: HashMap<char, Rc<RefCell<TrieNode>>>,
}

impl TrieNode {
    fn new() -> Self {
        Self {
            val: None,
            flag: false,
            child: HashMap::new(),
        }
    }

    fn new_with_val(val: char) -> Self {
        Self {
            val: Some(val),
            flag: false,
            child: HashMap::new(),
        }
    }
}

struct Trie {
    root: Rc<RefCell<TrieNode>>,
}

/// Your Trie object will be instantiated and called as such:
/// let obj = Trie::new();
/// obj.insert(word);
/// let ret_2: bool = obj.search(word);
/// let ret_3: bool = obj.starts_with(prefix);
impl Trie {
    fn new() -> Self {
        Self {
            root: Rc::new(RefCell::new(TrieNode::new())),
        }
    }

    fn insert(&self, word: String) {
        let char_vec: Vec<char> = word.chars().collect();
        // Get the clone of current root node
        let mut root = Rc::clone(&self.root);
        for c in &char_vec {
            if !root.borrow().child.contains_key(c) {
                // We need to manually create the entry
                root.borrow_mut()
                    .child
                    .insert(*c, Rc::new(RefCell::new(TrieNode::new())));
            }
            // Get the child node
            let root_clone = Rc::clone(root.borrow().child.get(c).unwrap());
            root = root_clone;
        }
        {
            root.borrow_mut().flag = true;
        }
    }

    fn search(&self, word: String) -> bool {
        let char_vec: Vec<char> = word.chars().collect();
        // Get the clone of current root node
        let mut root = Rc::clone(&self.root);
        for c in &char_vec {
            if !root.borrow().child.contains_key(c) {
                return false;
            }
            // Get the child node
            let root_clone = Rc::clone(root.borrow().child.get(c).unwrap());
            root = root_clone;
        }
        let flag = root.borrow().flag;
        flag
    }

    fn starts_with(&self, prefix: String) -> bool {
        let char_vec: Vec<char> = prefix.chars().collect();
        // Get the clone of current root node
        let mut root = Rc::clone(&self.root);
        for c in &char_vec {
            if !root.borrow().child.contains_key(c) {
                return false;
            }
            // Get the child node
            let root_clone = Rc::clone(root.borrow().child.get(c).unwrap());
            root = root_clone;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #208](https://leetcode.cn/problems/implement-trie-prefix-tree/description/) · [LeetCode #208](https://leetcode.com/problems/implement-trie-prefix-tree/description/)。
