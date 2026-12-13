# [240. 搜索二维矩阵 II (Search a 2D Matrix II)](https://leetcode.cn/problems/search-a-2d-matrix-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`分治`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/search-a-2d-matrix-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-a-2d-matrix-ii/description/) | 源码：[JavaScript](./240%20Search%20a%202D%20Matrix%20II.js) · [Go](./240%20Search%20a%202D%20Matrix%20II.go) · [Rust](./240%20Search%20a%202D%20Matrix%20II.rs)

## 题目描述

<p>编写一个高效的算法来搜索&nbsp;<code><em>m</em>&nbsp;x&nbsp;<em>n</em></code>&nbsp;矩阵 <code>matrix</code> 中的一个目标值 <code>target</code> 。该矩阵具有以下特性：</p>

<ul>
	<li>每行的元素从左到右升序排列。</li>
	<li>每列的元素从上到下升序排列。</li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>
<img alt="" src="./images/searchgrid2.jpg" />
<pre>
<b>输入：</b>matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5
<b>输出：</b>true
</pre>

<p><b>示例 2：</b></p>
<img alt="" src="./images/searchgrid.jpg" />
<pre>
<b>输入：</b>matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 20
<b>输出：</b>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= n, m &lt;= 300</code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= matrix[i][j] &lt;= 10<sup>9</sup></code></li>
	<li>每行的所有元素从左到右升序排列</li>
	<li>每列的所有元素从上到下升序排列</li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 每行、每列均递增，可对每一行二分查找 $\textit{target}$。行数为 $m$、列为 $n$ 时时间为 $O(m \log n)$，无需额外空间。

由于每一行的所有元素升序排列，因此，对于每一行，我们可以使用二分查找找到第一个大于等于 $\textit{target}$ 的元素，然后判断该元素是否等于 $\textit{target}$。如果等于 $\textit{target}$，说明找到了目标值，直接返回 $\textit{true}$。如果不等于 $\textit{target}$，说明这一行的所有元素都小于 $\textit{target}$，应该继续搜索下一行。

如果所有行都搜索完了，都没有找到目标值，说明目标值不存在，返回 $\textit{false}$。

时间复杂度 $O(m \log n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Each row (and column) is sorted, so we can binary-search $\textit{target}$ in every row. That is $O(m \log n)$ with no extra memory.

Since all elements in each row are sorted in ascending order, for each row, we can use binary search to find the first element greater than or equal to $\textit{target}$, and then check if that element is equal to $\textit{target}$. If it is equal to $\textit{target}$, it means the target value is found, and we return $\textit{true}$. If it is not equal to $\textit{target}$, it means all elements in this row are less than $\textit{target}$, and we should continue searching the next row.

If all rows have been searched and the target value is not found, it means the target value does not exist, and we return $\textit{false}$.

The time complexity is $O(m \log n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行列升序矩阵 matrix 与 target"]) --> A["逐行遍历 matrix 的每一行 row"]
    A --> B["在当前行二分查找首个 ≥ target 的下标"]
    B --> C{"该位置存在且值等于 target ?"}
    C -->|"是"| Z(["找到目标, 返回 true"])
    C -->|"否"| D{"是否还有下一行?"}
    D -->|"是"| A
    D -->|"否"| E(["全部行未命中, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[240 Search a 2D Matrix II.js](./240%20Search%20a%202D%20Matrix%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-a-2d-matrix-ii/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function (matrix, target) {
  let r = 0, c = matrix[0].length - 1;
  while (r < matrix.length && c >= 0) {
    if (matrix[r][c] === target) return true;
    if (matrix[r][c] > target) c--; else r++;
  }
  return false;
};
```

### Go

> 源码：[240 Search a 2D Matrix II.go](./240%20Search%20a%202D%20Matrix%20II.go)

```go
// @desc see:https://leetcode.com/problems/search-a-2d-matrix-ii/description/

func searchMatrix(matrix [][]int, target int) bool {
	for _, row := range matrix {
		j := sort.SearchInts(row, target)
		if j < len(matrix[0]) && row[j] == target {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[240 Search a 2D Matrix II.rs](./240%20Search%20a%202D%20Matrix%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/search-a-2d-matrix-ii/description/

use std::cmp::Ordering;

impl Solution {
    pub fn search_matrix(matrix: Vec<Vec<i32>>, target: i32) -> bool {
        let m = matrix.len();
        let n = matrix[0].len();
        let mut i = 0;
        let mut j = n;
        while i < m && j > 0 {
            match target.cmp(&matrix[i][j - 1]) {
                Ordering::Less => {
                    j -= 1;
                }
                Ordering::Greater => {
                    i += 1;
                }
                Ordering::Equal => {
                    return true;
                }
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #240](https://leetcode.cn/problems/search-a-2d-matrix-ii/description/) · [LeetCode #240](https://leetcode.com/problems/search-a-2d-matrix-ii/description/)。
