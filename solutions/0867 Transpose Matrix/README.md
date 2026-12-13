# [867. 转置矩阵 (Transpose Matrix)](https://leetcode.cn/problems/transpose-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/transpose-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transpose-matrix/description/) | 源码：[JavaScript](./867%20Transpose%20Matrix.js) · [Go](./867%20Transpose%20Matrix.go) · [Rust](./867%20Transpose%20Matrix.rs)

## 题目描述

<p>给你一个二维整数数组 <code>matrix</code>， 返回 <code>matrix</code> 的 <strong>转置矩阵</strong> 。</p>

<p>矩阵的 <strong>转置</strong> 是指将矩阵的主对角线翻转，交换矩阵的行索引与列索引。</p>

<p><img alt="" src="./images/hint_transpose.png" style="width: 600px; height: 197px;" /></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>[[1,4,7],[2,5,8],[3,6,9]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1,2,3],[4,5,6]]
<strong>输出：</strong>[[1,4],[2,5],[3,6]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 1000</code></li>
	<li><code>1 <= m * n <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> <= matrix[i][j] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 转置即行列互换。矩阵规模有限，按列取出再组成新行即可，无需原地交换。
>
> 对矩阵做 $\textit{zip}$ 展开，每一列变成新的一行。

我们记矩阵 $\textit{matrix}$ 的行数为 $m$，列数为 $n$。根据转置的定义，转置后的矩阵 $\textit{ans}$ 的行数为 $n$，列数为 $m$。

对于 $\textit{ans}$ 中的任意位置 $(i,j)$，其对应于矩阵 $\textit{matrix}$ 中的位置 $(j,i)$。因此，我们遍历矩阵 $\textit{matrix}$ 中的每个元素，将其转置到 $\textit{ans}$ 中相应的位置。

遍历结束后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{matrix}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A transpose swaps rows and columns. The matrix is small enough to build a new one; in-place swaps are unnecessary.
>
> $\textit{zip}$ over the matrix turns each column into a new row.

Let $m$ be the number of rows and $n$ be the number of columns in the matrix $\textit{matrix}$. According to the definition of transpose, the transposed matrix $\textit{ans}$ will have $n$ rows and $m$ columns.

For any position $(i, j)$ in $\textit{ans}$, it corresponds to the position $(j, i)$ in the matrix $\textit{matrix}$. Therefore, we traverse each element in the matrix $\textit{matrix}$ and transpose it to the corresponding position in $\textit{ans}$.

After the traversal, we return $\textit{ans}$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the matrix $\textit{matrix}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 矩阵 matrix"]) --> A["分配 n × m 的结果矩阵 ans"]
    A --> B["双层循环遍历新坐标 (i, j)"]
    B --> C["赋值 ans[i][j] = matrix[j][i]"]
    C --> D{"是否填满所有位置?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回转置矩阵 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[867 Transpose Matrix.js](./867%20Transpose%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transpose-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var transpose = function (matrix) {
    const [m, n] = [matrix.length, matrix[0].length];
    const ans = Array.from({ length: n }, () => Array(m).fill(0));
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < m; ++j) {
            ans[i][j] = matrix[j][i];
        }
    }
    return ans;
};
```

### Go

> 源码：[867 Transpose Matrix.go](./867%20Transpose%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/transpose-matrix/description/

func transpose(matrix [][]int) [][]int {
	m, n := len(matrix), len(matrix[0])
	ans := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, m)
		for j := range ans[i] {
			ans[i][j] = matrix[j][i]
		}
	}
	return ans
}
```

### Rust

> 源码：[867 Transpose Matrix.rs](./867%20Transpose%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/transpose-matrix/description/

impl Solution {
    pub fn transpose(matrix: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let columns = matrix.first().map_or(0, Vec::len);

        (0..columns)
            .map(|i| matrix.iter().map(|row| row[i]).collect())
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #867](https://leetcode.cn/problems/transpose-matrix/description/) · [LeetCode #867](https://leetcode.com/problems/transpose-matrix/description/)。
