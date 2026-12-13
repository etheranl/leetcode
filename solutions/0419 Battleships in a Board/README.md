# [419. 棋盘上的战舰 (Battleships in a Board)](https://leetcode.cn/problems/battleships-in-a-board/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/battleships-in-a-board/description/) · [LeetCode 英文题面](https://leetcode.com/problems/battleships-in-a-board/description/) | 源码：[JavaScript](./419%20Battleships%20in%20a%20Board.js) · [Go](./419%20Battleships%20in%20a%20Board.go) · [Rust](./419%20Battleships%20in%20a%20Board.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的矩阵 <code>board</code> 表示棋盘，其中，每个单元格可以是一艘战舰 <code>'X'</code> 或者是一个空位 <code>'.'</code> ，返回在棋盘 <code>board</code> 上放置的 <strong>舰队</strong> 的数量。</p>

<p><strong>舰队</strong> 只能水平或者垂直放置在 <code>board</code> 上。换句话说，舰队只能按 <code>1 x k</code>（<code>1</code> 行，<code>k</code> 列）或 <code>k x 1</code>（<code>k</code> 行，<code>1</code> 列）的形状放置，其中 <code>k</code> 可以是任意大小。两个舰队之间至少有一个水平或垂直的空格分隔 （即没有相邻的舰队）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1719200420-KKnzye-image.png" style="width: 333px; height: 333px;" />
<pre>
<strong>输入：</strong>board = [["X",".",".","X"],[".",".",".","X"],[".",".",".","X"]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>board = [["."]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>board[i][j]</code> 是 <code>'.'</code> 或 <code>'X'</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以实现一次扫描算法，并只使用<strong> </strong><code>O(1)</code><strong> </strong>额外空间，并且不修改 <code>board</code> 的值来解决这个问题吗？</p>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 战舰横放或竖放且彼此不相邻。深度优先搜索可以染色整艘舰，但会改图或占用额外标记。题目进阶要求一次遍历、常数空间。
>
> 每艘舰有唯一的「左上角」：该 $\texttt{X}$ 的上方与左方都不是 $\texttt{X}$。统计这样的格子即可。
>
> 不相邻保证一艘舰只有一个左上角，不会漏计或重计。

我们可以遍历矩阵，找到每个战舰的左上角，即当前位置为 `X` 且上方和左方都不是 `X` 的位置，将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Direct Iteration

> **Thinking**
>
> Ships are horizontal or vertical and never touch. A flood fill can mark a whole ship, but it writes the board or needs extra flags. The follow-up asks for one pass and constant extra memory.
>
> Each ship has a unique top-left $\texttt{X}$: the cell above and the cell to the left are not $\texttt{X}$. Count those corners.
>
> Because ships do not touch, that corner is unique, so there is neither under-count nor double-count.

We can iterate through the matrix, find the top-left corner of each battleship, i.e., the position where the current position is `X` and both the top and left are not `X`, and increment the answer by one.

After the iteration ends, return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符棋盘 board"]) --> A["初始化战舰计数 count = 0"]
    A --> B["逐行逐列扫描格子 (r, c)"]
    B --> C{"当前格子是否为战舰 X?"}
    C -->|"否"| B
    C -->|"是"| D{"上方非 X 且左方非 X?"}
    D -->|"是"| E["确认为战舰唯一左上角，count 加 1"]
    D -->|"否"| B
    E --> B
    B --> Z(["扫描结束返回战舰总数 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[419 Battleships in a Board.js](./419%20Battleships%20in%20a%20Board.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/battleships-in-a-board/description/
 */

/**
 * @param {character[][]} board
 * @return {number}
 */
var countBattleships = function (board) {
  let count = 0;
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[0].length; c++) {
      if (board[r][c] === 'X' && (r === 0 || board[r - 1][c] !== 'X') && (c === 0 || board[r][c - 1] !== 'X')) count++;
    }
  }
  return count;
};
```

### Go

> 源码：[419 Battleships in a Board.go](./419%20Battleships%20in%20a%20Board.go)

```go
// @desc see:https://leetcode.com/problems/battleships-in-a-board/description/

func countBattleships(board [][]byte) (ans int) {
	for i, row := range board {
		for j, c := range row {
			if c == '.' {
				continue
			}
			if i > 0 && board[i-1][j] == 'X' {
				continue
			}
			if j > 0 && board[i][j-1] == 'X' {
				continue
			}
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[419 Battleships in a Board.rs](./419%20Battleships%20in%20a%20Board.rs)

```rust
// @desc see:https://leetcode.com/problems/battleships-in-a-board/description/

impl Solution {
    pub fn count_battleships(board: Vec<Vec<char>>) -> i32 {
        let mut result = 0;

        for (i, row) in board.iter().enumerate() {
            for (j, &cell) in row.iter().enumerate() {
                result += i32::from(
                    cell == 'X'
                        && board.get(i.wrapping_sub(1)).is_none_or(|values| values[j] == '.')
                        && row.get(j.wrapping_sub(1)).is_none_or(|&c| c == '.')
                        && (row.get(j + 1).is_none_or(|&c| c == '.')
                            || board.get(i + 1).is_none_or(|values| values[j] == '.')),
                );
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
- 题目来源：[力扣中文 #419](https://leetcode.cn/problems/battleships-in-a-board/description/) · [LeetCode #419](https://leetcode.com/problems/battleships-in-a-board/description/)。
