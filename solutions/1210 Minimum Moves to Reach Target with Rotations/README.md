# [1210. 穿过迷宫的最少移动次数 (Minimum Moves to Reach Target with Rotations)](https://leetcode.cn/problems/minimum-moves-to-reach-target-with-rotations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-reach-target-with-rotations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/description/) | 源码：[JavaScript](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.js) · [Go](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.go) · [Rust](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.rs)

## 题目描述

<p>你还记得那条风靡全球的贪吃蛇吗？</p>

<p>我们在一个&nbsp;<code>n*n</code>&nbsp;的网格上构建了新的迷宫地图，蛇的长度为 2，也就是说它会占去两个单元格。蛇会从左上角（<code>(0, 0)</code>&nbsp;和&nbsp;<code>(0, 1)</code>）开始移动。我们用 <code>0</code> 表示空单元格，用 1 表示障碍物。蛇需要移动到迷宫的右下角（<code>(n-1, n-2)</code>&nbsp;和&nbsp;<code>(n-1, n-1)</code>）。</p>

<p>每次移动，蛇可以这样走：</p>

<ul>
	<li>如果没有障碍，则向右移动一个单元格。并仍然保持身体的水平／竖直状态。</li>
	<li>如果没有障碍，则向下移动一个单元格。并仍然保持身体的水平／竖直状态。</li>
	<li>如果它处于水平状态并且其下面的两个单元都是空的，就顺时针旋转 90 度。蛇从（<code>(r, c)</code>、<code>(r, c+1)</code>）移动到 （<code>(r, c)</code>、<code>(r+1, c)</code>）。<br>
	<img alt="" src="./images/image-2.png" style="height: 134px; width: 300px;"></li>
	<li>如果它处于竖直状态并且其右面的两个单元都是空的，就逆时针旋转 90 度。蛇从（<code>(r, c)</code>、<code>(r+1, c)</code>）移动到（<code>(r, c)</code>、<code>(r, c+1)</code>）。<br>
	<img alt="" src="./images/image-1.png" style="height: 121px; width: 300px;"></li>
</ul>

<p>返回蛇抵达目的地所需的最少移动次数。</p>

<p>如果无法到达目的地，请返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/image.png" style="height: 439px; width: 400px;"></strong></p>

<pre><strong>输入：</strong>grid = [[0,0,0,0,0,1],
               [1,1,0,0,1,0],
&nbsp;              [0,0,0,0,1,1],
&nbsp;              [0,0,1,0,1,0],
&nbsp;              [0,1,1,0,0,0],
&nbsp;              [0,1,1,0,0,0]]
<strong>输出：</strong>11
<strong>解释：
</strong>一种可能的解决方案是 [右, 右, 顺时针旋转, 右, 下, 下, 下, 下, 逆时针旋转, 右, 下]。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>grid = [[0,0,1,1,1,1],
&nbsp;              [0,0,0,0,1,1],
&nbsp;              [1,1,0,0,0,1],
&nbsp;              [1,1,1,0,0,1],
&nbsp;              [1,1,1,0,0,1],
&nbsp;              [1,1,1,0,0,0]]
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1</code></li>
	<li>蛇保证从空单元格开始出发。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 蛇有平移与旋转，状态为尾部格子与朝向。 $n \le 100$，状态数 $O(n^2)$，求最少步数适合 BFS。
>
> 每步可向右或向下平移（头尾同时移动且不越界、不撞墙）；水平时可顺时针立起，垂直时可逆时针倒下，前提是旋转扫过的格子为空。把二维坐标压成一维下标后，用 $(\text{尾}, \text{朝向})$ 去重。
>
> 队列存 $(\text{尾}, \text{头})$，按层扩展；到达 $(n^2-2, n^2-1)$ 时的层数即答案。BFS 保证首次到达为目标最短路径。

题目求的是蛇从起始位置到达目标位置的最少移动次数，我们考虑使用广度优先搜索 $\textit{BFS}$ 来求解。

我们定义以下数据结构或变量：

- 队列 $q$：存储蛇的当前位置，每个位置是一个二元组 $(a, b)$，其中 $a$ 表示蛇的尾部位置，而 $b$ 表示蛇的头部位置。初始时，我们将位置 $(0, 1)$ 加入队列 $q$ 中。如果我们将二维迷宫扁平化成一个一维数组，那么位置 $(0, 1)$ 就表示一维数组下标为 $0$ 和 $1$ 的两个单元格。
- 目标位置 $\textit{target}$：值固定为 $(n^2 - 2, n^2 - 1)$，即二维迷宫的最后一行的最后两个单元格。
- 数组或集合 $\textit{vis}$：存储蛇的当前位置状态是否已经被访问过，每个状态是一个二元组 $(a, \textit{status})$，其中 $a$ 表示蛇的尾部位置；而 $\textit{status}$ 表示蛇当前所处的状态，取值为 $0$ 或 $1$，分别表示蛇的水平状态和垂直状态。初始时将起始位置 $(0, 1)$ 的状态加入集合 $\textit{vis}$ 中。
- 答案变量 $\textit{ans}$：存储蛇从起始位置到达目标位置的移动次数，初始时为 $0$。

我们使用广度优先搜索来求解，每次从队列 $q$ 中取出一个位置，判断该位置是否为目标位置 $\textit{target}$，如果是，则直接返回答案变量 $\textit{ans}$。如果不是，则将该位置的下一个可能的位置加入队列 $q$ 中，并将该位置加入 $\textit{vis}$ 中。注意，这里的下一个位置可能是蛇的水平状态或垂直状态，我们需要分别判断（具体见以下代码注释）。在每一轮搜索结束后，答案变量 $\textit{ans}$ 自增 $1$。

最后，如果队列 $q$ 为空，说明无法从起始位置到达目标位置，返回 $-1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是二维迷宫的行数或列数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The snake translates and rotates; a state is the tail cell plus orientation. $n \le 100$ gives $O(n^2)$ states, so shortest path is a BFS.
>
> Each step may shift right or down (both ends move, stay in bounds, and avoid walls). A horizontal snake may stand up clockwise; a vertical one may lie down counterclockwise, provided the swept cell is empty. Flattening coordinates, we mark $(\textit{tail}, \textit{orientation})$ visited.
>
> The queue stores $(\textit{tail}, \textit{head})$ and expands by layers. The layer that first reaches $(n^2-2, n^2-1)$ is the answer. BFS yields the shortest path.

The problem asks for the minimum number of moves for the snake to reach the target position from the starting position. We consider using Breadth-First Search (BFS) to solve it.

We define the following data structures or variables:

- Queue $q$: Stores the current position of the snake. Each position is a tuple $(a, b)$, where $a$ represents the tail position of the snake, and $b$ represents the head position of the snake. Initially, we add the position $(0, 1)$ to the queue $q$. If we flatten the 2D maze into a 1D array, then the position $(0, 1)$ represents the two cells with indices $0$ and $1$ in the 1D array.
- Target position $\textit{target}$: The value is fixed at $(n^2 - 2, n^2 - 1)$, which is the last two cells of the last row of the 2D maze.
- Array or set $\textit{vis}$: Stores whether the current position state of the snake has been visited. Each state is a tuple $(a, \textit{status})$, where $a$ represents the tail position of the snake, and $\textit{status}$ represents the current state of the snake, with values of $0$ or $1$, representing the horizontal and vertical states of the snake, respectively. Initially, add the state of the starting position $(0, 1)$ to the set $\textit{vis}$.
- Answer variable $\textit{ans}$: Stores the number of moves for the snake to reach the target position from the starting position. Initially, it is $0$.

We use BFS to solve it. Each time we take a position from the queue $q$, we check whether the position is the target position $\textit{target}$. If it is, we directly return the answer variable $\textit{ans}$. If not, we add the next possible position of this position to the queue $q$ and add this position to $\textit{vis}$. Note that the next position could be the horizontal or vertical state of the snake, and we need to judge them separately (see the following code comments). At the end of each round of search, the answer variable $\textit{ans}$ increments by $1$.

Finally, if the queue $q$ is empty, it means that it is impossible to reach the target position from the starting position, so return $-1$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of rows or columns of the 2D maze.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n*n 迷宫 grid"]) --> A["初态 (0, 1) 入队并标记 vis[0][0]"]
    A --> B["按层出队当前蛇身位置 (a, b)"]
    B --> C{"到达终点 (n*n-2, n*n-1)?"}
    C -->|"是"| Z(["返回当前步数 ans"])
    C -->|"否"| D["尝试右移、下移与顺逆时针旋转"]
    D --> E{"新状态合法且未访问?"}
    E -->|"是"| F["标记 vis 并入队等待下层扩展"]
    E -->|"否"| B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1210 Minimum Moves to Reach Target with Rotations.js](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumMoves = function (grid) {
    const n = grid.length;
    const target = [n * n - 2, n * n - 1];
    const q = [[0, 1]];
    const vis = Array.from({ length: n * n }, () => Array(2).fill(false));
    vis[0][0] = true;

    const move = (i1, j1, i2, j2) => {
        if (i1 >= 0 && i1 < n && j1 >= 0 && j1 < n && i2 >= 0 && i2 < n && j2 >= 0 && j2 < n) {
            const a = i1 * n + j1;
            const b = i2 * n + j2;
            const status = i1 === i2 ? 0 : 1;
            if (!vis[a][status] && grid[i1][j1] == 0 && grid[i2][j2] == 0) {
                q.push([a, b]);
                vis[a][status] = true;
            }
        }
    };

    let ans = 0;
    while (q.length) {
        for (let k = q.length; k; --k) {
            const p = q.shift();
            if (p[0] === target[0] && p[1] === target[1]) {
                return ans;
            }
            const [i1, j1] = [~~(p[0] / n), p[0] % n];
            const [i2, j2] = [~~(p[1] / n), p[1] % n];
            move(i1, j1 + 1, i2, j2 + 1);
            move(i1 + 1, j1, i2 + 1, j2);
            if (i1 == i2 && i1 + 1 < n && grid[i1 + 1][j2] == 0) {
                move(i1, j1, i1 + 1, j1);
            }
            if (j1 == j2 && j1 + 1 < n && grid[i2][j1 + 1] == 0) {
                move(i1, j1, i1, j1 + 1);
            }
        }
        ++ans;
    }
    return -1;
};
```

### Go

> 源码：[1210 Minimum Moves to Reach Target with Rotations.go](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/description/

func minimumMoves(grid [][]int) int {
	n := len(grid)
	type pair struct{ a, b int }
	target := pair{n*n - 2, n*n - 1}
	q := []pair{pair{0, 1}}
	vis := make([][2]bool, n*n)
	vis[0][0] = true

	move := func(i1, j1, i2, j2 int) {
		if i1 >= 0 && i1 < n && j1 >= 0 && j1 < n && i2 >= 0 && i2 < n && j2 >= 0 && j2 < n {
			a, b := i1*n+j1, i2*n+j2
			status := 1
			if i1 == i2 {
				status = 0
			}
			if !vis[a][status] && grid[i1][j1] == 0 && grid[i2][j2] == 0 {
				q = append(q, pair{a, b})
				vis[a][status] = true
			}
		}
	}

	ans := 0
	for len(q) > 0 {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			if p == target {
				return ans
			}
			a, b := p.a, p.b
			i1, j1 := a/n, a%n
			i2, j2 := b/n, b%n
			move(i1, j1+1, i2, j2+1)
			move(i1+1, j1, i2+1, j2)
			if i1 == i2 && i1+1 < n && grid[i1+1][j2] == 0 {
				move(i1, j1, i1+1, j1)
			}
			if j1 == j2 && j1+1 < n && grid[i2][j1+1] == 0 {
				move(i1, j1, i1, j1+1)
			}
		}
		ans++
	}
	return -1
}
```

### Rust

> 源码：[1210 Minimum Moves to Reach Target with Rotations.rs](./1210%20Minimum%20Moves%20to%20Reach%20Target%20with%20Rotations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/description/

impl Solution {
    pub fn minimum_moves(grid: Vec<Vec<i32>>) -> i32 {
        let columns = grid.first().map_or(0, Vec::len);
        let mut cache = vec![(0, 0); columns];

        let mut grid_iter = grid.iter().enumerate().map(|(y, row)| {
            let next_row = grid.get(y + 1).map(Vec::as_slice);

            row.iter().enumerate().map(move |(x, &value)| {
                let bottom_cells = next_row.map_or((true, true), |next_row| {
                    (next_row[x] != 0, next_row.get(x + 1).copied() != Some(0))
                });

                (
                    value != 0,
                    row.get(x + 1).copied() != Some(0),
                    bottom_cells.0,
                    bottom_cells.1,
                )
            })
        });

        // Process first row;

        let mut first_row = grid_iter.next().unwrap();
        let (_, _, bottom, bottom_right) = first_row.next().unwrap();
        let mut prev = (0, if bottom || bottom_right { u16::MAX } else { 1 });

        cache[0] = prev;

        for (target, (current, right, bottom, bottom_right)) in cache[1..].iter_mut().zip(first_row) {
            *target = if current {
                (u16::MAX, u16::MAX)
            } else if right {
                (u16::MAX, if bottom { u16::MAX } else { prev.1.saturating_add(1) })
            } else if bottom {
                (prev.0.saturating_add(1), u16::MAX)
            } else {
                let candidate = (prev.0.saturating_add(1), prev.1.saturating_add(1));

                if bottom_right {
                    candidate
                } else {
                    (candidate.0, candidate.1.min(candidate.0.saturating_add(1)))
                }
            };

            prev = *target;
        }

        // Process rest rows.

        for row in grid_iter {
            let mut has_progress = false;
            let mut prev = (u16::MAX, u16::MAX);

            for (target, (current, right, bottom, bottom_right)) in cache.iter_mut().zip(row) {
                *target = if current {
                    (u16::MAX, u16::MAX)
                } else if right {
                    (
                        u16::MAX,
                        if bottom {
                            u16::MAX
                        } else {
                            prev.1.min(target.1).saturating_add(1)
                        },
                    )
                } else if bottom {
                    (prev.0.min(target.0).saturating_add(1), u16::MAX)
                } else {
                    let candidate = (
                        prev.0.min(target.0).saturating_add(1),
                        prev.1.min(target.1).saturating_add(1),
                    );

                    if bottom_right {
                        candidate
                    } else {
                        (
                            candidate.0.min(candidate.1.saturating_add(1)),
                            candidate.1.min(candidate.0.saturating_add(1)),
                        )
                    }
                };

                has_progress |= *target != (u16::MAX, u16::MAX);
                prev = *target;
            }

            if !has_progress {
                return -1;
            }
        }

        i32::from(cache[cache.len() - 2].0 as i16)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1210](https://leetcode.cn/problems/minimum-moves-to-reach-target-with-rotations/description/) · [LeetCode #1210](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/description/)。
