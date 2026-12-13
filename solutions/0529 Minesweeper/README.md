# [529. 扫雷游戏 (Minesweeper)](https://leetcode.cn/problems/minesweeper/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minesweeper/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minesweeper/description/) | 源码：[JavaScript](./529%20Minesweeper.js) · [Go](./529%20Minesweeper.go) · [Rust](./529%20Minesweeper.rs)

## 题目描述

<p>让我们一起来玩扫雷游戏！</p>

<p>给你一个大小为 <code>m x n</code> 二维字符矩阵&nbsp;<code>board</code> ，表示扫雷游戏的盘面，其中：</p>

<ul>
	<li><code>'M'</code>&nbsp;代表一个 <strong>未挖出的</strong> 地雷，</li>
	<li><code>'E'</code>&nbsp;代表一个<strong> 未挖出的 </strong>空方块，</li>
	<li><code>'B'</code><strong>&nbsp;</strong>代表没有相邻（上，下，左，右，和所有4个对角线）地雷的<strong> 已挖出的 </strong>空白方块，</li>
	<li><strong>数字</strong>（<code>'1'</code> 到 <code>'8'</code>）表示有多少地雷与这块<strong> 已挖出的</strong> 方块相邻，</li>
	<li><code>'X'</code>&nbsp;则表示一个<strong> 已挖出的</strong> 地雷。</li>
</ul>

<p>给你一个整数数组 <code>click</code> ，其中 <code>click = [click<sub>r</sub>, click<sub>c</sub>]</code> 表示在所有<strong> 未挖出的 </strong>方块（<code>'M'</code> 或者 <code>'E'</code>）中的下一个点击位置（<code>click<sub>r</sub></code> 是行下标，<code>click<sub>c</sub></code> 是列下标）。</p>

<p>根据以下规则，返回相应位置被点击后对应的盘面：</p>

<ol>
	<li>如果一个地雷（<code>'M'</code>）被挖出，游戏就结束了- 把它改为&nbsp;<code>'X'</code> 。</li>
	<li>如果一个<strong> 没有相邻地雷 </strong>的空方块（<code>'E'</code>）被挖出，修改它为（<code>'B'</code>），并且所有和其相邻的<strong> 未挖出 </strong>方块都应该被递归地揭露。</li>
	<li>如果一个<strong> 至少与一个地雷相邻</strong> 的空方块（<code>'E'</code>）被挖出，修改它为数字（<code>'1'</code> 到 <code>'8'</code> ），表示相邻地雷的数量。</li>
	<li>如果在此次点击中，若无更多方块可被揭露，则返回盘面。</li>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/untitled.jpeg" style="width: 500px; max-width: 400px; height: 269px;" />
<pre>
<strong>输入：</strong>board = [["E","E","E","E","E"],["E","E","M","E","E"],["E","E","E","E","E"],["E","E","E","E","E"]], click = [3,0]
<strong>输出：</strong>[["B","1","E","1","B"],["B","1","M","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]]
</pre>

<p><strong>示例 2：</strong></p>
<img src="./images/untitled-2.jpeg" style="width: 500px; max-width: 400px; height: 275px;" />
<pre>
<strong>输入：</strong>board = [["B","1","E","1","B"],["B","1","M","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]], click = [1,2]
<strong>输出：</strong>[["B","1","E","1","B"],["B","1","X","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>board[i][j]</code> 为 <code>'M'</code>、<code>'E'</code>、<code>'B'</code> 或数字 <code>'1'</code> 到 <code>'8'</code> 中的一个</li>
	<li><code>click.length == 2</code></li>
	<li><code>0 &lt;= click<sub>r</sub> &lt; m</code></li>
	<li><code>0 &lt;= click<sub>c</sub> &lt; n</code></li>
	<li><code>board[click<sub>r</sub>][click<sub>c</sub>]</code> 为 <code>'M'</code> 或 <code>'E'</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 扫雷规则是：点到雷则标 `X`；否则统计八邻地雷数，有雷则写成数字，无数则标 `B` 并向四周空白继续展开。模拟一次点击即可，不必搜索整盘。
>
> 点中 `M` 直接改 `X`。否则 DFS：先数邻雷，有则写数字并停止，否则写 `B` 并对相邻 `E` 递归。每个格子至多展开一次，保证不会重复搜索。

我们记 $\textit{click} = (i, j)$，如果 $\textit{board}[i][j]$ 等于 `'M'`，那么直接将 $\textit{board}[i][j]$ 的值改为 `'X'` 即可。否则，我们需要统计 $\textit{board}[i][j]$ 周围的地雷数量 $\textit{cnt}$，如果 $\textit{cnt}$ 不为 $0$，那么将 $\textit{board}[i][j]$ 的值改为 $\textit{cnt}$ 的字符串形式。否则，将 $\textit{board}[i][j]$ 的值改为 `'B'`，并且递归地搜索处理 $\textit{board}[i][j]$ 周围的未挖出的方块。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{board}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A click on a mine becomes `X`. Otherwise count adjacent mines: write the count, or write `B` and flood neighboring empties. Only the click region needs to be revealed.
>
> If the cell is `M`, mark `X`. Otherwise DFS: count neighbors, write the digit and stop if any mine, else write `B` and recurse on adjacent `E` cells. Each cell expands at most once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入扫雷盘面 board 与点击坐标 click"]) --> A{"点击位置是否为地雷 M?"}
    A -->|"是"| B(["原地改为 X 并直接返回盘面"])
    A -->|"否"| C["从 click 展开 DFS/BFS, 统计八邻地雷数量 mines"]
    C --> D{"mines 大于 0?"}
    D -->|"是"| E["将当前格标记为数字字符 mines 并停止扩展"]
    D -->|"否"| F["标记为 B 并将八邻未翻开格 E 入栈继续搜索"]
    E --> Z(["搜索结束返回更新后的盘面"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[529 Minesweeper.js](./529%20Minesweeper.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minesweeper/description/
 */

/**
 * @param {character[][]} board
 * @param {number[]} click
 * @return {character[][]}
 */
var updateBoard = function (board, click) {
  const m = board.length, n = board[0].length, [cr, cc] = click;
  if (board[cr][cc] === 'M') {
    board[cr][cc] = 'X';
    return board;
  }
  const stack = [[cr, cc]];
  board[cr][cc] = 'B';
  while (stack.length) {
    const [r, c] = stack.pop(), neighbors = [];
    let mines = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if ((!dr && !dc) || nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
        if (board[nr][nc] === 'M') mines++;
        else if (board[nr][nc] === 'E') neighbors.push([nr, nc]);
      }
    }
    if (mines) {
      board[r][c] = String(mines);
      continue;
    }
    for (const [nr, nc] of neighbors) {
      board[nr][nc] = 'B';
      stack.push([nr, nc]);
    }
  }
  return board;
};
```

### Go

> 源码：[529 Minesweeper.go](./529%20Minesweeper.go)

```go
// @desc see:https://leetcode.com/problems/minesweeper/description/

func updateBoard(board [][]byte, click []int) [][]byte {
	m, n := len(board), len(board[0])
	i, j := click[0], click[1]

	var dfs func(i, j int)
	dfs = func(i, j int) {
		cnt := 0
		for x := i - 1; x <= i+1; x++ {
			for y := j - 1; y <= j+1; y++ {
				if x >= 0 && x < m && y >= 0 && y < n && board[x][y] == 'M' {
					cnt++
				}
			}
		}
		if cnt > 0 {
			board[i][j] = byte(cnt + '0')
			return
		}
		board[i][j] = 'B'
		for x := i - 1; x <= i+1; x++ {
			for y := j - 1; y <= j+1; y++ {
				if x >= 0 && x < m && y >= 0 && y < n && board[x][y] == 'E' {
					dfs(x, y)
				}
			}
		}
	}

	if board[i][j] == 'M' {
		board[i][j] = 'X'
	} else {
		dfs(i, j)
	}
	return board
}
```

### Rust

> 源码：[529 Minesweeper.rs](./529%20Minesweeper.rs)

```rust
// @desc see:https://leetcode.com/problems/minesweeper/description/

use std::collections::VecDeque;

impl Solution {
    fn neighbors(board: &mut [Vec<char>], (row, column): (usize, usize), mut f: impl FnMut((usize, usize), &mut char)) {
        for (r, c) in [
            (row.wrapping_sub(1), column.wrapping_sub(1)),
            (row.wrapping_sub(1), column),
            (row.wrapping_sub(1), column + 1),
            (row, column.wrapping_sub(1)),
            (row, column + 1),
            (row + 1, column.wrapping_sub(1)),
            (row + 1, column),
            (row + 1, column + 1),
        ] {
            if let Some(slot) = board.get_mut(r).and_then(|row| row.get_mut(c)) {
                f((r, c), slot);
            }
        }
    }

    fn count_mines(board: &mut [Vec<char>], position: (usize, usize)) -> u8 {
        let mut result = 0;

        Self::neighbors(board, position, |_, slot| {
            if *slot == 'M' {
                result += 1;
            }
        });

        result
    }

    pub fn update_board(board: Vec<Vec<char>>, click: Vec<i32>) -> Vec<Vec<char>> {
        let mut board = board;
        let [row, column] = click.as_slice().try_into().unwrap();
        let mut position = (row as usize, column as usize);
        let slot = &mut board[position.0][position.1];

        if *slot == 'E' {
            *slot = 'V';

            let mut queue = VecDeque::new();

            loop {
                let count = Self::count_mines(&mut board, position);

                board[position.0][position.1] = if count == 0 {
                    Self::neighbors(&mut board, position, |next, slot| {
                        if *slot == 'E' {
                            *slot = 'V';
                            queue.push_back(next);
                        }
                    });

                    'B'
                } else {
                    char::from(b'0' + count)
                };

                if let Some(next) = queue.pop_front() {
                    position = next;
                } else {
                    break;
                }
            }
        } else {
            *slot = 'X';
        }

        board
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #529](https://leetcode.cn/problems/minesweeper/description/) · [LeetCode #529](https://leetcode.com/problems/minesweeper/description/)。
