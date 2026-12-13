# [794. 有效的井字游戏 (Valid Tic-Tac-Toe State)](https://leetcode.cn/problems/valid-tic-tac-toe-state/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-tic-tac-toe-state/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-tic-tac-toe-state/description/) | 源码：[JavaScript](./794%20Valid%20Tic-Tac-Toe%20State.js) · [Go](./794%20Valid%20Tic-Tac-Toe%20State.go) · [Rust](./794%20Valid%20Tic-Tac-Toe%20State.rs)

## 题目描述

<p>给你一个字符串数组 <code>board</code> 表示井字游戏的棋盘。当且仅当在井字游戏过程中，棋盘有可能达到 <code>board</code> 所显示的状态时，才返回 <code>true</code> 。</p>

<p>井字游戏的棋盘是一个 <code>3 x 3</code> 数组，由字符 <code>' '</code>，<code>'X'</code> 和 <code>'O'</code> 组成。字符 <code>' '</code> 代表一个空位。</p>

<p>以下是井字游戏的规则：</p>

<ul>
	<li>玩家轮流将字符放入空位（<code>' '</code>）中。</li>
	<li>玩家 1 总是放字符 <code>'X'</code> ，而玩家 2 总是放字符 <code>'O'</code> 。</li>
	<li><code>'X'</code> 和 <code>'O'</code> 只允许放置在空位中，不允许对已放有字符的位置进行填充。</li>
	<li>当有 3 个相同（且非空）的字符填充任何行、列或对角线时，游戏结束。</li>
	<li>当所有位置非空时，也算为游戏结束。</li>
	<li>如果游戏结束，玩家不允许再放置字符。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tictactoe1-grid.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>board = ["O  ","   ","   "]
<strong>输出：</strong>false
<strong>解释：</strong>玩家 1 总是放字符 "X" 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tictactoe2-grid.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>board = ["XOX"," X ","   "]
<strong>输出：</strong>false
<strong>解释：</strong>玩家应该轮流放字符。
</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/tictactoe4-grid.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>board = ["XOX","O O","XOX"]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>board.length == 3</code></li>
	<li><code>board[i].length == 3</code></li>
	<li><code>board[i][j]</code> 为 <code>'X'</code>、<code>'O'</code> 或 <code>' '</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 判断 $3\times 3$ 是否可能由 X 先手的对局得到。格子很少，用棋子数与谁已连线约束即可，不必回溯整局。
>
> X 比 O 多 $0$ 或 $1$ 枚。X 获胜时必须恰好多一枚（刚落下），O 获胜时枚数必须相等。两者同时按规则获胜会被这些计数排除。

我们先统计当前棋盘上 `'X'` 和 `'O'` 的数量，记为 $x$ 和 $o$。接下来，我们分情况讨论：

- 如果 $x \neq o$ 且 $x - 1 \neq o$，则当前棋盘不可能是有效棋盘，返回 `false`。
- 如果当前棋盘上玩家 1 获胜，但 $x-1 \neq o$，则当前棋盘不可能是有效棋盘，返回 `false`。
- 如果当前棋盘上玩家 2 获胜，但 $x \neq o$，则当前棋盘不可能是有效棋盘，返回 `false`。
- 其他情况下，当前棋盘是有效棋盘，返回 `true`。

时间复杂度 $O(C)$，空间复杂度 $O(1)$。其中 $C$ 是棋盘上的格子数。本题中 $C = 9$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether a $3\times 3$ board can arise from X-first play. Nine cells: count marks and who has a line.
>
> X has $o$ or $o+1$ marks. A win for X requires $x=o+1$; a win for O requires $x=o$. Those counts also rule out both winning at once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 3×3 棋盘 board"]) --> A["统计棋盘上 X 数量 x 与 O 数量 o"]
    A --> B{"x == o 或 x == o + 1?"}
    B -->|"否"| Z1(["棋子数不合法，返回 false"])
    B -->|"是"| C{"X 已连线且 x ≠ o + 1?"}
    C -->|"是"| Z1
    C -->|"否"| D{"O 已连线且 x ≠ o?"}
    D -->|"是"| Z1
    D -->|"否"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[794 Valid Tic-Tac-Toe State.js](./794%20Valid%20Tic-Tac-Toe%20State.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-tic-tac-toe-state/description/
 */

/**
 * @param {string[]} board
 * @return {boolean}
 */
var validTicTacToe = function (board) {
    function count(x) {
        let cnt = 0;
        for (const row of board) {
            for (const c of row) {
                cnt += c == x;
            }
        }
        return cnt;
    }
    function win(x) {
        for (let i = 0; i < 3; ++i) {
            if (board[i][0] == x && board[i][1] == x && board[i][2] == x) {
                return true;
            }
            if (board[0][i] == x && board[1][i] == x && board[2][i] == x) {
                return true;
            }
        }
        if (board[0][0] == x && board[1][1] == x && board[2][2] == x) {
            return true;
        }
        return board[0][2] == x && board[1][1] == x && board[2][0] == x;
    }
    const [x, o] = [count('X'), count('O')];
    if (x != o && x - 1 != o) {
        return false;
    }
    if (win('X') && x - 1 != o) {
        return false;
    }
    return !(win('O') && x != o);
};
```

### Go

> 源码：[794 Valid Tic-Tac-Toe State.go](./794%20Valid%20Tic-Tac-Toe%20State.go)

```go
// @desc see:https://leetcode.com/problems/valid-tic-tac-toe-state/description/

func validTicTacToe(board []string) bool {
	var x, o int
	for _, row := range board {
		for _, c := range row {
			if c == 'X' {
				x++
			} else if c == 'O' {
				o++
			}
		}
	}
	win := func(x byte) bool {
		for i := 0; i < 3; i++ {
			if board[i][0] == x && board[i][1] == x && board[i][2] == x {
				return true
			}
			if board[0][i] == x && board[1][i] == x && board[2][i] == x {
				return true
			}
		}
		if board[0][0] == x && board[1][1] == x && board[2][2] == x {
			return true
		}
		return board[0][2] == x && board[1][1] == x && board[2][0] == x
	}
	if x != o && x-1 != o {
		return false
	}
	if win('X') && x-1 != o {
		return false
	}
	return !(win('O') && x != o)
}
```

### Rust

> 源码：[794 Valid Tic-Tac-Toe State.rs](./794%20Valid%20Tic-Tac-Toe%20State.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-tic-tac-toe-state/description/

impl Solution {
    pub fn valid_tic_tac_toe(board: Vec<String>) -> bool {
        let [row_0, row_1, row_2]: &[String; 3] = board.as_slice().try_into().unwrap();
        let [cell_00, cell_01, cell_02] = row_0.as_bytes().try_into().unwrap();
        let [cell_10, cell_11, cell_12] = row_1.as_bytes().try_into().unwrap();
        let [cell_20, cell_21, cell_22] = row_2.as_bytes().try_into().unwrap();

        let mut wins = 0_u8;

        for line in [
            [cell_00, cell_01, cell_02],
            [cell_00, cell_10, cell_20],
            [cell_00, cell_11, cell_22],
            [cell_01, cell_11, cell_21],
            [cell_02, cell_11, cell_20],
            [cell_02, cell_12, cell_22],
            [cell_10, cell_11, cell_12],
            [cell_20, cell_21, cell_22],
        ] {
            match line {
                [b'O', b'O', b'O'] => {
                    if wins == 2 {
                        return false;
                    }

                    wins = 1;
                }
                [b'X', b'X', b'X'] => {
                    if wins == 1 {
                        return false;
                    }

                    wins = 2;
                }
                _ => {}
            }
        }

        let mut o_nums = 0;
        let mut x_nums = 0;

        for cell in [
            cell_00, cell_01, cell_02, cell_10, cell_11, cell_12, cell_20, cell_21, cell_22,
        ] {
            match cell {
                b'O' => o_nums += 1,
                b'X' => x_nums += 1,
                _ => {}
            }
        }

        match wins {
            0 => x_nums == o_nums || x_nums == o_nums + 1,
            1 => x_nums == o_nums,
            _ => x_nums == o_nums + 1,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #794](https://leetcode.cn/problems/valid-tic-tac-toe-state/description/) · [LeetCode #794](https://leetcode.com/problems/valid-tic-tac-toe-state/description/)。
