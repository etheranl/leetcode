# [463. 岛屿的周长 (Island Perimeter)](https://leetcode.cn/problems/island-perimeter/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/island-perimeter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/island-perimeter/description/) | 源码：[JavaScript](./463%20Island%20Perimeter.js) · [Go](./463%20Island%20Perimeter.go) · [Rust](./463%20Island%20Perimeter.rs)

## 题目描述

<p>给定一个 <code>row x col</code> 的二维网格地图 <code>grid</code> ，其中：<code>grid[i][j] = 1</code> 表示陆地， <code>grid[i][j] = 0</code> 表示水域。</p>

<p>网格中的格子 <strong>水平和垂直</strong> 方向相连（对角线方向不相连）。整个网格被水完全包围，但其中恰好有一个岛屿（或者说，一个或多个表示陆地的格子相连组成的岛屿）。</p>

<p>岛屿中没有“湖”（“湖” 指水域在岛屿内部且不和岛屿周围的水相连）。格子是边长为 1 的正方形。网格为长方形，且宽度和高度均不超过 100 。计算这个岛屿的周长。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/island.png" /></p>

<pre>
<strong>输入：</strong>grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]
<strong>输出：</strong>16
<strong>解释：</strong>它的周长是上面图片中的 16 个黄色的边</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1]]
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0]]
<strong>输出：</strong>4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>row == grid.length</code></li>
	<li><code>col == grid[i].length</code></li>
	<li><code>1 <= row, col <= 100</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 岛屿四连通，周长是陆地边减去与邻格共享的边。对每个陆地查四邻需要处理边界。
>
> 每块陆地先加 $4$；若下方或右方也是陆地，这条边被共享两次，减 $2$。只看下与右，每条内部边恰好统计一次。
>
> 不必建图或 DFS，一次网格扫描即得周长。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The island is 4-connected; perimeter is $4$ per land cell minus twice every shared edge. Checking all four neighbors needs bounds tests.
>
> Add $4$ for each land cell; if the cell below or to the right is also land, that edge is shared, so subtract $2$. Looking only down and right counts each inner edge once.
>
> No graph or DFS is required; one grid scan yields the perimeter.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维网格 grid"]) --> A["初始化周长 perimeter = 0 并逐格遍历"]
    A --> B{"当前格 grid[r][c] 为陆地 1?"}
    B -->|"否"| A
    B -->|"是"| C["周长先加 4"]
    C --> D["若上方是陆地则减去共享边 2"]
    D --> E["若左方是陆地则减去共享边 2"]
    E --> A
    A -->|"网格遍历结束"| Z(["返回岛屿周长 perimeter"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[463 Island Perimeter.js](./463%20Island%20Perimeter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/island-perimeter/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var islandPerimeter = function (grid) {
  let perimeter = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (!grid[r][c]) continue;
      perimeter += 4;
      if (r > 0 && grid[r - 1][c]) perimeter -= 2;
      if (c > 0 && grid[r][c - 1]) perimeter -= 2;
    }
  }
  return perimeter;
};
```

### Go

> 源码：[463 Island Perimeter.go](./463%20Island%20Perimeter.go)

```go
// @desc see:https://leetcode.com/problems/island-perimeter/description/

func islandPerimeter(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	ans := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				ans += 4
				if i < m-1 && grid[i+1][j] == 1 {
					ans -= 2
				}
				if j < n-1 && grid[i][j+1] == 1 {
					ans -= 2
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[463 Island Perimeter.rs](./463%20Island%20Perimeter.rs)

```rust
// @desc see:https://leetcode.com/problems/island-perimeter/description/

impl Solution {
    pub fn island_perimeter(grid: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;

        for (i, row) in grid.iter().enumerate() {
            for (j, &cell) in row.iter().enumerate() {
                if cell != 0 {
                    if grid.get(i.wrapping_sub(1)).is_none_or(|r| r[j] == 0) {
                        result += 1;
                    }

                    if row.get(j.wrapping_sub(1)).is_none_or(|&c| c == 0) {
                        result += 1;
                    }

                    if row.get(j + 1).is_none_or(|&c| c == 0) {
                        result += 1;
                    }

                    if grid.get(i + 1).is_none_or(|r| r[j] == 0) {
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
- 题目来源：[力扣中文 #463](https://leetcode.cn/problems/island-perimeter/description/) · [LeetCode #463](https://leetcode.com/problems/island-perimeter/description/)。
