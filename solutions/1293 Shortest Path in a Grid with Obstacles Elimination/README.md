# [1293. 网格中的最短路径 (Shortest Path in a Grid with Obstacles Elimination)](https://leetcode.cn/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/) | 源码：[JavaScript](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.js) · [Go](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.go) · [Rust](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.rs)

## 题目描述

<p>给你一个&nbsp;<code>m * n</code>&nbsp;的网格，其中每个单元格不是&nbsp;<code>0</code>（空）就是&nbsp;<code>1</code>（障碍物）。每一步，您都可以在空白单元格中上、下、左、右移动。</p>

<p>如果您 <strong>最多</strong> 可以消除 <code>k</code> 个障碍物，请找出从左上角 <code>(0, 0)</code> 到右下角 <code>(m-1, n-1)</code> 的最短路径，并返回通过该路径所需的步数。如果找不到这样的路径，则返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/1700710956-kcxqcC-img_v3_025f_d55a658c-8f40-464b-800f-22ccd27cc9fg.jpg" style="width: 243px; height: 404px;" /></p>

<pre>
<strong>输入：</strong> grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1
<strong>输出：</strong>6
<strong>解释：
</strong>不消除任何障碍的最短路径是 10。
消除位置 (3,2) 处的障碍后，最短路径是 6 。该路径是 <code>(0,0) -&gt; (0,1) -&gt; (0,2) -&gt; (1,2) -&gt; (2,2) -&gt; <strong>(3,2)</strong> -&gt; (4,2)</code>.
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/1700710701-uPqkZe-img_v3_025f_0edd50fb-8a70-4a42-add0-f602caaad35g.jpg" style="width: 243px; height: 244px;" /></p>

<pre>
<strong>输入：</strong>grid = [[0,1,1],[1,1,1],[1,0,0]], k = 1
<strong>输出：</strong>-1
<strong>解释：</strong>我们至少需要消除两个障碍才能找到这样的路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>grid.length&nbsp;== m</code></li>
	<li><code>grid[0].length&nbsp;== n</code></li>
	<li><code>1 &lt;= m, n &lt;= 40</code></li>
	<li><code>1 &lt;= k &lt;= m*n</code></li>
	<li><code>grid[i][j]</code>&nbsp;是&nbsp;<code>0</code>&nbsp;或<strong>&nbsp;</strong><code>1</code></li>
	<li><code>grid[0][0] == grid[m-1][n-1] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 网格最短路但可消除至多 $k$ 个障碍。 $m,n \le 40$，状态需带剩余消除次数。普通 BFS 的层数即步数；若 $k$ 已足够走曼哈顿捷径则直接返回。
>
> 队列存 $(i,j,\text{剩余}k)$，空格沿用 $k$，障碍则 $k-1$。同一格子不同剩余次数视为不同状态。BFS 保证首次到达终点为最短。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Shortest path on a grid, with at most $k$ obstacles removable. $m,n \le 40$, so a state includes remaining removals. BFS layers are steps; if $k$ already covers the Manhattan detour we return that length.
>
> The queue stores $(i,j,k\text{ left})$. Empty cells keep $k$; obstacles use $k-1$. The same cell with different remaining $k$ is another state. The first time we reach the end is shortest.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与消除次数 k"]) --> A{"k ≥ m + n - 3?"}
    A -->|"是"| B(["直接返回最短路径 m + n - 2"])
    A -->|"否"| C["队列入队 (0, 0, k) 并标记三维访问 vis"]
    C --> D{"队列非空?"}
    D -->|"否"| Z(["返回 -1"])
    D -->|"是"| E["出队扩展四邻: 障碍消耗 1 次消除"]
    E --> F{"首次到达右下角 (m-1, n-1)?"}
    F -->|"是"| G(["返回当前 BFS 步数"])
    F -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1293 Shortest Path in a Grid with Obstacles Elimination.js](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function shortestPath(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    if (k >= m + n - 3) {
        return m + n - 2;
    }
    let q = [
        [
            0,
            0,
            k
        ]
    ];
    const vis = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array.from({
                length: k + 1
            }, ()=>false)));
    vis[0][0][k] = true;
    const dirs = [
        0,
        1,
        0,
        -1,
        0
    ];
    let ans = 0;
    while(q.length){
        const nextQ = [];
        ++ans;
        for (const [i, j, k] of q){
            for(let d = 0; d < 4; ++d){
                const [x, y] = [
                    i + dirs[d],
                    j + dirs[d + 1]
                ];
                if (x === m - 1 && y === n - 1) {
                    return ans;
                }
                const v = grid[x]?.[y];
                if (v === 0 && !vis[x][y][k]) {
                    nextQ.push([
                        x,
                        y,
                        k
                    ]);
                    vis[x][y][k] = true;
                } else if (v === 1 && k > 0 && !vis[x][y][k - 1]) {
                    nextQ.push([
                        x,
                        y,
                        k - 1
                    ]);
                    vis[x][y][k - 1] = true;
                }
            }
        }
        q = nextQ;
    }
    return -1;
}
```

### Go

> 源码：[1293 Shortest Path in a Grid with Obstacles Elimination.go](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/

func shortestPath(grid [][]int, k int) int {
	m, n := len(grid), len(grid[0])
	if k >= m+n-3 {
		return m + n - 2
	}
	q := [][]int{[]int{0, 0, k}}
	vis := make([][][]bool, m)
	for i := range vis {
		vis[i] = make([][]bool, n)
		for j := range vis[i] {
			vis[i][j] = make([]bool, k+1)
		}
	}
	vis[0][0][k] = true
	dirs := []int{-1, 0, 1, 0, -1}
	ans := 0
	for len(q) > 0 {
		ans++
		for i := len(q); i > 0; i-- {
			p := q[0]
			q = q[1:]
			k = p[2]
			for j := 0; j < 4; j++ {
				x, y := p[0]+dirs[j], p[1]+dirs[j+1]
				if x >= 0 && x < m && y >= 0 && y < n {
					if x == m-1 && y == n-1 {
						return ans
					}
					if grid[x][y] == 0 && !vis[x][y][k] {
						q = append(q, []int{x, y, k})
						vis[x][y][k] = true
					} else if grid[x][y] == 1 && k > 0 && !vis[x][y][k-1] {
						q = append(q, []int{x, y, k - 1})
						vis[x][y][k-1] = true
					}
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1293 Shortest Path in a Grid with Obstacles Elimination.rs](./1293%20Shortest%20Path%20in%20a%20Grid%20with%20Obstacles%20Elimination.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/

use std::collections::VecDeque;

impl Solution {
    pub fn shortest_path(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);

        if rows == 1 && columns == 1 {
            return 0;
        }

        let mut max_budgets = vec![-1; columns * rows];

        max_budgets[0] = k;

        let mut queue = VecDeque::<(usize, usize, i32)>::from([(0, 0, k)]);
        let mut result = 1;

        loop {
            for _ in 0..queue.len() {
                let (y, x, budget) = queue.pop_front().unwrap();

                for (next_y, next_x) in [(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)] {
                    if next_y == rows - 1 && next_x == columns - 1 {
                        return result;
                    }

                    if let Some(&next_state) = grid.get(next_y).and_then(|row| row.get(next_x))
                        && let Some(next_budget) = u32::checked_sub(budget.cast_unsigned(), next_state.cast_unsigned())
                    {
                        let next_budget = next_budget as i32;
                        let max_budget = &mut max_budgets[columns * next_y + next_x];

                        if next_budget > *max_budget {
                            *max_budget = next_budget;

                            queue.push_back((next_y, next_x, next_budget));
                        }
                    }
                }
            }

            if queue.is_empty() {
                return -1;
            }

            result += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1293](https://leetcode.cn/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/) · [LeetCode #1293](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/description/)。
