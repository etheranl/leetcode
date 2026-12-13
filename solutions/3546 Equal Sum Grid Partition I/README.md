# [3546. 等和矩阵分割 I (Equal Sum Grid Partition I)](https://leetcode.cn/problems/equal-sum-grid-partition-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-sum-grid-partition-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-sum-grid-partition-i/description/) | 源码：[JavaScript](./3546%20Equal%20Sum%20Grid%20Partition%20I.js) · [Go](./3546%20Equal%20Sum%20Grid%20Partition%20I.go) · [Rust](./3546%20Equal%20Sum%20Grid%20Partition%20I.rs)

## 题目描述

<p>给你一个由正整数组成的 <code>m x n</code> 矩阵 <code>grid</code>。你的任务是判断是否可以通过&nbsp;<strong>一条水平或一条垂直分割线&nbsp;</strong>将矩阵分割成两部分，使得：</p>

<ul>
	<li>分割后形成的每个部分都是&nbsp;<strong>非空&nbsp;</strong>的。</li>
	<li>两个部分中所有元素的和&nbsp;<strong>相等&nbsp;</strong>。</li>
</ul>

<p>如果存在这样的分割，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> grid = [[1,4],[2,3]]</p>

<p><strong>输出：</strong> true</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1746839596-kWigaF-lc.jpeg" style="height: 200px; width: 200px;" /></p>

<p>在第 0 行和第 1 行之间进行水平分割，得到两个非空部分，每部分的元素之和为 5。因此，答案是 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> grid = [[1,3],[2,4]]</p>

<p><strong>输出：</strong> false</p>

<p><strong>解释：</strong></p>

<p>无论是水平分割还是垂直分割，都无法使两个非空部分的元素之和相等。因此，答案是 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：枚举 + 前缀和

> **思考**
>
> 只能沿一条水平或垂直分割线把矩阵分成两块，且两块元素和相等。总和为奇数则不可能。
>
> 扫行前缀和，若某行之后恰好为总和一半且不是最后一行，则可横切；对列做同样检查。一遍累加即可，不必存完整前缀矩阵。

我们先计算矩阵中所有元素的和，记为 $s$。如果 $s$ 是奇数，则不可能将矩阵分割成两个和相等的部分，直接返回 `false`。

如果 $s$ 是偶数，我们可以枚举所有可能的分割线，判断是否存在一条分割线将矩阵分割成两个和相等的部分。

我们从上到下遍历每一行，计算当前行之前所有行的元素之和 $\textit{pre}$，如果 $\textit{pre} \times 2 = s$，且当前行不是最后一行，则说明可以在当前行和下一行之间进行水平分割，返回 `true`。

如果没有找到这样的分割线，我们再从左到右遍历每一列，计算当前列之前所有列的元素之和 $\textit{pre}$，如果 $\textit{pre} \times 2 = s$，且当前列不是最后一列，则说明可以在当前列和下一列之间进行垂直分割，返回 `true`。

如果没有找到这样的分割线，则返回 `false`。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration + Prefix Sum

> **Thinking**
>
> A single horizontal or vertical cut must split the grid into two blocks of equal sum. An odd total is impossible.
>
> Scan row prefix sums; a cut after a row is legal when the prefix is half the total and the row is not the last. Repeat on columns. A running sum is enough — no full prefix matrix is required.

First, we calculate the sum of all elements in the matrix, denoted as $s$. If $s$ is odd, it is impossible to divide the matrix into two parts with equal sums, so we directly return `false`.

If $s$ is even, we can enumerate all possible partition lines to check if there exists a line that divides the matrix into two parts with equal sums.

We traverse each row from top to bottom, calculating the sum of all elements in the rows above the current row, denoted as $\textit{pre}$. If $\textit{pre} \times 2 = s$ and the current row is not the last row, it means we can perform a horizontal partition between the current row and the next row, so we return `true`.

If no such partition line is found, we traverse each column from left to right, calculating the sum of all elements in the columns to the left of the current column, denoted as $\textit{pre}$. If $\textit{pre} \times 2 = s$ and the current column is not the last column, it means we can perform a vertical partition between the current column and the next column, so we return `true`.

If no such partition line is found, we return `false`.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["求和所有矩阵元素记为 total"]
    A --> B{"total 为奇数?"}
    B -->|"是"| Z(["无法等分返回 false"])
    B -->|"否"| C["自上而下累加行前缀和查是否等于 total/2"]
    C --> D["自左向右累加列前缀和查是否等于 total/2"]
    D --> E(["存在合法分割线返回 true 否则 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3546 Equal Sum Grid Partition I.js](./3546%20Equal%20Sum%20Grid%20Partition%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-sum-grid-partition-i/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function canPartitionGrid(grid) {
    let s = 0;
    for (const row of grid){
        s += row.reduce((a, b)=>a + b, 0);
    }
    if (s % 2 !== 0) {
        return false;
    }
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    let pre = 0;
    for(let i = 0; i < m; ++i){
        pre += grid[i].reduce((a, b)=>a + b, 0);
        if (pre * 2 === s && i + 1 < m) {
            return true;
        }
    }
    pre = 0;
    for(let j = 0; j < n; ++j){
        for(let i = 0; i < m; ++i){
            pre += grid[i][j];
        }
        if (pre * 2 === s && j + 1 < n) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3546 Equal Sum Grid Partition I.go](./3546%20Equal%20Sum%20Grid%20Partition%20I.go)

```go
// @desc see:https://leetcode.com/problems/equal-sum-grid-partition-i/description/

func canPartitionGrid(grid [][]int) bool {
	s := 0
	for _, row := range grid {
		for _, x := range row {
			s += x
		}
	}
	if s%2 != 0 {
		return false
	}
	m, n := len(grid), len(grid[0])
	pre := 0
	for i, row := range grid {
		for _, x := range row {
			pre += x
		}
		if pre*2 == s && i+1 < m {
			return true
		}
	}
	pre = 0
	for j := 0; j < n; j++ {
		for i := 0; i < m; i++ {
			pre += grid[i][j]
		}
		if pre*2 == s && j+1 < n {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[3546 Equal Sum Grid Partition I.rs](./3546%20Equal%20Sum%20Grid%20Partition%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-sum-grid-partition-i/description/

impl Solution {
    pub fn can_partition_grid(grid: Vec<Vec<i32>>) -> bool {
        let mut s: i64 = 0;
        for row in &grid {
            for &x in row {
                s += x as i64;
            }
        }

        if s % 2 != 0 {
            return false;
        }

        let m = grid.len();
        let n = grid[0].len();

        let mut pre: i64 = 0;
        for i in 0..m {
            for &x in &grid[i] {
                pre += x as i64;
            }
            if pre * 2 == s && i + 1 < m {
                return true;
            }
        }

        pre = 0;
        for j in 0..n {
            for i in 0..m {
                pre += grid[i][j] as i64;
            }
            if pre * 2 == s && j + 1 < n {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3546](https://leetcode.cn/problems/equal-sum-grid-partition-i/description/) · [LeetCode #3546](https://leetcode.com/problems/equal-sum-grid-partition-i/description/)。
