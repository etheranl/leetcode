# [1727. 重新排列后的最大子矩阵 (Largest Submatrix With Rearrangements)](https://leetcode.cn/problems/largest-submatrix-with-rearrangements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-submatrix-with-rearrangements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/) | 源码：[JavaScript](./1727%20Largest%20Submatrix%20With%20Rearrangements.js) · [Go](./1727%20Largest%20Submatrix%20With%20Rearrangements.go) · [Rust](./1727%20Largest%20Submatrix%20With%20Rearrangements.rs)

## 题目描述

<p>给你一个二进制矩阵&nbsp;<code>matrix</code>&nbsp;，它的大小为&nbsp;<code>m x n</code>&nbsp;，你可以将 <code>matrix</code>&nbsp;中的 <strong>列</strong>&nbsp;按任意顺序重新排列。</p>

<p>请你返回最优方案下将 <code>matrix</code>&nbsp;重新排列后，全是 <code>1</code>&nbsp;的最大子矩阵面积。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/screenshot-2020-12-30-at-40536-pm.png" style="width: 300px; height: 144px;" /></strong></p>

<pre>
<b>输入：</b>matrix = [[0,0,1],[1,1,1],[1,0,1]]
<b>输出：</b>4
<b>解释：</b>你可以按照上图方式重新排列矩阵的每一列。
最大的全 1 子矩阵是上图中加粗的部分，面积为 4 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/screenshot-2020-12-30-at-40852-pm.png" style="width: 500px; height: 62px;" /></p>

<pre>
<b>输入：</b>matrix = [[1,0,1,0,1]]
<b>输出：</b>3
<b>解释：</b>你可以按照上图方式重新排列矩阵的每一列。
最大的全 1 子矩阵是上图中加粗的部分，面积为 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>matrix = [[1,1,0],[1,0,1]]
<b>输出：</b>2
<b>解释：</b>由于你只能整列整列重新排布，所以没有比面积为 2 更大的全 1 子矩形。</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>matrix = [[0,0],[0,0]]
<b>输出：</b>0
<b>解释：</b>由于矩阵中没有 1 ，没有任何全 1 的子矩阵，所以面积为 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>matrix[i][j]</code>&nbsp;要么是&nbsp;<code>0</code>&nbsp;，要么是&nbsp;<code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 排序

> **思考**
>
> 列可任意重排，求全 $1$ 子矩阵的最大面积。 $m\cdot n\le 10^5$，不能对每种排列枚举。
>
> 重排只改列序，不改一列里向上连续 $1$ 的高度。把每个 $1$ 改写成向上高度后，同一行的高度可当作柱状图。
>
> 每行降序排序，第 $k$ 大高度 $v$ 可与前 $k$ 列组成高为 $v$ 的全 $1$ 矩阵，面积 $k\cdot v$。对所有行取最大。

由于题目中矩阵是按列进行重排，因此，我们可以先对矩阵的每一列进行预处理。

对于每个值为 $1$ 的元素，我们更新其值为该元素向上的最大连续的 $1$ 的个数，即 $\textit{matrix}[i][j]=\textit{matrix}[i-1][j]+1$。

接下来，我们可以对更新后的矩阵的每一行进行排序。然后遍历每一行，计算以该行作为底边的最大全 $1$ 子矩阵的面积。具体计算逻辑如下：

对于矩阵的某一行，我们记第 $k$ 大元素的值为 $\textit{val}_k$，其中 $k \geq 1$，那么该行至少有 $k$ 个元素不小于 $\textit{val}_k$，组成的全 $1$ 子矩阵面积为 $\textit{val}_k \times k$。从大到小遍历矩阵该行的每个元素，取 $\textit{val}_k \times k$ 的最大值，更新答案。

时间复杂度 $O(mn \log n)$，空间复杂度 $O(\log n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Preprocessing + Sorting

> **Thinking**
>
> Columns may be reordered; we want the largest all-ones submatrix. $m\cdot n\le 10^5$ forbids trying permutations.
>
> Reordering changes column order, not the upward run of ones in a column. After rewriting each $1$ as that height, a row is a histogram.
>
> Sort the row descending. The $k$-th largest height $v$ forms a $v\times k$ all-ones block. Take the maximum over rows.

Since the matrix can be rearranged by columns, we can preprocess each column of the matrix first.

For each element with value $1$, we update its value to the maximum number of consecutive $1$s above it (including itself), i.e., $\textit{matrix}[i][j] = \textit{matrix}[i-1][j] + 1$.

Next, we sort each row of the updated matrix. Then we traverse each row and compute the maximum area of an all-$1$ submatrix with that row as the bottom edge. The detailed calculation is as follows:

For a given row, let the $k$-th largest element be $\textit{val}_k$, where $k \geq 1$. Then there are at least $k$ elements in that row no less than $\textit{val}_k$, forming an all-$1$ submatrix with area $\textit{val}_k \times k$. We iterate through the elements of the row from largest to smallest, take the maximum value of $\textit{val}_k \times k$, and update the answer.

The time complexity is $O(mn \log n)$, and the space complexity is $O(\log n)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 matrix"]) --> A["按列累加向上连续 1 的高度，更新 matrix[i][j]"]
    A --> B["初始化最大面积 ans = 0"]
    B --> C["逐行取出高度并降序排列"]
    C --> D["枚举列排名 k（1..n），高度为 row[k-1]"]
    D --> E["用面积 k * row[k-1] 更新 ans"]
    E --> C
    C --> Z(["返回最大子矩阵面积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1727 Largest Submatrix With Rearrangements.js](./1727%20Largest%20Submatrix%20With%20Rearrangements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
function largestSubmatrix(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    for(let i = 1; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (matrix[i][j] !== 0) {
                matrix[i][j] = matrix[i - 1][j] + 1;
            }
        }
    }
    let ans = 0;
    for (const row of matrix){
        row.sort((a, b)=>b - a);
        for(let j = 0; j < n; ++j){
            ans = Math.max(ans, (j + 1) * row[j]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1727 Largest Submatrix With Rearrangements.go](./1727%20Largest%20Submatrix%20With%20Rearrangements.go)

```go
// @desc see:https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/

func largestSubmatrix(matrix [][]int) int {
	m, n := len(matrix), len(matrix[0])
	for i := 1; i < m; i++ {
		for j := 0; j < n; j++ {
			if matrix[i][j] == 1 {
				matrix[i][j] = matrix[i-1][j] + 1
			}
		}
	}
	ans := 0
	for _, row := range matrix {
		sort.Ints(row)
		for j, k := n-1, 1; j >= 0 && row[j] > 0; j, k = j-1, k+1 {
			ans = max(ans, row[j]*k)
		}
	}
	return ans
}
```

### Rust

> 源码：[1727 Largest Submatrix With Rearrangements.rs](./1727%20Largest%20Submatrix%20With%20Rearrangements.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/

impl Solution {
    pub fn largest_submatrix(mut matrix: Vec<Vec<i32>>) -> i32 {
        let m: usize = matrix.len();
        let n: usize = matrix[0].len();

        for i in 1..m {
            for j in 0..n {
                if matrix[i][j] != 0 {
                    matrix[i][j] = matrix[i - 1][j] + 1;
                }
            }
        }

        let mut ans: i32 = 0;

        for row in matrix.iter_mut() {
            row.sort_unstable_by(|a, b| b.cmp(a));
            for j in 0..n {
                ans = ans.max((j as i32 + 1) * row[j]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1727](https://leetcode.cn/problems/largest-submatrix-with-rearrangements/description/) · [LeetCode #1727](https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/)。
