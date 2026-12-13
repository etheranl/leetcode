# [3142. 判断矩阵是否满足条件 (Check if Grid Satisfies Conditions)](https://leetcode.cn/problems/check-if-grid-satisfies-conditions/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-grid-satisfies-conditions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/) | 源码：[JavaScript](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.js) · [Go](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.go) · [Rust](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code>&nbsp;的二维矩阵&nbsp;<code>grid</code>&nbsp;。你需要判断每一个格子&nbsp;<code>grid[i][j]</code>&nbsp;是否满足：</p>

<ul>
	<li>如果它下面的格子存在，那么它需要等于它下面的格子，也就是&nbsp;<code>grid[i][j] == grid[i + 1][j]</code>&nbsp;。</li>
	<li>如果它右边的格子存在，那么它需要不等于它右边的格子，也就是&nbsp;<code>grid[i][j] != grid[i][j + 1]</code>&nbsp;。</li>
</ul>

<p>如果 <strong>所有</strong>&nbsp;格子都满足以上条件，那么返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,0,2],[1,0,2]]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/examplechanged.png" style="width: 254px; height: 186px;padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>

<p>网格图中所有格子都符合条件。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,1,1],[0,0,0]]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><b>解释：</b></p>

<p><strong><img alt="" src="./images/example21.png" style="width: 254px; height: 186px;padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>

<p>同一行中的格子值都相等。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1],[2],[3]]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/changed.png" style="width: 86px; height: 277px;padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p>同一列中的格子值不相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 10</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 条件是同列相邻相等、同行相邻不等。定义已给出逐格判定，无需搜索。
>
> 任一格子违约即可否定整张表，扫描中途返回。
>
> 双重循环检查下方与右方邻居，全部通过则返回真。时间为 $O(mn)$。

我们可以遍历每一个格子，判断其是否满足题目条件，如果有一个格子不满足条件，我们就返回 `false`，否则返回 `true`。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Cells must equal the one below and differ from the one to the right. The definition is already a local check.
>
> A single violation rejects the grid, so the scan may exit early.
>
> Walk every cell, compare it with its bottom and right neighbors, and return true only if all pairs obey the rule.

We can iterate through each cell and determine whether it meets the conditions specified in the problem. If there is a cell that does not meet the conditions, we return `false`, otherwise, we return `true`.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{grid}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["双重循环遍历格子 (i, j)"]
    A --> B{"下方格存在且 grid[i][j] ≠ grid[i+1][j]?"}
    B -->|"是"| C(["违反同列相等, 返回 false"])
    B -->|"否"| D{"右方格存在且 grid[i][j] = grid[i][j+1]?"}
    D -->|"是"| C
    D -->|"否"| E{"遍历完所有格子?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3142 Check if Grid Satisfies Conditions.js](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function satisfiesConditions(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (i + 1 < m && grid[i][j] !== grid[i + 1][j]) {
                return false;
            }
            if (j + 1 < n && grid[i][j] === grid[i][j + 1]) {
                return false;
            }
        }
    }
    return true;
}
```

### Go

> 源码：[3142 Check if Grid Satisfies Conditions.go](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.go)

```go
// @desc see:https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/

func satisfiesConditions(grid [][]int) bool {
	m, n := len(grid), len(grid[0])
	for i, row := range grid {
		for j, x := range row {
			if i+1 < m && x != grid[i+1][j] {
				return false
			}
			if j+1 < n && x == grid[i][j+1] {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[3142 Check if Grid Satisfies Conditions.rs](./3142%20Check%20if%20Grid%20Satisfies%20Conditions.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/

impl Solution {
    pub fn satisfies_conditions(grid: Vec<Vec<i32>>) -> bool {
        let (first_row, rest_rows) = grid.split_first().unwrap();
        let mut prev = -1;

        first_row.iter().all(|&value| {
            let result = value != prev;

            prev = value;

            result
        }) && first_row
            .iter()
            .enumerate()
            .all(|(column, &value)| rest_rows.iter().all(|row| row[column] == value))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3142](https://leetcode.cn/problems/check-if-grid-satisfies-conditions/description/) · [LeetCode #3142](https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/)。
