# [2056. 棋盘上有效移动组合的数目 (Number of Valid Move Combinations On Chessboard)](https://leetcode.cn/problems/number-of-valid-move-combinations-on-chessboard/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`回溯`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-valid-move-combinations-on-chessboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/) | 源码：[JavaScript](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.js) · [Go](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.go) · [Rust](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.rs)

## 题目描述

<p>有一个&nbsp;<code>8 x 8</code>&nbsp;的棋盘，它包含&nbsp;<code>n</code>&nbsp;个棋子（棋子包括车，后和象三种）。给你一个长度为 <code>n</code>&nbsp;的字符串数组&nbsp;<code>pieces</code>&nbsp;，其中&nbsp;<code>pieces[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个棋子的类型（车，后或象）。除此以外，还给你一个长度为 <code>n</code>&nbsp;的二维整数数组&nbsp;<code>positions</code>&nbsp;，其中 <code>positions[i] = [r<sub>i</sub>, c<sub>i</sub>]</code>&nbsp;表示第 <code>i</code>&nbsp;个棋子现在在棋盘上的位置为&nbsp;<code>(r<sub>i</sub>, c<sub>i</sub>)</code>&nbsp;，棋盘下标从 <strong>1</strong>&nbsp;开始。</p>

<p>每个棋子的移动中，首先选择移动的 <strong>方向</strong>&nbsp;，然后选择 <strong>移动的步数</strong>&nbsp;，同时你要确保移动过程中棋子不能移到棋盘以外的地方。棋子需按照以下规则移动：</p>

<ul>
	<li>车可以 <strong>水平或者竖直</strong>&nbsp;从&nbsp;<code>(r, c)</code>&nbsp;沿着方向&nbsp;<code>(r+1, c)</code>，<code>(r-1, c)</code>，<code>(r, c+1)</code>&nbsp;或者&nbsp;<code>(r, c-1)</code>&nbsp;移动。</li>
	<li>后可以 <strong>水平竖直或者斜对角</strong>&nbsp;从&nbsp;<code>(r, c)</code> 沿着方向&nbsp;<code>(r+1, c)</code>，<code>(r-1, c)</code>，<code>(r, c+1)</code>，<code>(r, c-1)</code>，<code>(r+1, c+1)</code>，<code>(r+1, c-1)</code>，<code>(r-1, c+1)</code>，<code>(r-1, c-1)</code>&nbsp;移动。</li>
	<li>象可以 <strong>斜对角</strong>&nbsp;从&nbsp;<code>(r, c)</code>&nbsp;沿着方向&nbsp;<code>(r+1, c+1)</code>，<code>(r+1, c-1)</code>，<code>(r-1, c+1)</code>，<code>(r-1, c-1)</code>&nbsp;移动。</li>
</ul>

<p>你必须同时 <strong>移动</strong> 棋盘上的每一个棋子。<strong>移动组合</strong>&nbsp;包含所有棋子的 <strong>移动</strong>&nbsp;。每一秒，每个棋子都沿着它们选择的方向往前移动 <strong>一步</strong>&nbsp;，直到它们到达目标位置。所有棋子从时刻 <code>0</code>&nbsp;开始移动。如果在某个时刻，两个或者更多棋子占据了同一个格子，那么这个移动组合 <strong>不有效</strong>&nbsp;。</p>

<p>请你返回 <strong>有效</strong>&nbsp;移动组合的数目。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>初始时，<strong>不会有两个棋子</strong>&nbsp;在 <strong>同一个位置 。</strong></li>
	<li>有可能在一个移动组合中，有棋子不移动。</li>
	<li>如果两个棋子 <strong>直接相邻</strong>&nbsp;且两个棋子下一秒要互相占据对方的位置，可以将它们在同一秒内 <strong>交换位置</strong>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/a1.png" style="width: 215px; height: 215px;" /></p>

<pre>
<b>输入：</b>pieces = ["rook"], positions = [[1,1]]
<b>输出：</b>15
<b>解释：</b>上图展示了棋子所有可能的移动。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/a2.png" style="width: 215px; height: 215px;" /></p>

<pre>
<b>输入：</b>pieces = ["queen"], positions = [[1,1]]
<b>输出：</b>22
<b>解释：</b>上图展示了棋子所有可能的移动。
</pre>

<p><strong>示例 3:</strong></p>

<p><img alt="" src="./images/a3.png" style="width: 214px; height: 215px;" /></p>

<pre>
<b>输入：</b>pieces = ["bishop"], positions = [[4,3]]
<b>输出：</b>12
<b>解释：</b>上图展示了棋子所有可能的移动。
</pre>

<p><strong>示例 4:</strong></p>

<p><img alt="" src="./images/a4.png" style="width: 216px; height: 219px;" /></p>

<pre>
<b>输入：</b>pieces = ["rook","rook"], positions = [[1,1],[8,8]]
<b>输出：</b>223
<b>解释：</b>每个车有 15 种移动，所以总共有 15 * 15 = 225 种移动组合。
但是，有两个是不有效的移动组合：
- 将两个车都移动到 (8, 1) ，会导致它们在同一个格子相遇。
- 将两个车都移动到 (1, 8) ，会导致它们在同一个格子相遇。
所以，总共有 225 - 2 = 223 种有效移动组合。
注意，有两种有效的移动组合，分别是一个车在 (1, 8) ，另一个车在 (8, 1) 。
即使棋盘状态是相同的，这两个移动组合被视为不同的，因为每个棋子移动操作是不相同的。
</pre>

<p><strong>示例 5：</strong></p>

<p><img alt="" src="./images/a5.png" style="width: 214px; height: 213px;" /></p>

<pre>
<b>输入：</b>pieces = ["queen","bishop"], positions = [[5,7],[3,4]]
<b>输出：</b>281
<b>解释：</b>总共有 12 * 24 = 288 种移动组合。
但是，有一些不有效的移动组合：
- 如果后停在 (6, 7) ，它会阻挡象到达 (6, 7) 或者 (7, 8) 。
- 如果后停在 (5, 6) ，它会阻挡象到达 (5, 6) ，(6, 7) 或者 (7, 8) 。
- 如果象停在 (5, 2) ，它会阻挡后到达 (5, 2) 或者 (5, 1) 。
在 288 个移动组合当中，281 个是有效的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == pieces.length </code></li>
	<li><code>n == positions.length</code></li>
	<li><code>1 &lt;= n &lt;= 4</code></li>
	<li><code>pieces</code>&nbsp;只包含字符串&nbsp;<code>"rook"</code>&nbsp;，<code>"queen"</code>&nbsp;和&nbsp;<code>"bishop"</code>&nbsp;。</li>
	<li>棋盘上最多只有一个后。</li>
	<li><code>1 &lt;= r<sub>i</sub>, c<sub>i</sub> &lt;= 8</code></li>
	<li>每一个&nbsp;<code>positions[i]</code>&nbsp;互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 棋子至多 $4$ 个，棋盘 $8 \times 8$，方向各不超过 $8$。组合爆炸但规模仍可用 DFS：按顺序为每个棋子选定方向与停步时刻，并与此前棋子的时空轨迹查冲突。
>
> `dist[i][x][y]` 记录经过时间， $\textit{end}$ 记录终点。停步要求更早棋子未在该时刻后仍占格；途经要求无同时同格、也无已被占用的终点。
>
> 全部棋子安排完毕则方案加一。

题目最多只有 $4$ 个棋子，每个棋子的移动方向最多有 $8$ 种，我们可以考虑使用 DFS 搜索所有的移动组合。

我们按照顺序依次枚举每个棋子，对于每个棋子，我们可以选择不移动，或者按照规则移动，用数组 $\textit{dist}[i]$ 记录第 $i$ 个棋子的移动情况，其中 $\textit{dist}[i][x][y]$ 表示第 $i$ 个棋子经过坐标 $(x, y)$ 时的时间，用数组 $\textit{end}[i]$ 记录第 $i$ 个棋子的终点坐标和时间。在搜索时，我们需要分别判断当前棋子是否可以停止移动，以及当前棋子是否可以继续在当前方向移动。

我们定义方法 $\textit{checkStop}(i, x, y, t)$ 判断第 $i$ 个棋子是否在时间 $t$ 时停在坐标 $(x, y)$，如果对于此前的所有棋子 $j$，都有 $\textit{dist}[j][x][y] < t$，那么第 $i$ 个棋子可以停止移动。

另外，我们定义方法 $\textit{checkPass}(i, x, y, t)$ 判断第 $i$ 个棋子是否可以在时间 $t$ 时经过坐标 $(x, y)$。如果此前有其它棋子 $j$ 也在时间 $t$ 经过坐标 $(x, y)$，或者有其它棋子 $j$ 停在 $(x, y)$，且时间不超过 $t$，那么第 $i$ 个棋子不能在时间 $t$ 时经过坐标 $(x, y)$。

时间复杂度 $O((n \times M)^n)$，空间复杂度 $O(n \times M)$。其中 $n$ 是棋子的数量，而 $M$ 是每个棋子的移动范围。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> At most four pieces on an $8 \times 8$ board, each with $\le 8$ directions. The tree is large but DFS works: assign each piece a ray and a stop time, then reject collisions with earlier pieces.
>
> `dist[i][x][y]` is the transit time and $\textit{end}$ the stop. A stop needs earlier pieces gone; a pass forbids the same time-cell or a finished piece sitting there.
>
> Each complete assignment increments the answer.

The problem has at most $4$ pieces, and each piece can move in up to $8$ directions. We can consider using DFS to search all possible move combinations.

We enumerate each piece in order. For each piece, we can choose not to move or move according to the rules. We use an array $\textit{dist}[i]$ to record the movement of the $i$-th piece, where $\textit{dist}[i][x][y]$ represents the time when the $i$-th piece passes through the coordinate $(x, y)$. We use an array $\textit{end}[i]$ to record the endpoint coordinates and time of the $i$-th piece. During the search, we need to determine whether the current piece can stop moving and whether it can continue moving in the current direction.

We define a method $\textit{checkStop}(i, x, y, t)$ to determine whether the $i$-th piece can stop at coordinate $(x, y)$ at time $t$. If for all previous pieces $j$, $\textit{dist}[j][x][y] < t$, then the $i$-th piece can stop moving.

Additionally, we define a method $\textit{checkPass}(i, x, y, t)$ to determine whether the $i$-th piece can pass through coordinate $(x, y)$ at time $t$. If any other piece $j$ also passes through coordinate $(x, y)$ at time $t$, or if any other piece $j$ stops at $(x, y)$ and the time does not exceed $t$, then the $i$-th piece cannot pass through coordinate $(x, y)$ at time $t$.

The time complexity is $O((n \times M)^n)$, and the space complexity is $O(n \times M)$, where $n$ is the number of pieces, and $M$ is the movement range of each piece.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋子类型 pieces 与初始位置 positions"]) --> A["按棋子种类确定可选移动方向集"]
    A --> B["DFS 依次为第 i 个棋子枚举方向与停步时刻"]
    B --> C{"与前面棋子的移动轨迹或终点存在时空冲突?"}
    C -->|"是"| B
    C -->|"否"| D["记录当前棋子轨迹并递归下一棋子"]
    D -->|"全部棋子就位"| E["合法组合数 ans 加 1 并回溯"]
    E --> Z(["返回有效移动组合总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2056 Number of Valid Move Combinations On Chessboard.js](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/
 */

const rookDirs = [
    [
        1,
        0
    ],
    [
        -1,
        0
    ],
    [
        0,
        1
    ],
    [
        0,
        -1
    ]
];
const bishopDirs = [
    [
        1,
        1
    ],
    [
        1,
        -1
    ],
    [
        -1,
        1
    ],
    [
        -1,
        -1
    ]
];
const queenDirs = [
    ...rookDirs,
    ...bishopDirs
];
/**
 * @param {string[]} pieces
 * @param {number[][]} positions
 * @return {number}
 */
function countCombinations(pieces, positions) {
    const n = pieces.length;
    const m = 9;
    let ans = 0;
    const dist = Array.from({
        length: n
    }, ()=>Array.from({
            length: m
        }, ()=>Array(m).fill(-1)));
    const end = Array(n).fill([
        0,
        0,
        0
    ]);
    const resetDist = (i)=>{
        for(let j = 0; j < m; j++){
            for(let k = 0; k < m; k++){
                dist[i][j][k] = -1;
            }
        }
    };
    const checkStop = (i, x, y, t)=>{
        for(let j = 0; j < i; j++){
            if (dist[j][x][y] >= t) {
                return false;
            }
        }
        return true;
    };
    const checkPass = (i, x, y, t)=>{
        for(let j = 0; j < i; j++){
            if (dist[j][x][y] === t) {
                return false;
            }
            if (end[j][0] === x && end[j][1] === y && end[j][2] <= t) {
                return false;
            }
        }
        return true;
    };
    const isValid = (x, y)=>{
        return x >= 1 && x < m && y >= 1 && y < m;
    };
    const getDirs = (piece)=>{
        switch(piece[0]){
            case 'r':
                return rookDirs;
            case 'b':
                return bishopDirs;
            default:
                return queenDirs;
        }
    };
    const dfs = (i)=>{
        if (i >= n) {
            ans++;
            return;
        }
        const [x, y] = positions[i];
        resetDist(i);
        dist[i][x][y] = 0;
        end[i] = [
            x,
            y,
            0
        ];
        if (checkStop(i, x, y, 0)) {
            dfs(i + 1);
        }
        const dirs = getDirs(pieces[i]);
        for (const [dx, dy] of dirs){
            resetDist(i);
            dist[i][x][y] = 0;
            let nx = x + dx, ny = y + dy, nt = 1;
            while(isValid(nx, ny) && checkPass(i, nx, ny, nt)){
                dist[i][nx][ny] = nt;
                end[i] = [
                    nx,
                    ny,
                    nt
                ];
                if (checkStop(i, nx, ny, nt)) {
                    dfs(i + 1);
                }
                nx += dx;
                ny += dy;
                nt++;
            }
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[2056 Number of Valid Move Combinations On Chessboard.go](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.go)

```go
// @desc see:https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/

func countCombinations(pieces []string, positions [][]int) (ans int) {
	n := len(pieces)
	m := 9
	dist := make([][][]int, n)
	for i := range dist {
		dist[i] = make([][]int, m)
		for j := range dist[i] {
			dist[i][j] = make([]int, m)
		}
	}

	end := make([][3]int, n)

	rookDirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	bishopDirs := [][2]int{{1, 1}, {1, -1}, {-1, 1}, {-1, -1}}
	queenDirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}}

	resetDist := func(i int) {
		for j := 0; j < m; j++ {
			for k := 0; k < m; k++ {
				dist[i][j][k] = -1
			}
		}
	}

	checkStop := func(i, x, y, t int) bool {
		for j := 0; j < i; j++ {
			if dist[j][x][y] >= t {
				return false
			}
		}
		return true
	}

	checkPass := func(i, x, y, t int) bool {
		for j := 0; j < i; j++ {
			if dist[j][x][y] == t {
				return false
			}
			if end[j][0] == x && end[j][1] == y && end[j][2] <= t {
				return false
			}
		}
		return true
	}

	isValid := func(x, y int) bool {
		return x >= 1 && x < m && y >= 1 && y < m
	}

	getDirs := func(piece string) [][2]int {
		switch piece[0] {
		case 'r':
			return rookDirs
		case 'b':
			return bishopDirs
		default:
			return queenDirs
		}
	}

	var dfs func(i int)
	dfs = func(i int) {
		if i >= n {
			ans++
			return
		}

		x, y := positions[i][0], positions[i][1]
		resetDist(i)
		dist[i][x][y] = 0
		end[i] = [3]int{x, y, 0}

		if checkStop(i, x, y, 0) {
			dfs(i + 1)
		}

		dirs := getDirs(pieces[i])
		for _, dir := range dirs {
			resetDist(i)
			dist[i][x][y] = 0
			nx, ny, nt := x+dir[0], y+dir[1], 1

			for isValid(nx, ny) && checkPass(i, nx, ny, nt) {
				dist[i][nx][ny] = nt
				end[i] = [3]int{nx, ny, nt}
				if checkStop(i, nx, ny, nt) {
					dfs(i + 1)
				}
				nx += dir[0]
				ny += dir[1]
				nt++
			}
		}
	}

	dfs(0)
	return
}
```

### Rust

> 源码：[2056 Number of Valid Move Combinations On Chessboard.rs](./2056%20Number%20of%20Valid%20Move%20Combinations%20On%20Chessboard.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/

use std::cell::Cell;
use std::slice::Iter;

enum Piece {
    Queen,
    Bishop,
    Rook,
}

impl Solution {
    fn helper(board: &[Cell<u8>; 64], mut pieces: Iter<(Piece, u8, u8)>, result: &mut u32) {
        const MOVES: [(u8, u8); 8] = [
            (u8::MAX, u8::MAX),
            (u8::MAX, 1),
            (1, u8::MAX),
            (1, 1),
            (u8::MAX, 0),
            (0, u8::MAX),
            (0, 1),
            (1, 0),
        ];

        if let Some((piece, row, column)) = pieces.next() {
            let (row, column) = (*row, *column);

            // Not moving.

            let cell = &board[usize::from(8 * row + column)];

            if cell.get() == 0 {
                cell.set(u8::MAX);
                Self::helper(board, pieces.clone(), result);
                cell.set(0);
            }

            let directions = match piece {
                Piece::Queen => &MOVES,
                Piece::Bishop => &MOVES[..4],
                Piece::Rook => &MOVES[4..],
            };

            for &(row_direction, column_direction) in directions {
                let mut row = row;
                let mut column = column;
                let mut time = 1;

                loop {
                    row = row.wrapping_add(row_direction);
                    column = column.wrapping_add(column_direction);

                    if row < 8 && column < 8 {
                        let cell = &board[usize::from(8 * row + column)];
                        let saved_cell = cell.get();

                        if saved_cell & time == 0 {
                            let time_till_end = !(time - 1);

                            if saved_cell & time_till_end == 0 {
                                cell.set(saved_cell | time_till_end);
                                Self::helper(board, pieces.clone(), result);
                            }

                            cell.set(saved_cell | time);
                            time <<= 1;

                            continue;
                        }
                    }

                    break;
                }

                loop {
                    time >>= 1;

                    if time == 0 {
                        break;
                    }

                    row = row.wrapping_sub(row_direction);
                    column = column.wrapping_sub(column_direction);

                    let cell = &board[usize::from(8 * row + column)];

                    cell.set(cell.get() ^ time);
                }
            }
        } else {
            *result += 1;
        }
    }

    pub fn count_combinations(pieces: Vec<String>, positions: Vec<Vec<i32>>) -> i32 {
        let pieces = pieces
            .into_iter()
            .zip(positions)
            .map(|(piece, position)| {
                let piece = match piece.into_bytes().first() {
                    Some(b'b') => Piece::Bishop,
                    Some(b'q') => Piece::Queen,
                    _ => Piece::Rook,
                };

                let [row, column] = position.try_into().ok().unwrap();

                (piece, row as u8 - 1, column as u8 - 1)
            })
            .collect::<Box<_>>();

        let mut result = 0;

        Self::helper(&[const { Cell::new(0) }; 64], pieces.iter(), &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2056](https://leetcode.cn/problems/number-of-valid-move-combinations-on-chessboard/description/) · [LeetCode #2056](https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/)。
