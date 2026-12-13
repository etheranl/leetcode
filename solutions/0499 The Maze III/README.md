# [499. 迷宫 III (The Maze III) 🔒](https://leetcode.cn/problems/the-maze-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`数组`、`字符串`、`矩阵`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`、`A* 搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/the-maze-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-maze-iii/description/) | 源码：[JavaScript](./499%20The%20Maze%20III.js) · [Go](./499%20The%20Maze%20III.go) · [Rust](./499%20The%20Maze%20III.rs)

## 题目描述

<p>由空地和墙组成的迷宫中有一个<strong>球</strong>。球可以向<strong>上（u）下（d）左（l）右（r）</strong>四个方向滚动，但在遇到墙壁前不会停止滚动。当球停下时，可以选择下一个方向（必须与上一个选择的方向不同）。迷宫中还有一个<strong>洞</strong>，当球运动经过洞时，就会掉进洞里。</p>

<p>给定球的<strong>起始位置，目的地</strong>和<strong>迷宫</strong>，找出让球以最短距离掉进洞里的路径。&nbsp;距离的定义是球从起始位置（不包括）到目的地（包括）经过的<strong>空地</strong>个数。通过'u', 'd', 'l' 和&nbsp;'r'输出球的移动<strong>方向</strong>。&nbsp;由于可能有多条最短路径，&nbsp;请输出<strong>字典序最小</strong>的路径<strong>。</strong>如果球无法进入洞，输出"impossible"。</p>

<p>迷宫由一个0和1的二维数组表示。 1表示墙壁，0表示空地。你可以假定迷宫的边缘都是墙壁。起始位置和目的地的坐标通过行号和列号给出。</p>

<p>&nbsp;</p>

<p><strong>示例1:</strong></p>

<pre>
<strong>输入 1:</strong> 迷宫由以下二维数组表示

0 0 0 0 0
1 1 0 0 1
0 0 0 0 0
0 1 0 0 1
0 1 0 0 0

<strong>输入 2:</strong> 球的初始位置 (rowBall, colBall) = (4, 3)
<strong>输入 3:</strong> 洞的位置 (rowHole, colHole) = (0, 1)

<strong>输出:</strong> "lul"

<strong>解析:</strong> 有两条让球进洞的最短路径。
第一条路径是 左 -&gt; 上 -&gt; 左, 记为 "lul".
第二条路径是 上 -&gt; 左, 记为 'ul'.
两条路径都具有最短距离6, 但'l' &lt; 'u'，故第一条路径字典序更小。因此输出"lul"。
<img src="./images/maze_2_example_1.png" style="width: 100%;" />
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入 1:</strong> 迷宫由以下二维数组表示

0 0 0 0 0
1 1 0 0 1
0 0 0 0 0
0 1 0 0 1
0 1 0 0 0

<strong>输入 2:</strong> 球的初始位置 (rowBall, colBall) = (4, 3)
<strong>输入 3:</strong> 洞的位置 (rowHole, colHole) = (3, 0)

<strong>输出:</strong> "impossible"

<strong>示例:</strong> 球无法到达洞。
<img src="./images/maze_2_example_2.png" style="width: 100%;" />
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>maze = [[0,0,0,0,0,0,0],[0,0,1,0,0,1,0],[0,0,0,0,1,0,0],[0,0,0,0,0,0,1]], ball = [0,4], hole = [3,5]
<b>输出：</b>"dldr"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == maze.length</code></li>
	<li><code>n == maze[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>maze[i][j]</code> is <code>0</code> or <code>1</code>.</li>
	<li><code>ball.length == 2</code></li>
	<li><code>hole.length == 2</code></li>
	<li><code>0 &lt;= ball<sub>row</sub>, hole<sub>row</sub> &lt;= m</code></li>
	<li><code>0 &lt;= ball<sub>col</sub>, hole<sub>col</sub> &lt;= n</code></li>
	<li>球和洞都存在于一个空地中，它们最初不会处于同一位置。</li>
	<li>迷宫中至少有 <code>2</code> 个空地。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 球滚到墙或洞口才停，求到达洞口的最短路径；距离相同则取字典序最小的方向串。普通 BFS 只比距离，不够。
>
> 对每个停点记录最短步数与对应路径。沿四向滚动，遇洞立即停下。若新步数更小，或步数相同但路径更小，则更新并（未入洞时）入队。
>
> 洞不是墙，滚动循环必须额外判断是否已到洞。路径字符串随距离一起松弛，才能同时满足最短与字典序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The ball stops at a wall or the hole; we want a shortest path to the hole, breaking ties by the lexicographically smallest move string. Distance-only BFS is not enough.
>
> Each stop stores its best distance and path. Roll in four directions and halt if the hole is hit. Update when the new distance is smaller, or equal with a smaller path, and enqueue unless we are in the hole.
>
> The hole is not a wall, so the roll loop must test it. Relaxing the path string together with the distance enforces both criteria.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入迷宫 maze, 起点 ball 与洞口 hole"]) --> A["初始化 dist 为无穷与 path 为空串, 起点入队"]
    A --> B["出队当前停点并向四方向滚动直到撞墙或入洞"]
    B --> C{"新步数更小或同距且路径字典序更小?"}
    C -->|"否"| B
    C -->|"是"| D["更新该点的最小 dist 与字典序 path"]
    D --> E{"当前位置是否为洞口 hole?"}
    E -->|"否"| F["将该新停点入队继续 BFS"]
    E -->|"是"| B
    F --> B
    B --> Z(["队列空则返回 hole 处最优路径或 impossible"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[499 The Maze III.js](./499%20The%20Maze%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-maze-iii/description/
 */

var findShortestWay = function(maze, ball, hole) {
  const rows = maze.length;
  const cols = maze[0].length;
  const directions = [[-1, 0, 'u'], [1, 0, 'd'], [0, -1, 'l'], [0, 1, 'r']];
  const distances = new Array(rows).fill().map(() => new Array(cols).fill(Infinity));
  const paths = new Array(rows).fill().map(() => new Array(cols).fill(''));

  const pq = [[0, ball[0], ball[1], '']];
  distances[ball[0]][ball[1]] = 0;

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0] || a[3].localeCompare(b[3]));
    const [currentDist, row, col, path] = pq.shift();

    if (row === hole[0] && col === hole[1]) {
      return path;
    }

    if (currentDist > distances[row][col]
        || (currentDist === distances[row][col] && path > paths[row][col])) {
      continue;
    }

    for (const [dr, dc, dir] of directions) {
      let newRow = row;
      let newCol = col;
      let steps = 0;

      while (newRow + dr >= 0 && newRow + dr < rows && newCol + dc >= 0 && newCol + dc < cols
            && maze[newRow + dr][newCol + dc] === 0) {
        newRow += dr;
        newCol += dc;
        steps++;

        if (newRow === hole[0] && newCol === hole[1]) {
          break;
        }
      }

      if (steps > 0) {
        const newDist = currentDist + steps;
        const newPath = path + dir;

        if (newDist < distances[newRow][newCol]
          || (newDist === distances[newRow][newCol] && newPath < paths[newRow][newCol])) {
          distances[newRow][newCol] = newDist;
          paths[newRow][newCol] = newPath;
          pq.push([newDist, newRow, newCol, newPath]);
        }
      }
    }
  }

  return 'impossible';
};
```

### Go

> 源码：[499 The Maze III.go](./499%20The%20Maze%20III.go)

```go
// @desc see:https://leetcode.com/problems/the-maze-iii/description/

func findShortestWay(maze [][]int, ball []int, hole []int) string {
	m, n := len(maze), len(maze[0])
	r, c := ball[0], ball[1]
	rh, ch := hole[0], hole[1]
	q := [][]int{[]int{r, c}}
	dist := make([][]int, m)
	path := make([][]string, m)
	for i := range dist {
		dist[i] = make([]int, n)
		path[i] = make([]string, n)
		for j := range dist[i] {
			dist[i][j] = math.MaxInt32
			path[i][j] = ""
		}
	}
	dist[r][c] = 0
	dirs := map[string][]int{"u": {-1, 0}, "d": {1, 0}, "l": {0, -1}, "r": {0, 1}}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		i, j := p[0], p[1]
		for d, dir := range dirs {
			a, b := dir[0], dir[1]
			x, y := i, j
			step := dist[i][j]
			for x+a >= 0 && x+a < m && y+b >= 0 && y+b < n && maze[x+a][y+b] == 0 && (x != rh || y != ch) {
				x += a
				y += b
				step++
			}
			if dist[x][y] > step || (dist[x][y] == step && (path[i][j]+d) < path[x][y]) {
				dist[x][y] = step
				path[x][y] = path[i][j] + d
				if x != rh || y != ch {
					q = append(q, []int{x, y})
				}
			}
		}
	}
	if path[rh][ch] == "" {
		return "impossible"
	}
	return path[rh][ch]
}
```

### Rust

> 源码：[499 The Maze III.rs](./499%20The%20Maze%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/the-maze-iii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_shortest_way(maze: Vec<Vec<i32>>, ball: Vec<i32>, hole: Vec<i32>) -> String {
        let start_r = ball[0] as usize;
        let start_c = ball[1] as usize;
        let end_r = hole[0] as usize;
        let end_c = hole[1] as usize;
        let n = maze.len();
        let m = maze[0].len();
        let mut states = vec![vec![(std::usize::MAX, "".to_string()); m]; n];
        let mut queue: BinaryHeap<(Reverse<usize>, Reverse<String>, usize, usize)> =
            BinaryHeap::new();
        queue.push((Reverse(0), Reverse("".to_string()), start_r, start_c));
        while let Some((Reverse(dist), Reverse(path), r, c)) = queue.pop() {
            if r == end_r && c == end_c {
                return path;
            }
            let mut i = r;
            let j = c;
            let mut d = 0;
            let mut p = path.to_string();
            p.push('u');
            while i > 0 && maze[i - 1][j] == 0 {
                i -= 1;
                d += 1;
                if i == end_r && j == end_c {
                    break;
                }
            }
            if d > 0 && (d, p.to_string()) < states[i][j] {
                states[i][j] = (d, p.to_string());
                queue.push((Reverse(dist + d), Reverse(p), i, j));
            }

            let i = r;
            let mut j = c;
            let mut d = 0;
            let mut p = path.to_string();
            p.push('l');
            while j > 0 && maze[i][j - 1] == 0 {
                j -= 1;
                d += 1;
                if i == end_r && j == end_c {
                    break;
                }
            }
            if d > 0 && (d, p.to_string()) < states[i][j] {
                states[i][j] = (d, p.to_string());
                queue.push((Reverse(dist + d), Reverse(p), i, j));
            }

            let mut i = r;
            let j = c;
            let mut d = 0;
            let mut p = path.to_string();
            p.push('d');
            while i + 1 < n && maze[i + 1][j] == 0 {
                i += 1;
                d += 1;
                if i == end_r && j == end_c {
                    break;
                }
            }
            if d > 0 && (d, p.to_string()) < states[i][j] {
                states[i][j] = (d, p.to_string());
                queue.push((Reverse(dist + d), Reverse(p), i, j));
            }

            let i = r;
            let mut j = c;
            let mut d = 0;
            let mut p = path.to_string();
            p.push('r');
            while j + 1 < m && maze[i][j + 1] == 0 {
                j += 1;
                d += 1;
                if i == end_r && j == end_c {
                    break;
                }
            }
            if d > 0 && (d, p.to_string()) < states[i][j] {
                states[i][j] = (d, p.to_string());
                queue.push((Reverse(dist + d), Reverse(p), i, j));
            }
        }
        "impossible".to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #499](https://leetcode.cn/problems/the-maze-iii/description/) · [LeetCode #499](https://leetcode.com/problems/the-maze-iii/description/)。
