# [711. 不同岛屿的数量 II (Number of Distinct Islands II) 🔒](https://leetcode.cn/problems/number-of-distinct-islands-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`矩阵`、`排序`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-islands-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-islands-ii/description/) | 源码：[JavaScript](./711%20Number%20of%20Distinct%20Islands%20II.js) · [Go](./711%20Number%20of%20Distinct%20Islands%20II.go) · [Rust](./711%20Number%20of%20Distinct%20Islands%20II.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code>&nbsp;二进制数组表示的网格&nbsp;<code>grid</code> ，一个岛屿由 <strong>四连通</strong> （上、下、左、右四个方向）的 <code>1</code> 组成（代表陆地）。你可以认为网格的四周被海水包围。</p>

<p>如果两个岛屿的形状相同，或者通过旋转（顺时针旋转 90°，180°，270°）、翻转（左右翻转、上下翻转）后形状相同，那么就认为这两个岛屿是相同的。</p>

<p>返回 <em>这个网格中形状 <strong>不同</strong> 的岛屿的数量&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/distinctisland2-1-grid.jpg" style="height: 162px; width: 200px;" /></p>

<pre>
<strong>输入:</strong> grid = [[1,1,0,0,0],[1,0,0,0,0],[0,0,0,0,1],[0,0,0,1,1]]
<strong>输出:</strong> 1
<strong>解释:</strong> 这两个是相同的岛屿。因为我们通过 180° 旋转第一个岛屿，两个岛屿的形状相同。
</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/distinctisland1-1-grid.jpg" style="height: 162px; width: 200px;" /></p>

<pre>
<strong>输入:</strong> grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>grid[i][j]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计网格中四连通岛屿的个数，旋转与镜像视为同一形状。网格不超过 $50\times 50$，枚举每个岛屿后比较形状是可行的。
>
> 普通「不同岛屿」只需把相对坐标规范化；本题同一块陆地在 $8$ 种二面体变换下都算相同，因此要把每种变换后的坐标都算出来，再平移到原点并取其中字典序最小者作为签名。
>
> DFS 收集一座岛的格子，对 $(i,j)$ 生成 $(\pm i,\pm j)$ 与 $(\pm j,\pm i)$ 共八组，各组排序后减去首点，再在八组中取最小元组放入集合。集合大小即为答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count 4-connected islands up to rotation and reflection. The grid is at most $50\times 50$, so we can extract every island and compare shapes.
>
> Distinct-islands I only needs a translation-normalized signature. Here the dihedral group identifies eight orientations, so we generate all eight, pin each to the origin, and keep the lexicographically smallest.
>
> DFS gathers cells; each $(i,j)$ yields $(\pm i,\pm j)$ and $(\pm j,\pm i)$. Sort each copy, subtract the first point, then insert the best of the eight tuples into a set. The set size is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["遍历未访问陆地并 DFS 收集岛屿坐标"]
    A --> B["对坐标集生成 8 种旋转与镜像变换"]
    B --> C["每组排序并减去首点坐标平移至原点"]
    C --> D["取 8 组中字典序最小签名加入集合 Set"]
    D --> E{"还有未访问陆地?"}
    E -->|"是"| A
    E -->|"否"| Z(["返回 Set 大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[711 Number of Distinct Islands II.js](./711%20Number%20of%20Distinct%20Islands%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-islands-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var numDistinctIslands2 = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const uniqueShapes = new Set();

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 1 && !visited[i][j]) {
        const cells = [];
        dfs(i, j, cells);
        const canonical = normalize(cells);
        uniqueShapes.add(canonical);
      }
    }
  }

  return uniqueShapes.size;

  function dfs(row, col, cells) {
    if (row < 0 || row >= rows || col < 0 || col >= cols
        || visited[row][col] || grid[row][col] === 0) {
      return;
    }

    visited[row][col] = true;
    cells.push([row, col]);

    dfs(row + 1, col, cells);
    dfs(row - 1, col, cells);
    dfs(row, col + 1, cells);
    dfs(row, col - 1, cells);
  }

  function normalize(cells) {
    const transformations = [
      (r, c) => [r, c],
      (r, c) => [r, -c],
      (r, c) => [-r, c],
      (r, c) => [-r, -c],
      (r, c) => [c, r],
      (r, c) => [c, -r],
      (r, c) => [-c, r],
      (r, c) => [-c, -r]
    ];

    const shapes = [];

    for (const transform of transformations) {
      const transformed = cells.map(([r, c]) => transform(r, c));
      transformed.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);

      const minR = transformed[0][0];
      const minC = transformed[0][1];
      const normalized = transformed.map(([r, c]) => [r - minR, c - minC]);

      shapes.push(normalized.map(([r, c]) => `${r},${c}`).join('|'));
    }

    return shapes.sort()[0];
  }
};
```

### Go

> 源码：[711 Number of Distinct Islands II.go](./711%20Number%20of%20Distinct%20Islands%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-distinct-islands-ii/description/

import (
	"sort"
	"strconv"
	"strings"
)

func numDistinctIslands2(grid [][]int) int {
	rows := len(grid)
	cols := len(grid[0])
	visited := make([][]bool, rows)
	for i := range visited {
		visited[i] = make([]bool, cols)
	}
	uniqueShapes := make(map[string]struct{})

	var dfs func(r, c int, cells *[][2]int)
	dfs = func(r, c int, cells *[][2]int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c] || grid[r][c] == 0 {
			return
		}
		visited[r][c] = true
		*cells = append(*cells, [2]int{r, c})
		dfs(r+1, c, cells)
		dfs(r-1, c, cells)
		dfs(r, c+1, cells)
		dfs(r, c-1, cells)
	}

	transforms := [8][4]int{
		{1, 0, 0, 1},
		{1, 0, 0, -1},
		{-1, 0, 0, 1},
		{-1, 0, 0, -1},
		{0, 1, 1, 0},
		{0, 1, -1, 0},
		{0, -1, 1, 0},
		{0, -1, -1, 0},
	}

	normalize := func(cells [][2]int) string {
		best := ""
		for tIdx, tf := range transforms {
			pts := make([][2]int, len(cells))
			for i, rc := range cells {
				r, c := rc[0], rc[1]
				pts[i] = [2]int{tf[0]*r + tf[1]*c, tf[2]*r + tf[3]*c}
			}
			sort.Slice(pts, func(i, j int) bool {
				if pts[i][0] != pts[j][0] {
					return pts[i][0] < pts[j][0]
				}
				return pts[i][1] < pts[j][1]
			})
			minR, minC := pts[0][0], pts[0][1]
			var b strings.Builder
			for i, p := range pts {
				if i > 0 {
					b.WriteByte('|')
				}
				b.WriteString(strconv.Itoa(p[0] - minR))
				b.WriteByte(',')
				b.WriteString(strconv.Itoa(p[1] - minC))
			}
			shape := b.String()
			if tIdx == 0 || shape < best {
				best = shape
			}
		}
		return best
	}

	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				var cells [][2]int
				dfs(i, j, &cells)
				uniqueShapes[normalize(cells)] = struct{}{}
			}
		}
	}

	return len(uniqueShapes)
}
```

### Rust

> 源码：[711 Number of Distinct Islands II.rs](./711%20Number%20of%20Distinct%20Islands%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-distinct-islands-ii/description/

use std::collections::HashSet;

impl Solution {
    pub fn num_distinct_islands2(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let cols = grid[0].len();
        let mut visited = vec![vec![false; cols]; rows];
        let mut unique_shapes: HashSet<Vec<(i32, i32)>> = HashSet::new();

        for i in 0..rows {
            for j in 0..cols {
                if grid[i][j] == 1 && !visited[i][j] {
                    let mut cells = Vec::new();
                    Self::dfs(&grid, &mut visited, i, j, &mut cells);
                    unique_shapes.insert(Self::normalize(&cells));
                }
            }
        }

        unique_shapes.len() as i32
    }

    fn dfs(
        grid: &[Vec<i32>],
        visited: &mut [Vec<bool>],
        r: usize,
        c: usize,
        cells: &mut Vec<(i32, i32)>,
    ) {
        if visited[r][c] || grid[r][c] == 0 {
            return;
        }
        visited[r][c] = true;
        cells.push((r as i32, c as i32));

        let rows = grid.len();
        let cols = grid[0].len();
        if r + 1 < rows {
            Self::dfs(grid, visited, r + 1, c, cells);
        }
        if r > 0 {
            Self::dfs(grid, visited, r - 1, c, cells);
        }
        if c + 1 < cols {
            Self::dfs(grid, visited, r, c + 1, cells);
        }
        if c > 0 {
            Self::dfs(grid, visited, r, c - 1, cells);
        }
    }

    fn normalize(cells: &[(i32, i32)]) -> Vec<(i32, i32)> {
        let mut best: Option<Vec<(i32, i32)>> = None;
        for t in 0..8 {
            let mut shape: Vec<(i32, i32)> = cells
                .iter()
                .map(|&(r, c)| match t {
                    0 => (r, c),
                    1 => (r, -c),
                    2 => (-r, c),
                    3 => (-r, -c),
                    4 => (c, r),
                    5 => (c, -r),
                    6 => (-c, r),
                    _ => (-c, -r),
                })
                .collect();
            shape.sort_unstable();
            let (min_r, min_c) = shape[0];
            for p in &mut shape {
                p.0 -= min_r;
                p.1 -= min_c;
            }
            if best.as_ref().is_none_or(|b| shape < *b) {
                best = Some(shape);
            }
        }
        best.unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #711](https://leetcode.cn/problems/number-of-distinct-islands-ii/description/) · [LeetCode #711](https://leetcode.com/problems/number-of-distinct-islands-ii/description/)。
