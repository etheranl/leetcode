# [2658. 网格图中鱼的最大数目 (Maximum Number of Fish in a Grid)](https://leetcode.cn/problems/maximum-number-of-fish-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-fish-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/description/) | 源码：[JavaScript](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.js) · [Go](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.go) · [Rust](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始大小为 <code>m x n</code>&nbsp;的二维整数数组&nbsp;<code>grid</code>&nbsp;，其中下标在&nbsp;<code>(r, c)</code>&nbsp;处的整数表示：</p>

<ul>
	<li>如果&nbsp;<code>grid[r][c] = 0</code>&nbsp;，那么它是一块 <strong>陆地</strong>&nbsp;。</li>
	<li>如果&nbsp;<code>grid[r][c] &gt; 0</code>&nbsp;，那么它是一块&nbsp;<strong>水域</strong>&nbsp;，且包含&nbsp;<code>grid[r][c]</code>&nbsp;条鱼。</li>
</ul>

<p>一位渔夫可以从任意 <strong>水域</strong>&nbsp;格子&nbsp;<code>(r, c)</code>&nbsp;出发，然后执行以下操作任意次：</p>

<ul>
	<li>捕捞格子&nbsp;<code>(r, c)</code>&nbsp;处所有的鱼，或者</li>
	<li>移动到相邻的 <strong>水域</strong>&nbsp;格子。</li>
</ul>

<p>请你返回渔夫最优策略下，&nbsp;<strong>最多</strong>&nbsp;可以捕捞多少条鱼。如果没有水域格子，请你返回 <code>0</code>&nbsp;。</p>

<p>格子&nbsp;<code>(r, c)</code>&nbsp;<strong>相邻</strong>&nbsp;的格子为&nbsp;<code>(r, c + 1)</code>&nbsp;，<code>(r, c - 1)</code>&nbsp;，<code>(r + 1, c)</code> 和&nbsp;<code>(r - 1, c)</code>&nbsp;，前提是相邻格子在网格图内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example.png" style="width: 241px; height: 161px;"></p>

<pre><b>输入：</b>grid = [[0,2,1,0],[4,0,0,3],[1,0,0,4],[0,3,2,0]]
<b>输出：</b>7
<b>解释：</b>渔夫可以从格子 <code>(1,3)</code> 出发，捕捞 3 条鱼，然后移动到格子 <code>(2,3)</code>&nbsp;，捕捞 4 条鱼。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2.png"></p>

<pre><b>输入：</b>grid = [[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,1]]
<b>输出：</b>1
<b>解释：</b>渔夫可以从格子 (0,0) 或者 (3,3) ，捕捞 1 条鱼。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 一次出发只能在四连通水域内走遍并累加鱼数。网格至多 $10 \times 10$，枚举起点并对每个连通块 DFS/BFS 即可，陆地隔开不同块。
>
> 访问过的水域置 $0$ 以免重复，块内和的最大值即答案；没有水域则为 $0$。

根据题目描述，我们只需要找出每块连通的水域中鱼的数目，然后取最大值即可。因此，我们可以使用深度优先搜索的方法来解决本题。

我们定义一个函数 $\textit{dfs}(i, j)$，表示从网格图中的第 $i$ 行第 $j$ 列的格子出发，可以捕捞到的最大鱼数。函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

我们用一个变量 $\textit{cnt}$ 来记录当前格子中的鱼的数目，然后将当前格子中的鱼的数目置为 $0$，表示已经捕捞过了。然后我们遍历当前格子的上下左右四个方向，如果某个方向的格子 $(x, y)$ 在网格图内且是水域格子，那么我们就递归调用 $\textit{dfs}(x, y)$ 函数，将返回值加到 $\textit{cnt}$ 中。最后返回 $\textit{cnt}$ 即可。

在主函数中，我们遍历所有的格子 $(i, j)$，如果当前格子是水域格子，那么我们就调用 $\textit{dfs}(i, j)$ 函数，取返回值的最大值作为答案返回即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格图的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> One trip may traverse a 4-connected water component and sum its fish. The grid is at most $10 \times 10$, so we start DFS/BFS from every water cell; land separates components.
>
> Visited water is zeroed to avoid reuse; the largest component sum is the answer, or $0$ if none exists.

According to the problem description, we only need to find the number of fish in each connected water area and then take the maximum value. Therefore, we can use the depth-first search method to solve this problem.

We define a function $\textit{dfs}(i, j)$, which indicates the maximum number of fish that can be caught starting from the cell in the $i$-th row and the $j$-th column. The execution logic of the function $\textit{dfs}(i, j)$ is as follows:

We use a variable $\textit{cnt}$ to record the number of fish in the current cell, and then set the number of fish in the current cell to $0$, indicating that it has been fished. Then we traverse the four directions of the current cell, if the cell $(x, y)$ in a certain direction is in the grid and is a water cell, then we recursively call the $\textit{dfs}(x, y)$ function and add the return value to $\textit{cnt}$. Finally, return $\textit{cnt}$.

In the main function, we traverse all the cells $(i, j)$. If the current cell is a water cell, we call the $\textit{dfs}(i, j)$ function, take the maximum value of the return value as the answer, and return it.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid graph respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["初始化最大鱼数 ans = 0 并枚举每个格子 (i, j)"]
    A --> B{"grid[i][j] 大于 0 (有鱼水域)?"}
    B -->|"否"| E{"遍历完所有格子?"}
    B -->|"是"| C["启动 DFS 累加四连通水域鱼数并原地置 0"]
    C --> D["更新最大值 ans = max(ans, cnt)"]
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回最大鱼数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2658 Maximum Number of Fish in a Grid.js](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function findMaxFish(grid) {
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
        let cnt = grid[i][j];
        grid[i][j] = 0;
        for(let k = 0; k < 4; ++k){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] > 0) {
                cnt += dfs(x, y);
            }
        }
        return cnt;
    };
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] > 0) {
                ans = Math.max(ans, dfs(i, j));
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2658 Maximum Number of Fish in a Grid.go](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/description/

func findMaxFish(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	dirs := [5]int{-1, 0, 1, 0, -1}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		cnt := grid[i][j]
		grid[i][j] = 0
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] > 0 {
				cnt += dfs(x, y)
			}
		}
		return cnt
	}
	for i := range grid {
		for j := range grid[i] {
			if grid[i][j] > 0 {
				ans = max(ans, dfs(i, j))
			}
		}
	}
	return
}
```

### Rust

> 源码：[2658 Maximum Number of Fish in a Grid.rs](./2658%20Maximum%20Number%20of%20Fish%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn find_max_fish(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut result = 0_u32;
        let mut queue = VecDeque::new();

        for row in 0..rows {
            for column in 0..columns {
                let state = &mut grid[row][column];

                if *state != 0 {
                    let mut count = mem::take(state).cast_unsigned();
                    let mut row = row;
                    let mut column = column;

                    loop {
                        for (next_row, next_column) in [
                            (row.wrapping_sub(1), column),
                            (row, column.wrapping_sub(1)),
                            (row, column + 1),
                            (row + 1, column),
                        ] {
                            if let Some(next_state) = grid.get_mut(next_row).and_then(|row| row.get_mut(next_column))
                                && *next_state != 0
                            {
                                count += mem::take(next_state).cast_unsigned();

                                queue.push_back(((next_row as u8) << 4) | next_column as u8);
                            }
                        }

                        if let Some(next) = queue.pop_front() {
                            row = usize::from(next >> 4);
                            column = usize::from(next & 0b_1111);
                        } else {
                            break;
                        }
                    }

                    result = result.max(count);
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2658](https://leetcode.cn/problems/maximum-number-of-fish-in-a-grid/description/) · [LeetCode #2658](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/description/)。
