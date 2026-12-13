# [1032. 字符流 (Stream of Characters)](https://leetcode.cn/problems/stream-of-characters/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`数组`、`字符串`、`数据流`、`AC 自动机`
>
> [力扣中文题面](https://leetcode.cn/problems/stream-of-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stream-of-characters/description/) | 源码：[JavaScript](./1032%20Stream%20of%20Characters.js) · [Go](./1032%20Stream%20of%20Characters.go) · [Rust](./1032%20Stream%20of%20Characters.rs)

## 题目描述

<p>设计一个算法：接收一个字符流，并检查这些字符的后缀是否是字符串数组 <code>words</code> 中的一个字符串。</p>

<p>例如，<code>words = ["abc", "xyz"]</code> 且字符流中逐个依次加入 4 个字符 <code>'a'</code>、<code>'x'</code>、<code>'y'</code> 和 <code>'z'</code> ，你所设计的算法应当可以检测到&nbsp;<code>"axyz"</code> 的后缀 <code>"xyz"</code> 与&nbsp;<code>words</code> 中的字符串 <code>"xyz"</code> 匹配。</p>

<p>按下述要求实现 <code>StreamChecker</code> 类：</p>

<ul>
	<li><code>StreamChecker(String[] words)</code> ：构造函数，用字符串数组&nbsp;<code>words</code> 初始化数据结构。</li>
	<li><code>boolean query(char letter)</code>：从字符流中接收一个新字符，如果字符流中的任一非空后缀能匹配 <code>words</code> 中的某一字符串，返回 <code>true</code> ；否则，返回 <code>false</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["StreamChecker", "query", "query", "query", "query", "query", "query", "query", "query", "query", "query", "query", "query"]
[[["cd", "f", "kl"]], ["a"], ["b"], ["c"], ["d"], ["e"], ["f"], ["g"], ["h"], ["i"], ["j"], ["k"], ["l"]]
<strong>输出：</strong>
[null, false, false, false, true, false, true, false, false, false, false, false, true]

<strong>解释：</strong>
StreamChecker streamChecker = new StreamChecker(["cd", "f", "kl"]);
streamChecker.query("a"); // 返回 False
streamChecker.query("b"); // 返回 False
streamChecker.query("c"); // 返回n False
streamChecker.query("d"); // 返回 True ，因为 'cd' 在 words 中
streamChecker.query("e"); // 返回 False
streamChecker.query("f"); // 返回 True ，因为 'f' 在 words 中
streamChecker.query("g"); // 返回 False
streamChecker.query("h"); // 返回 False
streamChecker.query("i"); // 返回 False
streamChecker.query("j"); // 返回 False
streamChecker.query("k"); // 返回 False
streamChecker.query("l"); // 返回 True ，因为 'kl' 在 words 中
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 2000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 200</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
	<li><code>letter</code> 是一个小写英文字母</li>
	<li>最多调用查询 <code>4 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 每次查询都对历史字符流做一次多模式匹配， $q\le 4\times 10^4$ 且模式总长可观，朴素扫描会重复读同一后缀。询问的是「当前流是否以某个单词结尾」，因此应按后缀匹配。
>
> 把每个单词反转后插入前缀树，查询时从流的末尾往前走树。单词最长 $200$，故只需回看有限界长。
>
> 构造时建反向前缀树，查询把新字母追加到缓冲并在树上走至多 $201$ 步，遇到结束标记即成功。

我们可以根据初始化时的字符串数组 $\textit{words}$ 构建前缀树，前缀树的每个节点包含两个属性：

- `children`：指向 $26$ 个字母的指针数组，用于存储当前节点的子节点。
- `is_end`：标记当前节点是否为某个字符串的结尾。

在构造函数中，我们遍历字符串数组 $\textit{words}$，对于每个字符串 $w$，我们将其反转后，逐个字符插入到前缀树中，插入结束后，将当前节点的 `is_end` 标记为 `true`。

在 `query` 函数中，我们将当前字符 $c$ 加入到字符流中，然后从后往前遍历字符流，对于每个字符 $c$，我们在前缀树中查找是否存在以 $c$ 为结尾的字符串，如果存在，返回 `true`，否则返回 `false`。注意到 $\textit{words}$ 中的字符串长度不超过 $200$，因此查询时最多只需要遍历 $200$ 个字符。

时间复杂度方面，构造函数的时间复杂度为 $O(L)$，而 $\textit{query}$ 函数的时间复杂度为 $O(M)$。其中 $L$ 为字符串数组 $\textit{words}$ 中所有字符串的长度之和，而 $M$ 为字符串数组 $\textit{words}$ 中字符串的最大长度。空间复杂度 $O(L)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Matching the whole stream against every word on each query repeats work: up to $4\times 10^4$ queries and a large total pattern length. We only need to know whether the stream currently ends with some word.
>
> Inserting the reversed words into a trie turns suffix queries into prefix walks. Words have length at most $200$, so only a bounded tail of the stream matters.
>
> The constructor builds that reverse trie; each query appends the letter and walks at most $201$ steps, succeeding at an end mark.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 StreamChecker(words)"]) --> A["将每个单词反转插入字典树并设结束标记"]
    A --> B["接收 query(letter), 追加到缓冲 stream"]
    B --> C["从 stream 末尾倒序沿字典树向下匹配"]
    C --> D{"遇到结束标记?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F{"字符失配或已到流头?"}
    F -->|"是"| G(["返回 false"])
    F -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1032 Stream of Characters.js](./1032%20Stream%20of%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stream-of-characters/description/
 */

/**
 * @param {string[]} words
 */
var StreamChecker = function(words) {
  this.trie = {};
  this.stream = [];

  words.forEach(word => buildTrie(word, this.trie));

  function buildTrie(word, trie) {
    let node = trie;
    for (let i = word.length - 1; i >= 0; i--) {
      const char = word[i];
      node[char] = node[char] || {};
      node = node[char];
    }
    node.isEnd = true;
  }
};

/**
 * @param {character} letter
 * @return {boolean}
 */
StreamChecker.prototype.query = function(letter) {
  this.stream.push(letter);
  let node = this.trie;

  for (let i = this.stream.length - 1; i >= 0; i--) {
    const char = this.stream[i];
    if (!node[char]) return false;
    node = node[char];
    if (node.isEnd) return true;
  }

  return false;
};
```

### Go

> 源码：[1032 Stream of Characters.go](./1032%20Stream%20of%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/stream-of-characters/description/

type Trie struct {
	children [26]*Trie
	isEnd    bool
}

func newTrie() Trie {
	return Trie{}
}

func (this *Trie) Insert(word string) {
	node := this
	for i := len(word) - 1; i >= 0; i-- {
		idx := word[i] - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &Trie{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

func (this *Trie) Search(word []byte) bool {
	node := this
	for i := len(word) - 1; i >= 0; i-- {
		idx := word[i] - 'a'
		if node.children[idx] == nil {
			return false
		}
		node = node.children[idx]
		if node.isEnd {
			return true
		}
	}
	return false
}

type StreamChecker struct {
	trie Trie
	s    []byte
}

func Constructor(words []string) StreamChecker {
	trie := newTrie()
	for _, w := range words {
		trie.Insert(w)
	}
	return StreamChecker{trie, []byte{}}
}

func (this *StreamChecker) Query(letter byte) bool {
	this.s = append(this.s, letter)
	return this.trie.Search(this.s)
}

/**
 * Your StreamChecker object will be instantiated and called as such:
 * obj := Constructor(words);
 * param_1 := obj.Query(letter);
 */
```

### Rust

> 源码：[1032 Stream of Characters.rs](./1032%20Stream%20of%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/stream-of-characters/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, VecDeque};
use std::hash::{Hash, Hasher};
use std::ptr;
use std::rc::Rc;

struct Node {
    children: [u16; 26],
    has_value: bool,
}

impl Node {
    fn address(&self) -> usize {
        ptr::from_ref(self) as _
    }
}

impl Default for Node {
    fn default() -> Self {
        Self {
            children: [u16::MAX; 26],
            has_value: false,
        }
    }
}

impl PartialEq for Node {
    fn eq(&self, other: &Self) -> bool {
        self.address() == other.address()
    }
}

impl Eq for Node {}

impl Hash for Node {
    fn hash<H: Hasher>(&self, state: &mut H) {
        self.address().hash(state);
    }
}

pub struct StreamChecker {
    states: Vec<([u32; 26], bool)>,
    current_state: u32,
}

impl StreamChecker {
    fn new(words: Vec<String>) -> Self {
        // Build trie.

        let mut pool = vec![Node::default()];
        let mut pool_length = 1;

        for word in &words {
            let mut node = 0;

            for c in word.bytes() {
                let child = &mut pool[usize::from(node)].children[usize::from(c) - usize::from(b'a')];

                node = if *child < pool_length {
                    *child
                } else {
                    *child = pool_length;

                    let child = *child;

                    pool.push(Node::default());
                    pool_length += 1;

                    child
                };
            }

            pool[usize::from(node)].has_value = true;
        }

        // Build DFA.

        let root = pool.first().unwrap();
        let mut current_state: Rc<[&Node]> = Rc::new([root]);
        let mut next_state_buffer = Vec::new();
        let mut state_ids = HashMap::<Rc<[_]>, _>::new();
        let mut queue = VecDeque::new();
        let mut states = Vec::new();

        loop {
            let mut transitions = [0; 26];

            for (c, next) in transitions.iter_mut().enumerate() {
                for &sub_state in &*current_state {
                    if let Some(child) = pool.get(usize::from(sub_state.children[c])) {
                        next_state_buffer.push(child);
                    }
                }

                if !next_state_buffer.is_empty() {
                    next_state_buffer.push(root);
                    next_state_buffer.sort_unstable_by_key(|node| node.address());
                    next_state_buffer.dedup();

                    let next_state = Rc::from(next_state_buffer.as_slice());

                    next_state_buffer.clear();

                    let candidate_id = state_ids.len() as u32 + 1;

                    *next = match state_ids.entry(next_state) {
                        Entry::Occupied(entry) => *entry.get(),
                        Entry::Vacant(entry) => {
                            queue.push_back(Rc::clone(entry.key()));

                            entry.insert(candidate_id);

                            candidate_id
                        }
                    };
                }
            }

            states.push((transitions, current_state.iter().any(|node| node.has_value)));

            if let Some(next_state) = queue.pop_front() {
                current_state = next_state;
            } else {
                break;
            }
        }

        Self {
            states,
            current_state: 0,
        }
    }

    fn query(&mut self, letter: char) -> bool {
        self.current_state = self.states[self.current_state as usize].0[u32::from(letter) as usize - usize::from(b'a')];

        self.states[self.current_state as usize].1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1032](https://leetcode.cn/problems/stream-of-characters/description/) · [LeetCode #1032](https://leetcode.com/problems/stream-of-characters/description/)。
