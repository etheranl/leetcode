# [317. 离建筑物最近的距离 (Shortest Distance from All Buildings) 🔒](https://leetcode.cn/problems/shortest-distance-from-all-buildings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-from-all-buildings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-from-all-buildings/description/) | 源码：[JavaScript](./317%20Shortest%20Distance%20from%20All%20Buildings.js) · [Go](./317%20Shortest%20Distance%20from%20All%20Buildings.go) · [Rust](./317%20Shortest%20Distance%20from%20All%20Buildings.rs)

## 题目描述

<p>给你一个 <code>m × n</code> 的网格，值为 <code>0</code> 、 <code>1</code> 或 <code>2</code> ，其中:</p>

<ul>
	<li>每一个 <code>0</code> 代表一块你可以自由通过的 <strong>空地</strong>&nbsp;</li>
	<li>每一个 <code>1</code> 代表一个你不能通过的 <strong>建筑</strong></li>
	<li>每个 <code>2</code> 标记一个你不能通过的 <strong>障碍</strong>&nbsp;</li>
</ul>

<p>你想要在一块空地上建造一所房子，在 <strong>最短的总旅行距离</strong> 内到达所有的建筑。你只能上下左右移动。</p>

<p>返回到该房子的 <strong>最短旅行距离</strong> 。如果根据上述规则无法建造这样的房子，则返回 <code>-1</code> 。</p>

<p><strong>总旅行距离&nbsp;</strong>是朋友们家到聚会地点的距离之和。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp; 1：</strong></p>

<p><img src="./images/buildings-grid.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[1,0,2,0,1],[0,0,0,0,0],[0,0,1,0,0]]
<strong>输出：</strong>7 
<strong>解析：</strong>给定<code>三个建筑物 (0,0)、</code><code>(0,4) 和</code> <code>(2,2) 以及一个</code>位于 <code>(0,2) 的障碍物。
由于总距离之和 3+3+1=7 最优，所以位置</code> <code>(1,2)</code> 是符合要求的最优地点。
故返回7。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,0]]
<strong>输出:</strong> 1
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> grid = [[1]]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>grid[i][j]</code>&nbsp;是&nbsp;<code>0</code>,&nbsp;<code>1</code>&nbsp;或&nbsp;<code>2</code></li>
	<li><code>grid</code>&nbsp;中 <strong>至少</strong>&nbsp;有 <strong>一幢</strong> 建筑</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 空地到所有房屋的距离之和最小，且路径不能穿过房屋或障碍。若对每个空地做一次多源搜索，房屋多时空地次数过多。
>
> 改为从每座房屋 BFS，把到达每个空地的距离累加到 $\textit{dist}$，并把访问次数记入 $\textit{cnt}$。最终只在 $\textit{cnt}$ 等于房屋总数的空地上取 $\textit{dist}$ 最小者；若无一格被全部房屋触及则返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find an empty cell minimizing the sum of distances to every building, without crossing buildings or obstacles. BFS from every empty cell repeats work when buildings are few and empties are many.
>
> BFS from each building instead, adding the distance into $\textit{dist}$ and incrementing $\textit{cnt}$. Among empties with $\textit{cnt}$ equal to the building total, take the smallest $\textit{dist}$; if none is reached by every building, return $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["初始化 distances, reachCounts 与建筑总数 total"]
    A --> B["对每座建筑 (1) 分别启动 BFS"]
    B --> C["扩展可达空地 (0): 累加步数到 distances 且 reachCounts++"]
    C --> D["所有建筑 BFS 结束后扫描全部空地"]
    D --> E{"空地 reachCounts 等于 total?"}
    E -->|"是"| F["取最小 distances 更新答案"]
    E -->|"否"| Z(["返回最小距离或 -1"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[317 Shortest Distance from All Buildings.js](./317%20Shortest%20Distance%20from%20All%20Buildings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-from-all-buildings/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestDistance = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const distances = new Array(rows).fill().map(() => new Array(cols).fill(0));
  const reachCounts = new Array(rows).fill().map(() => new Array(cols).fill(0));
  let buildingCount = 0;

  function bfs(startRow, startCol) {
    const queue = [[startRow, startCol]];
    const visited = new Array(rows).fill().map(() => new Array(cols).fill(false));
    visited[startRow][startCol] = true;
    let distance = 0;

    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    while (queue.length) {
      const size = queue.length;
      distance++;
      for (let i = 0; i < size; i++) {
        const [row, col] = queue.shift();
        for (const [dr, dc] of directions) {
          const newRow = row + dr;
          const newCol = col + dc;
          if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols
              && !visited[newRow][newCol] && grid[newRow][newCol] !== 1
              && grid[newRow][newCol] !== 2) {
            queue.push([newRow, newCol]);
            visited[newRow][newCol] = true;
            distances[newRow][newCol] += distance;
            reachCounts[newRow][newCol]++;
          }
        }
      }
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 1) {
        buildingCount++;
        bfs(i, j);
      }
    }
  }

  let minDistance = Infinity;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 0 && reachCounts[i][j] === buildingCount) {
        minDistance = Math.min(minDistance, distances[i][j]);
      }
    }
  }

  return minDistance === Infinity ? -1 : minDistance;
};
```

### Go

> 源码：[317 Shortest Distance from All Buildings.go](./317%20Shortest%20Distance%20from%20All%20Buildings.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-from-all-buildings/description/

func shortestDistance(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	var q [][]int
	total := 0
	cnt := make([][]int, m)
	dist := make([][]int, m)
	for i := range cnt {
		cnt[i] = make([]int, n)
		dist[i] = make([]int, n)
	}
	dirs := []int{-1, 0, 1, 0, -1}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				total++
				q = append(q, []int{i, j})
				vis := make([]bool, m*n)
				d := 0
				for len(q) > 0 {
					d++
					for k := len(q); k > 0; k-- {
						p := q[0]
						q = q[1:]
						for l := 0; l < 4; l++ {
							x, y := p[0]+dirs[l], p[1]+dirs[l+1]
							if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 0 && !vis[x*n+y] {
								cnt[x][y]++
								dist[x][y] += d
								q = append(q, []int{x, y})
								vis[x*n+y] = true
							}
						}
					}
				}
			}
		}
	}

	ans := math.MaxInt32
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 0 && cnt[i][j] == total {
				if ans > dist[i][j] {
					ans = dist[i][j]
				}
			}
		}
	}
	if ans == math.MaxInt32 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[317 Shortest Distance from All Buildings.rs](./317%20Shortest%20Distance%20from%20All%20Buildings.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-from-all-buildings/description/

use std::collections::VecDeque;

impl Solution {
    pub fn shortest_distance(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let m = grid[0].len();
        let mut dist = vec![vec![0; m]; n];
        let mut count = vec![vec![0; m]; n];
        let mut building = 0;
        for i in 0..n {
            for j in 0..m {
                if grid[i][j] == 1 {
                    building += 1;
                }
            }
        }
        for i in 0..n {
            for j in 0..m {
                if grid[i][j] == 1 {
                    Self::bfs(i, j, &mut dist, &mut count, &grid, m, n)
                }
            }
        }
        let mut res = std::usize::MAX;
        for i in 0..n {
            for j in 0..m {
                if grid[i][j] == 0 && count[i][j] == building {
                    res = res.min(dist[i][j]);
                }
            }
        }
        if res == std::usize::MAX {
            -1
        } else {
            res as i32
        }
    }

    fn bfs(
        i: usize,
        j: usize,
        dist: &mut Vec<Vec<usize>>,
        count: &mut Vec<Vec<usize>>,
        grid: &[Vec<i32>],
        m: usize,
        n: usize,
    ) {
        let mut visited = vec![vec![false; m]; n];
        let mut queue: VecDeque<(usize, usize, usize)> = VecDeque::new();
        queue.push_back((i, j, 0));
        while let Some((i, j, d)) = queue.pop_front() {
            if i > 0 && grid[i - 1][j] == 0 && !visited[i - 1][j] {
                visited[i - 1][j] = true;
                dist[i - 1][j] += d + 1;
                count[i - 1][j] += 1;
                queue.push_back((i - 1, j, d + 1));
            }
            if j > 0 && grid[i][j - 1] == 0 && !visited[i][j - 1] {
                visited[i][j - 1] = true;
                dist[i][j - 1] += d + 1;
                count[i][j - 1] += 1;
                queue.push_back((i, j - 1, d + 1));
            }
            if i + 1 < n && grid[i + 1][j] == 0 && !visited[i + 1][j] {
                visited[i + 1][j] = true;
                dist[i + 1][j] += d + 1;
                count[i + 1][j] += 1;
                queue.push_back((i + 1, j, d + 1));
            }
            if j + 1 < m && grid[i][j + 1] == 0 && !visited[i][j + 1] {
                visited[i][j + 1] = true;
                dist[i][j + 1] += d + 1;
                count[i][j + 1] += 1;
                queue.push_back((i, j + 1, d + 1));
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #317](https://leetcode.cn/problems/shortest-distance-from-all-buildings/description/) · [LeetCode #317](https://leetcode.com/problems/shortest-distance-from-all-buildings/description/)。
