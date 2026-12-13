# [3286. 穿越网格图的安全路径 (Find a Safe Walk Through a Grid)](https://leetcode.cn/problems/find-a-safe-walk-through-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`、`矩阵`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-a-safe-walk-through-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/description/) | 源码：[JavaScript](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.js) · [Go](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.go) · [Rust](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二进制矩形&nbsp;<code>grid</code>&nbsp;和一个整数&nbsp;<code>health</code>&nbsp;表示你的健康值。</p>

<p>你开始于矩形的左上角&nbsp;<code>(0, 0)</code>&nbsp;，你的目标是矩形的右下角&nbsp;<code>(m - 1, n - 1)</code>&nbsp;。</p>

<p>你可以在矩形中往上下左右相邻格子移动，但前提是你的健康值始终是 <b>正数</b>&nbsp;。</p>

<p>对于格子&nbsp;<code>(i, j)</code>&nbsp;，如果&nbsp;<code>grid[i][j] = 1</code>&nbsp;，那么这个格子视为 <strong>不安全</strong>&nbsp;的，会使你的健康值减少 1 。</p>

<p>如果你可以到达最终的格子，请你返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p><b>注意</b>&nbsp;，当你在最终格子的时候，你的健康值也必须为<strong>&nbsp;正数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[0,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0]], health = 1</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><b>解释：</b></p>

<p>沿着下图中灰色格子走，可以安全到达最终的格子。</p>
<img alt="" src="./images/3868_examples_1drawio.png" style="width: 301px; height: 121px;" /></div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[0,1,1,0,0,0],[1,0,1,0,0,0],[0,1,1,1,0,1],[0,0,1,0,1,0]], health = 3</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><b>解释：</b></p>

<p>健康值最少为 4 才能安全到达最后的格子。</p>
<img alt="" src="./images/3868_examples_2drawio.png" style="width: 361px; height: 161px;" /></div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,1,1],[1,0,1],[1,1,1]], health = 5</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><b>解释：</b></p>

<p>沿着下图中灰色格子走，可以安全到达最终的格子。</p>

<p><img alt="" src="./images/3868_examples_3drawio.png" style="width: 181px; height: 121px;" /></p>

<p>任何不经过格子&nbsp;<code>(1, 1)</code>&nbsp;的路径都是不安全的，因为你的健康值到达最终格子时，都会小于等于 0 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
<li><code>2 <= m * n</code></li>
	<li><code>1 &lt;= health &lt;= m + n</code></li>
	<li><code>grid[i][j]</code>&nbsp;要么是 0 ，要么是 1 。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 格子 $1$ 消耗 $1$ 点生命，需以剩余生命为正走到终点。 $m,n\le 50$，普通 BFS 只记到达与否不够，因为更少消耗的路径可能后到。
>
> $\textit{dist}[i][j]$ 为到达该格的最小消耗，松弛成功则入队。边权为 $0/1$，队列 BFS 仍正确。终点消耗小于 $\textit{health}$ 则可行。

我们定义一个二维数组 $\textit{dist}$，其中 $\textit{dist}[i][j]$ 表示从左上角到达 $(i, j)$ 位置的最小健康值。初始时，我们将 $\textit{dist}[0][0]$ 设为 $\textit{grid}[0][0]$，并将 $(0, 0)$ 加入队列 $q$ 中。

随后我们不断取出队列中的元素 $(x, y)$，并尝试向四个方向移动。如果移动到了一个合法的位置 $(nx, ny)$，且从 $(x, y)$ 移动到 $(nx, ny)$ 的健康值消耗更小，那么我们就可以更新 $\textit{dist}[nx][ny] = \textit{dist}[x][y] + \textit{grid}[nx][ny]$，并将 $(nx, ny)$ 加入队列 $q$ 中。

最终，当队列为空时，我们就可以得到 $\textit{dist}[m-1][n-1]$，即从左上角到达右下角的最小健康值。如果这个值小于 $\textit{health}$，那么我们就可以到达右下角，否则我们无法到达。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩形的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> A $1$-cell costs one health; we must reach the end with health left. $m,n\le 50$. A visited-only BFS is not enough, because a cheaper path may arrive later.
>
> $\textit{dist}[i][j]$ is the least cost to that cell; a successful relaxation enqueues. Weights are $0/1$, so the queue BFS is valid. The end is safe iff that cost is strictly below $\textit{health}$.

We define a 2D array $\textit{dist}$, where $\textit{dist}[i][j]$ represents the minimum health value required to reach position $(i, j)$ from the top-left corner. Initially, we set $\textit{dist}[0][0]$ to $\textit{grid}[0][0]$ and add $(0, 0)$ to the queue $q$.

Then, we continuously take elements $(x, y)$ from the queue and try to move in four directions. If we move to a valid position $(nx, ny)$ and the health value required to move from $(x, y)$ to $(nx, ny)$ is smaller, we update $\textit{dist}[nx][ny] = \textit{dist}[x][y] + \textit{grid}[nx][ny]$ and add $(nx, ny)$ to the queue $q$.

Finally, when the queue is empty, we obtain $\textit{dist}[m-1][n-1]$, which is the minimum health value required to reach the bottom-right corner from the top-left corner. If this value is less than $\textit{health}$, then we can reach the bottom-right corner; otherwise, we cannot.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid 与生命值 health"]) --> A["初始化 dist 全为无穷，dist[0][0] = grid[0][0] 并入队"]
    A --> B{"队列非空?"}
    B -->|"是"| C["弹出队头 (i, j) 并枚举四连通邻居 (x, y)"]
    C --> D{"dist[i][j] + grid[x][y] 小于 dist[x][y]?"}
    D -->|"是"| E["松弛更新 dist[x][y] 并将其入队"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回 dist[m-1][n-1] 小于 health"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3286 Find a Safe Walk Through a Grid.js](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-a-safe-walk-through-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} health
 * @return {boolean}
 */
function findSafeWalk(grid, health) {
    const m = grid.length;
    const n = grid[0].length;
    const dist = Array.from({
        length: m
    }, ()=>Array(n).fill(Infinity));
    dist[0][0] = grid[0][0];
    const q = [
        [
            0,
            0
        ]
    ];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(q.length > 0){
        const [x, y] = q.shift();
        for(let i = 0; i < 4; i++){
            const nx = x + dirs[i];
            const ny = y + dirs[i + 1];
            if (nx >= 0 && nx < m && ny >= 0 && ny < n && dist[nx][ny] > dist[x][y] + grid[nx][ny]) {
                dist[nx][ny] = dist[x][y] + grid[nx][ny];
                q.push([
                    nx,
                    ny
                ]);
            }
        }
    }
    return dist[m - 1][n - 1] < health;
}
```

### Go

> 源码：[3286 Find a Safe Walk Through a Grid.go](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/find-a-safe-walk-through-a-grid/description/

func findSafeWalk(grid [][]int, health int) bool {
	m, n := len(grid), len(grid[0])
	dist := make([][]int, m)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = math.MaxInt32
		}
	}
	dist[0][0] = grid[0][0]
	q := [][2]int{{0, 0}}
	dirs := []int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		curr := q[0]
		q = q[1:]
		x, y := curr[0], curr[1]
		for i := 0; i < 4; i++ {
			nx, ny := x+dirs[i], y+dirs[i+1]
			if nx >= 0 && nx < m && ny >= 0 && ny < n && dist[nx][ny] > dist[x][y]+grid[nx][ny] {
				dist[nx][ny] = dist[x][y] + grid[nx][ny]
				q = append(q, [2]int{nx, ny})
			}
		}
	}
	return dist[m-1][n-1] < health
}
```

### Rust

> 源码：[3286 Find a Safe Walk Through a Grid.rs](./3286%20Find%20a%20Safe%20Walk%20Through%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/find-a-safe-walk-through-a-grid/description/

impl Solution {
    pub fn find_safe_walk(grid: Vec<Vec<i32>>, health: i32) -> bool {
        let m = grid.len();
        let n = grid[0].len();
        let inf: i32 = i32::MAX / 2;

        let mut dist = vec![vec![inf; n]; m];
        dist[0][0] = grid[0][0];

        let mut q = std::collections::VecDeque::new();
        q.push_back((0usize, 0usize));

        let dirs = [(-1i32, 0i32), (1, 0), (0, -1), (0, 1)];

        while let Some((x, y)) = q.pop_front() {
            for (dx, dy) in dirs {
                let nx = x as i32 + dx;
                let ny = y as i32 + dy;

                if nx >= 0 && nx < m as i32 && ny >= 0 && ny < n as i32 {
                    let nx = nx as usize;
                    let ny = ny as usize;

                    let new_cost = dist[x][y] + grid[nx][ny];
                    if new_cost < dist[nx][ny] {
                        dist[nx][ny] = new_cost;
                        q.push_back((nx, ny));
                    }
                }
            }
        }

        dist[m - 1][n - 1] < health
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3286](https://leetcode.cn/problems/find-a-safe-walk-through-a-grid/description/) · [LeetCode #3286](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/description/)。
