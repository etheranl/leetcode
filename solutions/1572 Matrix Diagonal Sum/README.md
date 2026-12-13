# [1572. 矩阵对角线元素的和 (Matrix Diagonal Sum)](https://leetcode.cn/problems/matrix-diagonal-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/matrix-diagonal-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/matrix-diagonal-sum/description/) | 源码：[JavaScript](./1572%20Matrix%20Diagonal%20Sum.js) · [Go](./1572%20Matrix%20Diagonal%20Sum.go) · [Rust](./1572%20Matrix%20Diagonal%20Sum.rs)

## 题目描述

<p>给你一个正方形矩阵 <code>mat</code>，请你返回矩阵对角线元素的和。</p>

<p>请你返回在矩阵主对角线上的元素和副对角线上且不在主对角线上元素的和。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp; 1：</strong></p>

<p><img alt="" src="./images/sample_1911.png" style="height:174px; width:336px" /></p>

<pre>
<strong>输入：</strong>mat = [[<strong>1</strong>,2,<strong>3</strong>],
&nbsp;           [4,<strong>5</strong>,6],
&nbsp;           [<strong>7</strong>,8,<strong>9</strong>]]
<strong>输出：</strong>25
<strong>解释：</strong>对角线的和为：1 + 5 + 9 + 3 + 7 = 25
请注意，元素 mat[1][1] = 5 只会被计算一次。
</pre>

<p><strong>示例&nbsp; 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[<strong>1</strong>,1,1,<strong>1</strong>],
&nbsp;           [1,<strong>1</strong>,<strong>1</strong>,1],
&nbsp;           [1,<strong>1</strong>,<strong>1</strong>,1],
&nbsp;           [<strong>1</strong>,1,1,<strong>1</strong>]]
<strong>输出：</strong>8
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>mat = [[<strong>5</strong>]]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == mat.length == mat[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：逐行遍历

> **思考**
>
> 求方阵主副对角线之和，中心在奇数阶时会被加两次。 $n$ 不大，按行各取两个对角元即可，注意中心只加一次。
>
> 第 $i$ 行主对角为 $\textit{row}[i]$，副对角为 $\textit{row}[n-i-1]$。当 $j=i$ 时只累加一个；否则两个都加。一遍行扫描完成。

我们可以遍历矩阵的每一行 $\textit{row}[i]$，对于每一行，我们可以计算出两个对角线上的元素，即 $\textit{row}[i][i]$ 和 $\textit{row}[i][n - i - 1]$，其中 $n$ 是矩阵的行数。如果 $i = n - i - 1$，则说明当前行的对角线上只有一个元素，否则有两个元素。我们将其加到答案中即可。
遍历完所有行后，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的行数。

## Solution Explanation (English)

### Solution 1: Row-by-Row Traversal

> **Thinking**
>
> Sum both diagonals of a square matrix; the center of an odd order would be counted twice. $n$ is small: take the two diagonal entries per row and skip the duplicate center.
>
> Row $i$ contributes $\textit{row}[i]$ and $\textit{row}[n-i-1]$. When those indices coincide, add once; otherwise add both. A single row scan finishes the sum.

We can traverse each row $\textit{row}[i]$ of the matrix. For each row, we calculate the elements on the two diagonals, i.e., $\textit{row}[i][i]$ and $\textit{row}[i][n - i - 1]$, where $n$ is the number of rows in the matrix. If $i = n - i - 1$, it means there is only one element on the diagonals of the current row; otherwise, there are two elements. We add these elements to the answer.

After traversing all rows, we get the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of rows in the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 mat"]) --> A["初始化总和 ans = 0，行号 i = 0..n-1"]
    A --> B["取主对角元 mat[i][i] 与副对角下标 j = n - 1 - i"]
    B --> C{"i 等于 j（中心重合点）?"}
    C -->|"是"| D["仅累加 mat[i][i]"]
    C -->|"否"| E["同时累加 mat[i][i] + mat[i][j]"]
    D -->|"下一行"| A
    E -->|"下一行"| A
    A -->|"遍历结束"| Z(["返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1572 Matrix Diagonal Sum.js](./1572%20Matrix%20Diagonal%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/matrix-diagonal-sum/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function diagonalSum(mat) {
    let ans = 0;
    const n = mat.length;
    for(let i = 0; i < n; ++i){
        const j = n - i - 1;
        ans += mat[i][i] + (i === j ? 0 : mat[i][j]);
    }
    return ans;
}
```

### Go

> 源码：[1572 Matrix Diagonal Sum.go](./1572%20Matrix%20Diagonal%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/matrix-diagonal-sum/description/

func diagonalSum(mat [][]int) (ans int) {
	n := len(mat)
	for i, row := range mat {
		ans += row[i]
		if j := n - i - 1; j != i {
			ans += row[j]
		}
	}
	return
}
```

### Rust

> 源码：[1572 Matrix Diagonal Sum.rs](./1572%20Matrix%20Diagonal%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/matrix-diagonal-sum/description/

impl Solution {
    pub fn diagonal_sum(mat: Vec<Vec<i32>>) -> i32 {
        let n = mat.len();
        let mut ans = 0;

        for i in 0..n {
            ans += mat[i][i];
            let j = n - i - 1;
            if j != i {
                ans += mat[i][j];
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1572](https://leetcode.cn/problems/matrix-diagonal-sum/description/) · [LeetCode #1572](https://leetcode.com/problems/matrix-diagonal-sum/description/)。
