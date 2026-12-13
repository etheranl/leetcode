# [2536. 子矩阵元素加 1 (Increment Submatrices by One)](https://leetcode.cn/problems/increment-submatrices-by-one/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/increment-submatrices-by-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/increment-submatrices-by-one/description/) | 源码：[JavaScript](./2536%20Increment%20Submatrices%20by%20One.js) · [Go](./2536%20Increment%20Submatrices%20by%20One.go) · [Rust](./2536%20Increment%20Submatrices%20by%20One.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，表示最初有一个 <code>n x n</code> 、下标从 <strong>0</strong> 开始的整数矩阵 <code>mat</code> ，矩阵中填满了 0 。</p>

<p>另给你一个二维整数数组 <code>query</code> 。针对每个查询 <code>query[i] = [row1<sub>i</sub>, col1<sub>i</sub>, row2<sub>i</sub>, col2<sub>i</sub>]</code> ，请你执行下述操作：</p>

<ul>
	<li>找出 <strong>左上角</strong> 为 <code>(row1<sub>i</sub>, col1<sub>i</sub>)</code> 且 <strong>右下角</strong> 为 <code>(row2<sub>i</sub>, col2<sub>i</sub>)</code> 的子矩阵，将子矩阵中的 <strong>每个元素</strong> 加 <code>1</code> 。也就是给所有满足 <code>row1<sub>i</sub> &lt;= x &lt;= row2<sub>i</sub></code> 和 <code>col1<sub>i</sub> &lt;= y &lt;= col2<sub>i</sub></code> 的 <code>mat[x][y]</code> 加 <code>1</code> 。</li>
</ul>

<p>返回执行完所有操作后得到的矩阵 <code>mat</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/p2example11.png" style="width: 531px; height: 121px;" /></p>

<pre>
<strong>输入：</strong>n = 3, queries = [[1,1,2,2],[0,0,1,1]]
<strong>输出：</strong>[[1,1,0],[1,2,1],[0,1,1]]
<strong>解释：</strong>上图所展示的分别是：初始矩阵、执行完第一个操作后的矩阵、执行完第二个操作后的矩阵。
- 第一个操作：将左上角为 (1, 1) 且右下角为 (2, 2) 的子矩阵中的每个元素加 1 。 
- 第二个操作：将左上角为 (0, 0) 且右下角为 (1, 1) 的子矩阵中的每个元素加 1 。 
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/p2example22.png" style="width: 261px; height: 82px;" /></p>

<pre>
<strong>输入：</strong>n = 2, queries = [[0,0,1,1]]
<strong>输出：</strong>[[1,1],[1,1]]
<strong>解释：</strong>上图所展示的分别是：初始矩阵、执行完第一个操作后的矩阵。 
- 第一个操作：将矩阵中的每个元素加 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= row1<sub>i</sub> &lt;= row2<sub>i</sub> &lt; n</code></li>
	<li><code>0 &lt;= col1<sub>i</sub> &lt;= col2<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二维差分

> **思考**
>
> 要对若干子矩阵统一加一。若对每个查询遍历矩形内部， $q$ 与 $n$ 达 $500$ 时偏慢。
>
> 二维差分把一次矩形加一变成四个角上的 $O(1)$ 修改：左上 $+1$，右下外侧对角 $+1$，另外两角 $-1$。全部查询处理完后再做二维前缀和还原矩阵。

二维差分数组是一种用于高效处理二维数组区间更新的技巧。我们可以通过维护一个与原矩阵大小相同的差分矩阵来实现对子矩阵的快速更新。

假设我们有一个二维差分矩阵 $\textit{diff}$，初始时所有元素均为 $0$。对于每个查询 $[\textit{row1}, \textit{col1}, \textit{row2}, \textit{col2}]$，我们可以通过以下步骤更新差分矩阵：

1. 在位置 $(\textit{row1}, \textit{col1})$ 加 $1$。
2. 在位置 $(\textit{row2} + 1, \textit{col1})$ 减 $1$，前提是 $\textit{row2} + 1 < n$。
3. 在位置 $(\textit{row1}, \textit{col2} + 1)$ 减 $1$，前提是 $\textit{col2} + 1 < n$。
4. 在位置 $(\textit{row2} + 1, \textit{col2} + 1)$ 加 $1$，前提是 $\textit{row2} + 1 < n$ 且 $\textit{col2} + 1 < n$。

完成所有查询后，我们需要通过前缀和的方式将差分矩阵转换回原矩阵。即，对于每个位置 $(i, j)$，我们计算：

$$
\textit{mat}[i][j] = \textit{diff}[i][j] + (\textit{mat}[i-1][j] \text{ if } i > 0 \text{ else } 0) + (\textit{mat}[i][j-1] \text{ if } j > 0 \text{ else } 0) - (\textit{mat}[i-1][j-1] \text{ if } i > 0 \text{ and } j > 0 \text{ else } 0)
$$

时间复杂度 $O(m + n^2)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是 $\textit{queries}$ 的长度和给定的 $n$。

## Solution Explanation (English)

### Solution 1: 2D Difference Array

> **Thinking**
>
> Several submatrices must be incremented by one. Walking every cell of every query is heavy when both $q$ and $n$ reach $500$.
>
> A 2D difference array turns one rectangle increment into four $O(1)$ corner updates: $+1$ at the top-left, $+1$ just past the bottom-right, and $-1$ at the other two corners. A 2D prefix sum restores the matrix after all queries.

A 2D difference array is a technique used to efficiently handle range updates on 2D arrays. We can implement fast updates on submatrices by maintaining a difference matrix of the same size as the original matrix.

Suppose we have a 2D difference matrix $\textit{diff}$, initially with all elements set to $0$. For each query $[\textit{row1}, \textit{col1}, \textit{row2}, \textit{col2}]$, we can update the difference matrix through the following steps:

1. Increment position $(\textit{row1}, \textit{col1})$ by $1$.
2. Decrement position $(\textit{row2} + 1, \textit{col1})$ by $1$, provided that $\textit{row2} + 1 < n$.
3. Decrement position $(\textit{row1}, \textit{col2} + 1)$ by $1$, provided that $\textit{col2} + 1 < n$.
4. Increment position $(\textit{row2} + 1, \textit{col2} + 1)$ by $1$, provided that $\textit{row2} + 1 < n$ and $\textit{col2} + 1 < n$.

After completing all queries, we need to convert the difference matrix back to the original matrix using prefix sums. That is, for each position $(i, j)$, we calculate:

$$
\textit{mat}[i][j] = \textit{diff}[i][j] + (\textit{mat}[i-1][j] \text{ if } i > 0 \text{ else } 0) + (\textit{mat}[i][j-1] \text{ if } j > 0 \text{ else } 0) - (\textit{mat}[i-1][j-1] \text{ if } i > 0 \text{ and } j > 0 \text{ else } 0)
$$

The time complexity is $O(m + n^2)$, and the space complexity is $O(1)$, where $m$ and $n$ are the length of $\textit{queries}$ and the given $n$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵阶数 n 与查询数组 queries"]) --> A["初始化 n×n 二维差分矩阵 mat"]
    A --> B["遍历每个子矩阵查询 [x1, y1, x2, y2]"]
    B --> C["左上角 (x1, y1) +1，右边界与下边界外各 -1"]
    C --> D["右下对角外侧 (x2+1, y2+1) +1"]
    D --> E["计算二维前缀和还原各格最终数值"]
    E --> Z(["返回更新后的二维矩阵 mat"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2536 Increment Submatrices by One.js](./2536%20Increment%20Submatrices%20by%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/increment-submatrices-by-one/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[][]}
 */
function rangeAddQueries(n, queries) {
    const mat = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for (const [x1, y1, x2, y2] of queries){
        mat[x1][y1] += 1;
        if (x2 + 1 < n) mat[x2 + 1][y1] -= 1;
        if (y2 + 1 < n) mat[x1][y2 + 1] -= 1;
        if (x2 + 1 < n && y2 + 1 < n) mat[x2 + 1][y2 + 1] += 1;
    }
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (i > 0) mat[i][j] += mat[i - 1][j];
            if (j > 0) mat[i][j] += mat[i][j - 1];
            if (i > 0 && j > 0) mat[i][j] -= mat[i - 1][j - 1];
        }
    }
    return mat;
}
```

### Go

> 源码：[2536 Increment Submatrices by One.go](./2536%20Increment%20Submatrices%20by%20One.go)

```go
// @desc see:https://leetcode.com/problems/increment-submatrices-by-one/description/

func rangeAddQueries(n int, queries [][]int) [][]int {
	mat := make([][]int, n)
	for i := range mat {
		mat[i] = make([]int, n)
	}
	for _, q := range queries {
		x1, y1, x2, y2 := q[0], q[1], q[2], q[3]
		mat[x1][y1]++
		if x2+1 < n {
			mat[x2+1][y1]--
		}
		if y2+1 < n {
			mat[x1][y2+1]--
		}
		if x2+1 < n && y2+1 < n {
			mat[x2+1][y2+1]++
		}
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if i > 0 {
				mat[i][j] += mat[i-1][j]
			}
			if j > 0 {
				mat[i][j] += mat[i][j-1]
			}
			if i > 0 && j > 0 {
				mat[i][j] -= mat[i-1][j-1]
			}
		}
	}
	return mat
}
```

### Rust

> 源码：[2536 Increment Submatrices by One.rs](./2536%20Increment%20Submatrices%20by%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/increment-submatrices-by-one/description/

impl Solution {
    pub fn range_add_queries(n: i32, queries: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = n as usize;
        let mut mat = vec![vec![0; n]; n];

        for q in queries {
            let (x1, y1, x2, y2) = (q[0] as usize, q[1] as usize, q[2] as usize, q[3] as usize);
            mat[x1][y1] += 1;
            if x2 + 1 < n {
                mat[x2 + 1][y1] -= 1;
            }
            if y2 + 1 < n {
                mat[x1][y2 + 1] -= 1;
            }
            if x2 + 1 < n && y2 + 1 < n {
                mat[x2 + 1][y2 + 1] += 1;
            }
        }

        for i in 0..n {
            for j in 0..n {
                if i > 0 {
                    mat[i][j] += mat[i - 1][j];
                }
                if j > 0 {
                    mat[i][j] += mat[i][j - 1];
                }
                if i > 0 && j > 0 {
                    mat[i][j] -= mat[i - 1][j - 1];
                }
            }
        }

        mat
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2536](https://leetcode.cn/problems/increment-submatrices-by-one/description/) · [LeetCode #2536](https://leetcode.com/problems/increment-submatrices-by-one/description/)。
