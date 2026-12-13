# [648. 单词替换 (Replace Words)](https://leetcode.cn/problems/replace-words/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-words/description/) | 源码：[JavaScript](./648%20Replace%20Words.js) · [Go](./648%20Replace%20Words.go) · [Rust](./648%20Replace%20Words.rs)

## 题目描述

<p>在英语中，我们有一个叫做&nbsp;<strong>词根</strong>(root) 的概念，可以词根&nbsp;<strong>后面&nbsp;</strong>添加其他一些词组成另一个较长的单词——我们称这个词为 <strong>衍生词</strong>&nbsp;(<strong>derivative</strong>)。例如，词根&nbsp;<code>help</code>，跟随着 <strong>继承</strong>词&nbsp;<code>"ful"</code>，可以形成新的单词&nbsp;<code>"helpful"</code>。</p>

<p>现在，给定一个由许多&nbsp;<strong>词根&nbsp;</strong>组成的词典 <code>dictionary</code> 和一个用空格分隔单词形成的句子 <code>sentence</code>。你需要将句子中的所有&nbsp;<strong>衍生词&nbsp;</strong>用&nbsp;<strong>词根&nbsp;</strong>替换掉。如果&nbsp;<strong>衍生词&nbsp;</strong>有许多可以形成它的&nbsp;<strong>词根</strong>，则用&nbsp;<strong>最短&nbsp;</strong>的 <strong>词根</strong> 替换它。</p>

<p>你需要输出替换之后的句子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"
<strong>输出：</strong>"the cat was rat by the bat"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>dictionary = ["a","b","c"], sentence = "aadsfasf absbs bbab cadsfafs"
<strong>输出：</strong>"a a b c"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= dictionary.length&nbsp;&lt;= 1000</code></li>
	<li><code>1 &lt;= dictionary[i].length &lt;= 100</code></li>
	<li><code>dictionary[i]</code>&nbsp;仅由小写字母组成。</li>
	<li><code>1 &lt;= sentence.length &lt;= 10<sup>6</sup></code></li>
	<li><code>sentence</code>&nbsp;仅由小写字母和空格组成。</li>
	<li><code>sentence</code> 中单词的总量在范围 <code>[1, 1000]</code> 内。</li>
	<li><code>sentence</code> 中每个单词的长度在范围 <code>[1, 1000]</code> 内。</li>
	<li><code>sentence</code> 中单词之间由一个空格隔开。</li>
	<li><code>sentence</code>&nbsp;没有前导或尾随空格。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 句子中每个词要用词典里最短词根替换。对每个词扫描全部词根是 $O(\sum|\textit{dict}||\textit{word}|)$。
>
> 词根插入字典树，沿单词往下走，第一次碰到 $\textit{is\_end}$ 即最短词根。所有词共享前缀比较。

我们可以使用前缀树来存储词典中的所有词根。定义前缀树节点类 $\textit{Trie}$，其中包含一个长度为 $26$ 的数组 $\textit{children}$ 来存储子节点，以及一个布尔变量 $\textit{is\_end}$ 来标记是否为一个完整的词根。

对于每个词根，我们将其插入前缀树中。对于句子中的每个单词，我们在前缀树中搜索其最短的词根，如果找到了，则替换该单词，否则保持不变。

时间复杂度 $O(n|w| + L)$，空间复杂度 $O(n|w|)$。其中 $n$ 和 $|w|$ 分别是词典中词根的数量和平均长度，而 $L$ 是句子中单词的总长度。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> Each sentence word should be replaced by the shortest dictionary root. Testing every root on every word repeats prefixes.
>
> Insert roots into a trie and walk each word until the first $\textit{is\_end}$; that prefix is the shortest root.

We can use a trie to store all the roots in the dictionary. Define the trie node class $\textit{Trie}$, which contains an array $\textit{children}$ of length $26$ to store child nodes, and a boolean variable $\textit{is\_end}$ to mark whether it is a complete root.

For each root, we insert it into the trie. For each word in the sentence, we search for its shortest root in the trie. If found, we replace the word; otherwise, we keep it unchanged.

The time complexity is $O(n|w| + L)$, and the space complexity is $O(n|w|)$, where $n$ and $|w|$ are the number of roots in the dictionary and the average length, respectively, and $L$ is the total length of words in the sentence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入词根列表 dictionary 与句子 sentence"]) --> A["将全部词根插入前缀树并标记 isEnd"]
    A --> B["将 sentence 按空格拆分为单词列表"]
    B --> C{"遍历每个单词 w?"}
    C -->|"遍历完成"| Z(["拼接所有替换后的单词返回"])
    C -->|"取下一个词"| D["从 Trie 根按字符查找直到断链或遇 isEnd"]
    D --> E{"找到 isEnd 标记?"}
    E -->|"是"| F["用当前匹配前缀替换原词"]
    E -->|"否"| G["保留原单词 w"]
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[648 Replace Words.js](./648%20Replace%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-words/description/
 */

class Trie {
    children;
    isEnd;
    constructor(){
        this.children = new Array(26).fill(null);
        this.isEnd = false;
    }
    insert(w) {
        let node = this;
        for (const c of w){
            const idx = c.charCodeAt(0) - 97;
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }
    search(w) {
        let node = this;
        for(let i = 0; i < w.length; i++){
            const idx = w.charCodeAt(i) - 97;
            if (!node.children[idx]) {
                return w;
            }
            node = node.children[idx];
            if (node.isEnd) {
                return w.slice(0, i + 1);
            }
        }
        return w;
    }
}
/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
function replaceWords(dictionary, sentence) {
    const trie = new Trie();
    for (const w of dictionary){
        trie.insert(w);
    }
    return sentence.split(' ').map((w)=>trie.search(w)).join(' ');
}
```

### Go

> 源码：[648 Replace Words.go](./648%20Replace%20Words.go)

```go
// @desc see:https://leetcode.com/problems/replace-words/description/

type Trie struct {
	children [26]*Trie
	isEnd    bool
}

func (t *Trie) insert(w string) {
	node := t
	for _, c := range w {
		idx := c - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &Trie{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

func (t *Trie) search(w string) string {
	node := t
	for i, c := range w {
		idx := c - 'a'
		if node.children[idx] == nil {
			return w
		}
		node = node.children[idx]
		if node.isEnd {
			return w[:i+1]
		}
	}
	return w
}

func replaceWords(dictionary []string, sentence string) string {
	trie := &Trie{}
	for _, w := range dictionary {
		trie.insert(w)
	}

	words := strings.Split(sentence, " ")
	for i, w := range words {
		words[i] = trie.search(w)
	}
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[648 Replace Words.rs](./648%20Replace%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-words/description/

struct Trie {
    children: Vec<Option<Box<Trie>>>,
    is_end: bool,
}

impl Trie {
    fn new() -> Self {
        Self {
            children: (0..26).map(|_| None).collect(),
            is_end: false,
        }
    }

    fn insert(&mut self, w: String) {
        let mut node = self;
        for c in w.chars() {
            let idx = (c as u8 - b'a') as usize;
            node = node.children[idx].get_or_insert(Box::new(Trie::new()));
        }
        node.is_end = true;
    }

    fn search(&self, w: &str) -> String {
        let mut node = self;
        for (i, c) in w.chars().enumerate() {
            let idx = (c as u8 - b'a') as usize;
            if node.children[idx].is_none() {
                return w.to_string();
            }
            node = node.children[idx].as_ref().unwrap();
            if node.is_end {
                return w[..i + 1].to_string();
            }
        }
        w.to_string()
    }
}

impl Solution {
    pub fn replace_words(dictionary: Vec<String>, sentence: String) -> String {
        let mut trie = Trie::new();
        for w in dictionary {
            trie.insert(w);
        }

        sentence
            .split_whitespace()
            .map(|w| trie.search(w))
            .collect::<Vec<_>>()
            .join(" ")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #648](https://leetcode.cn/problems/replace-words/description/) · [LeetCode #648](https://leetcode.com/problems/replace-words/description/)。
