# [311. 稀疏矩阵的乘法 (Sparse Matrix Multiplication) 🔒](https://leetcode.cn/problems/sparse-matrix-multiplication/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`线性代数`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/sparse-matrix-multiplication/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sparse-matrix-multiplication/description/) | 源码：[JavaScript](./311%20Sparse%20Matrix%20Multiplication.js) · [Go](./311%20Sparse%20Matrix%20Multiplication.go) · [Rust](./311%20Sparse%20Matrix%20Multiplication.rs)

## 题目描述

<p>给定两个&nbsp;<a href="https://baike.baidu.com/item/%E7%A8%80%E7%96%8F%E7%9F%A9%E9%98%B5" target="_blank">稀疏矩阵</a>&nbsp;：大小为 <code>m x k</code> 的稀疏矩阵 <code>mat1</code> 和大小为 <code>k x n</code> 的稀疏矩阵 <code>mat2</code> ，返回 <code>mat1 x mat2</code> 的结果。你可以假设乘法总是可能的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/mult-grid.jpg" style="height: 142px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>mat1 = [[1,0,0],[-1,0,3]], mat2 = [[7,0,0],[0,0,0],[0,0,1]]
<strong>输出：</strong>[[7,0,0],[-7,0,3]]
</pre>

<p><strong>&nbsp;示例 2:</strong></p>

<pre>
<b>输入：</b>mat1 = [[0]], mat2 = [[0]]
<b>输出：</b>[[0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == mat1.length</code></li>
	<li><code>k == mat1[i].length == mat2.length</code></li>
	<li><code>n == mat2[i].length</code></li>
	<li><code>1 &lt;= m, n, k &lt;= 100</code></li>
	<li><code>-100 &lt;= mat1[i][j], mat2[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接相乘

> **思考**
>
> 矩阵乘法按定义对每个 $(i,j)$ 累加 $k$ 维内积，规模受约束时 $O(mnk)$ 可接受。稀疏矩阵中大量乘积为零，但仍按三层循环完整计算。
>
> 为此先写出三重循环，保证语义正确，再考虑跳过零元。

我们可以直接按照矩阵乘法的定义，计算出结果矩阵中的每一个元素。

时间复杂度 $O(mnk)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{mat1}$ 的行数和矩阵 $\textit{mat2}$ 的列数，而 $k$ 是矩阵 $\textit{mat1}$ 的列数或矩阵 $\textit{mat2}$ 的行数。

## Solution Explanation (English)

### Solution 1: Direct Multiplication

> **Thinking**
>
> By definition each $(i,j)$ is a $k$-fold inner product; $O(mnk)$ is acceptable under the limits. Zeros still participate in the triple loop.
>
> Write the three loops first so the product is correct, then skip zeros in the next method.

We can directly calculate each element in the result matrix according to the definition of matrix multiplication.

The time complexity is $O(mnk)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows of matrix $\textit{mat1}$ and the number of columns of matrix $\textit{mat2}$ respectively, and $k$ is the number of columns of matrix $\textit{mat1}$ or the number of rows of matrix $\textit{mat2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入稀疏矩阵 mat1(m×k) 与 mat2(k×n)"]) --> A["初始化全零结果矩阵 ans(m×n)"]
    A --> B["外层枚举行 i = 0..m-1, 中层枚举列 j = 0..n-1"]
    B --> C["内层枚举公共维 p = 0..k-1"]
    C --> D["累加 ans[i][j] += mat1[i][p] × mat2[p][j]"]
    D --> C
    C -->|"全部完成"| Z(["返回乘积矩阵 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[311 Sparse Matrix Multiplication.js](./311%20Sparse%20Matrix%20Multiplication.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sparse-matrix-multiplication/description/
 */

function multiply(mat1, mat2) {
    const [m, n] = [
        mat1.length,
        mat2[0].length
    ];
    const ans = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            for(let k = 0; k < mat2.length; ++k){
                ans[i][j] += mat1[i][k] * mat2[k][j];
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[311 Sparse Matrix Multiplication.go](./311%20Sparse%20Matrix%20Multiplication.go)

```go
// @desc see:https://leetcode.com/problems/sparse-matrix-multiplication/description/

func multiply(mat1 [][]int, mat2 [][]int) [][]int {
	m, n := len(mat1), len(mat2[0])
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			for k := 0; k < len(mat2); k++ {
				ans[i][j] += mat1[i][k] * mat2[k][j]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[311 Sparse Matrix Multiplication.rs](./311%20Sparse%20Matrix%20Multiplication.rs)

```rust
// @desc see:https://leetcode.com/problems/sparse-matrix-multiplication/description/

impl Solution {
    pub fn multiply(a: Vec<Vec<i32>>, b: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let l = a.len();
        let m = b.len();
        let n = b[0].len();
        let mut res = vec![vec![0; n]; l];
        for i in 0..l {
            for j in 0..n {
                for k in 0..m {
                    res[i][j] += a[i][k] * b[k][j];
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #311](https://leetcode.cn/problems/sparse-matrix-multiplication/description/) · [LeetCode #311](https://leetcode.com/problems/sparse-matrix-multiplication/description/)。
