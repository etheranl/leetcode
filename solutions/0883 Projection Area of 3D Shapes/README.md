# [883. 三维形体投影面积 (Projection Area of 3D Shapes)](https://leetcode.cn/problems/projection-area-of-3d-shapes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/projection-area-of-3d-shapes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/projection-area-of-3d-shapes/description/) | 源码：[JavaScript](./883%20Projection%20Area%20of%203D%20Shapes.js) · [Go](./883%20Projection%20Area%20of%203D%20Shapes.go) · [Rust](./883%20Projection%20Area%20of%203D%20Shapes.rs)

## 题目描述

<p>在<meta charset="UTF-8" />&nbsp;<code>n x n</code>&nbsp;的网格<meta charset="UTF-8" />&nbsp;<code>grid</code>&nbsp;中，我们放置了一些与 x，y，z 三轴对齐的<meta charset="UTF-8" />&nbsp;<code>1 x 1 x 1</code>&nbsp;立方体。</p>

<p>每个值&nbsp;<code>v = grid[i][j]</code>&nbsp;表示有一列&nbsp;<code>v</code>&nbsp;个正方体叠放在格子&nbsp;<code>(i, j)</code>&nbsp;上。</p>

<p>现在，我们查看这些立方体在 <code>xy</code>&nbsp;、<code>yz</code>&nbsp;和 <code>zx</code>&nbsp;平面上的<em>投影</em>。</p>

<p><strong>投影</strong>&nbsp;就像影子，将 <strong>三维</strong> 形体映射到一个 <strong>二维</strong> 平面上。从顶部、前面和侧面看立方体时，我们会看到“影子”。</p>

<p>返回 <em>所有三个投影的总面积</em> 。</p>

<p>&nbsp;</p>

<ul>
</ul>

<ul>
</ul>

<ul>
</ul>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/shadow.png" style="height: 214px; width: 800px;" /></p>

<pre>
<strong>输入：</strong>[[1,2],[3,4]]
<strong>输出：</strong>17
<strong>解释：</strong>这里有该形体在三个轴对齐平面上的三个投影(“阴影部分”)。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入：</strong>grid = [[2]]
<strong>输出：</strong>5
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>[[1,0],[0,2]]
<strong>输出：</strong>8
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 三个投影分别是俯视非零格数、每行最大值之和、每列最大值之和。 $n\le 50$，一次遍历即可算出三项。
>
> 俯视对 $v>0$ 计数，正视取每行之最大，侧视取每列之最大，三者相加。

我们可以分别计算三个投影的面积。

- xy 平面的投影面积：每个非零值都会投影到 xy 平面，所以 xy 的投影面积为非零值的个数。
- yz 平面的投影面积：每一行的最大值。
- zx 平面的投影面积：每一列的最大值。

最后将三个面积相加即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为网格 $\textit{grid}$ 的边长。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The three projections are the number of nonzero cells, the sum of row maxima, and the sum of column maxima. $n\le 50$, so one pass computes all three.
>
> Count $v>0$ for the top view, take $\max$ per row and per column for the other two views, and add them.

We can calculate the area of the three projections separately.

- Projection area on the xy plane: Each non-zero value will be projected onto the xy plane, so the projection area on the xy plane is the count of non-zero values.
- Projection area on the yz plane: The maximum value in each row.
- Projection area on the zx plane: The maximum value in each column.

Finally, add up the three areas.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the side length of the grid $\textit{grid}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度矩阵 grid"]) --> A["俯视图 xy：统计 grid 中大于 0 的格子总数"]
    A --> B["正视图 yz：累加每一行的最大值"]
    B --> C["侧视图 zx：累加每一列的最大值"]
    C --> Z(["返回三视图投影面积之和 xy + yz + zx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[883 Projection Area of 3D Shapes.js](./883%20Projection%20Area%20of%203D%20Shapes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/projection-area-of-3d-shapes/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function projectionArea(grid) {
    const xy = grid.flat().filter((v)=>v > 0).length;
    const yz = grid.reduce((acc, row)=>acc + Math.max(...row), 0);
    const zx = grid[0].map((_, i)=>Math.max(...grid.map((row)=>row[i]))).reduce((acc, val)=>acc + val, 0);
    return xy + yz + zx;
}
```

### Go

> 源码：[883 Projection Area of 3D Shapes.go](./883%20Projection%20Area%20of%203D%20Shapes.go)

```go
// @desc see:https://leetcode.com/problems/projection-area-of-3d-shapes/description/

func projectionArea(grid [][]int) int {
	xy, yz, zx := 0, 0, 0
	for i, row := range grid {
		maxYz, maxZx := 0, 0
		for j, v := range row {
			if v > 0 {
				xy++
			}
			maxYz = max(maxYz, v)
			maxZx = max(maxZx, grid[j][i])
		}
		yz += maxYz
		zx += maxZx
	}
	return xy + yz + zx
}
```

### Rust

> 源码：[883 Projection Area of 3D Shapes.rs](./883%20Projection%20Area%20of%203D%20Shapes.rs)

```rust
// @desc see:https://leetcode.com/problems/projection-area-of-3d-shapes/description/

impl Solution {
    pub fn projection_area(grid: Vec<Vec<i32>>) -> i32 {
        let xy: i32 = grid
            .iter()
            .map(|row| row.iter().filter(|&&v| v > 0).count() as i32)
            .sum();
        let yz: i32 = grid.iter().map(|row| *row.iter().max().unwrap_or(&0)).sum();
        let zx: i32 = (0..grid[0].len())
            .map(|i| grid.iter().map(|row| row[i]).max().unwrap_or(0))
            .sum();
        xy + yz + zx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #883](https://leetcode.cn/problems/projection-area-of-3d-shapes/description/) · [LeetCode #883](https://leetcode.com/problems/projection-area-of-3d-shapes/description/)。
