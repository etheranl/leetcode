# [212. 单词搜索 II (Word Search II)](https://leetcode.cn/problems/word-search-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`回溯`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/word-search-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-search-ii/description/) | 源码：[JavaScript](./212%20Word%20Search%20II.js) · [Go](./212%20Word%20Search%20II.go) · [Rust](./212%20Word%20Search%20II.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code> 二维字符网格&nbsp;<code>board</code><strong>&nbsp;</strong>和一个单词（字符串）列表 <code>words</code>，&nbsp;<em>返回所有二维网格上的单词</em>&nbsp;。</p>

<p>单词必须按照字母顺序，通过 <strong>相邻的单元格</strong> 内的字母构成，其中“相邻”单元格是那些水平相邻或垂直相邻的单元格。同一个单元格内的字母在一个单词中不允许被重复使用。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/search1.jpg" />
<pre>
<strong>输入：</strong>board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]
<strong>输出：</strong>["eat","oath"]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/search2.jpg" />
<pre>
<strong>输入：</strong>board = [["a","b"],["c","d"]], words = ["abcb"]
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 12</code></li>
	<li><code>board[i][j]</code> 是一个小写英文字母</li>
	<li><code>1 &lt;= words.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
	<li><code>words</code> 中的所有字符串互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + DFS

> **思考**
>
> 对每个单词在棋盘上单独 DFS，会在相同前缀上重复搜索。先把 $\textit{words}$ 建成前缀树，即可在格子扩展时同步走树并剪枝。
>
> 从每个格子出发，沿树上存在的边四向搜索；走到词尾则记录答案，并将 $\textit{ref}$ 置为 $-1$ 以免重复输出。

我们首先将 $\textit{words}$ 中的单词构建成前缀树，前缀树的每个节点包含一个长度为 $26$ 的数组 `children`，表示该节点的子节点，数组的下标表示子节点对应的字符，数组的值表示子节点的引用。同时，每个节点还包含一个整数 $\textit{ref}$，表示该节点对应的单词在 $\textit{words}$ 中的引用，如果该节点不是单词的结尾，则 $\textit{ref}$ 的值为 $-1$。

接下来，我们对于 `board` 中的每个单元格，从该单元格出发，进行深度优先搜索，搜索过程中，如果当前单词不是前缀树中的单词，则剪枝，如果当前单词是前缀树中的单词，则将该单词加入答案，并将该单词在前缀树中的引用置为 $-1$，表示该单词已经被找到，不需要再次搜索。

最后，我们将答案返回即可。

时间复杂度 $O(mn 3^{l-1})$，空间复杂度 $O(kl)$。其中 $m$ 和 $n$ 分别是 $\textit{board}$ 的行数和列数。而 $l$ 和 $k$ 分别是 $\textit{words}$ 中的单词的平均长度和单词的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A separate DFS per word repeats work on shared prefixes. Building a trie of $\textit{words}$ lets the board search walk the tree and prune dead branches.
>
> From each cell we expand to neighbors whose edge exists in the trie. Reaching a word node records the answer and sets $\textit{ref}$ to $-1$ so it is not reported again.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 board 与词表 words"]) --> A["将 words 构建成前缀树并记录词尾单词"]
    A --> B["枚举每个格子 (r, c) 启动回溯 DFS"]
    B --> C{"当前字符在树中且未访问?"}
    C -->|"否"| D["剪枝返回"]
    C -->|"是"| E["标记已访问并沿树边深入, 命中词尾则收集并去重"]
    E --> F["四向递归相邻格子后恢复现场"]
    F --> Z(["输出去重后的匹配单词列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[212 Word Search II.js](./212%20Word%20Search%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-search-ii/description/
 */

/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (board, words) {
  const root = { next: {}, word: null };
  for (const word of words) {
    let node = root;
    for (const ch of word) node = node.next[ch] || (node.next[ch] = { next: {}, word: null });
    node.word = word;
  }
  const m = board.length, n = board[0].length, result = [];
  const isLeaf = (node) => {
    for (const key in node.next) return false;
    return true;
  };
  const dfs = (r, c, parent) => {
    const ch = board[r][c], node = parent.next[ch];
    if (!node) return;
    if (node.word !== null) {
      result.push(node.word);
      node.word = null;
    }
    board[r][c] = '#';
    if (r > 0) dfs(r - 1, c, node);
    if (c > 0) dfs(r, c - 1, node);
    if (r < m - 1) dfs(r + 1, c, node);
    if (c < n - 1) dfs(r, c + 1, node);
    board[r][c] = ch;
    if (isLeaf(node)) delete parent.next[ch];
  };
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) dfs(r, c, root);
  return result;
};
```

### Go

> 源码：[212 Word Search II.go](./212%20Word%20Search%20II.go)

```go
// @desc see:https://leetcode.com/problems/word-search-ii/description/

type Trie struct {
	children [26]*Trie
	ref      int
}

func newTrie() *Trie {
	return &Trie{ref: -1}
}
func (this *Trie) insert(w string, ref int) {
	node := this
	for _, c := range w {
		c -= 'a'
		if node.children[c] == nil {
			node.children[c] = newTrie()
		}
		node = node.children[c]
	}
	node.ref = ref
}

func findWords(board [][]byte, words []string) (ans []string) {
	trie := newTrie()
	for i, w := range words {
		trie.insert(w, i)
	}
	m, n := len(board), len(board[0])
	var dfs func(*Trie, int, int)
	dfs = func(node *Trie, i, j int) {
		idx := board[i][j] - 'a'
		if node.children[idx] == nil {
			return
		}
		node = node.children[idx]
		if node.ref != -1 {
			ans = append(ans, words[node.ref])
			node.ref = -1
		}
		c := board[i][j]
		board[i][j] = '#'
		dirs := [5]int{-1, 0, 1, 0, -1}
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '#' {
				dfs(node, x, y)
			}
		}
		board[i][j] = c
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			dfs(trie, i, j)
		}
	}
	return
}
```

### Rust

> 源码：[212 Word Search II.rs](./212%20Word%20Search%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/word-search-ii/description/

use std::mem;

#[derive(Default)]
struct Node {
    children: [Option<Box<Self>>; 26],
    length: usize,
    value: Option<String>,
}

impl Solution {
    fn build_trie(words: Vec<String>) -> Node {
        let mut trie = Node::default();

        for word in words {
            let mut node = &mut trie;

            node.length += 1;

            for character in word.bytes() {
                node = node.children[usize::from(character - b'a')].get_or_insert_with(Box::default);
                node.length += 1;
            }

            node.value = Some(word);
        }

        trie
    }

    fn dfs(board: &mut [Vec<char>], row: usize, column: usize, parent: &mut Node, result: &mut Vec<String>) {
        if let Some(cell) = board.get_mut(row).and_then(|r| r.get_mut(column))
            && *cell != '*'
        {
            let child = &mut parent.children[usize::from(*cell as u8 - b'a')];

            if let Some(trie) = child.as_deref_mut() {
                let original_num_result = result.len();

                if let Some(value) = trie.value.take() {
                    result.push(value);
                }

                let saved = mem::replace(cell, '*');

                Self::dfs(board, row.wrapping_sub(1), column, trie, result);
                Self::dfs(board, row, column.wrapping_sub(1), trie, result);
                Self::dfs(board, row, column + 1, trie, result);
                Self::dfs(board, row + 1, column, trie, result);

                if trie.length == 0 {
                    *child = None;
                }

                parent.length -= result.len() - original_num_result;

                board[row][column] = saved;
            }
        }
    }

    pub fn find_words(board: Vec<Vec<char>>, words: Vec<String>) -> Vec<String> {
        let mut board = board;
        let mut trie = Self::build_trie(words);
        let rows = board.len();
        let columns = board.first().map_or(0, Vec::len);
        let mut result = Vec::new();

        for row in 0..rows {
            for column in 0..columns {
                Self::dfs(&mut board, row, column, &mut trie, &mut result);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #212](https://leetcode.cn/problems/word-search-ii/description/) · [LeetCode #212](https://leetcode.com/problems/word-search-ii/description/)。
