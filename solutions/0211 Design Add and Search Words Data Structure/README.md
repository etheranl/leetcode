# [211. 添加与搜索单词 - 数据结构设计 (Design Add and Search Words Data Structure)](https://leetcode.cn/problems/design-add-and-search-words-data-structure/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`设计`、`字典树`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/design-add-and-search-words-data-structure/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-add-and-search-words-data-structure/description/) | 源码：[JavaScript](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.js) · [Go](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.go) · [Rust](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.rs)

## 题目描述

<p>请你设计一个数据结构，支持 添加新单词 和 查找字符串是否与任何先前添加的字符串匹配 。</p>

<p>实现词典类 <code>WordDictionary</code> ：</p>

<ul>
	<li><code>WordDictionary()</code> 初始化词典对象</li>
	<li><code>void addWord(word)</code> 将 <code>word</code> 添加到数据结构中，之后可以对它进行匹配</li>
	<li><code>bool search(word)</code> 如果数据结构中存在字符串与&nbsp;<code>word</code> 匹配，则返回 <code>true</code> ；否则，返回&nbsp; <code>false</code> 。<code>word</code> 中可能包含一些 <code>'.'</code> ，每个&nbsp;<code>.</code> 都可以表示任何一个字母。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["WordDictionary","addWord","addWord","addWord","search","search","search","search"]
[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]
<strong>输出：</strong>
[null,null,null,null,false,true,true,true]

<strong>解释：</strong>
WordDictionary wordDictionary = new WordDictionary();
wordDictionary.addWord("bad");
wordDictionary.addWord("dad");
wordDictionary.addWord("mad");
wordDictionary.search("pad"); // 返回 False
wordDictionary.search("bad"); // 返回 True
wordDictionary.search(".ad"); // 返回 True
wordDictionary.search("b.."); // 返回 True
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 25</code></li>
	<li><code>addWord</code> 中的 <code>word</code> 由小写英文字母组成</li>
	<li><code>search</code> 中的 <code>word</code> 由 '.' 或小写英文字母组成</li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>addWord</code> 和 <code>search</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 精确匹配可用哈希表，但模式中的 $.$ 可代表任一字母，按词枚举无法高效处理通配。单词由小写字母构成，适合前缀树。
>
> 添加时沿 $26$ 叉路径建结点；搜索遇到普通字符则走固定边，遇到 $.$ 则对所有非空孩子分支，终点需为词尾。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Exact lookup could use a hash set, but $.$ matches any letter, so scanning every word is awkward. Words use lowercase letters, which fit a trie.
>
> Add walks a $26$-way path. Search follows a fixed edge on a letter and branches over every non-empty child on $.$; a match must end on a word node.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["addWord / search(word)"]) --> A["addWord: 沿 26 叉前缀树建边并在词尾标 end"]
    A --> B["search: 从根结点启动 DFS(node, idx)"]
    B --> C{"当前字符为 '.' ?"}
    C -->|"是"| D["遍历当前结点所有非空子节点递归 idx+1"]
    C -->|"否"| E["沿固定字符边走入子节点并递归 idx+1"]
    D --> F{"到达词尾且 end 为真?"}
    E --> F
    F -->|"是"| Z(["返回 true"])
    F -->|"否"| G(["回溯尝试其他分支或返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[211 Design Add and Search Words Data Structure.js](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-add-and-search-words-data-structure/description/
 */

var WordDictionary = function () {
  this.root = {};
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function (word) {
  let node = this.root;
  for (const ch of word) node = node[ch] || (node[ch] = {});
  node.end = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function (word) {
  const match = (node, i) => {
    if (i === word.length) return node.end === true;
    if (word[i] !== '.') return !!node[word[i]] && match(node[word[i]], i + 1);
    for (const key in node) if (key !== 'end' && match(node[key], i + 1)) return true;
    return false;
  };
  return match(this.root, 0);
};
```

### Go

> 源码：[211 Design Add and Search Words Data Structure.go](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.go)

```go
// @desc see:https://leetcode.com/problems/design-add-and-search-words-data-structure/description/

type WordDictionary struct {
	root *trie
}

func Constructor() WordDictionary {
	return WordDictionary{new(trie)}
}

func (this *WordDictionary) AddWord(word string) {
	this.root.insert(word)
}

func (this *WordDictionary) Search(word string) bool {
	n := len(word)

	var dfs func(int, *trie) bool
	dfs = func(i int, cur *trie) bool {
		if i == n {
			return cur.isEnd
		}
		c := word[i]
		if c != '.' {
			child := cur.children[c-'a']
			if child != nil && dfs(i+1, child) {
				return true
			}
		} else {
			for _, child := range cur.children {
				if child != nil && dfs(i+1, child) {
					return true
				}
			}
		}
		return false
	}

	return dfs(0, this.root)
}

type trie struct {
	children [26]*trie
	isEnd    bool
}

func (t *trie) insert(word string) {
	cur := t
	for _, c := range word {
		c -= 'a'
		if cur.children[c] == nil {
			cur.children[c] = new(trie)
		}
		cur = cur.children[c]
	}
	cur.isEnd = true
}

/**
 * Your WordDictionary object will be instantiated and called as such:
 * obj := Constructor();
 * obj.AddWord(word);
 * param_2 := obj.Search(word);
 */
```

### Rust

> 源码：[211 Design Add and Search Words Data Structure.rs](./211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.rs)

```rust
// @desc see:https://leetcode.com/problems/design-add-and-search-words-data-structure/description/

#[derive(Default)]
pub struct WordDictionary {
    children: [Option<Box<Self>>; 26],
    has_value: bool,
}

impl WordDictionary {
    fn new() -> Self {
        Self::default()
    }

    fn add_word(&mut self, word: String) {
        let mut node = self;

        for c in word.into_bytes() {
            node = node.children[usize::from(c - b'a')].get_or_insert_with(Box::default);
        }

        node.has_value = true;
    }

    fn search_helper(&self, word: &[u8]) -> bool {
        if let Some((&first, rest)) = word.split_first() {
            if let Some(child_slot) = self
                .children
                .get(first.wrapping_sub(b'a') as usize)
                .map(Option::as_deref)
            {
                child_slot.is_some_and(|child| child.search_helper(rest))
            } else {
                for child in self.children.iter().filter_map(Option::as_deref) {
                    if child.search_helper(rest) {
                        return true;
                    }
                }

                false
            }
        } else {
            self.has_value
        }
    }

    fn search(&self, word: String) -> bool {
        self.search_helper(word.as_bytes())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #211](https://leetcode.cn/problems/design-add-and-search-words-data-structure/description/) · [LeetCode #211](https://leetcode.com/problems/design-add-and-search-words-data-structure/description/)。
