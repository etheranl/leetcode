# [1568. 使陆地分离的最少天数 (Minimum Number of Days to Disconnect Island)](https://leetcode.cn/problems/minimum-number-of-days-to-disconnect-island/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`、`割点`、`强连通分量`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-days-to-disconnect-island/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/description/) | 源码：[JavaScript](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.js) · [Go](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.go) · [Rust](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> ，由若干 <code>0</code> 和 <code>1</code> 组成的二维网格 <code>grid</code> ，其中 <code>1</code> 表示陆地， <code>0</code> 表示水。<strong>岛屿</strong> 由水平方向或竖直方向上相邻的 <code>1</code> （陆地）连接形成。</p>

<p>如果 <strong>恰好只有一座岛屿 </strong>，则认为陆地是 <strong>连通的</strong> ；否则，陆地就是 <strong>分离的</strong> 。</p>

<p>一天内，可以将 <strong>任何单个</strong> 陆地单元（<code>1</code>）更改为水单元（<code>0</code>）。</p>

<p>返回使陆地分离的最少天数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/land1.jpg" style="width: 500px; height: 169px;" />
<pre>
<strong>输入：</strong>grid = [[0,1,1,0],[0,1,1,0],[0,0,0,0]]
<strong>输出：</strong>2
<strong>解释：</strong>至少需要 2 天才能得到分离的陆地。
将陆地 grid[1][1] 和 grid[0][2] 更改为水，得到两个分离的岛屿。</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/land2.jpg" style="width: 404px; height: 85px;" />
<pre>
<strong>输入：</strong>grid = [[1,1]]
<strong>输出：</strong>2
<strong>解释：</strong>如果网格中都是水，也认为是分离的 ([[1,1]] -&gt; [[0,0]])，0 岛屿。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 30</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每次可将一块陆地变成水，求使网格不再恰有一座岛的最少天数。网格很小，但答案有更强的结构：任意岛屿至多挖两块陆地就能拆开（例如挖掉一个角上相邻的两格）。
>
> 因此答案只可能是 $0$、 $1$ 或 $2$。先 DFS 计数，若不是恰好一座岛则返回 $0$。再依次把每一块陆地临时挖掉并重新计数，一旦不再是一座岛则返回 $1$。否则必须挖两块，返回 $2$。

观察发现，我们总是可以通过把角落相邻的两个陆地变成水，使得岛屿分离。因此，答案只可能是 0，1 或 2。

我们跑一遍 DFS，统计当前岛屿的数量，如果数量不等于 $1$，也就是说不满足恰好只有一座岛屿，那么答案就是 0。

否则，我们遍历每一块陆地，把它变成水，然后再跑一遍 DFS，看看岛屿的数量是否不等于 1，如果不等于 1，说明这块陆地变成水后，岛屿分离了，答案就是 1。

遍历结束，说明必须要把两块陆地变成水，才能使得岛屿分离，因此答案就是 2。

时间复杂度 $O(m^2n^2)$。其中 $m$ 和 $n$ 分别是 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each day one land cell may turn to water; we want the grid to stop containing exactly one island. The grid is small, and a stronger fact holds: any island can be split by removing at most two cells (for example two adjacent corner lands).
>
> Hence the answer is $0$, $1$, or $2$. A DFS count that is not exactly one returns $0$. Temporarily deleting each land cell and recounting returns $1$ as soon as the island splits. Otherwise two deletions are required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入海陆网格 grid"]) --> A["DFS 统计当前连通岛屿数量 cnt"]
    A --> B{"cnt ≠ 1?"}
    B -->|"是"| C(["已分离或无岛，返回 0"])
    B -->|"否"| D["枚举每块陆地临时改为水，重跑 DFS 计岛屿数"]
    D --> E{"去掉该块后岛屿数 ≠ 1?"}
    E -->|"是"| F(["只需 1 天即可分离，返回 1"])
    E -->|"否"| D
    D -->|"全部陆地试完均仍为 1 座岛"| Z(["最多拆角上两格，返回 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1568 Minimum Number of Days to Disconnect Island.js](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minDays = function (grid) {
    const dirs = [-1, 0, 1, 0, -1];
    const [m, n] = [grid.length, grid[0].length];

    const dfs = (i, j, visited) => {
        if (i < 0 || m <= i || j < 0 || n <= j || grid[i][j] === 0 || visited[i][j]) {
            return;
        }

        visited[i][j] = true;
        for (let d = 0; d < 4; d++) {
            const [y, x] = [i + dirs[d], j + dirs[d + 1]];
            dfs(y, x, visited);
        }
    };

    const count = () => {
        const vis = Array.from({ length: m }, () => Array(n).fill(false));
        let c = 0;
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 1 && !vis[i][j]) {
                    c++;
                    dfs(i, j, vis);
                }
            }
        }
        return c;
    };

    if (count() !== 1) return 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                grid[i][j] = 0;
                if (count() !== 1) return 1;
                grid[i][j] = 1;
            }
        }
    }

    return 2;
};
```

### Go

> 源码：[1568 Minimum Number of Days to Disconnect Island.go](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/description/

func minDays(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dirs := []int{-1, 0, 1, 0, -1}

	var dfs func(i, j int)
	dfs = func(i, j int) {
		grid[i][j] = 2
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 1 {
				dfs(x, y)
			}
		}
	}

	count := func() int {
		cnt := 0
		for i := 0; i < m; i++ {
			for j := 0; j < n; j++ {
				if grid[i][j] == 1 {
					dfs(i, j)
					cnt++
				}
			}
		}
		for i := 0; i < m; i++ {
			for j := 0; j < n; j++ {
				if grid[i][j] == 2 {
					grid[i][j] = 1
				}
			}
		}
		return cnt
	}

	if count() != 1 {
		return 0
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				grid[i][j] = 0
				if count() != 1 {
					return 1
				}
				grid[i][j] = 1
			}
		}
	}
	return 2
}
```

### Rust

> 源码：[1568 Minimum Number of Days to Disconnect Island.rs](./1568%20Minimum%20Number%20of%20Days%20to%20Disconnect%20Island.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/description/

struct Clock(u16);

impl Clock {
    fn now(&mut self) -> u16 {
        self.0 += 1;

        self.0
    }
}

struct Context {
    grid: [u32; 32],
    states: [u16; 32 * 32], // Discovery time.
    clock: Clock,
}

impl Solution {
    fn dfs(context: &mut Context, parent: (u8, u8), node: (u8, u8), discovery_time: u16) -> Option<u16> {
        let mut min_time = Some(discovery_time);

        for child in [
            (node.0 - 1, node.1),
            (node.0, node.1 - 1),
            (node.0, node.1 + 1),
            (node.0 + 1, node.1),
        ] {
            if child != parent && context.grid[usize::from(child.0)] & (1 << child.1) != 0 {
                let state = &mut context.states[32 * usize::from(child.0) + usize::from(child.1)];

                let child_min_time = if *state == 0 {
                    let child_discovery_time = context.clock.now();

                    *state = child_discovery_time;

                    Self::dfs(context, node, child, child_discovery_time)
                        .filter(|&child_min_time| child_min_time < discovery_time)
                } else {
                    Some(*state)
                };

                min_time = min_time.min(child_min_time);
            }
        }

        min_time
    }

    fn has_articulation_point(context: &mut Context, node: (u8, u8)) -> bool {
        // Check if the sub graph rooted at `(y, x)` contains articulation points.

        let mut seen_child = false;
        let mut result = false;

        for child in [(node.0, node.1 + 1), (node.0 + 1, node.1)] {
            if context.grid[usize::from(child.0)] & (1 << child.1) != 0 {
                let state = &mut context.states[32 * usize::from(child.0) + usize::from(child.1)];

                if *state == 0 {
                    if seen_child {
                        // Root node is an articulation point because it has more than one child.
                        result = true;
                    } else {
                        seen_child = true;
                    }

                    let child_discovery_time = context.clock.now();

                    *state = child_discovery_time;

                    // Child nodes contains articulation points.
                    result |= Self::dfs(context, node, child, child_discovery_time).is_none();
                }
            }
        }

        result
    }

    pub fn min_days(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len() as u8;
        let columns = grid.first().map_or(0, Vec::len) as u8;

        assert!(rows <= 30 && columns <= 30);

        // Build graph.

        let grid = {
            let mut cells = 0;
            let mut new_grid = [0_u32; 32];

            for (target_row, row) in new_grid[1..].iter_mut().zip(grid) {
                let mut new_row = 0;

                for (i, cell) in (1..).zip(row) {
                    let cell = cell.cast_unsigned();

                    cells += cell;
                    new_row |= cell << i;
                }

                *target_row = new_row;
            }

            // Special case.

            if cells < 2 {
                return cells as _;
            }

            new_grid
        };

        // DFS.

        let mut seen_island = false;
        let mut has_articulation_point = false;

        let mut context = Context {
            grid,
            states: [0; 32 * 32],
            clock: Clock(0),
        };

        for y in 1..=rows {
            for x in 1..=columns {
                if grid[usize::from(y)] & (1 << x) != 0 {
                    let state = &mut context.states[32 * usize::from(y) + usize::from(x)];

                    if *state == 0 {
                        // We have found a new island.

                        if seen_island {
                            return 0; // We have seen two islands.
                        }

                        seen_island = true;

                        *state = context.clock.now();

                        has_articulation_point |= Self::has_articulation_point(&mut context, (y, x));
                    }
                }
            }
        }

        2 - i32::from(has_articulation_point)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1568](https://leetcode.cn/problems/minimum-number-of-days-to-disconnect-island/description/) · [LeetCode #1568](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/description/)。
