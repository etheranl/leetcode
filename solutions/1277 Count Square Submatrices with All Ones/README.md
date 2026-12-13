# [1277. 统计全为 1 的正方形子矩阵 (Count Square Submatrices with All Ones)](https://leetcode.cn/problems/count-square-submatrices-with-all-ones/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-square-submatrices-with-all-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-square-submatrices-with-all-ones/description/) | 源码：[JavaScript](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.js) · [Go](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.go) · [Rust](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.rs)

## 题目描述

<p>给你一个&nbsp;<code>m * n</code>&nbsp;的矩阵，矩阵中的元素不是 <code>0</code> 就是 <code>1</code>，请你统计并返回其中完全由 <code>1</code> 组成的 <strong>正方形</strong> 子矩阵的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>matrix =
[
&nbsp; [0,1,1,1],
&nbsp; [1,1,1,1],
&nbsp; [0,1,1,1]
]
<strong>输出：</strong>15
<strong>解释：</strong> 
边长为 1 的正方形有 <strong>10</strong> 个。
边长为 2 的正方形有 <strong>4</strong> 个。
边长为 3 的正方形有 <strong>1</strong> 个。
正方形的总数 = 10 + 4 + 1 = <strong>15</strong>.
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>matrix = 
[
  [1,0,1],
  [1,1,0],
  [1,1,0]
]
<strong>输出：</strong>7
<strong>解释：</strong>
边长为 1 的正方形有 <strong>6</strong> 个。 
边长为 2 的正方形有 <strong>1</strong> 个。
正方形的总数 = 6 + 1 = <strong>7</strong>.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length&nbsp;&lt;= 300</code></li>
	<li><code>1 &lt;= arr[0].length&nbsp;&lt;= 300</code></li>
	<li><code>0 &lt;= arr[i][j] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 统计全 $1$ 正方形个数， $m,n \le 300$，枚举每个正方形 $O(n^3)$ 偏慢。以 $(i,j)$ 为右下角的最大边长受限于上、左、左上三个位置的边长。
>
> $f[i][j]$ 为该边长，格子为 $1$ 时取三者最小再加一。每个这样的正方形贡献 $f[i][j]$ 个（边长 $1\ldots f$）。DP 把计数变成一遍填表。

我们定义 $f[i][j]$ 为以 $(i,j)$ 为右下角的正方形子矩阵的边长，初始时 $f[i][j] = 0$，答案为 $\sum_{i,j} f[i][j]$。

考虑 $f[i][j]$ 如何进行状态转移。

- 当 $\textit{matrix}[i][j] = 0$ 时，有 $f[i][j] = 0$。
- 当 $\textit{matrix}[i][j] = 1$ 时，状态 $f[i][j]$ 的值取决于其上、左、左上三个位置的值：
    - 如果 $i = 0$ 或 $j = 0$，则 $f[i][j] = 1$。
    - 否则 $f[i][j] = \min(f[i-1][j-1], f[i-1][j], f[i][j-1]) + 1$。

答案为 $\sum_{i,j} f[i][j]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We count all-$1$ squares. $m,n \le 300$, so enumerating squares is $O(n^3)$. The largest square cornered at $(i,j)$ is limited by the squares at the top, left, and top-left cells.
>
> $f[i][j]$ is that side length: if the cell is $1$, take the min of those three plus one. Each such square contributes $f[i][j]$ squares (sides $1\ldots f$). DP turns counting into one fill.

We define $f[i][j]$ as the side length of the square submatrix with $(i,j)$ as the bottom-right corner. Initially $f[i][j] = 0$, and the answer is $\sum_{i,j} f[i][j]$.

Consider how to perform state transition for $f[i][j]$.

- When $\textit{matrix}[i][j] = 0$, we have $f[i][j] = 0$.
- When $\textit{matrix}[i][j] = 1$, the value of state $f[i][j]$ depends on the values of the three positions above, left, and top-left:
    - If $i = 0$ or $j = 0$, then $f[i][j] = 1$.
    - Otherwise $f[i][j] = \min(f[i-1][j-1], f[i-1][j], f[i][j-1]) + 1$.

The answer is $\sum_{i,j} f[i][j]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 matrix"]) --> A["遍历每个格子 (i, j)"]
    A --> B{"matrix[i][j] = 1?"}
    B -->|"否"| A
    B -->|"是"| C["f[i][j] = min(上, 左, 左上) + 1"]
    C --> D["总和 ans 累加 f[i][j]"]
    D --> E{"遍历完矩阵?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回正方形总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1277 Count Square Submatrices with All Ones.js](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-square-submatrices-with-all-ones/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
var countSquares = function (matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    const f = Array.from({ length: m }, () => Array(n).fill(0));
    let ans = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === 0) {
                continue;
            }
            if (i === 0 || j === 0) {
                f[i][j] = 1;
            } else {
                f[i][j] = Math.min(f[i - 1][j - 1], Math.min(f[i - 1][j], f[i][j - 1])) + 1;
            }
            ans += f[i][j];
        }
    }

    return ans;
};
```

### Go

> 源码：[1277 Count Square Submatrices with All Ones.go](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/count-square-submatrices-with-all-ones/description/

func countSquares(matrix [][]int) int {
	m, n, ans := len(matrix), len(matrix[0]), 0
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	for i, row := range matrix {
		for j, v := range row {
			if v == 0 {
				continue
			}
			if i == 0 || j == 0 {
				f[i][j] = 1
			} else {
				f[i][j] = min(f[i-1][j-1], min(f[i-1][j], f[i][j-1])) + 1
			}
			ans += f[i][j]
		}
	}
	return ans
}
```

### Rust

> 源码：[1277 Count Square Submatrices with All Ones.rs](./1277%20Count%20Square%20Submatrices%20with%20All%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/count-square-submatrices-with-all-ones/description/

impl Solution {
    pub fn count_squares(matrix: Vec<Vec<i32>>) -> i32 {
        let m = matrix.len();
        let n = matrix[0].len();
        let mut f = vec![vec![0; n]; m];
        let mut ans = 0;

        for i in 0..m {
            for j in 0..n {
                if matrix[i][j] == 0 {
                    continue;
                }
                if i == 0 || j == 0 {
                    f[i][j] = 1;
                } else {
                    f[i][j] =
                        std::cmp::min(f[i - 1][j - 1], std::cmp::min(f[i - 1][j], f[i][j - 1])) + 1;
                }
                ans += f[i][j];
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1277](https://leetcode.cn/problems/count-square-submatrices-with-all-ones/description/) · [LeetCode #1277](https://leetcode.com/problems/count-square-submatrices-with-all-ones/description/)。
