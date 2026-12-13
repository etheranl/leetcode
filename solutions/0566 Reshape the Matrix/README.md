# [566. 重塑矩阵 (Reshape the Matrix)](https://leetcode.cn/problems/reshape-the-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/reshape-the-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reshape-the-matrix/description/) | 源码：[JavaScript](./566%20Reshape%20the%20Matrix.js) · [Go](./566%20Reshape%20the%20Matrix.go) · [Rust](./566%20Reshape%20the%20Matrix.rs)

## 题目描述

<p>在 MATLAB 中，有一个非常有用的函数 <code>reshape</code> ，它可以将一个&nbsp;<code>m x n</code> 矩阵重塑为另一个大小不同（<code>r x c</code>）的新矩阵，但保留其原始数据。</p>

<p>给你一个由二维数组 <code>mat</code> 表示的&nbsp;<code>m x n</code> 矩阵，以及两个正整数 <code>r</code> 和 <code>c</code> ，分别表示想要的重构的矩阵的行数和列数。</p>

<p>重构后的矩阵需要将原始矩阵的所有元素以相同的<strong> 行遍历顺序 </strong>填充。</p>

<p>如果具有给定参数的 <code>reshape</code> 操作是可行且合理的，则输出新的重塑矩阵；否则，输出原始矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/reshape1-grid.jpg" style="width: 613px; height: 173px;" />
<pre>
<strong>输入：</strong>mat = [[1,2],[3,4]], r = 1, c = 4
<strong>输出：</strong>[[1,2,3,4]]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/reshape2-grid.jpg" style="width: 453px; height: 173px;" />
<pre>
<strong>输入：</strong>mat = [[1,2],[3,4]], r = 2, c = 4
<strong>输出：</strong>[[1,2],[3,4]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>-1000 &lt;= mat[i][j] &lt;= 1000</code></li>
	<li><code>1 &lt;= r, c &lt;= 300</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 重塑只是按行优先把元素重新切成 $r \times c$。元素总数对不上则无法重塑，返回原矩阵。
>
> 二维下标与一维序号一一对应：新位置 $i$ 来自原矩阵的 $i//n,\ i\% n$，写入 $i//c,\ i\% c$。一次线性搬运即可。

我们先获取原矩阵的行数和列数，分别记为 $m$ 和 $n$。如果 $m \times n \neq r \times c$，则无法重塑矩阵，直接返回原矩阵。

否则，我们创建一个新矩阵，新矩阵的行数为 $r$，列数为 $c$。我们从原矩阵的第一个元素开始，按照行优先的顺序遍历原矩阵的所有元素，将遍历到的元素按顺序放入新矩阵中。

遍历完原矩阵的所有元素后，我们即可得到答案。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是原矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Reshape is a row-major relayout into $r \times c$. If the product of dimensions differs, return the original matrix.
>
> A linear index $i$ reads `mat[i // n][i % n]` and writes `ans[i // c][i % c]`. One pass copies every element.

First, we get the number of rows and columns of the original matrix, denoted as $m$ and $n$ respectively. If $m \times n \neq r \times c$, then the matrix cannot be reshaped, and we return the original matrix directly.

Otherwise, we create a new matrix with $r$ rows and $c$ columns. Starting from the first element of the original matrix, we traverse all elements in row-major order and place the traversed elements into the new matrix in order.

After traversing all elements of the original matrix, we get the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the original matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat 与目标维度 r, c"]) --> A["获取原尺寸 m, n"]
    A --> B{"m × n 等于 r × c?"}
    B -->|"否"| C(["返回原矩阵 mat"])
    B -->|"是"| D["按行序遍历 i = 0..m×n-1"]
    D --> E["result[i//c][i%c] = mat[i//n][i%n]"]
    E --> Z(["返回重塑矩阵 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[566 Reshape the Matrix.js](./566%20Reshape%20the%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reshape-the-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @return {number[][]}
 */
var matrixReshape = function (mat, r, c) {
  const m = mat.length, n = mat[0].length;
  if (m * n !== r * c) return mat;
  const result = Array.from({ length: r }, () => new Array(c));
  for (let i = 0; i < m * n; i++) result[Math.floor(i / c)][i % c] = mat[Math.floor(i / n)][i % n];
  return result;
};
```

### Go

> 源码：[566 Reshape the Matrix.go](./566%20Reshape%20the%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/reshape-the-matrix/description/

func matrixReshape(mat [][]int, r int, c int) [][]int {
	m, n := len(mat), len(mat[0])
	if m*n != r*c {
		return mat
	}
	ans := make([][]int, r)
	for i := range ans {
		ans[i] = make([]int, c)
	}
	for i := 0; i < m*n; i++ {
		ans[i/c][i%c] = mat[i/n][i%n]
	}
	return ans
}
```

### Rust

> 源码：[566 Reshape the Matrix.rs](./566%20Reshape%20the%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/reshape-the-matrix/description/

impl Solution {
    pub fn matrix_reshape(mat: Vec<Vec<i32>>, r: i32, c: i32) -> Vec<Vec<i32>> {
        let r = r as usize;
        let c = c as usize;
        let m = mat.len();
        let n = mat[0].len();
        if m * n != r * c {
            return mat;
        }
        let mut i = 0;
        let mut j = 0;
        (0..r)
            .into_iter()
            .map(|_| {
                (0..c)
                    .into_iter()
                    .map(|_| {
                        let res = mat[i][j];
                        j += 1;
                        if j == n {
                            j = 0;
                            i += 1;
                        }
                        res
                    })
                    .collect()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #566](https://leetcode.cn/problems/reshape-the-matrix/description/) · [LeetCode #566](https://leetcode.com/problems/reshape-the-matrix/description/)。
