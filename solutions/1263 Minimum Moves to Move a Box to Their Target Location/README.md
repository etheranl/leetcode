# [1263. 推箱子 (Minimum Moves to Move a Box to Their Target Location)](https://leetcode.cn/problems/minimum-moves-to-move-a-box-to-their-target-location/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-move-a-box-to-their-target-location/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/description/) | 源码：[JavaScript](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.js) · [Go](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.go) · [Rust](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.rs)

## 题目描述

<p>「推箱子」是一款风靡全球的益智小游戏，玩家需要将箱子推到仓库中的目标位置。</p>

<p>游戏地图用大小为&nbsp;<code>m x n</code>&nbsp;的网格 <code>grid</code> 表示，其中每个元素可以是墙、地板或者是箱子。</p>

<p>现在你将作为玩家参与游戏，按规则将箱子&nbsp;<code>'B'</code>&nbsp;移动到目标位置&nbsp;<code>'T'</code> ：</p>

<ul>
	<li>玩家用字符&nbsp;<code>'S'</code>&nbsp;表示，只要他在地板上，就可以在网格中向上、下、左、右四个方向移动。</li>
	<li>地板用字符&nbsp;<code>'.'</code>&nbsp;表示，意味着可以自由行走。</li>
	<li>墙用字符&nbsp;<code>'#'</code>&nbsp;表示，意味着障碍物，不能通行。&nbsp;</li>
	<li>箱子仅有一个，用字符&nbsp;<code>'B'</code>&nbsp;表示。相应地，网格上有一个目标位置&nbsp;<code>'T'</code>。</li>
	<li>玩家需要站在箱子旁边，然后沿着箱子的方向进行移动，此时箱子会被移动到相邻的地板单元格。记作一次「推动」。</li>
	<li>玩家无法越过箱子。</li>
</ul>

<p>返回将箱子推到目标位置的最小 <strong>推动</strong> 次数，如果无法做到，请返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1620.png" style="height: 335px; width: 500px;" /></strong></p>

<pre>
<strong>输入：</strong>grid = [["#","#","#","#","#","#"],
             ["#","T","#","#","#","#"],
&nbsp;            ["#",".",".","B",".","#"],
&nbsp;            ["#",".","#","#",".","#"],
&nbsp;            ["#",".",".",".","S","#"],
&nbsp;            ["#","#","#","#","#","#"]]
<strong>输出：</strong>3
<strong>解释：</strong>我们只需要返回推箱子的次数。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [["#","#","#","#","#","#"],
             ["#","T","#","#","#","#"],
&nbsp;            ["#",".",".","B",".","#"],
&nbsp;            ["#","#","#","#",".","#"],
&nbsp;            ["#",".",".",".","S","#"],
&nbsp;            ["#","#","#","#","#","#"]]
<strong>输出：</strong>-1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [["#","#","#","#","#","#"],
&nbsp;            ["#","T",".",".","#","#"],
&nbsp;            ["#",".","#","B",".","#"],
&nbsp;            ["#",".",".",".",".","#"],
&nbsp;            ["#",".",".",".","S","#"],
&nbsp;            ["#","#","#","#","#","#"]]
<strong>输出：</strong>5
<strong>解释：</strong>向下、向左、向左、向上再向上。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 20</code></li>
	<li><code>grid</code> 仅包含字符&nbsp;<code>'.'</code>, <code>'#'</code>,&nbsp; <code>'S'</code> , <code>'T'</code>, 以及&nbsp;<code>'B'</code>。</li>
	<li><code>grid</code>&nbsp;中&nbsp;<code>'S'</code>, <code>'B'</code>&nbsp;和&nbsp;<code>'T'</code>&nbsp;各只能出现一个。</li>
</ul>

## 解题思路（中文）

### 方法一：双端队列 + BFS

> **思考**
>
> 推动箱子的次数要最少，人自己走路不计。状态是人与箱的位置， $m,n \le 20$，状态数可接受。人走向箱子旁是零代价，推一步代价为 $1$，适合 0-1 BFS。
>
> 双端队列：人单独移动时 $d$ 不变，状态放入队头；人走进箱子格并沿同方向推出一格时 $d+1$，放入队尾。到达箱子在 $T$ 时的 $d$ 即最少推次。0-1 BFS 保证先处理零代价边。

我们把玩家的位置和箱子的位置看成一个状态，即 $(s_i, s_j, b_i, b_j)$，其中 $(s_i, s_j)$ 是玩家的位置，而 $(b_i, b_j)$ 是箱子的位置。在代码实现上，我们定义一个函数 $f(i, j)$，它将二维坐标 $(i, j)$ 映射到一个一维的状态编号，即 $f(i, j) = i \times n + j$，其中 $n$ 是网格的列数。那么玩家和箱子的状态就是 $(f(s_i, s_j), f(b_i, b_j))$。

我们首先遍历网格，找到玩家和箱子的初始位置，记为 $(s_i, s_j)$ 和 $(b_i, b_j)$。

然后，我们定义一个双端队列 $q$，其中每个元素都是一个三元组 $(f(s_i, s_j), f(b_i, b_j), d)$，表示玩家位于 $(s_i, s_j)$，箱子位于 $(b_i, b_j)$，并且已经进行了 $d$ 次推动。初始时，我们将 $(f(s_i, s_j), f(b_i, b_j), 0)$ 加入队列 $q$。

另外，我们用一个二维数组 $\textit{vis}$ 记录每个状态是否已经访问过，初始时 $\textit{vis}[f(s_i, s_j), f(b_i, b_j)]$ 标记为已访问。

接下来，我们开始进行广度优先搜索。

在每一步搜索中，我们取出队头元素 $(f(s_i, s_j), f(b_i, b_j), d)$，并检查是否满足 $\textit{grid}[b_i][b_j] = 'T'$，如果是，说明箱子已经被推到目标位置，此时将 $d$ 作为答案返回即可。

否则，我们枚举玩家的下一步移动方向，玩家新的位置记为 $(s_x, s_y)$，如果 $(s_x, s_y)$ 是一个合法的位置，我们判断此时 $(s_x, s_y)$ 是否与箱子的位置 $(b_i, b_j)$ 相同：

- 如果相同，说明当前玩家到达了箱子的位置，并且推动箱子往前走了一步。箱子新的位置为 $(b_x, b_y)$，如果 $(b_x, b_y)$ 是一个合法的位置，且状态 $(f(s_x, s_y), f(b_x, b_y))$ 没有被访问过，那么我们就将 $(f(s_x, s_y), f(b_x, b_y), d + 1)$ 加入队列 $q$ 的末尾，并将 $\textit{vis}[f(s_x, s_y), f(b_x, b_y)]$ 标记为已访问。
- 如果不同，说明当前玩家没有推动箱子，那么我们只需要判断状态 $(f(s_x, s_y), f(b_i, b_j))$ 是否被访问过，如果没有被访问过，那么我们就将 $(f(s_x, s_y), f(b_i, b_j), d)$ 加入队列 $q$ 的头部，并将 $\textit{vis}[f(s_x, s_y), f(b_i, b_j)]$ 标记为已访问。

继续进行广度优先搜索，直到队列为空为止。

> 注意，如果推动箱子，那么推动次数 $d$ 需要加 $1$，并且新的状态加入到队列 $q$ 的末尾；如果没推动箱子，那么推动次数 $d$ 不变，新的状态加入到队列 $q$ 的头部。

最后，如果没有找到合法的推动方案，那么返回 $-1$。

时间复杂度 $O(m^2n^2)$，空间复杂度 $O(m^2n^2)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Double-ended Queue + BFS

> **Thinking**
>
> We minimize box pushes; the person's walks are free. A state is the pair of positions. $m,n \le 20$ keeps the state space tractable. Walking to the box costs $0$, a push costs $1$, so 0-1 BFS applies.
>
> A deque: a lone person move keeps $d$ and goes to the front; stepping onto the box and shoving it the same way costs $d+1$ and goes to the back. The $d$ when the box sits on $T$ is the answer. 0-1 BFS processes free edges first.

We consider the player's position and the box's position as a state, i.e., $(s_i, s_j, b_i, b_j)$, where $(s_i, s_j)$ is the player's position, and $(b_i, b_j)$ is the box's position. In the code implementation, we define a function $f(i, j)$, which maps the two-dimensional coordinates $(i, j)$ to a one-dimensional state number, i.e., $f(i, j) = i \times n + j$, where $n$ is the number of columns in the grid. So the player and the box's state is $(f(s_i, s_j), f(b_i, b_j))$.

First, we traverse the grid to find the initial positions of the player and the box, denoted as $(s_i, s_j)$ and $(b_i, b_j)$.

Then, we define a double-ended queue $q$, where each element is a triplet $(f(s_i, s_j), f(b_i, b_j), d)$, indicating that the player is at $(s_i, s_j)$, the box is at $(b_i, b_j)$, and $d$ pushes have been made. Initially, we add $(f(s_i, s_j), f(b_i, b_j), 0)$ to the queue $q$.

Additionally, we use a two-dimensional array $\textit{vis}$ to record whether each state has been visited. Initially, $\textit{vis}[f(s_i, s_j), f(b_i, b_j)]$ is marked as visited.

Next, we start the breadth-first search.

In each step of the search, we take out the queue head element $(f(s_i, s_j), f(b_i, b_j), d)$, and check whether $\textit{grid}[b_i][b_j] = 'T'$ is satisfied. If it is, it means the box has been pushed to the target position, and now $d$ can be returned as the answer.

Otherwise, we enumerate the player's next move direction. The player's new position is denoted as $(s_x, s_y)$. If $(s_x, s_y)$ is a valid position, we judge whether $(s_x, s_y)$ is the same as the box's position $(b_i, b_j)$:

- If they are the same, it means the player has reached the box's position and pushed the box forward by one step. The box's new position is $(b_x, b_y)$. If $(b_x, b_y)$ is a valid position, and the state $(f(s_x, s_y), f(b_x, b_y))$ has not been visited, then we add $(f(s_x, s_y), f(b_x, b_y), d + 1)$ to the end of the queue $q$, and mark $\textit{vis}[f(s_x, s_y), f(b_x, b_y)]$ as visited.
- If they are different, it means the player has not pushed the box. Then we only need to judge whether the state $(f(s_x, s_y), f(b_i, b_j))$ has been visited. If it has not been visited, then we add $(f(s_x, s_y), f(b_i, b_j), d)$ to the head of the queue $q$, and mark $\textit{vis}[f(s_x, s_y), f(b_i, b_j)]$ as visited.

We continue the breadth-first search until the queue is empty.

> Note, if the box is pushed, the push count $d$ needs to be incremented by $1$, and the new state is added to the end of the queue $q$. If the box is not pushed, the push count $d$ remains unchanged, and the new state is added to the head of the queue $q$.

Finally, if no valid push scheme is found, then return $-1$.

The time complexity is $O(m^2n^2)$, and the space complexity is $O(m^2n^2)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地图 grid"]) --> A["定位人 S、箱 B 与终点 T"]
    A --> B["双端队列加入 (S, B, 0) 并标记访问"]
    B --> C{"队列非空且箱未到 T?"}
    C -->|"否"| Z(["返回推箱次数或 -1"])
    C -->|"是"| D["出队状态并枚举四方向移动人"]
    D --> E{"人走进箱子格?"}
    E -->|"否"| F["代价不变 d, 新状态入队头"]
    E -->|"是且可推"| G["箱前移一格, 代价 d+1 入队尾"]
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1263 Minimum Moves to Move a Box to Their Target Location.js](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/description/
 */

/**
 * @param {character[][]} grid
 * @return {number}
 */
var minPushBox = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let player;
  let box;
  let target;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 'S') player = [i, j];
      if (grid[i][j] === 'B') box = [i, j];
      if (grid[i][j] === 'T') target = [i, j];
    }
  }

  const queue = [[...box, ...player, 0]];
  const seen = new Set([`${box}-${player}`]);
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  function canReach(src, dst, fixedBox) {
    const visited = new Set();
    const stack = [src];

    while (stack.length) {
      const [r, c] = stack.pop();
      if (r === dst[0] && c === dst[1]) return true;
      if (visited.has(`${r}-${c}`)) continue;
      visited.add(`${r}-${c}`);

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === '#'
            || (nr === fixedBox[0] && nc === fixedBox[1])) continue;
        stack.push([nr, nc]);
      }
    }
    return false;
  }

  while (queue.length) {
    const [boxRow, boxCol, playerRow, playerCol, pushes] = queue.shift();
    if (boxRow === target[0] && boxCol === target[1]) return pushes;

    for (const [dr, dc] of directions) {
      const newBoxRow = boxRow + dr;
      const newBoxCol = boxCol + dc;
      const newPlayerRow = boxRow - dr;
      const newPlayerCol = boxCol - dc;

      if (newBoxRow < 0 || newBoxRow >= rows || newBoxCol < 0 || newBoxCol >= cols
          || grid[newBoxRow][newBoxCol] === '#') continue;
      if (!canReach([playerRow, playerCol], [newPlayerRow, newPlayerCol], [boxRow, boxCol])) {
        continue;
      }

      const state = `${newBoxRow}-${newBoxCol}-${newPlayerRow}-${newPlayerCol}`;
      if (seen.has(state)) continue;

      seen.add(state);
      queue.push([newBoxRow, newBoxCol, newPlayerRow, newPlayerCol, pushes + 1]);
    }
  }

  return -1;
};
```

### Go

> 源码：[1263 Minimum Moves to Move a Box to Their Target Location.go](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/description/

func minPushBox(grid [][]byte) int {
	m, n := len(grid), len(grid[0])
	var si, sj, bi, bj int
	for i, row := range grid {
		for j, c := range row {
			if c == 'S' {
				si, sj = i, j
			} else if c == 'B' {
				bi, bj = i, j
			}
		}
	}
	f := func(i, j int) int {
		return i*n + j
	}
	check := func(i, j int) bool {
		return i >= 0 && i < m && j >= 0 && j < n && grid[i][j] != '#'
	}
	q := [][]int{[]int{f(si, sj), f(bi, bj), 0}}
	vis := make([][]bool, m*n)
	for i := range vis {
		vis[i] = make([]bool, m*n)
	}
	vis[f(si, sj)][f(bi, bj)] = true
	dirs := [5]int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		si, sj, bi, bj = p[0]/n, p[0]%n, p[1]/n, p[1]%n
		d := p[2]
		if grid[bi][bj] == 'T' {
			return d
		}
		for k := 0; k < 4; k++ {
			sx, sy := si+dirs[k], sj+dirs[k+1]
			if !check(sx, sy) {
				continue
			}
			if sx == bi && sy == bj {
				bx, by := bi+dirs[k], bj+dirs[k+1]
				if !check(bx, by) || vis[f(sx, sy)][f(bx, by)] {
					continue
				}
				vis[f(sx, sy)][f(bx, by)] = true
				q = append(q, []int{f(sx, sy), f(bx, by), d + 1})
			} else if !vis[f(sx, sy)][f(bi, bj)] {
				vis[f(sx, sy)][f(bi, bj)] = true
				q = append([][]int{[]int{f(sx, sy), f(bi, bj), d}}, q...)
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1263 Minimum Moves to Move a Box to Their Target Location.rs](./1263%20Minimum%20Moves%20to%20Move%20a%20Box%20to%20Their%20Target%20Location.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/description/

use std::collections::HashSet;
use std::mem;
use std::num::NonZeroUsize;

impl Solution {
    pub fn min_push_box(grid: Vec<Vec<char>>) -> i32 {
        let rows = grid.len();
        let columns = grid.first().and_then(|row| NonZeroUsize::new(row.len())).unwrap();
        let mut new_grid = vec![false; columns.get() * rows];
        let mut i = 0;
        let mut box_location = 0;
        let mut player_location = 0;
        let mut target_location = 0;

        for row in grid {
            for c in row {
                match c {
                    '#' => new_grid[i] = true,
                    'B' => box_location = i,
                    'S' => player_location = i,
                    'T' => target_location = i,
                    _ => {}
                }

                i += 1;
            }
        }

        let mut queue_1 = vec![(box_location, player_location)];
        let mut queue_2 = Vec::new();
        let mut visited = HashSet::from([(box_location, player_location)]);
        let mut result = 1;

        loop {
            while let Some((box_location, player_location)) = queue_1.pop() {
                // Up and down.

                for offset in [usize::MIN.wrapping_sub(columns.get()), columns.get()] {
                    let next_player = player_location.wrapping_add(offset);

                    if new_grid.get(next_player).copied() == Some(false) {
                        if next_player == box_location {
                            let next_box = box_location.wrapping_add(offset);

                            if next_box == target_location {
                                return result;
                            }

                            if new_grid.get(next_box).copied() == Some(false) {
                                let next = (next_box, next_player);

                                if visited.insert(next) {
                                    queue_2.push(next);
                                }
                            }
                        } else {
                            let next = (box_location, next_player);

                            if visited.insert(next) {
                                queue_1.push(next);
                            }
                        }
                    }
                }

                // Left and right.

                let player_x = player_location % columns;
                let box_x = box_location % columns;

                for offset in [usize::MAX, 1] {
                    let next_player = player_location.wrapping_add(offset);

                    if player_x.wrapping_add(offset) < columns.get() && !new_grid[next_player] {
                        if next_player == box_location {
                            let next_box = box_location.wrapping_add(offset);

                            if box_x.wrapping_add(offset) < columns.get() {
                                if next_box == target_location {
                                    return result;
                                }

                                if !new_grid[next_box] {
                                    let next = (next_box, next_player);

                                    if visited.insert(next) {
                                        queue_2.push(next);
                                    }
                                }
                            }
                        } else {
                            let next = (box_location, next_player);

                            if visited.insert(next) {
                                queue_1.push(next);
                            }
                        }
                    }
                }
            }

            if queue_2.is_empty() {
                return -1;
            }

            mem::swap(&mut queue_1, &mut queue_2);

            result += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1263](https://leetcode.cn/problems/minimum-moves-to-move-a-box-to-their-target-location/description/) · [LeetCode #1263](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/description/)。
