# [74. 搜索二维矩阵 (Search a 2D Matrix)](https://leetcode.cn/problems/search-a-2d-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/search-a-2d-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-a-2d-matrix/description/) | 源码：[JavaScript](./74%20Search%20a%202D%20Matrix.js) · [Go](./74%20Search%20a%202D%20Matrix.go) · [Rust](./74%20Search%20a%202D%20Matrix.rs)

## 题目描述

<p>给你一个满足下述两条属性的 <code>m x n</code> 整数矩阵：</p>

<ul>
	<li>每行中的整数从左到右按非严格递增顺序排列。</li>
	<li>每行的第一个整数大于前一行的最后一个整数。</li>
</ul>

<p>给你一个整数 <code>target</code> ，如果 <code>target</code> 在矩阵中，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>你必须编写一个时间复杂度为 <code>O(log(m * n))</code> 的解决方案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/mat.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/mat2.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>-10<sup>4</sup> &lt;= matrix[i][j], target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 逐格扫描需要 $O(mn)$ 时间。 $m, n \le 100$ 可以接受，但题目要求 $O(\log(mn))$。
>
> 二维矩阵本身不便直接二分，但每一行递增，且上一行末尾小于下一行开头，因此按行拼接后是长度为 $mn$ 的有序序列。将逻辑下标 $\textit{mid}$ 映射为 $\textit{matrix}[\lfloor \textit{mid}/n\rfloor][\textit{mid} \bmod n]$，即可在 $[0, mn-1]$ 上做一次二分，不必真正展开数组。

我们将二维矩阵逻辑展开，然后二分查找即可。

时间复杂度 $O(\log (mn))$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A full scan is $O(mn)$. $m,n \le 100$ would pass, but the problem asks for $O(\log(mn))$.
>
> Two dimensions hide a single binary search. Each row increases, and the last of row $i$ is less than the first of row $i+1$, so concatenating rows is a sorted array of length $mn$. Logical index $\textit{mid}$ maps to $\textit{matrix}[\lfloor \textit{mid}/n\rfloor][\textit{mid} \bmod n]$, so we binary-search $[0,mn-1]$ without materializing the flatten.

We can logically unfold the two-dimensional matrix and then perform binary search.

The time complexity is $O(\log(mn))$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix 与 target"]) --> A["初始化一维区间 lo = 0, hi = m×n - 1"]
    A --> B{"lo ≤ hi?"}
    B -->|"否"| F(["返回 false"])
    B -->|"是"| C["映射 mid 至 matrix[mid/n][mid%n]"]
    C --> D{"该值等于 target?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"小于 target"| E["收缩左界 lo = mid + 1"]
    D -->|"大于 target"| G["收缩右界 hi = mid - 1"]
    E --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[74 Search a 2D Matrix.js](./74%20Search%20a%202D%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-a-2d-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function (matrix, target) {
  const n = matrix[0].length;
  let lo = 0, hi = matrix.length * n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, value = matrix[Math.floor(mid / n)][mid % n];
    if (value === target) return true;
    if (value < target) lo = mid + 1; else hi = mid - 1;
  }
  return false;
};
```

### Go

> 源码：[74 Search a 2D Matrix.go](./74%20Search%20a%202D%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/search-a-2d-matrix/description/

func searchMatrix(matrix [][]int, target int) bool {
	m, n := len(matrix), len(matrix[0])
	left, right := 0, m*n-1
	for left < right {
		mid := (left + right) >> 1
		x, y := mid/n, mid%n
		if matrix[x][y] >= target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return matrix[left/n][left%n] == target
}
```

### Rust

> 源码：[74 Search a 2D Matrix.rs](./74%20Search%20a%202D%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/search-a-2d-matrix/description/

impl Solution {
    pub fn search_matrix(matrix: Vec<Vec<i32>>, target: i32) -> bool {
        let m = matrix.len();
        let n = matrix[0].len();
        let mut left = 0;
        let mut right = m * n - 1;
        while left < right {
            let mid = (left + right) >> 1;
            let x = mid / n;
            let y = mid % n;
            if matrix[x][y] >= target {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        matrix[left / n][left % n] == target
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #74](https://leetcode.cn/problems/search-a-2d-matrix/description/) · [LeetCode #74](https://leetcode.com/problems/search-a-2d-matrix/description/)。
