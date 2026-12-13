# [1958. 检查操作是否合法 (Check if Move is Legal)](https://leetcode.cn/problems/check-if-move-is-legal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-move-is-legal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-move-is-legal/description/) | 源码：[JavaScript](./1958%20Check%20if%20Move%20is%20Legal.js) · [Go](./1958%20Check%20if%20Move%20is%20Legal.go) · [Rust](./1958%20Check%20if%20Move%20is%20Legal.rs)

## 题目描述

<p>给你一个下标从&nbsp;<strong>0</strong>&nbsp;开始的&nbsp;<code>8 x 8</code> 网格&nbsp;<code>board</code>&nbsp;，其中&nbsp;<code>board[r][c]</code>&nbsp;表示游戏棋盘上的格子&nbsp;<code>(r, c)</code>&nbsp;。棋盘上空格用&nbsp;<code>'.'</code>&nbsp;表示，白色格子用&nbsp;<code>'W'</code>&nbsp;表示，黑色格子用&nbsp;<code>'B'</code>&nbsp;表示。</p>

<p>游戏中每次操作步骤为：选择一个空格子，将它变成你正在执行的颜色（要么白色，要么黑色）。但是，<strong>合法 </strong>操作必须满足：涂色后这个格子是 <strong>好线段的一个端点</strong>&nbsp;（好线段可以是水平的，竖直的或者是对角线）。</p>

<p><strong>好线段</strong>&nbsp;指的是一个包含 <strong>三个或者更多格子（包含端点格子）</strong>的线段，线段两个端点格子为 <strong>同一种颜色</strong>&nbsp;，且中间剩余格子的颜色都为 <strong>另一种颜色</strong>&nbsp;（线段上不能有任何空格子）。你可以在下图找到好线段的例子：</p>
<img alt="" src="./images/goodlines5.png" style="width: 500px; height: 312px;" />
<p>给你两个整数&nbsp;<code>rMove</code> 和&nbsp;<code>cMove</code>&nbsp;以及一个字符&nbsp;<code>color</code>&nbsp;，表示你正在执行操作的颜色（白或者黑），如果将格子&nbsp;<code>(rMove, cMove)</code>&nbsp;变成颜色&nbsp;<code>color</code>&nbsp;后，是一个&nbsp;<strong>合法</strong>&nbsp;操作，那么返回&nbsp;<code>true</code>&nbsp;，如果不是合法操作返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/grid11.png" style="width: 350px; height: 350px;" /></p>

<pre>
<b>输入：</b>board = [[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],["W","B","B",".","W","W","W","B"],[".",".",".","B",".",".",".","."],[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."]], rMove = 4, cMove = 3, color = "B"
<b>输出：</b>true
<b>解释：</b>'.'，'W' 和 'B' 分别用颜色蓝色，白色和黑色表示。格子 (rMove, cMove) 用 'X' 标记。
以选中格子为端点的两个好线段在上图中用红色矩形标注出来了。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/grid2.png" style="width: 350px; height: 351px;" /></p>

<pre>
<b>输入：</b>board = [[".",".",".",".",".",".",".","."],[".","B",".",".","W",".",".","."],[".",".","W",".",".",".",".","."],[".",".",".","W","B",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".","B","W",".","."],[".",".",".",".",".",".","W","."],[".",".",".",".",".",".",".","B"]], rMove = 4, cMove = 4, color = "W"
<b>输出：</b>false
<b>解释：</b>虽然选中格子涂色后，棋盘上产生了好线段，但选中格子是作为中间格子，没有产生以选中格子为端点的好线段。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>board.length == board[r].length == 8</code></li>
	<li><code>0 &lt;= rMove, cMove &lt; 8</code></li>
	<li><code>board[rMove][cMove] == '.'</code></li>
	<li><code>color</code>&nbsp;要么是&nbsp;<code>'B'</code> 要么是&nbsp;<code>'W'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 合法落子需在某一方向上形成「本色—对方若干—本色」的好线段。棋盘 $8\times 8$，八个方向各走一遍即可。
>
> 自落点沿方向前进，统计步数；途中遇到空格或提前遇到本色则该方向失败，步数大于 $1$ 且碰到本色则成功。
>
> 无需真的翻转棋子。

我们枚举所有可能的方向，对于每个方向 $(a, b)$，我们从 $(\textit{rMove}, \textit{cMove})$ 出发，用一个变量 $\textit{cnt}$ 记录我们走过的格子数，如果我们在走的过程中遇到了颜色为 $\textit{color}$ 的格子，且 $\textit{cnt} > 1$，那么我们就找到了一个好线段，返回 $\textit{true}$。

枚举结束后，如果我们没有找到任何好线段，那么返回 $\textit{false}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 为 $\textit{board}$ 的行数，而 $n$ 为 $\textit{board}$ 的列数，本题中 $m = n = 8$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A legal move needs a good segment: the played color, one or more opposite cells, then the same color. The board is $8\times 8$, so eight rays suffice.
>
> Walk from the move, counting steps. An empty cell or an early same-color cell aborts that ray; more than one step plus a same-color hit succeeds.
>
> We never flip discs.

We enumerate all possible directions. For each direction $(a, b)$, we start from $(\textit{rMove}, \textit{cMove})$ and use a variable $\textit{cnt}$ to record the number of cells we have passed. If, during our traversal, we encounter a cell of color $\textit{color}$ and $\textit{cnt} > 1$, then we have found a good line segment and return $\textit{true}$.

If no good line segments are found after the enumeration, we return $\textit{false}$.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ is the number of rows and $n$ is the number of columns in $\textit{board}$, with $m = n = 8$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 board, (rMove, cMove) 与 color"]) --> A["枚举下一方向 (a, b)，沿方向迈一步并置 cnt=1"]
    A --> B{"出界、遇空格或 cnt=1 遇同色?"}
    B -->|"是"| C{"八个方向均已尝试?"}
    B -->|"否"| D{"遇到同色棋子 color?"}
    D -->|"是"| Z(["构成合法好线段，返回 true"])
    D -->|"否"| E["步数 cnt++，沿当前方向推进一格"]
    E --> B
    C -->|"否"| A
    C -->|"是"| Y(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1958 Check if Move is Legal.js](./1958%20Check%20if%20Move%20is%20Legal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-move-is-legal/description/
 */

/**
 * @param {character[][]} board
 * @param {number} rMove
 * @param {number} cMove
 * @param {character} color
 * @return {boolean}
 */
function checkMove(board, rMove, cMove, color) {
    for(let a = -1; a <= 1; ++a){
        for(let b = -1; b <= 1; ++b){
            if (a === 0 && b === 0) {
                continue;
            }
            let [i, j] = [
                rMove,
                cMove
            ];
            let cnt = 0;
            while(0 <= i + a && i + a < 8 && 0 <= j + b && j + b < 8){
                i += a;
                j += b;
                if (++cnt > 1 && board[i][j] === color) {
                    return true;
                }
                if (board[i][j] === color || board[i][j] === '.') {
                    break;
                }
            }
        }
    }
    return false;
}
```

### Go

> 源码：[1958 Check if Move is Legal.go](./1958%20Check%20if%20Move%20is%20Legal.go)

```go
// @desc see:https://leetcode.com/problems/check-if-move-is-legal/description/

func checkMove(board [][]byte, rMove int, cMove int, color byte) bool {
	for a := -1; a <= 1; a++ {
		for b := -1; b <= 1; b++ {
			if a == 0 && b == 0 {
				continue
			}
			i, j := rMove, cMove
			cnt := 0
			for 0 <= i+a && i+a < 8 && 0 <= j+b && j+b < 8 {
				i += a
				j += b
				cnt++
				if cnt > 1 && board[i][j] == color {
					return true
				}
				if board[i][j] == color || board[i][j] == '.' {
					break
				}
			}
		}
	}
	return false
}
```

### Rust

> 源码：[1958 Check if Move is Legal.rs](./1958%20Check%20if%20Move%20is%20Legal.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-move-is-legal/description/

use std::iter;

impl Solution {
    fn is_legal(board: &[u8; 64], mut location: (u8, u8), step: (u8, u8), middle: u8, end: u8) -> bool {
        let mut iter = iter::from_fn(|| {
            location = (location.0.wrapping_add(step.0), location.1.wrapping_add(step.1));

            (location.0 < 8 && location.1 < 8).then(|| board[usize::from(location.0 * 8 + location.1)])
        });

        if iter.next() == Some(middle) {
            for value in iter {
                if value == end {
                    return true;
                } else if value != middle {
                    break;
                }
            }
        }

        false
    }

    pub fn check_move(board: Vec<Vec<char>>, r_move: i32, c_move: i32, color: char) -> bool {
        let mut board_2 = [0_u8; 64];

        for (target, cell) in board_2.iter_mut().zip(board.into_iter().flatten()) {
            *target = cell as _;
        }

        let location = (r_move as _, c_move as _);
        let (middle, end) = if color == 'B' { (b'W', b'B') } else { (b'B', b'W') };

        for step in [
            (u8::MAX, u8::MAX),
            (u8::MAX, 0),
            (u8::MAX, 1),
            (0, u8::MAX),
            (0, 1),
            (1, u8::MAX),
            (1, 0),
            (1, 1),
        ] {
            if Self::is_legal(&board_2, location, step, middle, end) {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1958](https://leetcode.cn/problems/check-if-move-is-legal/description/) · [LeetCode #1958](https://leetcode.com/problems/check-if-move-is-legal/description/)。
