# [980. 不同路径 III (Unique Paths III)](https://leetcode.cn/problems/unique-paths-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`哈密顿通路`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-paths-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-paths-iii/description/) | 源码：[JavaScript](./980%20Unique%20Paths%20III.js) · [Go](./980%20Unique%20Paths%20III.go) · [Rust](./980%20Unique%20Paths%20III.rs)

## 题目描述

<p>在二维网格 <code>grid</code> 上，有 4 种类型的方格：</p>

<ul>
	<li><code>1</code> 表示起始方格。且只有一个起始方格。</li>
	<li><code>2</code> 表示结束方格，且只有一个结束方格。</li>
	<li><code>0</code> 表示我们可以走过的空方格。</li>
	<li><code>-1</code> 表示我们无法跨越的障碍。</li>
</ul>

<p>返回在四个方向（上、下、左、右）上行走时，从起始方格到结束方格的不同路径的数目<strong>。</strong></p>

<p><strong>每一个无障碍方格都要通过一次，但是一条路径中不能重复通过同一个方格</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>[[1,0,0,0],[0,0,0,0],[0,0,2,-1]]
<strong>输出：</strong>2
<strong>解释：</strong>我们有以下两条路径：
1. (0,0),(0,1),(0,2),(0,3),(1,3),(1,2),(1,1),(1,0),(2,0),(2,1),(2,2)
2. (0,0),(1,0),(2,0),(2,1),(1,1),(0,1),(0,2),(0,3),(1,3),(1,2),(2,2)</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>[[1,0,0,0],[0,0,0,0],[0,0,0,2]]
<strong>输出：</strong>4
<strong>解释：</strong>我们有以下四条路径： 
1. (0,0),(0,1),(0,2),(0,3),(1,3),(1,2),(1,1),(1,0),(2,0),(2,1),(2,2),(2,3)
2. (0,0),(0,1),(1,1),(1,0),(2,0),(2,1),(2,2),(1,2),(0,2),(0,3),(1,3),(2,3)
3. (0,0),(1,0),(2,0),(2,1),(2,2),(1,2),(1,1),(0,1),(0,2),(0,3),(1,3),(2,3)
4. (0,0),(1,0),(2,0),(2,1),(1,1),(0,1),(0,2),(0,3),(1,3),(1,2),(2,2),(2,3)</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>[[0,1],[2,0]]
<strong>输出：</strong>0
<strong>解释：</strong>
没有一条路能完全穿过每一个空的方格一次。
请注意，起始和结束方格可以位于网格中的任意位置。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length * grid[0].length &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 从起点走到终点且途经每一个无障碍格恰好一次。格子至多 $20$，可回溯。先统计空格并定位起点，DFS 四向扩展，用访问集合避免重复；落到终点时仅当步数等于空格数加一才计一条路径。

我们可以先遍历整个网格，找出起点 $(x, y)$，并且统计空白格的数量 $\textit{cnt}$。

接下来，我们可以从起点开始搜索，得到所有的路径数。我们设计一个函数 $\textit{dfs}(i, j, k)$ 表示从 $(i, j)$ 出发，且当前已经走过的单元格数量为 $k$ 的路径数。

在函数中，我们首先判断当前单元格是否为终点，如果是，则判断 $k$ 是否等于 $\textit{cnt} + 1$，如果是，则说明当前路径是一条有效路径，返回 $1$，否则返回 $0$。

如果当前单元格不是终点，则我们枚举当前单元格的上下左右四个邻接单元格，如果邻接单元格未被访问过，则我们将该邻接单元格标记为已访问，然后继续搜索从该邻接单元格出发的路径数，搜索完成后，我们再将该邻接单元格标记为未访问。在搜索完成后，我们返回所有邻接单元格的路径数之和。

最后，我们返回从起点出发的路径数即可，即 $\textit{dfs}(x, y, 1)$。

时间复杂度 $O(3^{mn})$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Backtracking

> **Thinking**
>
> Walk from start to end visiting every empty cell exactly once. At most $20$ cells, so backtracking fits. Count empties and find the start, then DFS in four directions with a visited set. A path that lands on the end counts only when the step count equals the number of empties plus one.

We can first traverse the entire grid, find the starting point $(x, y)$, and count the number of blank spaces $\textit{cnt}$.

Next, we can start searching from the starting point to get all the path numbers. We design a function $\textit{dfs}(i, j, k)$ to indicate that the path number is $k$ and the starting point is $(i, j)$.

In the function, we first determine whether the current cell is the end point. If it is, we determine whether $k$ is equal to $\textit{cnt} + 1$. If it is, the current path is a valid path, and $1$ is returned, otherwise $0$ is returned.

If the current cell is not the end point, we enumerate the four adjacent cells of the current cell. If the adjacent cell has not been visited, we mark the adjacent cell as visited, and then continue to search the path number from the adjacent cell. After the search is completed, we mark the adjacent cell as unvisited. After the search is completed, we return the sum of the path numbers of all adjacent cells.

Finally, we return the path number from the starting point, that is, $\textit{dfs}(x, y, 1)$.

The time complexity is $O(3^{mn})$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["扫描网格定位起点 (x, y) 并统计空格数 cnt"]
    A --> B["从起点启动回溯 dfs(i, j, k)"]
    B --> C{"到达终点格 2?"}
    C -->|"是"| D(["若已走步数 k == cnt+1 计 1 条路径"])
    C -->|"否"| E["标记当前格已访问, 枚举四方向合法相邻格"]
    E --> F["递归搜索 dfs(ni, nj, k+1) 并累加路径数"]
    F --> G["回溯恢复当前格访问标记"]
    G --> Z(["返回总路径数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[980 Unique Paths III.js](./980%20Unique%20Paths%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-paths-iii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var uniquePathsIII = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    let [x, y] = [0, 0];
    let cnt = 0;
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            if (grid[i][j] === 0) {
                ++cnt;
            } else if (grid[i][j] === 1) {
                [x, y] = [i, j];
            }
        }
    }
    const vis = Array.from({ length: m }, () => Array(n).fill(false));
    vis[x][y] = true;
    const dirs = [-1, 0, 1, 0, -1];
    const dfs = function (i, j, k) {
        if (grid[i][j] === 2) {
            return k === cnt + 1 ? 1 : 0;
        }
        let ans = 0;
        for (let d = 0; d < 4; ++d) {
            const x = i + dirs[d];
            const y = j + dirs[d + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && grid[x][y] !== -1) {
                vis[x][y] = true;
                ans += dfs(x, y, k + 1);
                vis[x][y] = false;
            }
        }
        return ans;
    };
    return dfs(x, y, 0);
};
```

### Go

> 源码：[980 Unique Paths III.go](./980%20Unique%20Paths%20III.go)

```go
// @desc see:https://leetcode.com/problems/unique-paths-iii/description/

func uniquePathsIII(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	cnt := 0
	vis := make([][]bool, m)
	x, y := 0, 0
	for i, row := range grid {
		vis[i] = make([]bool, n)
		for j, v := range row {
			if v == 0 {
				cnt++
			} else if v == 1 {
				x, y = i, j
			}
		}
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if grid[i][j] == 2 {
			if k == cnt+1 {
				return 1
			}
			return 0
		}
		ans := 0
		for h := 0; h < 4; h++ {
			x, y := i+dirs[h], j+dirs[h+1]
			if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && grid[x][y] != -1 {
				vis[x][y] = true
				ans += dfs(x, y, k+1)
				vis[x][y] = false
			}
		}
		return ans
	}
	vis[x][y] = true
	return dfs(x, y, 0)
}
```

### Rust

> 源码：[980 Unique Paths III.rs](./980%20Unique%20Paths%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-paths-iii/description/

use std::num::NonZeroU8;

impl Solution {
    fn helper(state: u32, rows: u8, columns: NonZeroU8, start: u8, end: u8, result: &mut i32) {
        if start == end {
            if state == (1 << (columns.get() * rows)) - 1 {
                *result += 1;
            }
        } else {
            let y = start / columns;
            let x = start % columns;

            for (valid, next) in [
                (y != 0, start.wrapping_sub(columns.get())),
                (x != 0, start.wrapping_sub(1)),
                (x != columns.get() - 1, start + 1),
                (y != rows - 1, start + columns.get()),
            ] {
                if valid {
                    let probe = 1 << next;

                    if state & probe == 0 {
                        Self::helper(state | probe, rows, columns, next, end, result);
                    }
                }
            }
        }
    }

    pub fn unique_paths_iii(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len() as _;
        let columns = NonZeroU8::new(grid.first().map_or(0, Vec::len) as u8).unwrap();
        let mut state = 0;
        let mut start = 0;
        let mut end = 0;
        let mut i = 0_u8;

        for row in &grid {
            for &value in row {
                match value {
                    -1 => state |= 1 << i,
                    0 => {}
                    1 => {
                        state |= 1 << i;
                        start = i;
                    }
                    _ => end = i,
                }

                i += 1;
            }
        }

        let mut result = 0;

        Self::helper(state, rows, columns, start, end, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #980](https://leetcode.cn/problems/unique-paths-iii/description/) · [LeetCode #980](https://leetcode.com/problems/unique-paths-iii/description/)。
