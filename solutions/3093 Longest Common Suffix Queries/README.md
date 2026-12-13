# [3093. 最长公共后缀查询 (Longest Common Suffix Queries)](https://leetcode.cn/problems/longest-common-suffix-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-suffix-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-suffix-queries/description/) | 源码：[JavaScript](./3093%20Longest%20Common%20Suffix%20Queries.js) · [Go](./3093%20Longest%20Common%20Suffix%20Queries.go) · [Rust](./3093%20Longest%20Common%20Suffix%20Queries.rs)

## 题目描述

<p>给你两个字符串数组&nbsp;<code>wordsContainer</code> 和&nbsp;<code>wordsQuery</code>&nbsp;。</p>

<p>对于每个&nbsp;<code>wordsQuery[i]</code>&nbsp;，你需要从&nbsp;<code>wordsContainer</code>&nbsp;中找到一个与&nbsp;<code>wordsQuery[i]</code>&nbsp;有&nbsp;<strong>最长公共后缀</strong>&nbsp;的字符串。如果 <code>wordsContainer</code>&nbsp;中有两个或者更多字符串有最长公共后缀，那么答案为长度<strong>&nbsp;最短</strong>&nbsp;的。如果有超过两个字符串有&nbsp;<strong>相同</strong>&nbsp;最短长度，那么答案为它们在&nbsp;<code>wordsContainer</code>&nbsp;中出现&nbsp;<strong>更早</strong>&nbsp;的一个。</p>

<p>请你返回一个整数数组<em>&nbsp;</em><code>ans</code>&nbsp;，其中<em>&nbsp;</em><code>ans[i]</code>是<em>&nbsp;</em><code>wordsContainer</code>中与&nbsp;<code>wordsQuery[i]</code>&nbsp;有&nbsp;<strong>最长公共后缀</strong>&nbsp;字符串的下标。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>wordsContainer = ["abcd","bcd","xbcd"], wordsQuery = ["cd","bcd","xyz"]</span></p>

<p><span class="example-io"><b>输出：</b>[1,1,1]</span></p>

<p><strong>解释：</strong></p>

<p>我们分别来看每一个&nbsp;<code>wordsQuery[i]</code>&nbsp;：</p>

<ul>
	<li>对于&nbsp;<code>wordsQuery[0] = "cd"</code>&nbsp;，<code>wordsContainer</code>&nbsp;中有最长公共后缀&nbsp;<code>"cd"</code>&nbsp;的字符串下标分别为&nbsp;0 ，1 和&nbsp;2 。这些字符串中，答案是下标为 1 的字符串，因为它的长度为 3 ，是最短的字符串。</li>
	<li>对于&nbsp;<code>wordsQuery[1] = "bcd"</code>&nbsp;，<code>wordsContainer</code>&nbsp;中有最长公共后缀&nbsp;<code>"bcd"</code>&nbsp;的字符串下标分别为 0 ，1 和 2 。这些字符串中，答案是下标为 1 的字符串，因为它的长度为 3 ，是最短的字符串。</li>
	<li>对于&nbsp;<code>wordsQuery[2] = "xyz"</code>&nbsp;，<code>wordsContainer</code>&nbsp;中没有字符串跟它有公共后缀，所以最长公共后缀为&nbsp;<code>""</code>&nbsp;，下标为&nbsp;0 ，1 和 2 的字符串都得到这一公共后缀。这些字符串中，&nbsp;答案是下标为 1 的字符串，因为它的长度为 3 ，是最短的字符串。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>wordsContainer = ["abcdefgh","poiuygh","ghghgh"], wordsQuery = ["gh","acbfgh","acbfegh"]</span></p>

<p><span class="example-io"><b>输出：</b>[2,0,2]</span></p>

<p><strong>解释：</strong></p>

<p>我们分别来看每一个&nbsp;<code>wordsQuery[i]</code>&nbsp;：</p>

<ul>
	<li>对于&nbsp;<code>wordsQuery[0] = "gh"</code>&nbsp;，<code>wordsContainer</code>&nbsp;中有最长公共后缀&nbsp;<code>"gh"</code>&nbsp;的字符串下标分别为 0 ，1 和 2 。这些字符串中，答案是下标为 2 的字符串，因为它的长度为 6 ，是最短的字符串。</li>
	<li>对于&nbsp;<code>wordsQuery[1] = "acbfgh"</code>&nbsp;，只有下标为 0 的字符串有最长公共后缀&nbsp;<code>"fgh"</code>&nbsp;。所以尽管下标为 2 的字符串是最短的字符串，但答案是 0 。</li>
	<li>对于&nbsp;<code>wordsQuery[2] = "acbfegh"</code>&nbsp;，<code>wordsContainer</code>&nbsp;中有最长公共后缀&nbsp;<code>"gh"</code>&nbsp;的字符串下标分别为 0 ，1 和 2 。这些字符串中，答案是下标为 2 的字符串，因为它的长度为 6 ，是最短的字符串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= wordsContainer.length, wordsQuery.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= wordsContainer[i].length &lt;= 5 * 10<sup>3</sup></code></li>
	<li><code>1 &lt;= wordsQuery[i].length &lt;= 5 * 10<sup>3</sup></code></li>
	<li><code>wordsContainer[i]</code>&nbsp;只包含小写英文字母。</li>
	<li><code>wordsQuery[i]</code>&nbsp;只包含小写英文字母。</li>
	<li><code>wordsContainer[i].length</code>&nbsp;的和至多为&nbsp;<code>5 * 10<sup>5</sup></code>&nbsp;。</li>
	<li><code>wordsQuery[i].length</code>&nbsp;的和至多为&nbsp;<code>5 * 10<sup>5</sup></code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：字典树

> **思考**
>
> 对每个询问串，在容器中找最长公共后缀，并列时取更短串，再并列取更小下标。总长约 $10^4 \times 5 \times 10^3$，两两比较后缀不可行。
>
> 公共后缀是反转后的公共前缀，适合字典树。每个结点维护该后缀下最优的（最短长度、最小下标）。
>
> 倒序插入容器串并沿途更新最优，询问时倒序尽量走深，无法再走则返回当前结点的下标。

题目需要我们找到最长公共后缀，我们可以考虑使用字典树。

我们定义字典树的节点结构如下：

- `children`：一个长度为 26 的数组，用于存储子节点。
- `length`：当前节点的最短字符串长度。
- `idx`：当前节点的字符串下标。

我们遍历字符串数组 `wordsContainer`，将每个字符串倒序插入字典树中。在插入的过程中，我们更新每个节点的 `length` 和 `idx`。

接下来，我们遍历字符串数组 `wordsQuery`，对于每个字符串，我们从字典树中查找最长公共后缀的字符串下标，在寻找的过程中，如果遇到空节点，说明往后没有公共后缀了，我们可以直接返回当前节点的 `idx`。

时间复杂度 $O(L_1|\Sigma| + L_2)$，空间复杂度 $O(L_1|\Sigma|)$。其中 $L_1$ 和 $L_2$ 分别是 $\textit{wordsContainer}$ 和 $\textit{wordsQuery}$ 的字符串长度之和；而 $\Sigma$ 是字符集大小，本题中 $\Sigma = 26$。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> Each query wants the container word with the longest common suffix, then the shortest word, then the smallest index. Total length is far too large for pairwise suffix checks.
>
> A common suffix is a common prefix of the reversed strings, which a trie stores. Each node keeps the best (shortest length, smallest index) under that suffix.
>
> We insert container words reversed, updating the best pair along the path, and walk a query reversed until the next edge is missing.

The problem requires us to find the longest common suffix, so we can consider using a Trie.

We define the structure of the Trie node as follows:

- `children`: An array of length 26, used to store child nodes.
- `length`: The length of the shortest string at the current node.
- `idx`: The index of the string at the current node.

We traverse the string array `wordsContainer`, and insert each string in reverse order into the Trie. During the insertion process, we update the `length` and `idx` of each node.

Next, we traverse the string array `wordsQuery`. For each string, we search for the index of the longest common suffix string from the Trie. During the search process, if we encounter a null node, it means that there is no common suffix afterwards, and we can directly return the `idx` of the current node.

The time complexity is $O(L_1|\Sigma| + L_2)$, and the space complexity is $O(L_1|\Sigma|)$, where $L_1$ and $L_2$ are the sum of the lengths of the strings in $\textit{wordsContainer}$ and $\textit{wordsQuery}$ respectively; and $\Sigma$ is the size of the character set, in this problem $\Sigma = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 wordsContainer 与 wordsQuery"]) --> A["构建倒序字典树 Trie"]
    A --> B["倒序插入容器串并沿途更新最短长度与最小下标"]
    B --> C["遍历每个查询串 q"]
    C --> D["从末尾字符起沿 Trie 向下匹配"]
    D --> E{"子节点存在?"}
    E -->|"是"| D
    E -->|"否"| F["取当前节点保存的最优下标 idx"]
    F --> Z(["返回所有查询答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3093 Longest Common Suffix Queries.js](./3093%20Longest%20Common%20Suffix%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-suffix-queries/description/
 */

class Trie {
    children = new Array(26);
    length = Infinity;
    idx = Infinity;
    insert(w, i) {
        let node = this;
        if (node.length > w.length) {
            node.length = w.length;
            node.idx = i;
        }
        for(let k = w.length - 1; k >= 0; --k){
            let idx = w.charCodeAt(k) - 'a'.charCodeAt(0);
            if (node.children[idx] == null) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
            if (node.length > w.length) {
                node.length = w.length;
                node.idx = i;
            }
        }
    }
    query(w) {
        let node = this;
        for(let k = w.length - 1; k >= 0; --k){
            let idx = w.charCodeAt(k) - 'a'.charCodeAt(0);
            if (node.children[idx] == null) {
                break;
            }
            node = node.children[idx];
        }
        return node.idx;
    }
}
/**
 * @param {string[]} wordsContainer
 * @param {string[]} wordsQuery
 * @return {number[]}
 */
function stringIndices(wordsContainer, wordsQuery) {
    const trie = new Trie();
    for(let i = 0; i < wordsContainer.length; ++i){
        trie.insert(wordsContainer[i], i);
    }
    const n = wordsQuery.length;
    const ans = new Array(n);
    for(let i = 0; i < n; ++i){
        ans[i] = trie.query(wordsQuery[i]);
    }
    return ans;
}
```

### Go

> 源码：[3093 Longest Common Suffix Queries.go](./3093%20Longest%20Common%20Suffix%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-suffix-queries/description/

const inf = 1 << 30

type Trie struct {
	children [26]*Trie
	length   int
	idx      int
}

func newTrie() *Trie {
	return &Trie{length: inf, idx: inf}
}

func (t *Trie) insert(w string, i int) {
	node := t
	if node.length > len(w) {
		node.length = len(w)
		node.idx = i
	}
	for k := len(w) - 1; k >= 0; k-- {
		idx := int(w[k] - 'a')
		if node.children[idx] == nil {
			node.children[idx] = newTrie()
		}
		node = node.children[idx]
		if node.length > len(w) {
			node.length = len(w)
			node.idx = i
		}
	}
}

func (t *Trie) query(w string) int {
	node := t
	for k := len(w) - 1; k >= 0; k-- {
		idx := int(w[k] - 'a')
		if node.children[idx] == nil {
			break
		}
		node = node.children[idx]
	}
	return node.idx
}

func stringIndices(wordsContainer []string, wordsQuery []string) (ans []int) {
	trie := newTrie()
	for i, w := range wordsContainer {
		trie.insert(w, i)
	}
	for _, w := range wordsQuery {
		ans = append(ans, trie.query(w))
	}
	return
}
```

### Rust

> 源码：[3093 Longest Common Suffix Queries.rs](./3093%20Longest%20Common%20Suffix%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-suffix-queries/description/

const INF: i32 = i32::MAX;

struct TrieNode {
    children: [Option<Box<TrieNode>>; 26],
    length: i32,
    idx: i32,
}

impl TrieNode {
    fn new() -> Self {
        Self {
            children: Default::default(),
            length: INF,
            idx: INF,
        }
    }

    fn insert(&mut self, w: &[u8], i: i32) {
        let len = w.len() as i32;
        if self.length > len {
            self.length = len;
            self.idx = i;
        }
        let mut node = self;
        for c in w.iter().rev() {
            let idx = (*c - b'a') as usize;
            if node.children[idx].is_none() {
                node.children[idx] = Some(Box::new(TrieNode::new()));
            }
            node = node.children[idx].as_mut().unwrap();
            if node.length > len {
                node.length = len;
                node.idx = i;
            }
        }
    }

    fn query(&self, w: &[u8]) -> i32 {
        let mut node = self;
        for c in w.iter().rev() {
            let idx = (*c - b'a') as usize;
            match &node.children[idx] {
                Some(child) => node = child,
                None => break,
            }
        }
        node.idx
    }
}

impl Solution {
    pub fn string_indices(words_container: Vec<String>, words_query: Vec<String>) -> Vec<i32> {
        let mut trie = TrieNode::new();
        for (i, w) in words_container.iter().enumerate() {
            trie.insert(w.as_bytes(), i as i32);
        }
        words_query
            .iter()
            .map(|w| trie.query(w.as_bytes()))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3093](https://leetcode.cn/problems/longest-common-suffix-queries/description/) · [LeetCode #3093](https://leetcode.com/problems/longest-common-suffix-queries/description/)。
