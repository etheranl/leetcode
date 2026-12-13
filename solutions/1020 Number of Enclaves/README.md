# [1020. 飞地的数量 (Number of Enclaves)](https://leetcode.cn/problems/number-of-enclaves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-enclaves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-enclaves/description/) | 源码：[JavaScript](./1020%20Number%20of%20Enclaves.js) · [Go](./1020%20Number%20of%20Enclaves.go) · [Rust](./1020%20Number%20of%20Enclaves.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二进制矩阵 <code>grid</code> ，其中 <code>0</code> 表示一个海洋单元格、<code>1</code> 表示一个陆地单元格。</p>

<p>一次 <strong>移动</strong> 是指从一个陆地单元格走到另一个相邻（<strong>上、下、左、右</strong>）的陆地单元格或跨过 <code>grid</code> 的边界。</p>

<p>返回网格中<strong> 无法 </strong>在任意次数的移动中离开网格边界的陆地单元格的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/enclaves1.jpg" style="height: 200px; width: 200px;" />
<pre>
<strong>输入：</strong>grid = [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]
<strong>输出：</strong>3
<strong>解释：</strong>有三个 1 被 0 包围。一个 1 没有被包围，因为它在边界上。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/enclaves2.jpg" style="height: 200px; width: 200px;" />
<pre>
<strong>输入：</strong>grid = [[0,1,1,0],[0,0,1,0],[0,0,1,0],[0,0,0,0]]
<strong>输出：</strong>0
<strong>解释：</strong>所有 1 都在边界上或可以到达边界。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>grid[i][j]</code> 的值为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 对每一块陆地判断是否能走到边界，最坏要对整张图反复搜索， $m,n\le 500$ 时常数不佳。飞地是无法走到边界的陆地，其补集恰为「与边界连通的陆地」。
>
> 从四条边界上的 $1$ 出发淹没所有能走到的陆地，剩下的 $1$ 便无法离岛。
>
> 深度优先搜索即可完成淹没，最后统计网格中剩余 $1$ 的个数。

我们可以从边界上的陆地开始进行深度优先搜索，将所有与边界相连的陆地都标记为 $0$。最后，统计剩余的 $1$ 的个数，即为答案。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Testing whether each land cell can reach the border repeats searches over the same grid; $m,n\le 500$ makes that wasteful. Enclaves are land that cannot reach the border, so they are the complement of border-connected land.
>
> Flooding from every $1$ on the four borders removes all land that can leave. The remaining ones cannot.
>
> DFS performs the flood; the answer is the number of $1$s left.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维网格 grid"]) --> A["扫描网格四条边界上的所有格子"]
    A --> B{"边界格值为 1?"}
    B -->|"是"| C["启动 DFS 将连通陆地全部淹没为 0"]
    B -->|"否"| A
    C --> A
    A -->|"边界扫描完"| D["遍历整个网格统计剩余 1 的个数"]
    D --> Z(["返回飞地数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1020 Number of Enclaves.js](./1020%20Number%20of%20Enclaves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-enclaves/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function numEnclaves(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        grid[i][j] = 0;
        for(let k = 0; k < 4; ++k){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] === 1) {
                dfs(x, y);
            }
        }
    };
    for(let j = 0; j < n; ++j){
        for (let i of [
            0,
            m - 1
        ]){
            if (grid[i][j] === 1) {
                dfs(i, j);
            }
        }
    }
    for(let i = 0; i < m; ++i){
        for (let j of [
            0,
            n - 1
        ]){
            if (grid[i][j] === 1) {
                dfs(i, j);
            }
        }
    }
    return grid.flat().reduce((acc, cur)=>acc + cur, 0);
}
```

### Go

> 源码：[1020 Number of Enclaves.go](./1020%20Number%20of%20Enclaves.go)

```go
// @desc see:https://leetcode.com/problems/number-of-enclaves/description/

func numEnclaves(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	dirs := [5]int{-1, 0, 1, 0, -1}
	var dfs func(i, j int)
	dfs = func(i, j int) {
		grid[i][j] = 0
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 1 {
				dfs(x, y)
			}
		}
	}
	for j := 0; j < n; j++ {
		for _, i := range [2]int{0, m - 1} {
			if grid[i][j] == 1 {
				dfs(i, j)
			}
		}
	}
	for i := 0; i < m; i++ {
		for _, j := range [2]int{0, n - 1} {
			if grid[i][j] == 1 {
				dfs(i, j)
			}
		}
	}
	for _, row := range grid {
		for _, x := range row {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[1020 Number of Enclaves.rs](./1020%20Number%20of%20Enclaves.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-enclaves/description/

impl Solution {
    pub fn num_enclaves(mut grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let dirs = [-1, 0, 1, 0, -1];

        fn dfs(grid: &mut Vec<Vec<i32>>, i: usize, j: usize, dirs: &[i32; 5]) {
            grid[i][j] = 0;
            for k in 0..4 {
                let (x, y) = (i as i32 + dirs[k], j as i32 + dirs[k + 1]);
                if let Some(row) = grid.get_mut(x as usize) {
                    if let Some(&mut 1) = row.get_mut(y as usize) {
                        dfs(grid, x as usize, y as usize, dirs);
                    }
                }
            }
        }

        for j in 0..n {
            if grid[0][j] == 1 {
                dfs(&mut grid, 0, j, &dirs);
            }
            if grid[m - 1][j] == 1 {
                dfs(&mut grid, m - 1, j, &dirs);
            }
        }

        for i in 0..m {
            if grid[i][0] == 1 {
                dfs(&mut grid, i, 0, &dirs);
            }
            if grid[i][n - 1] == 1 {
                dfs(&mut grid, i, n - 1, &dirs);
            }
        }

        grid.into_iter().flatten().filter(|&x| x == 1).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1020](https://leetcode.cn/problems/number-of-enclaves/description/) · [LeetCode #1020](https://leetcode.com/problems/number-of-enclaves/description/)。
