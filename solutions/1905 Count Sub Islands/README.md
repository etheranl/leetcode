# [1905. 统计子岛屿 (Count Sub Islands)](https://leetcode.cn/problems/count-sub-islands/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-sub-islands/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-sub-islands/description/) | 源码：[JavaScript](./1905%20Count%20Sub%20Islands.js) · [Go](./1905%20Count%20Sub%20Islands.go) · [Rust](./1905%20Count%20Sub%20Islands.rs)

## 题目描述

<p>给你两个 <code>m x n</code> 的二进制矩阵 <code>grid1</code> 和 <code>grid2</code> ，它们只包含 <code>0</code> （表示水域）和 <code>1</code> （表示陆地）。一个 <strong>岛屿</strong> 是由 <strong>四个方向</strong> （水平或者竖直）上相邻的 <code>1</code> 组成的区域。任何矩阵以外的区域都视为水域。</p>

<p>如果 <code>grid2</code> 的一个岛屿，被 <code>grid1</code> 的一个岛屿 <strong>完全</strong> 包含，也就是说 <code>grid2</code> 中该岛屿的每一个格子都被 <code>grid1</code> 中同一个岛屿完全包含，那么我们称 <code>grid2</code> 中的这个岛屿为 <strong>子岛屿</strong> 。</p>

<p>请你返回 <code>grid2</code> 中 <strong>子岛屿</strong> 的 <strong>数目</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/test1.png" style="width: 493px; height: 205px;">
<pre><b>输入：</b>grid1 = [[1,1,1,0,0],[0,1,1,1,1],[0,0,0,0,0],[1,0,0,0,0],[1,1,0,1,1]], grid2 = [[1,1,1,0,0],[0,0,1,1,1],[0,1,0,0,0],[1,0,1,1,0],[0,1,0,1,0]]
<b>输出：</b>3
<strong>解释：</strong>如上图所示，左边为 grid1 ，右边为 grid2 。
grid2 中标红的 1 区域是子岛屿，总共有 3 个子岛屿。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/testcasex2.png" style="width: 491px; height: 201px;">
<pre><b>输入：</b>grid1 = [[1,0,1,0,1],[1,1,1,1,1],[0,0,0,0,0],[1,1,1,1,1],[1,0,1,0,1]], grid2 = [[0,0,0,0,0],[1,1,1,1,1],[0,1,0,1,0],[0,1,0,1,0],[1,0,0,0,1]]
<b>输出：</b>2 
<strong>解释：</strong>如上图所示，左边为 grid1 ，右边为 grid2 。
grid2 中标红的 1 区域是子岛屿，总共有 2 个子岛屿。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid1.length == grid2.length</code></li>
	<li><code>n == grid1[i].length == grid2[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>grid1[i][j]</code> 和 <code>grid2[i][j]</code> 都要么是 <code>0</code> 要么是 <code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 对 $\textit{grid2}$ 的每一座岛，需判断其全部陆地是否也落在 $\textit{grid1}$ 的陆地上。若对每个格子单独比对而不连通，无法以岛为单位计数。
>
> 一次 DFS（或 BFS）即可遍历一座岛，并在遍历中把 $\textit{grid2}$ 置零以免重复访问；同时用 $\textit{grid1}$ 对应格是否为陆地把该岛标记为合法或非法。
>
> 对整张图扫描，每遇到 $\textit{grid2}$ 中仍为 $1$ 的格子便启动一次搜索，返回值累加即为子岛屿个数。时间与格数成线性。

我们可以遍历矩阵 $\textit{grid2}$ 中的每一个格子 $(i, j)$，如果该格子为 $1$，则从该格子开始进行深度优先搜索，将与该格子相连的所有格子的值都置为 $0$，并记录与该格子相连的所有格子中， $\textit{grid1}$ 中对应格子的值是否为 $1$，如果为 $1$，则说明该格子在 $\textit{grid1}$ 中也是一个岛屿，否则不是。最后统计 $\textit{grid2}$ 中子岛屿的数量即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{grid1}$ 和 $\textit{grid2}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Each island of $\textit{grid2}$ is a sub-island only if every land cell also lies on land in $\textit{grid1}$. Checking cells in isolation cannot group them by island.
>
> One DFS (or BFS) walks a component, zeros $\textit{grid2}$ to mark it visited, and ANDs the corresponding $\textit{grid1}$ cells to decide whether the island is valid.
>
> A linear scan starts a search at every remaining $1$ in $\textit{grid2}$ and sums the return values.

We can traverse each cell $(i, j)$ in the matrix $\textit{grid2}$. If the value of the cell is $1$, we start a depth-first search from this cell, set the value of all cells connected to this cell to $0$, and record whether the corresponding cell in $\textit{grid1}$ is also $1$ for all cells connected to this cell. If it is $1$, it means that this cell is also an island in $\textit{grid1}$, otherwise it is not. Finally, we count the number of sub-islands in $\textit{grid2}$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrices $\textit{grid1}$ and $\textit{grid2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid1 与 grid2"]) --> A["按行按列扫描 grid2 每个格子 (i, j)"]
    A --> B{"grid2[i][j] 等于 1?"}
    B -->|"否"| C{"全图扫描结束?"}
    B -->|"是"| D["启动 DFS 将连通岛屿置 0，检查每格在 grid1 中是否均为 1"]
    D --> E["若整座岛均落于 grid1 陆地则 ans 加 1"]
    E --> C
    C -->|"否"| A
    C -->|"是"| Z(["返回子岛屿数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1905 Count Sub Islands.js](./1905%20Count%20Sub%20Islands.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-sub-islands/description/
 */

/**
 * @param {number[][]} grid1
 * @param {number[][]} grid2
 * @return {number}
 */
function countSubIslands(grid1, grid2) {
    const [m, n] = [grid1.length, grid1[0].length];
    let ans = 0;
    const dirs = [-1, 0, 1, 0, -1];
    const dfs = (i, j) => {
        let ok = grid1[i][j];
        grid2[i][j] = 0;
        for (let k = 0; k < 4; ++k) {
            const [x, y] = [i + dirs[k], j + dirs[k + 1]];
            if (x >= 0 && x < m && y >= 0 && y < n && grid2[x][y]) {
                ok &= dfs(x, y);
            }
        }
        return ok;
    };
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; j++) {
            if (grid2[i][j]) {
                ans += dfs(i, j);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1905 Count Sub Islands.go](./1905%20Count%20Sub%20Islands.go)

```go
// @desc see:https://leetcode.com/problems/count-sub-islands/description/

func countSubIslands(grid1 [][]int, grid2 [][]int) (ans int) {
	m, n := len(grid1), len(grid1[0])
	dirs := [5]int{-1, 0, 1, 0, -1}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		ok := grid1[i][j]
		grid2[i][j] = 0
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid2[x][y] == 1 && dfs(x, y) == 0 {
				ok = 0
			}
		}
		return ok
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid2[i][j] == 1 {
				ans += dfs(i, j)
			}
		}
	}
	return
}
```

### Rust

> 源码：[1905 Count Sub Islands.rs](./1905%20Count%20Sub%20Islands.rs)

```rust
// @desc see:https://leetcode.com/problems/count-sub-islands/description/

use std::collections::VecDeque;

impl Solution {
    pub fn count_sub_islands(grid1: Vec<Vec<i32>>, grid2: Vec<Vec<i32>>) -> i32 {
        let mut grid2 = grid2;
        let rows = grid1.len();
        let columns = grid1.first().map_or(0, Vec::len);
        let mut result = 0;
        let mut queue = VecDeque::new();

        for y in 0..rows {
            for x in 0..columns {
                if let state @ 1 = &mut grid2[y][x] {
                    *state = 0;

                    let mut is_sub_island = grid1[y][x] != 0;
                    let mut y = y;
                    let mut x = x;

                    loop {
                        for next in [(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)] {
                            if let Some(state @ 1) = grid2.get_mut(next.0).and_then(|row| row.get_mut(next.1)) {
                                *state = 0;

                                is_sub_island &= grid1[next.0][next.1] != 0;

                                queue.push_back((next.0 as u16, next.1 as u16));
                            }
                        }

                        if let Some(next) = queue.pop_front() {
                            y = usize::from(next.0);
                            x = usize::from(next.1);
                        } else {
                            break;
                        }
                    }

                    result += i32::from(is_sub_island);
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1905](https://leetcode.cn/problems/count-sub-islands/description/) · [LeetCode #1905](https://leetcode.com/problems/count-sub-islands/description/)。
