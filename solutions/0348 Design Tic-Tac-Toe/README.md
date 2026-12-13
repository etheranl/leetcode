# [348. 设计井字棋 (Design Tic-Tac-Toe) 🔒](https://leetcode.cn/problems/design-tic-tac-toe/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-tic-tac-toe/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-tic-tac-toe/description/) | 源码：[JavaScript](./348%20Design%20Tic-Tac-Toe.js) · [Go](./348%20Design%20Tic-Tac-Toe.go) · [Rust](./348%20Design%20Tic-Tac-Toe.rs)

## 题目描述

<p>请在 n ×&nbsp;n 的棋盘上，实现一个判定井字棋（Tic-Tac-Toe）胜负的神器，判断每一次玩家落子后，是否有胜出的玩家。</p>

<p>在这个井字棋游戏中，会有 2 名玩家，他们将轮流在棋盘上放置自己的棋子。</p>

<p>在实现这个判定器的过程中，你可以假设以下这些规则一定成立：</p>

<p>&nbsp; &nbsp; &nbsp; 1. 每一步棋都是在棋盘内的，并且只能被放置在一个空的格子里；</p>

<p>&nbsp; &nbsp; &nbsp; 2. 一旦游戏中有一名玩家胜出的话，游戏将不能再继续；</p>

<p>&nbsp; &nbsp; &nbsp; 3. 一个玩家如果在同一行、同一列或者同一斜对角线上都放置了自己的棋子，那么他便获得胜利。</p>

<p><strong>示例:</strong></p>

<pre>
给定棋盘边长 <em>n</em> = 3, 玩家 1 的棋子符号是 "X"，玩家 2 的棋子符号是 "O"。

TicTacToe toe = new TicTacToe(3);

toe.move(0, 0, 1); -&gt; 函数返回 0 (此时，暂时没有玩家赢得这场对决)
|X| | |
| | | |    // 玩家 1 在 (0, 0) 落子。
| | | |

toe.move(0, 2, 2); -&gt; 函数返回 0 (暂时没有玩家赢得本场比赛)
|X| |O|
| | | |    // 玩家 2 在 (0, 2) 落子。
| | | |

toe.move(2, 2, 1); -&gt; 函数返回 0 (暂时没有玩家赢得比赛)
|X| |O|
| | | |    // 玩家 1 在 (2, 2) 落子。
| | |X|

toe.move(1, 1, 2); -&gt; 函数返回 0 (暂没有玩家赢得比赛)
|X| |O|
| |O| |    // 玩家 2 在 (1, 1) 落子。
| | |X|

toe.move(2, 0, 1); -&gt; 函数返回 0 (暂无玩家赢得比赛)
|X| |O|
| |O| |    // 玩家 1 在 (2, 0) 落子。
|X| |X|

toe.move(1, 0, 2); -&gt; 函数返回 0 (没有玩家赢得比赛)
|X| |O|
|O|O| |    // 玩家 2 在 (1, 0) 落子.
|X| |X|

toe.move(2, 1, 1); -&gt; 函数返回 1 (此时，玩家 1 赢得了该场比赛)
|X| |O|
|O|O| |    // 玩家 1 在 (2, 1) 落子。
|X|X|X|
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li>玩家是&nbsp;<code>1</code> 或&nbsp;<code>2</code>。</li>
	<li><code>0 &lt;= row, col &lt; n</code></li>
	<li>每次调用 <code>move</code>&nbsp;时&nbsp;<code>(row, col)</code>&nbsp;都是不同的。</li>
	<li>最多调用&nbsp;<code>move</code>&nbsp;&nbsp;<code>n<sup>2</sup></code>&nbsp;次。</li>
</ul>

<p><strong>进阶:</strong><br />
您有没有可能将每一步的&nbsp;<code>move()</code>&nbsp;操作优化到比&nbsp;O(<em>n</em><sup>2</sup>) 更快吗?</p>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 每次落子后判断胜负。扫全盘为 $O(n^2)$。一行、一列或一对角集齐 $n$ 子即胜，只需这些计数。
>
> 每位玩家维护各行、各列、两对角的棋子数。落子时对应计数加一，任一达到 $n$ 则获胜。单步 $O(1)$。

我们可以使用一个长度为 $n \times 2 + 2$ 的数组来记录每个玩家在每一行、每一列、两条对角线上的棋子数。我们需要两个这样的数组，分别记录两个玩家的棋子数。

当一个玩家在某一行、某一列、某一对角线上的棋子数等于 $n$ 时，该玩家获胜。

时间复杂度方面，每次落子的时间复杂度为 $O(1)$。空间复杂度为 $O(n)$，其中 $n$ 为棋盘的边长。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> After each move, decide if someone won. Scanning the board is $O(n^2)$. A win is $n$ in one row, column, or diagonal, so those counters suffice.
>
> Each player stores counts for rows, columns, and both diagonals. Increment on a move; any count reaching $n$ wins. $O(1)$ per move.

We can use an array of length $n \times 2 + 2$ to record the number of pieces each player has in each row, each column, and the two diagonals. We need two such arrays to record the number of pieces for the two players respectively.

When a player has $n$ pieces in a certain row, column, or diagonal, that player wins.

In terms of time complexity, the time complexity of each move is $O(1)$. The space complexity is $O(n)$, where $n$ is the length of the side of the chessboard.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化棋盘规模 n 与两玩家行列对角线计数"]) --> A(["接收落子 move(row, col, player)"])
    A --> B["对应玩家 row, col 行列计数各自加 1"]
    B --> C["若在主/副对角线上则对应对角线计数加 1"]
    C --> D{"该行、列或任一对角线计数等于 n?"}
    D -->|"是"| E(["返回获胜玩家编号 player"])
    D -->|"否"| Z(["返回 0 (尚无胜者)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[348 Design Tic-Tac-Toe.js](./348%20Design%20Tic-Tac-Toe.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-tic-tac-toe/description/
 */

class TicTacToe {
    n;
    cnt;
    constructor(n){
        this.n = n;
        this.cnt = [
            Array((n << 1) + 2).fill(0),
            Array((n << 1) + 2).fill(0)
        ];
    }
    move(row, col, player) {
        const cur = this.cnt[player - 1];
        cur[row]++;
        cur[this.n + col]++;
        if (row === col) {
            cur[this.n << 1]++;
        }
        if (row + col === this.n - 1) {
            cur[this.n << 1 | 1]++;
        }
        if (cur[row] === this.n || cur[this.n + col] === this.n || cur[this.n << 1] === this.n || cur[this.n << 1 | 1] === this.n) {
            return player;
        }
        return 0;
    }
}
```

### Go

> 源码：[348 Design Tic-Tac-Toe.go](./348%20Design%20Tic-Tac-Toe.go)

```go
// @desc see:https://leetcode.com/problems/design-tic-tac-toe/description/

type TicTacToe struct {
	n   int
	cnt [][]int
}

func Constructor(n int) TicTacToe {
	cnt := make([][]int, 2)
	for i := range cnt {
		cnt[i] = make([]int, (n<<1)+2)
	}
	return TicTacToe{n, cnt}
}

func (this *TicTacToe) Move(row int, col int, player int) int {
	cur := this.cnt[player-1]
	cur[row]++
	cur[this.n+col]++
	if row == col {
		cur[this.n<<1]++
	}
	if row+col == this.n-1 {
		cur[this.n<<1|1]++
	}
	if cur[row] == this.n || cur[this.n+col] == this.n || cur[this.n<<1] == this.n || cur[this.n<<1|1] == this.n {
		return player
	}
	return 0
}

/**
 * Your TicTacToe object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Move(row,col,player);
 */
```

### Rust

> 源码：[348 Design Tic-Tac-Toe.rs](./348%20Design%20Tic-Tac-Toe.rs)

```rust
// @desc see:https://leetcode.com/problems/design-tic-tac-toe/description/

struct TicTacToe {
    rows: [Vec<usize>; 2],
    cols: [Vec<usize>; 2],
    diagonals: [[usize; 2]; 2],
    n: usize,
}

impl TicTacToe {
    fn new(n: i32) -> Self {
        let n = n as usize;
        let rows = [vec![0; n], vec![0; n]];
        let cols = [vec![0; n], vec![0; n]];
        let diagonals = [[0, 0], [0, 0]];
        TicTacToe {
            rows,
            cols,
            diagonals,
            n,
        }
    }
    fn make_a_move(&mut self, row: i32, col: i32, player: i32) -> i32 {
        let i = row as usize;
        let j = col as usize;
        let p = player as usize - 1;
        self.rows[p][i] += 1;
        if self.rows[p][i] == self.n {
            return (p + 1) as i32;
        }
        self.cols[p][j] += 1;
        if self.cols[p][j] == self.n {
            return (p + 1) as i32;
        }
        if i == j {
            self.diagonals[p][0] += 1;
            if self.diagonals[p][0] == self.n {
                return (p + 1) as i32;
            }
        }
        if i + j == self.n - 1 {
            self.diagonals[p][1] += 1;
            if self.diagonals[p][1] == self.n {
                return (p + 1) as i32;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #348](https://leetcode.cn/problems/design-tic-tac-toe/description/) · [LeetCode #348](https://leetcode.com/problems/design-tic-tac-toe/description/)。
