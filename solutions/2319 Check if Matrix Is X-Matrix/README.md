# [2319. 判断矩阵是否是一个 X 矩阵 (Check if Matrix Is X-Matrix)](https://leetcode.cn/problems/check-if-matrix-is-x-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-matrix-is-x-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/) | 源码：[JavaScript](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.js) · [Go](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.go) · [Rust](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.rs)

## 题目描述

<p>如果一个正方形矩阵满足下述 <strong>全部</strong> 条件，则称之为一个 <strong>X 矩阵</strong> ：</p>

<ol>
	<li>矩阵对角线上的所有元素都 <strong>不是 0</strong></li>
	<li>矩阵中所有其他元素都是 <strong>0</strong></li>
</ol>

<p>给你一个大小为 <code>n x n</code> 的二维整数数组 <code>grid</code> ，表示一个正方形矩阵。如果<em> </em><code>grid</code><em> </em>是一个 <strong>X 矩阵 </strong>，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1.jpg" style="width: 311px; height: 320px;">
<pre><strong>输入：</strong>grid = [[2,0,0,1],[0,3,1,0],[0,5,2,0],[4,0,0,2]]
<strong>输出：</strong>true
<strong>解释：</strong>矩阵如上图所示。
X 矩阵应该满足：绿色元素（对角线上）都不是 0 ，红色元素都是 0 。
因此，grid 是一个 X 矩阵。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2.jpg" style="width: 238px; height: 246px;">
<pre><strong>输入：</strong>grid = [[5,7,0],[0,3,1],[0,5,0]]
<strong>输出：</strong>false
<strong>解释：</strong>矩阵如上图所示。
X 矩阵应该满足：绿色元素（对角线上）都不是 0 ，红色元素都是 0 。
因此，grid 不是一个 X 矩阵。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>3 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $X$ 矩阵要求两条对角线上非零、其余位置为零。 $n \le 100$，扫描每个格子即可判定。
>
> 下标满足 $i=j$ 或 $i+j=n-1$ 时拒绝 $0$，否则拒绝非零。中途失败立即返回，无需额外结构。

我们可以直接遍历矩阵，对于每个元素，判断其是否满足 $X$ 矩阵的条件。若不满足，直接返回 $\textit{false}$；若遍历完所有元素都满足，返回 $\textit{true}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为矩阵的行数或列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> An X-matrix needs nonzero diagonals and zeros elsewhere. $n \le 100$, so a full scan decides it.
>
> If $i=j$ or $i+j=n-1$, reject a zero; otherwise reject a nonzero. Return as soon as a cell fails; no extra structure is required.

We can directly traverse the matrix and check if each element satisfies the conditions of an $X$ matrix. If any element does not satisfy the conditions, return $\textit{false}$ immediately. If all elements satisfy the conditions after traversal, return $\textit{true}$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the number of rows or columns of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 阶方阵 grid"]) --> A["双层遍历坐标 (i, j)"]
    A --> B{"i = j 或 i + j = n - 1?"}
    B -->|"是"| C{"grid[i][j] 等于 0?"}
    B -->|"否"| D{"grid[i][j] 不等于 0?"}
    C -->|"是"| F(["提前返回 false"])
    D -->|"是"| F
    C -->|"否"| A
    D -->|"否"| A
    A -->|"全部通过"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2319 Check if Matrix Is X-Matrix.js](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function checkXMatrix(grid) {
    const n = grid.length;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (i == j || i + j == n - 1) {
                if (!grid[i][j]) {
                    return false;
                }
            } else if (grid[i][j]) {
                return false;
            }
        }
    }
    return true;
}
```

### Go

> 源码：[2319 Check if Matrix Is X-Matrix.go](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.go)

```go
// @desc see:https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/

func checkXMatrix(grid [][]int) bool {
	for i, row := range grid {
		for j, v := range row {
			if i == j || i+j == len(row)-1 {
				if v == 0 {
					return false
				}
			} else if v != 0 {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[2319 Check if Matrix Is X-Matrix.rs](./2319%20Check%20if%20Matrix%20Is%20X-Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/

impl Solution {
    pub fn check_x_matrix(grid: Vec<Vec<i32>>) -> bool {
        let n = grid.len();
        for i in 0..n {
            for j in 0..n {
                if i == j || i + j == n - 1 {
                    if grid[i][j] == 0 {
                        return false;
                    }
                } else if grid[i][j] != 0 {
                    return false;
                }
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2319](https://leetcode.cn/problems/check-if-matrix-is-x-matrix/description/) · [LeetCode #2319](https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/)。
