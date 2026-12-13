# [1778. 未知网格中的最短路径 (Shortest Path in a Hidden Grid) 🔒](https://leetcode.cn/problems/shortest-path-in-a-hidden-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`交互`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-in-a-hidden-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/) | 源码：[JavaScript](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.js) · [Go](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.go) · [Rust](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.rs)

## 题目描述

<p>这是一个<strong>交互式的问题。</strong></p>

<p>一个未知的网格里有一个机器人，你需要让机器人从起点走到终点。这个网格的大小是 <code>m x n</code>，网格中的每个位置只会是可通行和不可通行两种状态。题目<strong>保证</strong>机器人的起点和终点不同，且都是可通行的。</p>

<p>你需要找到起点到终点的最短路径，然而你<strong>不知道</strong>网格的大小、起点和终点。你只能向 <code>GridMaster</code> 对象查询。</p>

<p><code>GridMaster</code>有这些方法：</p>

<ul>
	<li><code>boolean canMove(char direction)</code> 当机器人能向对应方向移动时，返回 <code>true</code>，否则返回 <code>false</code>。</li>
	<li><code>void move(char direction)</code> 把机器人向这个方向移动。如果移动方向上是不可通行的或是网格的边界，则这次移动会被<strong>忽略</strong>，机器人会待在原地。</li>
	<li><code>boolean isTarget()</code> 如果机器人当前位于终点，返回 <code>true</code>，否则返回 <code>false</code>。</li>
</ul>

<p>注意上述方法中的direction应该是 <code>{'U','D','L','R'}</code> 中的一个，分别代表上下左右四个方向。</p>

<p>返回机器人的初始位置到终点的最短距离。如果在起点和终点间没有路径联通，返回 <code>-1</code>。</p>

<p><strong>自定义测试用例</strong></p>

<p>测试用例是一个 <code>m x n</code> 的二维矩阵 <code>grid</code>，其中：</p>

<ul>
	<li><code>grid[i][j] == -1</code> 表明机器人一开始位于位置 <code>(i, j)</code> （即起点）。</li>
	<li><code>grid[i][j] == 0</code> 表明位置 <code>(i, j)</code> 不可通行。</li>
	<li><code>grid[i][j] == 1</code> 表明位置 <code>(i, j)</code> 可以通行.</li>
	<li><code>grid[i][j] == 2</code> 表明位置 <code>(i, j)</code> 是终点.</li>
</ul>

<p><code>grid</code> 里恰有一个<code>-1</code> 和一个 <code>2</code>。记住在你的代码中，你对这些信息将<strong>一无所知</strong>。</p>

<p><strong>示例1：</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,2],[-1,0]]
<strong>输出:</strong> 2
<strong>解释:</strong> 一种可能的交互过程如下：
The robot is initially standing on cell (1, 0), denoted by the -1.
- master.canMove('U') 返回 true.
- master.canMove('D') 返回false.
- master.canMove('L') 返回 false.
- master.canMove('R') 返回 false.
- master.move('U') 把机器人移动到 (0, 0).
- master.isTarget() 返回 false.
- master.canMove('U') 返回 false.
- master.canMove('D') 返回 true.
- master.canMove('L') 返回 false.
- master.canMove('R') 返回 true.
- master.move('R') 把机器人移动到 (0, 1).
- master.isTarget() 返回 true. 
我们现在知道终点是点 (0, 1)，而且最短的路径是2.
</pre>

<p><strong>示例2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[0,0,-1],[1,1,1],[2,0,0]]
<strong>输出:</strong> 4
<strong>解释:</strong> 机器人和终点的最短路径长是4.</pre>

<p><strong>示例3:</strong></p>

<pre>
<strong>输入:</strong> grid = [[-1,0],[0,2]]
<strong>输出:</strong> -1
<strong>解释:</strong> 机器人和终点间没有可通行的路径.</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n, m <= 500</code></li>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>grid[i][j]</code> 只可能是 <code>-1</code>, <code>0</code>, <code>1</code> 或 <code>2</code></li>
	<li><code>grid</code> 中 <strong>有且只有一个</strong> <code>-1</code></li>
	<li><code>grid</code> 中<strong> 有且只有一个</strong> <code>2</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS 建图 + BFS 求最短路

> **思考**
>
> 网格不可见，只能通过 $\textit{canMove}/\textit{move}/\textit{isTarget}$ 探路。最短路需要先知道哪些格子可达以及终点在哪。
>
> 假设起点为 $(0,0)$，DFS 向四向尝试并回溯（反向再 $\textit{move}$），把可达格放入 $\textit{vis}$，同时记下终点。
>
> 找不到终点则返回 $-1$；否则在已知可达集合上 BFS，边权为 $1$，得到最短格距。

我们不妨假设机器人从坐标 $(0, 0)$ 出发，那么我们可以通过 DFS，找到所有可达的坐标，记录在哈希表 $\textit{vis}$ 中。另外，我们还需要记录终点的坐标 $\textit{target}$。

如果找不到终点，那么直接返回 $-1$。否则，我们可以通过 BFS，求出最短路。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

相似题目：

- [1810. 隐藏网格下的最小消耗路径](https://github.com/doocs/leetcode/blob/main/solution/1800-1899/1810.Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid/README.md)

## Solution Explanation (English)

### Solution 1: DFS for Graph Construction + BFS for Shortest Path

> **Thinking**
>
> The grid is hidden; we only have $\textit{canMove}/\textit{move}/\textit{isTarget}$. A shortest path needs the reachable cells and the target.
>
> Treat the start as $(0,0)$. DFS tries four directions and backtracks with the opposite $\textit{move}$, recording reachable cells in $\textit{vis}$ and the target.
>
> If the target was never seen, return $-1$; otherwise BFS on the discovered cells for the unweighted distance.

We can assume that the robot starts from the coordinate $(0, 0)$. Then, we can use DFS to find all reachable coordinates and record them in the hash table $\textit{vis}$. In addition, we also need to record the coordinates of the endpoint $\textit{target}$.

If the endpoint cannot be found, we directly return $-1$. Otherwise, we can use BFS to find the shortest path.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

Similar problems:

- [1810. Minimum Path Cost in a Hidden Grid](https://github.com/doocs/leetcode/blob/main/solution/1800-1899/1810.Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["起点设为 (0, 0)"]) --> A["DFS 试探四向 canMove，移动并反向回溯"]
    A --> B["记录所有可达格 vis，遇到 isTarget 记下终点"]
    B --> C{"是否找到终点?"}
    C -->|"否"| Z(["不可达，返回 -1"])
    C -->|"是"| D["以 (0, 0) 为源点在 vis 集合上做 BFS"]
    D --> E["逐层扩展步数直至到达终点"]
    E --> F(["返回最短路径步数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1778 Shortest Path in a Hidden Grid.js](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/
 */

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * function GridMaster() {
 *
 *     @param {character} direction
 *     @return {boolean}
 *     this.canMove = function(direction) {
 *         ...
 *     };
 *     @param {character} direction
 *     @return {void}
 *     this.move = function(direction) {
 *         ...
 *     };
 *     @return {boolean}
 *     this.isTarget = function() {
 *         ...
 *     };
 * };
 */
var findShortestPath = function(master) {
  const directions = [
    ['U', 'D', 0, -1],
    ['D', 'U', 0, 1],
    ['L', 'R', -1, 0],
    ['R', 'L', 1, 0]
  ];

  const visited = new Set();
  let targetPosition = null;

  dfs(0, 0);

  if (!targetPosition) return -1;

  const queue = [[0, 0, 0]];
  const bfsVisited = new Set(['0,0']);

  while (queue.length > 0) {
    const [x, y, distance] = queue.shift();

    if (x === targetPosition[0] && y === targetPosition[1]) {
      return distance;
    }

    for (const [, , dx, dy] of directions) {
      const newX = x + dx;
      const newY = y + dy;
      const key = `${newX},${newY}`;

      if (!bfsVisited.has(key) && visited.has(key)) {
        bfsVisited.add(key);
        queue.push([newX, newY, distance + 1]);
      }
    }
  }

  return -1;

  function dfs(x, y) {
    const key = `${x},${y}`;
    if (visited.has(key)) return;
    visited.add(key);

    if (master.isTarget()) {
      targetPosition = [x, y];
      return;
    }

    for (const [moveDir, backDir, dx, dy] of directions) {
      if (master.canMove(moveDir)) {
        master.move(moveDir);
        dfs(x + dx, y + dy);
        master.move(backDir);
      }
    }
  }
};
```

### Go

> 源码：[1778 Shortest Path in a Hidden Grid.go](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * type GridMaster interface {
 *     CanMove(direction byte) bool
 *     Move(direction byte)
 *     IsTarget() bool
 * }
 */

func findShortestPath(master GridMaster) int {
	type dir struct {
		move, back byte
		dx, dy     int
	}
	dirs := []dir{
		{'U', 'D', 0, -1},
		{'D', 'U', 0, 1},
		{'L', 'R', -1, 0},
		{'R', 'L', 1, 0},
	}

	visited := make(map[[2]int]bool)
	hasTarget := false
	var target [2]int

	var dfs func(x, y int)
	dfs = func(x, y int) {
		pos := [2]int{x, y}
		if visited[pos] {
			return
		}
		visited[pos] = true
		if master.IsTarget() {
			target = pos
			hasTarget = true
			return
		}
		for _, d := range dirs {
			if master.CanMove(d.move) {
				master.Move(d.move)
				dfs(x+d.dx, y+d.dy)
				master.Move(d.back)
			}
		}
	}

	dfs(0, 0)
	if !hasTarget {
		return -1
	}

	type state struct {
		x, y, dist int
	}
	queue := []state{{0, 0, 0}}
	bfsVisited := map[[2]int]bool{{0, 0}: true}

	for head := 0; head < len(queue); head++ {
		cur := queue[head]
		if cur.x == target[0] && cur.y == target[1] {
			return cur.dist
		}
		for _, d := range dirs {
			nx, ny := cur.x+d.dx, cur.y+d.dy
			npos := [2]int{nx, ny}
			if !bfsVisited[npos] && visited[npos] {
				bfsVisited[npos] = true
				queue = append(queue, state{nx, ny, cur.dist + 1})
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[1778 Shortest Path in a Hidden Grid.rs](./1778%20Shortest%20Path%20in%20a%20Hidden%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/

use std::collections::{HashSet, VecDeque};

pub struct GridMaster;

impl GridMaster {
    pub fn can_move(&self, _direction: char) -> bool {
        false
    }
    pub fn r#move(&self, _direction: char) {}
    pub fn is_target(&self) -> bool {
        false
    }
}

impl Solution {
    pub fn find_shortest_path(master: &GridMaster) -> i32 {
        const DIRS: [(char, char, i32, i32); 4] = [
            ('U', 'D', -1, 0),
            ('D', 'U', 1, 0),
            ('L', 'R', 0, -1),
            ('R', 'L', 0, 1),
        ];

        fn dfs(
            master: &GridMaster,
            x: i32,
            y: i32,
            visited: &mut HashSet<(i32, i32)>,
            target: &mut Option<(i32, i32)>,
        ) {
            if !visited.insert((x, y)) {
                return;
            }
            if master.is_target() {
                *target = Some((x, y));
                return;
            }
            for &(mv, back, dx, dy) in &DIRS {
                if master.can_move(mv) {
                    master.r#move(mv);
                    dfs(master, x + dx, y + dy, visited, target);
                    master.r#move(back);
                }
            }
        }

        let mut visited = HashSet::new();
        let mut target = None;
        dfs(master, 0, 0, &mut visited, &mut target);

        let Some(goal) = target else {
            return -1;
        };

        let mut bfs_vis = HashSet::new();
        let mut q = VecDeque::new();
        bfs_vis.insert((0, 0));
        q.push_back((0, 0, 0));

        while let Some((x, y, dist)) = q.pop_front() {
            if (x, y) == goal {
                return dist;
            }
            for &(_, _, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if visited.contains(&(nx, ny)) && bfs_vis.insert((nx, ny)) {
                    q.push_back((nx, ny, dist + 1));
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1778](https://leetcode.cn/problems/shortest-path-in-a-hidden-grid/description/) · [LeetCode #1778](https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/)。
