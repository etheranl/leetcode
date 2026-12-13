# [505. 迷宫 II (The Maze II) 🔒](https://leetcode.cn/problems/the-maze-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`数组`、`矩阵`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`、`A* 搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/the-maze-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-maze-ii/description/) | 源码：[JavaScript](./505%20The%20Maze%20II.js) · [Go](./505%20The%20Maze%20II.go) · [Rust](./505%20The%20Maze%20II.rs)

## 题目描述

<p><strong>迷宫</strong>中有一个球，它有空地 (表示为 <code>0</code>) 和墙 (表示为 <code>1</code>)。球可以<strong>向上</strong>、<strong>向下</strong>、<strong>向左</strong>或<strong>向右</strong>滚过空地，但直到撞上墙之前它都不会停止滚动。当球停止时，它才可以选择下一个滚动方向。</p>

<p>给定 <code>m × n</code> 的<strong>迷宫</strong>(<code>maze</code>)，球的<strong>起始位置&nbsp;</strong>(<code>start = [start<sub>row</sub>, start<sub>col</sub>]</code>) 和<strong>目的地&nbsp;</strong>(<code>destination = [destination<sub>row</sub>, destination<sub>col</sub>]</code>)，返回球在<strong>目的地&nbsp;</strong>(<code>destination</code>) 停止的最短<strong>距离</strong>。如果球不能在<strong>目的地&nbsp;</strong>(<code>destination</code>) 停止，返回 <code>-1</code>。</p>

<p><strong>距离</strong>是指球从起始位置 ( 不包括 ) 到终点 ( 包括 ) 所经过的<strong>空地</strong>数。</p>

<p>你可以假设<strong>迷宫的边界都是墙&nbsp;</strong>( 见例子 )。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/maze1-1-grid.jpg" /></p>

<pre>
<strong>输入:</strong> maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]
<strong>输出:</strong> 12
<strong>解析:</strong> 一条最短路径 : left -&gt; down -&gt; left -&gt; down -&gt; right -&gt; down -&gt; right。
             总距离为 1 + 1 + 3 + 1 + 2 + 2 + 2 = 12。

</pre>

<p><strong>示例&nbsp;2:</strong></p>

<p><img src="./images/maze1-2-grid.jpg" /></p>

<pre>
<strong>输入:</strong> maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [3,2]
<strong>输出:</strong> -1
<strong>解析:</strong> 球不可能在目的地停下来。注意，你可以经过目的地，但不能在那里停下来。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入:</strong> maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], start = [4,3], destination = [0,1]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong></p>

<ul>
	<li><code>m == maze.length</code></li>
	<li><code>n == maze[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>maze[i][j]</code>&nbsp;是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>.</li>
	<li><code>start.length == 2</code></li>
	<li><code>destination.length == 2</code></li>
	<li><code>0 &lt;= start<sub>row</sub>, destination<sub>row</sub>&nbsp;&lt; m</code></li>
	<li><code>0 &lt;= start<sub>col</sub>, destination<sub>col</sub>&nbsp;&lt; n</code></li>
	<li>球和目的地都存在于一个空地中，它们最初不会处于相同的位置。</li>
	<li>
	<p data-group="1-1">迷宫<strong>至少包含两个空地</strong>。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 球会沿一个方向滚到墙边才停下，因此边不是单步网格，而是「一次滚动」。朴素搜索若按格子逐步走，会把同一条滚动重复展开。
>
> 状态应是停止点。从起点 BFS，每次向四向滚到尽头，用新路径长度松弛该停止点；更短才入队。由于滚动长度不一，这是按停点松弛的最短路，而不是无权 BFS。到达终点的最短停点距离即为答案，不可达则为 $-1$。

我们定义一个二维数组 $\textit{dist}$，其中 $\textit{dist}[i][j]$ 表示从起始位置到达 $(i,j)$ 的最短路径长度。初始时， $\textit{dist}$ 中的所有元素都被初始化为一个很大的数，除了起始位置，因为起始位置到自身的距离是 $0$。

然后，我们定义一个队列 $q$，将起始位置加入队列。随后不断进行以下操作：弹出队列中的首元素，将其四个方向上可以到达的位置加入队列中，并且在 $\textit{dist}$ 中记录这些位置的距离，直到队列为空。

最后，如果终点位置的距离仍然是一个很大的数，说明从起始位置无法到达终点位置，返回 $-1$，否则返回终点位置的距离。

时间复杂度 $O(mn \max(m, n))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是迷宫的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The ball rolls until it hits a wall, so an edge is a full roll rather than a single cell. Stepping cell by cell re-expands the same roll many times.
>
> States are stopping cells. From each stop, roll in four directions to the end and relax that cell if the path is shorter. Distances per roll vary, so this is shortest-path relaxation on stop points, not unweighted BFS. The recorded distance at the destination is the answer, or $-1$ if it stays infinite.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入迷宫 maze, 起点与终点"]) --> A["初始化 dist 为无穷, dist[start] = 0 且起点入队"]
    A --> B["出队当前停止点 (r, c), 枚举上下左右四向"]
    B --> C["沿该方向持续滚动直至撞墙停下并统计步数 steps"]
    C --> D{"dist[r][c] + steps 小于 dist[nr][nc]?"}
    D -->|"是"| E["松弛更新 dist[nr][nc] 并将新停点入队"]
    D -->|"否"| B
    E --> B
    B --> Z(["队列为空返回终点最短距离, 不可达返 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[505 The Maze II.js](./505%20The%20Maze%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-maze-ii/description/
 */

function shortestDistance(maze, start, destination) {
    const m = maze.length;
    const n = maze[0].length;
    const dist = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Infinity));
    const [si, sj] = start;
    const [di, dj] = destination;
    dist[si][sj] = 0;
    const q = [
        [
            si,
            sj
        ]
    ];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(q.length){
        const [i, j] = q.shift();
        for(let d = 0; d < 4; ++d){
            let [x, y, k] = [
                i,
                j,
                dist[i][j]
            ];
            const [a, b] = [
                dirs[d],
                dirs[d + 1]
            ];
            while(x + a >= 0 && x + a < m && y + b >= 0 && y + b < n && maze[x + a][y + b] === 0){
                x += a;
                y += b;
                ++k;
            }
            if (k < dist[x][y]) {
                dist[x][y] = k;
                q.push([
                    x,
                    y
                ]);
            }
        }
    }
    return dist[di][dj] === Infinity ? -1 : dist[di][dj];
}
```

### Go

> 源码：[505 The Maze II.go](./505%20The%20Maze%20II.go)

```go
// @desc see:https://leetcode.com/problems/the-maze-ii/description/

func shortestDistance(maze [][]int, start []int, destination []int) int {
	m, n := len(maze), len(maze[0])
	dist := make([][]int, m)
	const inf = 1 << 30
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = inf
		}
	}
	dist[start[0]][start[1]] = 0
	q := [][]int{start}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		i, j := p[0], p[1]
		for d := 0; d < 4; d++ {
			x, y, k := i, j, dist[i][j]
			a, b := dirs[d], dirs[d+1]
			for x+a >= 0 && x+a < m && y+b >= 0 && y+b < n && maze[x+a][y+b] == 0 {
				x, y, k = x+a, y+b, k+1
			}
			if k < dist[x][y] {
				dist[x][y] = k
				q = append(q, []int{x, y})
			}
		}
	}
	di, dj := destination[0], destination[1]
	if dist[di][dj] == inf {
		return -1
	}
	return dist[di][dj]
}
```

### Rust

> 源码：[505 The Maze II.rs](./505%20The%20Maze%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/the-maze-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn shortest_distance(maze: Vec<Vec<i32>>, start: Vec<i32>, destination: Vec<i32>) -> i32 {
        let n = maze.len();
        let m = maze[0].len();
        let r = start[0] as usize;
        let c = start[1] as usize;
        let x = destination[0] as usize;
        let y = destination[1] as usize;
        let mut dist: Vec<Vec<i32>> = vec![vec![-1; m]; n];
        let mut queue: VecDeque<(usize, usize, i32)> = VecDeque::new();
        queue.push_back((r, c, 0));
        while let Some((i, j, d)) = queue.pop_front() {
            if dist[i][j] != -1 && d >= dist[i][j] {
                continue;
            }
            dist[i][j] = d;
            let mut step = 0;
            let mut di = i;
            while di > 0 && maze[di - 1][j] == 0 {
                step += 1;
                di -= 1;
            }
            queue.push_back((di, j, d + step));

            let mut step = 0;
            let mut dj = j;
            while dj > 0 && maze[i][dj - 1] == 0 {
                step += 1;
                dj -= 1;
            }
            queue.push_back((i, dj, d + step));

            let mut step = 0;
            let mut di = i;
            while di + 1 < n && maze[di + 1][j] == 0 {
                step += 1;
                di += 1;
            }
            queue.push_back((di, j, d + step));

            let mut step = 0;
            let mut dj = j;
            while dj + 1 < m && maze[i][dj + 1] == 0 {
                step += 1;
                dj += 1;
            }
            queue.push_back((i, dj, d + step));
        }
        dist[x][y]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #505](https://leetcode.cn/problems/the-maze-ii/description/) · [LeetCode #505](https://leetcode.com/problems/the-maze-ii/description/)。
