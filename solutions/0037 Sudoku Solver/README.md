# [37. 解数独 (Sudoku Solver)](https://leetcode.cn/problems/sudoku-solver/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`回溯`、`矩阵`、`X 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/sudoku-solver/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sudoku-solver/description/) | 源码：[JavaScript](./37%20Sudoku%20Solver.js) · [Go](./37%20Sudoku%20Solver.go) · [Rust](./37%20Sudoku%20Solver.rs)

## 题目描述

<p>编写一个程序，通过填充空格来解决数独问题。</p>

<p>数独的解法需<strong> 遵循如下规则</strong>：</p>

<ol>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一行只能出现一次。</li>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一列只能出现一次。</li>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一个以粗实线分隔的&nbsp;<code>3x3</code>&nbsp;宫内只能出现一次。（请参考示例图）</li>
</ol>

<p>数独部分空格内已填入了数字，空白格用&nbsp;<code>'.'</code>&nbsp;表示。</p>

<p>&nbsp;</p>

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>
<img src="./images/250px-sudoku-by-l2g-20050714svg.png" style="height:250px; width:250px" />
<pre>
<strong>输入：</strong>board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]
<strong>输出：</strong>[["5","3","4","6","7","8","9","1","2"],["6","7","2","1","9","5","3","4","8"],["1","9","8","3","4","2","5","6","7"],["8","5","9","7","6","1","4","2","3"],["4","2","6","8","5","3","7","9","1"],["7","1","3","9","2","4","8","5","6"],["9","6","1","5","3","7","2","8","4"],["2","8","7","4","1","9","6","3","5"],["3","4","5","2","8","6","1","7","9"]]
<strong>解释：</strong>输入的数独如上图所示，唯一有效的解决方案如下所示：

<img src="./images/250px-sudoku-by-l2g-20050714_solutionsvg.png" style="height:250px; width:250px" />
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>board.length == 9</code></li>
	<li><code>board[i].length == 9</code></li>
	<li><code>board[i][j]</code> 是一位数字或者 <code>'.'</code></li>
	<li>题目数据 <strong>保证</strong> 输入数独仅有一个解</li>
</ul>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 空格最多八十余个，每个有 $9$ 种填法，直接枚举全部填法不可行。必须在违反行、列、宫约束时立即停止。
>
> 与「有效的数独」相同，反复扫描棋盘以检查某数字是否已用，代价较高。我们可以先将已填数字记入 $\textit{row}$、 $\textit{col}$、 $\textit{block}$，再只对空格列表 $t$ 做搜索。
>
> $\textit{dfs}(k)$ 处理第 $k$ 个空格，枚举尚未占用的 $v$，写入后递归；找到解后用 $ok$ 截断，不再继续换数。回溯时恢复占用标记，成功路径上棋盘中的数字予以保留。

我们用数组 $\textit{row}$, $\textit{col}$, $\textit{box}$ 分别记录每一行、每一列、每个 3x3 宫格中数字是否出现过。如果数字 $i$ 在第 $r$ 行、第 $c$ 列、第 $b$ 个 3x3 宫格中出现过，那么 $\textit{row}[r][i]$, $\textit{col}[c][i]$, $\textit{box}[b][i]$ 都为 $\textit{true}$。

我们遍历 $\textit{board}$ 中的每一个空格，枚举它可以填入的数字 $v$，如果 $v$ 在当前行、当前列、当前 3x3 宫格中没有出现过，那么我们就可以尝试填入数字 $v$，并继续搜索下一个空格。如果搜索到最后，所有空格填充完毕，那么就说明找到了一个可行解。

## Solution Explanation (English)

### Solution 1: Backtracking

> **Thinking**
>
> There can be dozens of empty cells and $9$ choices each, so brute force is impossible. We must stop as soon as a row, column, or box is violated.
>
> As in Valid Sudoku, the bottleneck is repeatedly asking whether a digit is already used. Record the given digits in $\textit{row}$, $\textit{col}$, and $\textit{block}$, then search only the empty-cell list $t$.
>
> $\textit{dfs}(k)$ fills the $k$-th empty cell: try each unused $v$, write it, and recurse. When a solution is found, $ok$ cuts off further tries. Backtracking restores the occupancy flags; digits on the successful path stay on the board.

We use arrays $\textit{row}$, $\textit{col}$, and $\textit{box}$ to record whether each number has appeared in each row, each column, and each 3x3 sub-box, respectively. If the number $i$ has appeared in row $r$, column $c$, or the $b$-th 3x3 sub-box, then $\textit{row}[r][i]$, $\textit{col}[c][i]$, and $\textit{box}[b][i]$ are all set to $\textit{true}$.

We iterate over every empty cell in the $\textit{board}$ and enumerate the possible numbers $v$ that can be filled in. If $v$ has not appeared in the current row, column, or 3x3 sub-box, we can try filling in $v$ and continue searching for the next empty cell. If we reach the end and all cells are filled, it means we have found a valid solution.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数独棋盘 board"]) --> A["记录已有数字的行/列/宫约束并收集空格"]
    A --> B{"所有空格均已填满?"}
    B -->|"是"| Z(["找到可行解并终止搜索"])
    B -->|"否"| C["枚举当前空格未冲突的数字 1~9"]
    C --> D["写入数字并更新行/列/宫占用标记"]
    D --> E["递归搜索下一空格"]
    E -->|"后续无解"| F["撤销填数与标记进行回溯"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[37 Sudoku Solver.js](./37%20Sudoku%20Solver.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sudoku-solver/description/
 */

/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solveSudoku = function (board) {
  const rows = new Array(9).fill(0), cols = new Array(9).fill(0), boxes = new Array(9).fill(0);
  const empty = [];
  const boxOf = (r, c) => Math.floor(r / 3) * 3 + Math.floor(c / 3);
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === '.') {
        empty.push([r, c]);
        continue;
      }
      const bit = 1 << (board[r][c] - 1);
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[boxOf(r, c)] |= bit;
    }
  }
  const solve = (idx) => {
    if (idx === empty.length) return true;
    let pick = idx, fewest = 10;
    for (let i = idx; i < empty.length; i++) {
      const [r, c] = empty[i];
      const used = rows[r] | cols[c] | boxes[boxOf(r, c)];
      let free = 0;
      for (let d = 0; d < 9; d++) if (!(used & (1 << d))) free++;
      if (free < fewest) {
        fewest = free;
        pick = i;
      }
    }
    [empty[idx], empty[pick]] = [empty[pick], empty[idx]];
    const [r, c] = empty[idx], b = boxOf(r, c);
    for (let d = 0; d < 9; d++) {
      const bit = 1 << d;
      if ((rows[r] | cols[c] | boxes[b]) & bit) continue;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      board[r][c] = String(d + 1);
      if (solve(idx + 1)) return true;
      rows[r] ^= bit;
      cols[c] ^= bit;
      boxes[b] ^= bit;
    }
    board[r][c] = '.';
    [empty[idx], empty[pick]] = [empty[pick], empty[idx]];
    return false;
  };
  solve(0);
};
```

### Go

> 源码：[37 Sudoku Solver.go](./37%20Sudoku%20Solver.go)

```go
// @desc see:https://leetcode.com/problems/sudoku-solver/description/

func solveSudoku(board [][]byte) {
	var row, col [9][9]bool
	var block [3][3][9]bool
	var t [][2]int
	ok := false
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			if board[i][j] == '.' {
				t = append(t, [2]int{i, j})
			} else {
				v := int(board[i][j] - '1')
				row[i][v], col[j][v], block[i/3][j/3][v] = true, true, true
			}
		}
	}
	var dfs func(int)
	dfs = func(k int) {
		if k == len(t) {
			ok = true
			return
		}
		i, j := t[k][0], t[k][1]
		for v := 0; v < 9; v++ {
			if !row[i][v] && !col[j][v] && !block[i/3][j/3][v] {
				row[i][v], col[j][v], block[i/3][j/3][v] = true, true, true
				board[i][j] = byte(v + '1')
				dfs(k + 1)
				row[i][v], col[j][v], block[i/3][j/3][v] = false, false, false
			}
			if ok {
				return
			}
		}
	}
	dfs(0)
}
```

### Rust

> 源码：[37 Sudoku Solver.rs](./37%20Sudoku%20Solver.rs)

```rust
// @desc see:https://leetcode.com/problems/sudoku-solver/description/

impl Solution {
    fn solve_sudoku_helper(board: &mut [Vec<char>], i: usize) -> Result<(), ()> {
        if i == 81 {
            Err(())
        } else {
            let row = i / 9;
            let column = i % 9;

            if board[row][column] == '.' {
                let block_row = row / 3 * 3;
                let block_column = column / 3 * 3;

                for num in (b'1'..=b'9').map(char::from) {
                    if !board[row].contains(&num)
                        && (0..9).all(|i| board[i][column] != num)
                        && board[block_row..block_row + 3]
                            .iter()
                            .all(|r| !r[block_column..block_column + 3].contains(&num))
                    {
                        board[row][column] = num;

                        Self::solve_sudoku_helper(board, i + 1)?;
                    }
                }

                board[row][column] = '.';

                Ok(())
            } else {
                Self::solve_sudoku_helper(board, i + 1)
            }
        }
    }

    #[expect(clippy::ptr_arg, reason = "required")]
    pub fn solve_sudoku(board: &mut Vec<Vec<char>>) {
        Self::solve_sudoku_helper(board, 0).unwrap_err();
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #37](https://leetcode.cn/problems/sudoku-solver/description/) · [LeetCode #37](https://leetcode.com/problems/sudoku-solver/description/)。
