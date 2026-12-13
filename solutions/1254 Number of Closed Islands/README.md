# [1254. 统计封闭岛屿的数目 (Number of Closed Islands)](https://leetcode.cn/problems/number-of-closed-islands/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-closed-islands/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-closed-islands/description/) | 源码：[JavaScript](./1254%20Number%20of%20Closed%20Islands.js) · [Go](./1254%20Number%20of%20Closed%20Islands.go) · [Rust](./1254%20Number%20of%20Closed%20Islands.rs)

## 题目描述

<p>给定一个由 <code>0</code>（陆地）和 <code>1</code>（水域）组成的二维网格 <code>grid</code>。一个岛屿是由 <code><font face="monospace">0</font></code> 组成的、在上下左右四个方向上连通的极大区域，而一个封闭岛屿是指一个被 <code>1</code> 从四周（左、上、右、下）<strong>完全&nbsp;</strong>包围的岛屿。</p>

<p>返回封闭岛屿的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/sample_3_1610.png" style="width: 250px; height: 157px;" /></p>

<p><strong>输入：</strong> <span class="example-io">grid = [[1,1,1,1,1,1,1,0],[1,0,0,0,0,1,1,0],[1,0,1,0,1,1,1,0],[1,0,0,0,0,1,0,1],[1,1,1,1,1,1,1,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>网格中包含四个由 0 组成的岛屿。</li>
	<li>横跨第 1 行至第 3 行、第 1 列至第 4 列的岛屿被 1 完全包围。它还包围了位于第 2 行、第 2 列的水域单元格。因此，它是一个封闭岛屿。</li>
	<li>位于第 3 行、第 6 列的单个 0 在上下左右四个方向上都被 1 包围，因此它也是一个封闭岛屿。</li>
	<li>剩余的两个岛屿都位于第 7 列，该列处于网格边界上，因此它们都不是封闭岛屿。</li>
	<li>共有两个封闭岛屿，在图中以灰色表示，因此答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/sample_4_1610.png" style="width: 200px; height: 123px;" /></p>

<p><strong>输入：</strong> <span class="example-io">grid = [[0,0,1,0,0],[0,1,0,1,0],[0,1,1,1,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>网格中包含三个由 0 组成的岛屿。</li>
	<li>位于第 1 行、第 2 列的单个 0，其上方、下方、左侧和右侧都是 1，因此它是一个封闭岛屿，在图中以灰色表示。</li>
	<li>由第 0 列的第 0 行至第 2 行，以及第 0 行、第 1 列组成的岛屿位于网格边界上，因此不是封闭岛屿。</li>
	<li>由第 4 列的第 0 行至第 2 行，以及第 0 行、第 3 列组成的岛屿同样位于网格边界上，因此不是封闭岛屿。</li>
	<li>共有一个封闭岛屿，因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,1,1,1,0,1],[1,0,1,0,1,0,1],[1,0,1,1,1,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>网格中包含两个由 0 组成的岛屿，其中一个位于另一个的内部。</li>
	<li>外层岛屿是由第 1 行至第 5 行、第 1 列至第 5 列的 0 组成的环形区域。它被外围一圈 1 包围，因此是一个封闭岛屿。</li>
	<li>内层岛屿是位于第 3 行、第 3 列的单个 0。它被内层一圈 1 包围，因此也是一个封闭岛屿。</li>
	<li>两个岛屿都是封闭岛屿，因此答案为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length, grid[0].length &lt;= 100</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 封闭岛是不碰边界的陆地连通块。 $m,n \le 100$，洪水填充即可。从每块未访陆地 DFS，途中把格子改成水以免重复；若整块都在内部则计数加一。
>
> 返回值用与运算汇合「当前格不在边界」与所有邻居的结果。现场修改兼作访问标记。

遍历矩阵，对于每个陆地，我们进行深度优先搜索，找到与其相连的所有陆地，然后判断是否存在边界上的陆地，如果存在，则不是封闭岛屿，否则是封闭岛屿，答案加一。

最后返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A closed island is a land component that never touches the border. $m,n \le 100$ allows flood fill. From each unseen land cell we DFS, painting water to avoid revisits, and count the component if every cell is interior.
>
> The return value ANDs “this cell is not on the border” with all neighbors. In-place writes serve as the visited mark.

We traverse the matrix, and for each piece of land, we perform a depth-first search to find all the land connected to it. Then we check if there is any land on the boundary. If there is, it is not a closed island; otherwise, it is a closed island, and we increment the answer by one.

Finally, we return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入海陆网格 grid"]) --> A["逐格扫描寻找未访问陆地 (值为 0)"]
    A --> B["启动 DFS 并将沿途陆地置 1 防重访"]
    B --> C["检查当前格及四邻递归是否全在边界内部"]
    C --> D{"整块连通陆地均未触及边界?"}
    D -->|"是"| E["封闭岛屿计数 ans 加 1"]
    D -->|"否"| A
    E --> Z(["遍历全图后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1254 Number of Closed Islands.js](./1254%20Number%20of%20Closed%20Islands.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-closed-islands/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function closedIsland(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        let res = i > 0 && j > 0 && i < m - 1 && j < n - 1 ? 1 : 0;
        grid[i][j] = 1;
        for(let k = 0; k < 4; ++k){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && y >= 0 && x < m && y < n && grid[x][y] === 0) {
                res &= dfs(x, y);
            }
        }
        return res;
    };
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; j++){
            if (grid[i][j] === 0) {
                ans += dfs(i, j);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1254 Number of Closed Islands.go](./1254%20Number%20of%20Closed%20Islands.go)

```go
// @desc see:https://leetcode.com/problems/number-of-closed-islands/description/

func closedIsland(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	dirs := [5]int{-1, 0, 1, 0, -1}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		res := 1
		if i == 0 || i == m-1 || j == 0 || j == n-1 {
			res = 0
		}
		grid[i][j] = 1
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 0 {
				res &= dfs(x, y)
			}
		}
		return res
	}
	for i, row := range grid {
		for j, v := range row {
			if v == 0 {
				ans += dfs(i, j)
			}
		}
	}
	return
}
```

### Rust

> 源码：[1254 Number of Closed Islands.rs](./1254%20Number%20of%20Closed%20Islands.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-closed-islands/description/

use std::collections::VecDeque;

impl Solution {
    pub fn closed_island(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut queue = VecDeque::new();
        let mut result = 0;

        for y in 0..rows {
            for x in 0..columns {
                if let state @ 0 = &mut grid[y][x] {
                    *state = 1;

                    let mut node = (y, x);
                    let mut on_border = false;

                    loop {
                        for next in [
                            (node.0.wrapping_sub(1), node.1),
                            (node.0, node.1.wrapping_sub(1)),
                            (node.0, node.1 + 1),
                            (node.0 + 1, node.1),
                        ] {
                            if let Some(next_state) = grid.get_mut(next.0).and_then(|row| row.get_mut(next.1)) {
                                if *next_state == 0 {
                                    *next_state = 1;

                                    queue.push_back(next);
                                }
                            } else {
                                on_border = true;
                            }
                        }

                        if let Some(next) = queue.pop_front() {
                            node = next;
                        } else {
                            break;
                        }
                    }

                    if !on_border {
                        result += 1;
                    }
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
- 题目来源：[力扣中文 #1254](https://leetcode.cn/problems/number-of-closed-islands/description/) · [LeetCode #1254](https://leetcode.com/problems/number-of-closed-islands/description/)。
