# [766. 托普利茨矩阵 (Toeplitz Matrix)](https://leetcode.cn/problems/toeplitz-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/toeplitz-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/toeplitz-matrix/description/) | 源码：[JavaScript](./766%20Toeplitz%20Matrix.js) · [Go](./766%20Toeplitz%20Matrix.go) · [Rust](./766%20Toeplitz%20Matrix.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>matrix</code> 。如果这个矩阵是托普利茨矩阵，返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> 。</em></p>

<p>如果矩阵上每一条由左上到右下的对角线上的元素都相同，那么这个矩阵是<em> </em><strong>托普利茨矩阵</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1.jpg" style="width: 322px; height: 242px;" />
<pre>
<strong>输入：</strong>matrix = [[1,2,3,4],[5,1,2,3],[9,5,1,2]]
<strong>输出：</strong>true
<strong>解释：</strong>
在上述矩阵中, 其对角线为: 
"[9]", "[5, 5]", "[1, 1, 1]", "[2, 2, 2]", "[3, 3]", "[4]"。 
各条对角线上的所有元素均相同, 因此答案是 True 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2.jpg" style="width: 162px; height: 162px;" />
<pre>
<strong>输入：</strong>matrix = [[1,2],[2,2]]
<strong>输出：</strong>false
<strong>解释：</strong>
对角线 "[1, 2]" 上的元素不同。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 20</code></li>
	<li><code>0 <= matrix[i][j] <= 99</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong></p>

<ul>
	<li>如果矩阵存储在磁盘上，并且内存有限，以至于一次最多只能将矩阵的一行加载到内存中，该怎么办？</li>
	<li>如果矩阵太大，以至于一次只能将不完整的一行加载到内存中，该怎么办？</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 托普利茨矩阵要求每条对角线元素相同，即每个格子等于左上角。行列至多 $20$，逐格比较即可。
>
> 从 $(1,1)$ 扫到右下，任一处与 $(i-1,j-1)$ 不同则否。首行首列没有左上，不必检查。

根据题目描述，托普利茨矩阵的特点是：矩阵中每个元素都与其左上角的元素相等。因此，我们只需要遍历矩阵中的每个元素，检查它是否与左上角的元素相等即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> A Toeplitz matrix has equal diagonals, i.e. every cell equals its upper-left neighbor. The grid is at most $20\times 20$.
>
> Scan from $(1,1)$; fail if $\textit{matrix}[i][j]\ne \textit{matrix}[i-1][j-1]$. The first row and column have no predecessor.

According to the problem description, the characteristic of a Toeplitz matrix is that each element is equal to the element in its upper left corner. Therefore, we only need to iterate through each element in the matrix and check if it is equal to the element in its upper left corner.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix"]) --> A["从第 1 行第 1 列起遍历格子 (i, j)"]
    A --> B{"matrix[i][j] 等于左上角 matrix[i-1][j-1]?"}
    B -->|"否"| C(["不满足托普利茨条件，返回 false"])
    B -->|"是"| D{"是否已遍历至矩阵末尾?"}
    D -->|"否"| A
    D -->|"是"| E(["全部相等，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[766 Toeplitz Matrix.js](./766%20Toeplitz%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/toeplitz-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
var isToeplitzMatrix = function (matrix) {
    const [m, n] = [matrix.length, matrix[0].length];
    for (let i = 1; i < m; ++i) {
        for (let j = 1; j < n; ++j) {
            if (matrix[i][j] !== matrix[i - 1][j - 1]) {
                return false;
            }
        }
    }
    return true;
};
```

### Go

> 源码：[766 Toeplitz Matrix.go](./766%20Toeplitz%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/toeplitz-matrix/description/

func isToeplitzMatrix(matrix [][]int) bool {
	m, n := len(matrix), len(matrix[0])
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] != matrix[i-1][j-1] {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[766 Toeplitz Matrix.rs](./766%20Toeplitz%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/toeplitz-matrix/description/

impl Solution {
    pub fn is_toeplitz_matrix(matrix: Vec<Vec<i32>>) -> bool {
        let (m, n) = (matrix.len(), matrix[0].len());
        for i in 1..m {
            for j in 1..n {
                if matrix[i][j] != matrix[i - 1][j - 1] {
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
- 题目来源：[力扣中文 #766](https://leetcode.cn/problems/toeplitz-matrix/description/) · [LeetCode #766](https://leetcode.com/problems/toeplitz-matrix/description/)。
