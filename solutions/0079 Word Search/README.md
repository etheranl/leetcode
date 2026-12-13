# [79. 单词搜索 (Word Search)](https://leetcode.cn/problems/word-search/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`数组`、`字符串`、`回溯`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/word-search/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-search/description/) | 源码：[JavaScript](./79%20Word%20Search.js) · [Go](./79%20Word%20Search.go) · [Rust](./79%20Word%20Search.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code> 二维字符网格&nbsp;<code>board</code> 和一个字符串单词&nbsp;<code>word</code> 。如果&nbsp;<code>word</code> 存在于网格中，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>单词必须按照字母顺序，通过相邻的单元格内的字母构成，其中“相邻”单元格是那些水平相邻或垂直相邻的单元格。同一个单元格内的字母不允许被重复使用。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/word2.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = "ABCCED"
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/word-1.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = "SEE"
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/word3.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = "ABCB"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n = board[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 6</code></li>
	<li><code>1 &lt;= word.length &lt;= 15</code></li>
	<li><code>board</code> 和 <code>word</code> 仅由大小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以使用搜索剪枝的技术来优化解决方案，使其在 <code>board</code> 更大的情况下可以更快解决问题？</p>

## 解题思路（中文）

### 方法一：DFS(回溯)

> **思考**
>
> 若从每个格子出发走出长度为 $|\textit{word}|$ 的路径再比对，网格至多 $6 \times 6$、 $|\textit{word}| \le 15$，不及时剪枝则搜索量过大。必须边走边比较，失配立刻返回，且同一格子不能使用两次。
>
> 路径必须与 $\textit{word}$ 逐字符对齐，因此搜索状态可以写成 $\textit{dfs}(i, j, k)$：当前位置 $(i, j)$ 对齐 $\textit{word}[k]$。匹配后将格子改为 `'0'` 防止重入，再向四邻搜索 $k+1$，返回时还原。字母本身不是 `'0'`，因此不必另开访问数组。枚举每一个起点，任一成功即可。

我们可以枚举网格的每一个位置 $(i, j)$ 作为搜索的起点，然后从起点开始进行深度优先搜索，如果可以搜索到单词的末尾，就说明单词存在，否则说明单词不存在。

因此，我们设计一个函数 $\textit{dfs}(i, j, k)$，表示从网格的 $(i, j)$ 位置出发，且从单词的第 $k$ 个字符开始搜索，是否能够搜索成功。函数 $\textit{dfs}(i, j, k)$ 的执行步骤如下：

- 如果 $k = |\textit{word}|-1$，说明已经搜索到单词的最后一个字符，此时只需要判断网格 $(i, j)$ 位置的字符是否等于 $\textit{word}[k]$，如果相等则说明单词存在，否则说明单词不存在。无论单词是否存在，都无需继续往下搜索，因此直接返回结果。
- 否则，如果 $\textit{word}[k]$ 字符不等于网格 $(i, j)$ 位置的字符，说明本次搜索失败，直接返回 `false`。
- 否则，我们将网格 $(i, j)$ 位置的字符暂存于 $c$ 中，然后将此位置的字符修改为一个特殊字符 `'0'`，代表此位置的字符已经被使用过，防止之后搜索时重复使用。然后我们从 $(i, j)$ 位置的上、下、左、右四个方向分别出发，去搜索网格中第 $k+1$ 个字符，如果四个方向有任何一个方向搜索成功，就说明搜索成功，否则说明搜索失败，此时我们需要还原网格 $(i, j)$ 位置的字符，即把 $c$ 放回网格 $(i, j)$ 位置（回溯）。

在主函数中，我们枚举网格中的每一个位置 $(i, j)$ 作为起点，如果调用 $\textit{dfs}(i, j, 0)$ 返回 `true`，就说明单词存在，否则说明单词不存在，返回 `false`。

时间复杂度 $O(mn 3^k)$，空间复杂度 $O(\min(mn, k))$。其中 $m$ 和 $n$ 分别是网格的行数和列数；而 $k$ 是字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS (Backtracking)

> **Thinking**
>
> From every cell, walk length-$|\textit{word}|$ paths and compare. At most $36$ cells and $|\textit{word}| \le 15$, unpruned search explodes. Match while walking, abort on mismatch, and never reuse a cell.
>
> Enumerate starts; $\textit{dfs}(i,j,k)$ means $(i,j)$ should match $\textit{word}[k]$. On match, write `'0'` to block re-entry, try four neighbors at $k+1$, then restore. Letters are never `'0'`, so no extra vis. Any successful start is enough.

We can enumerate each position $(i, j)$ in the grid as the starting point of the search, and then start a depth-first search from the starting point. If we can search to the end of the word, it means the word exists, otherwise, it means the word does not exist.

Therefore, we design a function $\textit{dfs}(i, j, k)$, which represents whether we can successfully search from the $(i, j)$ position of the grid, starting from the $k$th character of the word. The execution steps of the function $\textit{dfs}(i, j, k)$ are as follows:

- If $k = |\textit{word}|-1$, it means that we have searched to the last character of the word. At this time, we only need to judge whether the character at the $(i, j)$ position of the grid is equal to $\textit{word}[k]$. If they are equal, it means the word exists, otherwise, it means the word does not exist. Whether the word exists or not, there is no need to continue to search, so return the result directly.
- Otherwise, if the $\textit{word}[k]$ character is not equal to the character at the $(i, j)$ position of the grid, it means that the search failed this time, so return `false` directly.
- Otherwise, we temporarily store the character at the $(i, j)$ position of the grid in $c$, and then modify the character at this position to a special character `'0'`, indicating that the character at this position has been used to prevent it from being reused in subsequent searches. Then we start from the up, down, left, and right directions of the $(i, j)$ position to search for the $k+1$th character in the grid. If any direction is successful, it means the search is successful, otherwise, it means the search failed. At this time, we need to restore the character at the $(i, j)$ position of the grid, that is, put $c$ back to the $(i, j)$ position (backtracking).

In the main function, we enumerate each position $(i, j)$ in the grid as the starting point. If calling $\textit{dfs}(i, j, 0)$ returns `true`, it means the word exists, otherwise, it means the word does not exist, so return `false`.

The time complexity is $O(mn 3^k)$, and the space complexity is $O(\min(mn, k))$, where $m$ and $n$ are the number of rows and columns of the grid, respectively; and $k$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 board 与单词 word"]) --> A["遍历网格起点 (r, c) 启动 dfs(r,c,0)"]
    A --> B{"越界或字符不匹配 word[idx]?"}
    B -->|"是"| C["返回 false 剪枝回溯"]
    B -->|"否"| D{"idx 到达 word 末尾?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"否"| E["标记当前格为 '0' 并深搜四邻 idx+1"]
    E --> F["恢复当前格原字符并汇总结果"]
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[79 Word Search.js](./79%20Word%20Search.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-search/description/
 */

/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
  const m = board.length, n = board[0].length;
  const dfs = (r, c, idx) => {
    if (idx === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[idx]) return false;
    board[r][c] = '#';
    const found = dfs(r + 1, c, idx + 1) || dfs(r - 1, c, idx + 1) || dfs(r, c + 1, idx + 1) || dfs(r, c - 1, idx + 1);
    board[r][c] = word[idx];
    return found;
  };
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (dfs(r, c, 0)) return true;
  return false;
};
```

### Go

> 源码：[79 Word Search.go](./79%20Word%20Search.go)

```go
// @desc see:https://leetcode.com/problems/word-search/description/

func exist(board [][]byte, word string) bool {
	m, n := len(board), len(board[0])
	var dfs func(int, int, int) bool
	dfs = func(i, j, k int) bool {
		if k == len(word)-1 {
			return board[i][j] == word[k]
		}
		if board[i][j] != word[k] {
			return false
		}
		dirs := [5]int{-1, 0, 1, 0, -1}
		c := board[i][j]
		board[i][j] = '0'
		for u := 0; u < 4; u++ {
			x, y := i+dirs[u], j+dirs[u+1]
			if x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '0' && dfs(x, y, k+1) {
				return true
			}
		}
		board[i][j] = c
		return false
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if dfs(i, j, 0) {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[79 Word Search.rs](./79%20Word%20Search.rs)

```rust
// @desc see:https://leetcode.com/problems/word-search/description/

impl Solution {
    fn dfs(
        i: usize,
        j: usize,
        c: usize,
        word: &[u8],
        board: &Vec<Vec<char>>,
        vis: &mut Vec<Vec<bool>>,
    ) -> bool {
        if (board[i][j] as u8) != word[c] {
            return false;
        }
        if c == word.len() - 1 {
            return true;
        }
        vis[i][j] = true;
        let dirs = [[-1, 0], [0, -1], [1, 0], [0, 1]];
        for [x, y] in dirs.into_iter() {
            let i = x + (i as i32);
            let j = y + (j as i32);
            if i < 0 || i == (board.len() as i32) || j < 0 || j == (board[0].len() as i32) {
                continue;
            }
            let (i, j) = (i as usize, j as usize);
            if !vis[i][j] && Self::dfs(i, j, c + 1, word, board, vis) {
                return true;
            }
        }
        vis[i][j] = false;
        false
    }

    pub fn exist(board: Vec<Vec<char>>, word: String) -> bool {
        let m = board.len();
        let n = board[0].len();
        let word = word.as_bytes();
        let mut vis = vec![vec![false; n]; m];
        for i in 0..m {
            for j in 0..n {
                if Self::dfs(i, j, 0, word, &board, &mut vis) {
                    return true;
                }
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #79](https://leetcode.cn/problems/word-search/description/) · [LeetCode #79](https://leetcode.com/problems/word-search/description/)。
