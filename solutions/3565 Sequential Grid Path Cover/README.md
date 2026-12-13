# [3565. 顺序网格路径覆盖 (Sequential Grid Path Cover) 🔒](https://leetcode.cn/problems/sequential-grid-path-cover/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/sequential-grid-path-cover/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sequential-grid-path-cover/description/) | 源码：[JavaScript](./3565%20Sequential%20Grid%20Path%20Cover.js) · [Go](./3565%20Sequential%20Grid%20Path%20Cover.go) · [Rust](./3565%20Sequential%20Grid%20Path%20Cover.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code>&nbsp;大小的 2 维数组&nbsp;<code>grid</code>，和一个整数&nbsp;<code>k</code>。<code>grid</code> 中有 <code>k</code> 个单元格包含从 1 到 <code>k</code> 的值，每个值恰好出现一次，其余单元格的值为 0。</p>

<p>你可以从任何单元格开始，并且从一个单元格移动到相邻的单元格（上，下，左，右）。你必须找到一条&nbsp;<code>grid</code>&nbsp;中的路径，满足：</p>

<ul>
	<li>访问&nbsp;<code>grid</code>&nbsp;中的每个单元格&nbsp;<strong>恰好一次</strong>。</li>
	<li><strong>按顺序</strong>&nbsp;访问值为 1 到&nbsp;<code>k</code>&nbsp;的单元格。</li>
</ul>

<p>返回一个大小为&nbsp;<code>(m * n)</code>&nbsp;的二维数组&nbsp;<code>result</code>，其中&nbsp;<code>result[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示路径中访问的第&nbsp;<code>i</code>&nbsp;个单元格。如果存在多条这样的路径，你可以返回 <strong>任何</strong>&nbsp;一条。</p>

<p>如果不存在这样的路径，返回一个&nbsp;<strong>空</strong>&nbsp;数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[0,0,0],[0,1,2]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>[[0,0],[1,0],[1,1],[1,2],[0,2],[0,1]]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/ezgifcom-animated-gif-maker1.gif" style="width: 200px; height: 160px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,0,4],[3,0,2]], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>

<p><strong>解释：</strong></p>

<p>没有满足条件的路径。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 5</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 5</code></li>
	<li><code>1 &lt;= k &lt;= m * n</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= k</code></li>
	<li><code>grid</code>&nbsp;包含 1 到 <code>k</code>&nbsp;的所有整数&nbsp;<strong>恰好</strong>&nbsp;一次。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + DFS

> **思考**
>
> 网格至多 $6 \times 6$，需找一条访问全部格子且按 $1,2,\ldots$ 顺序经过特殊值的路径。状态可用位掩码表示已访问集合。
>
> 从值为 $0$ 或 $1$ 的格子出发 DFS，下一步必须未访问且值为 $0$ 或当前期望 $v$；走到特殊值则 $v$ 加一。回溯并尝试每个合法起点。

我们注意到，矩阵的大小不超过 $6 \times 6$，因此可以使用状态压缩来表示已经访问过的格子。我们可以使用一个整数 $st$ 来表示已经访问过的格子，其中第 $i$ 位为 1 表示格子 $i$ 已经被访问过，0 表示未被访问过。

接下来，我们遍历每一个格子作为起点，如果该格子是 0 或 1，则从该格子开始进行深度优先搜索（DFS）。在 DFS 中，我们将当前格子加入路径中，并将其标记为已访问。然后，我们检查当前格子的值，如果等于 $v$，则将 $v$ 加 1。接着，我们尝试向四个方向移动到相邻的格子，如果相邻格子未被访问且其值为 0 或 $v$，则继续进行 DFS。

如果 DFS 成功找到了一条完整的路径，则返回该路径。如果无法找到完整路径，则回溯，撤销当前格子的访问标记，并尝试其他方向。

时间复杂度 $O(m^2n^2)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: State Compression + DFS

> **Thinking**
>
> The grid is at most $6 \times 6$ and we need a Hamiltonian path that visits the special values in order $1,2,\ldots$. A bit mask can store the visited set.
>
> DFS from every cell that is $0$ or $1$. A neighbor is legal if it is unvisited and equal to $0$ or the expected $v$; hitting $v$ increments $v$. Backtrack and try every start.

Note that the matrix size does not exceed $6 \times 6$, so we can use state compression to represent the visited cells. We can use an integer $st$ to represent the visited cells, where the $i$-th bit being 1 means cell $i$ has been visited, and 0 means it has not been visited.

Next, we iterate through each cell as a starting point. If the cell is 0 or 1, we start a depth-first search (DFS) from that cell. In the DFS, we add the current cell to the path and mark it as visited. Then, we check the value of the current cell. If it equals $v$, we increment $v$ by 1. Next, we try to move in four directions to adjacent cells. If the adjacent cell has not been visited and its value is 0 or $v$, we continue the DFS.

If the DFS successfully finds a complete path, we return that path. If a complete path cannot be found, we backtrack, undo the visit mark for the current cell, and try other directions.

The time complexity is $O(m^2n^2)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与目标上限 k"]) --> A["遍历网格找 0 或 1 格作为合法起点"]
    A --> B["以位掩码 st 记录已访格并 DFS 回溯"]
    B --> C{"路径长等于 m × n?"}
    C -->|"是"| Z(["返回完整覆盖路径"])
    C -->|"否"| D["向未访问且值为 0 或期望值 v 的邻居前进"]
    D --> E["若命中特殊值 v 则推进 v + 1"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3565 Sequential Grid Path Cover.js](./3565%20Sequential%20Grid%20Path%20Cover.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sequential-grid-path-cover/description/
 */

function findPath(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const path = [];
    let st = 0;
    function f(i, j) {
        return i * n + j;
    }
    function dfs(i, j, v) {
        path.push([
            i,
            j
        ]);
        if (path.length === m * n) {
            return true;
        }
        st |= 1 << f(i, j);
        if (grid[i][j] === v) {
            v += 1;
        }
        for(let d = 0; d < 4; d++){
            const x = i + dirs[d];
            const y = j + dirs[d + 1];
            const pos = f(x, y);
            if (x >= 0 && x < m && y >= 0 && y < n && (st & 1 << pos) === 0 && (grid[x][y] === 0 || grid[x][y] === v)) {
                if (dfs(x, y, v)) {
                    return true;
                }
            }
        }
        path.pop();
        st ^= 1 << f(i, j);
        return false;
    }
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if (grid[i][j] === 0 || grid[i][j] === 1) {
                st = 0;
                path.length = 0;
                if (dfs(i, j, 1)) {
                    return path;
                }
            }
        }
    }
    return [];
}
```

### Go

> 源码：[3565 Sequential Grid Path Cover.go](./3565%20Sequential%20Grid%20Path%20Cover.go)

```go
// @desc see:https://leetcode.com/problems/sequential-grid-path-cover/description/

func findPath(grid [][]int, k int) [][]int {
	_ = k
	m := len(grid)
	n := len(grid[0])
	var st uint64
	path := [][]int{}
	dirs := []int{-1, 0, 1, 0, -1}

	f := func(i, j int) int { return i*n + j }

	var dfs func(int, int, int) bool
	dfs = func(i, j, v int) bool {
		path = append(path, []int{i, j})
		if len(path) == m*n {
			return true
		}
		idx := f(i, j)
		st |= 1 << idx
		if grid[i][j] == v {
			v++
		}
		for t := 0; t < 4; t++ {
			a, b := dirs[t], dirs[t+1]
			x, y := i+a, j+b
			if 0 <= x && x < m && 0 <= y && y < n {
				idx2 := f(x, y)
				if (st>>idx2)&1 == 0 && (grid[x][y] == 0 || grid[x][y] == v) {
					if dfs(x, y, v) {
						return true
					}
				}
			}
		}
		path = path[:len(path)-1]
		st ^= 1 << idx
		return false
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 0 || grid[i][j] == 1 {
				if dfs(i, j, 1) {
					return path
				}
				path = path[:0]
				st = 0
			}
		}
	}
	return [][]int{}
}
```

### Rust

> 源码：[3565 Sequential Grid Path Cover.rs](./3565%20Sequential%20Grid%20Path%20Cover.rs)

```rust
// @desc see:https://leetcode.com/problems/sequential-grid-path-cover/description/

impl Solution {
    pub fn find_path(grid: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let _ = k;
        let m = grid.len();
        let n = grid[0].len();
        let dirs = [-1isize, 0, 1, 0, -1];

        fn dfs(
            i: usize,
            j: usize,
            v: i32,
            grid: &[Vec<i32>],
            dirs: &[isize; 5],
            st: &mut u64,
            path: &mut Vec<Vec<i32>>,
        ) -> bool {
            let m = grid.len();
            let n = grid[0].len();
            path.push(vec![i as i32, j as i32]);
            if path.len() == m * n {
                return true;
            }
            let idx = i * n + j;
            *st |= 1u64 << idx;
            let nv = if grid[i][j] == v { v + 1 } else { v };
            for t in 0..4 {
                let nx = i as isize + dirs[t];
                let ny = j as isize + dirs[t + 1];
                if nx >= 0 && nx < m as isize && ny >= 0 && ny < n as isize {
                    let (nx, ny) = (nx as usize, ny as usize);
                    let idx2 = nx * n + ny;
                    if ((*st >> idx2) & 1) == 0 && (grid[nx][ny] == 0 || grid[nx][ny] == nv) {
                        if dfs(nx, ny, nv, grid, dirs, st, path) {
                            return true;
                        }
                    }
                }
            }
            path.pop();
            *st ^= 1u64 << idx;
            false
        }

        let mut path = Vec::new();
        let mut st = 0u64;
        for i in 0..m {
            for j in 0..n {
                if grid[i][j] == 0 || grid[i][j] == 1 {
                    if dfs(i, j, 1, &grid, &dirs, &mut st, &mut path) {
                        return path;
                    }
                    path.clear();
                    st = 0;
                }
            }
        }

        Vec::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3565](https://leetcode.cn/problems/sequential-grid-path-cover/description/) · [LeetCode #3565](https://leetcode.com/problems/sequential-grid-path-cover/description/)。
