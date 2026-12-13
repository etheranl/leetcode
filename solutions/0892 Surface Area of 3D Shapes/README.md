# [892. 三维形体的表面积 (Surface Area of 3D Shapes)](https://leetcode.cn/problems/surface-area-of-3d-shapes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/surface-area-of-3d-shapes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/surface-area-of-3d-shapes/description/) | 源码：[JavaScript](./892%20Surface%20Area%20of%203D%20Shapes.js) · [Go](./892%20Surface%20Area%20of%203D%20Shapes.go) · [Rust](./892%20Surface%20Area%20of%203D%20Shapes.rs)

## 题目描述

<p>给你一个 <code>n * n</code> 的网格&nbsp;<code>grid</code> ，上面放置着一些&nbsp;<code>1 x 1 x 1</code>&nbsp;的正方体。每个值&nbsp;<code>v = grid[i][j]</code>&nbsp;表示&nbsp;<code>v</code>&nbsp;个正方体叠放在对应单元格&nbsp;<code>(i, j)</code>&nbsp;上。</p>

<p>放置好正方体后，任何直接相邻的正方体都会互相粘在一起，形成一些不规则的三维形体。</p>

<p>请你返回最终这些形体的总表面积。</p>

<p><strong>注意：</strong>每个形体的底面也需要计入表面积中。</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tmp-grid2.jpg" style="height: 80px; width: 80px;" />
<pre>
<strong>输入：</strong>grid = [[1,2],[3,4]]
<strong>输出：</strong>34
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tmp-grid4.jpg" style="height: 100px; width: 100px;" />
<pre>
<strong>输入：</strong>grid = [[1,1,1],[1,0,1],[1,1,1]]
<strong>输出：</strong>32
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/tmp-grid5.jpg" style="height: 100px; width: 100px;" />
<pre>
<strong>输入：</strong>grid = [[2,2,2],[2,1,2],[2,2,2]]
<strong>输出：</strong>46
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历，逐个累加

> **思考**
>
> 堆叠立方体后求外表面。 $n\le 50$，对每个格子独立加 $2+4v$，再减去与左、上邻居贴合的面积。
>
> 贴合面数为 $2\cdot\min(v,\textit{neighbor})$。空格子不加表面积。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Stacked cubes’ exposed surface. $n\le 50$, so each nonempty cell adds $2+4v$, then we subtract faces glued to the north or west neighbor.
>
> The glued area is $2\cdot\min(v,\textit{neighbor})$. Empty cells contribute nothing.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入堆叠高度矩阵 grid"]) --> A["遍历每个格子 (row, col)，设高度 v = grid[row][col]"]
    A --> B{"v 大于 0?"}
    B -->|"否"| A
    B -->|"是"| C["累加独立柱体表面积 2 + 4 × v"]
    C --> D["减去与上方及左方相邻柱体的贴合面积 2 × min"]
    D --> Z(["遍历完所有格子，返回总表面积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[892 Surface Area of 3D Shapes.js](./892%20Surface%20Area%20of%203D%20Shapes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/surface-area-of-3d-shapes/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var surfaceArea = function(grid) {
  let result = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid.length; col++) {
      if (grid[row][col]) {
        result += 2 + 4 * grid[row][col];

        result -= row > 0 ? Math.min(grid[row][col], grid[row - 1][col]) * 2 : 0;
        result -= col > 0 ? Math.min(grid[row][col], grid[row][col - 1]) * 2 : 0;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[892 Surface Area of 3D Shapes.go](./892%20Surface%20Area%20of%203D%20Shapes.go)

```go
// @desc see:https://leetcode.com/problems/surface-area-of-3d-shapes/description/

func surfaceArea(grid [][]int) int {
	ans := 0
	for i, row := range grid {
		for j, v := range row {
			if v > 0 {
				ans += 2 + v*4
				if i > 0 {
					ans -= min(v, grid[i-1][j]) * 2
				}
				if j > 0 {
					ans -= min(v, grid[i][j-1]) * 2
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[892 Surface Area of 3D Shapes.rs](./892%20Surface%20Area%20of%203D%20Shapes.rs)

```rust
// @desc see:https://leetcode.com/problems/surface-area-of-3d-shapes/description/

impl Solution {
    pub fn surface_area(grid: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;

        for row in &grid {
            for &height in row {
                if height != 0 {
                    result += height * 4 + 2;
                }
            }

            for (left, right) in row.iter().zip(&row[1..]) {
                result -= left.min(right) * 2;
            }
        }

        for (top_row, bottom_rom) in grid.iter().zip(&grid[1..]) {
            for (top, bottom) in top_row.iter().zip(bottom_rom) {
                result -= top.min(bottom) * 2;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #892](https://leetcode.cn/problems/surface-area-of-3d-shapes/description/) · [LeetCode #892](https://leetcode.com/problems/surface-area-of-3d-shapes/description/)。
