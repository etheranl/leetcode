# [490. 迷宫 (The Maze) 🔒](https://leetcode.cn/problems/the-maze/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/the-maze/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-maze/description/) | 源码：[JavaScript](./490%20The%20Maze.js) · [Go](./490%20The%20Maze.go) · [Rust](./490%20The%20Maze.rs)

## 题目描述

由空地（用 <code>0</code> 表示）和墙（用 <code>1</code> 表示）组成的迷宫 <code>maze</code> 中有一个球。球可以途经空地向<strong> 上、下、左、右 </strong>四个方向滚动，且在遇到墙壁前不会停止滚动。当球停下时，可以选择向下一个方向滚动。
<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p>给你一个大小为 <code>m x n</code> 的迷宫 <code>maze</code> ，以及球的初始位置 <code>start</code> 和目的地 <code>destination</code> ，其中 <code>start = [start<sub>row</sub>, start<sub>col</sub>]</code> 且 <code>destination = [destination<sub>row</sub>, destination<sub>col</sub>]</code> 。请你判断球能否在目的地停下：如果可以，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>你可以 <strong>假定迷宫的边缘都是墙壁</strong>（参考示例）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/maze1-1-grid.jpg" style="width: 573px; height: 573px;" />
<pre>
<strong>输入：</strong>maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]
<strong>输出：</strong>true
<strong>解释：</strong>一种可能的路径是 : 左 -&gt; 下 -&gt; 左 -&gt; 下 -&gt; 右 -&gt; 下 -&gt; 右。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/maze1-2-grid.jpg" style="width: 573px; height: 573px;" />
<pre>
<strong>输入：</strong>maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [3,2]
<strong>输出：</strong>false
<strong>解释：</strong>不存在能够使球停在目的地的路径。注意，球可以经过目的地，但无法在那里停驻。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], start = [4,3], destination = [0,1]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == maze.length</code></li>
	<li><code>n == maze[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>maze[i][j]</code> is <code>0</code> or <code>1</code>.</li>
	<li><code>start.length == 2</code></li>
	<li><code>destination.length == 2</code></li>
	<li><code>0 &lt;= start<sub>row</sub>, destination<sub>row</sub> &lt;&nbsp;m</code></li>
	<li><code>0 &lt;= start<sub>col</sub>, destination<sub>col</sub> &lt;&nbsp;n</code></li>
	<li>球和目的地都在空地上，且初始时它们不在同一位置</li>
	<li>迷宫 <strong>至少包括 2 块空地</strong></li>
</ul>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 球沿一个方向滚到墙前才停下，判断能否停在终点。逐步走格会把「路过」和「停下」混在一起。
>
> DFS：从当前停点沿四向一直滚到障碍或边界，对停点递归。访问数组标记停点，避免重复。终点被访问过则可达。
>
> 内层 $\textit{while}$ 只滚动、不标记路过的格子，状态空间是停点而不是每一个空格。

从起点沿四个方向滚到墙前，深度优先搜索所有能停下来的格子。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The ball rolls until it hits a wall; we ask whether it can stop on the destination. Walking cell by cell confuses “passing through” with “stopping”.
>
> DFS: from a stop, roll in each direction to a wall or border and recurse on that stop. A visited grid marks stops only. The destination is reachable once it is marked.
>
> The inner $\textit{while}$ rolls without marking cells on the way; the state space is stops, not every empty cell.

Roll in four directions until hitting a wall, and DFS every stoppable cell from the start.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入迷宫 maze 起点 start 与终点 destination"]) --> A["从 start 发起 DFS 或 BFS 并标记起点停靠已访问"]
    A --> B["向四个方向之一持续滚动直到碰到墙壁或边界停下"]
    B --> C{"停靠位置等于 destination?"}
    C -->|"是"| Z(["返回可达 true"])
    C -->|"否"| D{"该停靠位置是否未访问?"}
    D -->|"是"| E["标记为已访问并从该停点继续四向搜索"]
    D -->|"否"| B
    E --> B
    B -->|"所有停点穷尽未达"| F(["返回不可达 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[490 The Maze.js](./490%20The%20Maze.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-maze/description/
 */

/**
 * @param {number[][]} maze
 * @param {number[]} start
 * @param {number[]} destination
 * @return {boolean}
 */
var hasPath = function(maze, start, destination) {
  const rows = maze.length;
  const cols = maze[0].length;
  const visited = new Set();
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  return helper(start[0], start[1]);

  function helper(row, col) {
    if (visited.has(`${row},${col}`)) return false;
    visited.add(`${row},${col}`);

    if (row === destination[0] && col === destination[1]) return true;

    for (const [dr, dc] of directions) {
      let newRow = row;
      let newCol = col;

      while (newRow + dr >= 0 && newRow + dr < rows && newCol + dc >= 0 && newCol + dc < cols
             && maze[newRow + dr][newCol + dc] === 0) {
        newRow += dr;
        newCol += dc;
      }

      if (helper(newRow, newCol)) return true;
    }

    return false;
  }
};
```

### Go

> 源码：[490 The Maze.go](./490%20The%20Maze.go)

```go
// @desc see:https://leetcode.com/problems/the-maze/description/

func hasPath(maze [][]int, start []int, destination []int) bool {
	m, n := len(maze), len(maze[0])
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}
	var dfs func(i, j int)
	dfs = func(i, j int) {
		if vis[i][j] {
			return
		}
		vis[i][j] = true
		if i == destination[0] && j == destination[1] {
			return
		}
		dirs := []int{-1, 0, 1, 0, -1}
		for k := 0; k < 4; k++ {
			x, y := i, j
			a, b := dirs[k], dirs[k+1]
			for x+a >= 0 && x+a < m && y+b >= 0 && y+b < n && maze[x+a][y+b] == 0 {
				x += a
				y += b
			}
			dfs(x, y)
		}
	}
	dfs(start[0], start[1])
	return vis[destination[0]][destination[1]]
}
```

### Rust

> 源码：[490 The Maze.rs](./490%20The%20Maze.rs)

```rust
// @desc see:https://leetcode.com/problems/the-maze/description/

impl Solution {
    pub fn has_path(maze: Vec<Vec<i32>>, start: Vec<i32>, destination: Vec<i32>) -> bool {
        let n = maze.len();
        let m = maze[0].len();
        let r = start[0] as usize;
        let c = start[1] as usize;
        let x = destination[0] as usize;
        let y = destination[1] as usize;
        let mut visited: Vec<Vec<bool>> = vec![vec![false; m]; n];
        Self::dfs(r, c, &mut visited, &maze, x, y, n, m);
        visited[x][y]
    }

    fn dfs(
        r: usize,
        c: usize,
        visited: &mut Vec<Vec<bool>>,
        maze: &[Vec<i32>],
        x: usize,
        y: usize,
        n: usize,
        m: usize,
    ) {
        if visited[r][c] || visited[x][y] {
            return;
        }
        visited[r][c] = true;
        let mut i = r;
        let mut j = c;
        while i > 0 && maze[i - 1][j] == 0 {
            i -= 1;
        }
        if !visited[i][j] {
            Self::dfs(i, j, visited, maze, x, y, n, m);
        }
        i = r;
        j = c;
        while j > 0 && maze[i][j - 1] == 0 {
            j -= 1;
        }
        if !visited[i][j] {
            Self::dfs(i, j, visited, maze, x, y, n, m);
        }
        i = r;
        j = c;
        while i + 1 < n && maze[i + 1][j] == 0 {
            i += 1;
        }
        if !visited[i][j] {
            Self::dfs(i, j, visited, maze, x, y, n, m);
        }
        i = r;
        j = c;
        while j + 1 < m && maze[i][j + 1] == 0 {
            j += 1;
        }
        if !visited[i][j] {
            Self::dfs(i, j, visited, maze, x, y, n, m);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #490](https://leetcode.cn/problems/the-maze/description/) · [LeetCode #490](https://leetcode.com/problems/the-maze/description/)。
