# [807. 保持城市天际线 (Max Increase to Keep City Skyline)](https://leetcode.cn/problems/max-increase-to-keep-city-skyline/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/max-increase-to-keep-city-skyline/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-increase-to-keep-city-skyline/description/) | 源码：[JavaScript](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.js) · [Go](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.go) · [Rust](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.rs)

## 题目描述

<p>给你一座由 <code>n x n</code> 个街区组成的城市，每个街区都包含一座立方体建筑。给你一个下标从 <strong>0</strong> 开始的 <code>n x n</code> 整数矩阵 <code>grid</code> ，其中 <code>grid[r][c]</code> 表示坐落于 <code>r</code> 行 <code>c</code> 列的建筑物的 <strong>高度</strong> 。</p>

<p>城市的 <strong>天际线</strong> 是从远处观察城市时，所有建筑物形成的外部轮廓。从东、南、西、北四个主要方向观测到的 <strong>天际线</strong> 可能不同。</p>

<p>我们被允许为 <strong>任意数量的建筑物 </strong>的高度增加<strong> 任意增量（不同建筑物的增量可能不同）</strong> 。 高度为 <code>0</code> 的建筑物的高度也可以增加。然而，增加的建筑物高度 <strong>不能影响</strong> 从任何主要方向观察城市得到的 <strong>天际线</strong> 。</p>

<p>在 <strong>不改变</strong> 从任何主要方向观测到的城市 <strong>天际线</strong> 的前提下，返回建筑物可以增加的 <strong>最大高度增量总和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/807-ex1.png" style="width: 700px; height: 603px;" />
<pre>
<strong>输入：</strong>grid = [[3,0,8,4],[2,4,5,7],[9,2,6,3],[0,3,1,0]]
<strong>输出：</strong>35
<strong>解释：</strong>建筑物的高度如上图中心所示。
用红色绘制从不同方向观看得到的天际线。
在不影响天际线的情况下，增加建筑物的高度：
gridNew = [ [8, 4, 8, 7],
            [7, 4, 7, 7],
            [9, 4, 8, 7],
            [3, 3, 3, 3] ]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0,0,0],[0,0,0],[0,0,0]]
<strong>输出：</strong>0
<strong>解释：</strong>增加任何建筑物的高度都会导致天际线的变化。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[r].length</code></li>
	<li><code>2 &lt;= n &lt;= 50</code></li>
	<li><code>0 &lt;= grid[r][c] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 天际线由每行、每列的最大值决定，升高某格不能超过其所在行、列的天际线。 $n\le 50$，先扫出各行列最大值再逐格计算即可。
>
> 格子 $(i,j)$ 最多升到 $\min(\textit{rowMax}[i],\textit{colMax}[j])$，与原高度之差即为该格贡献。对所有格子求和得到总增高。

根据题目描述，我们可以将每个单元格 $(i, j)$ 的值增加至第 $i$ 行的最大值和第 $j$ 列的最大值中的较小值，这样可以保证不影响天际线，即每个单元格增加的高度为 $\min(\textit{rowMax}[i], \textit{colMax}[j]) - \textit{grid}[i][j]$。

因此，我们可以先遍历一次矩阵，分别计算出每行和每列的最大值，记录在数组 $\textit{rowMax}$ 和 $\textit{colMax}$ 中，然后再遍历一次矩阵，计算出答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为矩阵 $\textit{grid}$ 的边长。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The skyline is the per-row and per-column maxima, so a cell cannot grow past the min of those two. $n\le 50$ allows a first pass for the maxima and a second pass over cells.
>
> Cell $(i,j)$ can rise to $\min(\textit{rowMax}[i],\textit{colMax}[j])$. Summing the gaps from the original heights is the total increase.

According to the problem description, we can increase the value of each cell $(i, j)$ to the smaller value between the maximum value of the $i$-th row and the $j$-th column, ensuring it does not affect the skyline. Thus, the height added to each cell is $\min(\textit{rowMax}[i], \textit{colMax}[j]) - \textit{grid}[i][j]$.

Therefore, we can first traverse the matrix once to calculate the maximum value of each row and column, storing them in the arrays $\textit{rowMax}$ and $\textit{colMax}$, respectively. Then, we traverse the matrix again to compute the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the side length of the matrix $\textit{grid}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入建筑高度矩阵 grid"]) --> A["遍历矩阵统计各行最大值 rowMax 与各列最大值 colMax"]
    A --> B["逐个遍历单元格 (i, j)"]
    B --> C["最大允许高度为 min(rowMax[i], colMax[j])"]
    C --> D["累加可增高值 limit - grid[i][j] 到 ans"]
    D --> E{"所有格子已统计?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回总增高高度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[807 Max Increase to Keep City Skyline.js](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-increase-to-keep-city-skyline/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxIncreaseKeepingSkyline(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const rowMax = Array(m).fill(0);
    const colMax = Array(n).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            rowMax[i] = Math.max(rowMax[i], grid[i][j]);
            colMax[j] = Math.max(colMax[j], grid[i][j]);
        }
    }
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            ans += Math.min(rowMax[i], colMax[j]) - grid[i][j];
        }
    }
    return ans;
}
```

### Go

> 源码：[807 Max Increase to Keep City Skyline.go](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.go)

```go
// @desc see:https://leetcode.com/problems/max-increase-to-keep-city-skyline/description/

func maxIncreaseKeepingSkyline(grid [][]int) (ans int) {
	rowMax := make([]int, len(grid))
	colMax := make([]int, len(grid[0]))
	for i, row := range grid {
		for j, x := range row {
			rowMax[i] = max(rowMax[i], x)
			colMax[j] = max(colMax[j], x)
		}
	}
	for i, row := range grid {
		for j, x := range row {
			ans += min(rowMax[i], colMax[j]) - x
		}
	}
	return
}
```

### Rust

> 源码：[807 Max Increase to Keep City Skyline.rs](./807%20Max%20Increase%20to%20Keep%20City%20Skyline.rs)

```rust
// @desc see:https://leetcode.com/problems/max-increase-to-keep-city-skyline/description/

impl Solution {
    pub fn max_increase_keeping_skyline(grid: Vec<Vec<i32>>) -> i32 {
        let row_maxes = grid
            .iter()
            .map(|row| row.iter().copied().max().unwrap())
            .collect::<Vec<_>>();

        let column_maxes = (0..grid.len())
            .map(|i| grid.iter().map(|row| row[i]).max().unwrap())
            .collect::<Vec<_>>();

        let mut result = 0;

        for (row, row_max) in grid.iter().zip(&row_maxes) {
            for (height, column_max) in row.iter().zip(&column_maxes) {
                result += row_max.min(column_max) - height;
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
- 题目来源：[力扣中文 #807](https://leetcode.cn/problems/max-increase-to-keep-city-skyline/description/) · [LeetCode #807](https://leetcode.com/problems/max-increase-to-keep-city-skyline/description/)。
