# [1605. 给定行和列的和求可行矩阵 (Find Valid Matrix Given Row and Column Sums)](https://leetcode.cn/problems/find-valid-matrix-given-row-and-column-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/find-valid-matrix-given-row-and-column-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/) | 源码：[JavaScript](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.js) · [Go](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.go) · [Rust](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.rs)

## 题目描述

<p>给你两个非负整数数组&nbsp;<code>rowSum</code> 和&nbsp;<code>colSum</code>&nbsp;，其中&nbsp;<code>rowSum[i]</code>&nbsp;是二维矩阵中第 <code>i</code>&nbsp;行元素的和， <code>colSum[j]</code>&nbsp;是第 <code>j</code>&nbsp;列元素的和。换言之你不知道矩阵里的每个元素，但是你知道每一行和每一列的和。</p>

<p>请找到大小为&nbsp;<code>rowSum.length x colSum.length</code>&nbsp;的任意 <strong>非负整数</strong>&nbsp;矩阵，且该矩阵满足&nbsp;<code>rowSum</code> 和&nbsp;<code>colSum</code>&nbsp;的要求。</p>

<p>请你返回任意一个满足题目要求的二维矩阵，题目保证存在 <strong>至少一个</strong>&nbsp;可行矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rowSum = [3,8], colSum = [4,7]
<strong>输出：</strong>[[3,0],
      [1,7]]
<strong>解释：</strong>
第 0 行：3 + 0 = 3 == rowSum[0]
第 1 行：1 + 7 = 8 == rowSum[1]
第 0 列：3 + 1 = 4 == colSum[0]
第 1 列：0 + 7 = 7 == colSum[1]
行和列的和都满足题目要求，且所有矩阵元素都是非负的。
另一个可行的矩阵为：[[1,2],
                  [3,5]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rowSum = [5,7,10], colSum = [8,6,8]
<strong>输出：</strong>[[0,5,0],
      [6,1,0],
      [2,0,8]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rowSum = [14,9], colSum = [6,9,8]
<strong>输出：</strong>[[0,9,5],
      [6,0,3]]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>rowSum = [1,0], colSum = [1]
<strong>输出：</strong>[[1],
      [0]]
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>rowSum = [0], colSum = [0]
<strong>输出：</strong>[[0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rowSum.length, colSum.length &lt;= 500</code></li>
	<li><code>0 &lt;= rowSum[i], colSum[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>sum(rowSum) == sum(colSum)</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 构造

> **思考**
>
> 需要构造非负矩阵使各行之和、各列之和分别等于给定数组，且 $\sum \textit{rowSum} = \sum \textit{colSum}$。逐格搜索填数在 $m,n \le 500$ 下不可行。
>
> 对位置 $(i,j)$ 放入 $x=\min(\textit{rowSum}[i],\textit{colSum}[j])$ 并同时扣减对应行、列剩余，剩余问题仍满足行和与列和相等，因而可以继续贪心。
>
> 按行优先扫描整张表即可得到一组可行解，不必回溯。

我们可以先初始化一个 $m$ 行 $n$ 列的答案矩阵 $\textit{ans}$。

接下来，遍历矩阵的每一个位置 $(i, j)$，将该位置的元素设为 $x = \min(\textit{rowSum}[i], \textit{colSum}[j])$，并将 $\textit{rowSum}[i]$ 和 $\textit{colSum}[j]$ 分别减去 $x$。遍历完所有的位置后，我们就可以得到一个满足题目要求的矩阵 $\textit{ans}$。

以上策略的正确性说明如下：

根据题目的要求，我们知道 $\textit{rowSum}$ 和 $\textit{colSum}$ 的和是相等的，那么 $\textit{rowSum}[0]$ 一定小于等于 $\sum_{j = 0}^{n - 1} \textit{colSum}[j]$。所以，在经过 $n$ 次操作后，一定能够使得 $\textit{rowSum}[0]$ 为 $0$，并且保证对任意 $j \in [0, n - 1]$，都有 $\textit{colSum}[j] \geq 0$。

因此，我们把原问题缩小为一个 $m-1$ 行和 $n$ 列的子问题，继续进行上述的操作，直到 $\textit{rowSum}$ 和 $\textit{colSum}$ 中的所有元素都为 $0$，就可以得到一个满足题目要求的矩阵 $\textit{ans}$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为 $\textit{rowSum}$ 和 $\textit{colSum}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Construction

> **Thinking**
>
> We must fill a nonnegative matrix whose row and column sums match the given arrays, with $\sum \textit{rowSum} = \sum \textit{colSum}$. Searching cell by cell is impossible for $m,n \le 500$.
>
> Putting $x=\min(\textit{rowSum}[i],\textit{colSum}[j])$ at $(i,j)$ and subtracting from both remainders leaves a smaller instance that is still consistent, so the greedy choice is safe.
>
> A single row-major scan constructs a valid matrix without backtracking.

We can first initialize an $m$ by $n$ answer matrix $\textit{ans}$.

Next, we traverse each position $(i, j)$ in the matrix, set the element at this position to $x = \min(\textit{rowSum}[i], \textit{colSum}[j])$, and subtract $x$ from $\textit{rowSum}[i]$ and $\textit{colSum}[j]$ respectively. After traversing all positions, we can get a matrix $\textit{ans}$ that meets the requirements of the problem.

The correctness of the above strategy is explained as follows:

According to the requirements of the problem, we know that the sum of $\textit{rowSum}$ and $\textit{colSum}$ is equal, so $\textit{rowSum}[0]$ must be less than or equal to $\sum_{j = 0}^{n - 1} \textit{colSum}[j]$. Therefore, after $n$ operations, $\textit{rowSum}[0]$ can definitely be made $0$, and for any $j \in [0, n - 1]$, $\textit{colSum}[j] \geq 0$ is guaranteed.

Therefore, we reduce the original problem to a subproblem with $m-1$ rows and $n$ columns, continue the above operations, until all elements in $\textit{rowSum}$ and $\textit{colSum}$ are $0$, we can get a matrix $\textit{ans}$ that meets the requirements of the problem.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $\textit{rowSum}$ and $\textit{colSum}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入行和 rowSum 与列和 colSum"]) --> A["初始化 m×n 零矩阵 ans"]
    A --> B["逐行逐列遍历格子 (i, j)"]
    B --> C["填入 x = min(rowSum[i], colSum[j])"]
    C --> D["rowSum[i] 与 colSum[j] 均减去 x"]
    D -->|"下一格"| B
    B -->|"全部填完"| Z(["返回可行矩阵 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1605 Find Valid Matrix Given Row and Column Sums.js](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/
 */

/**
 * @param {number[]} rowSum
 * @param {number[]} colSum
 * @return {number[][]}
 */
var restoreMatrix = function (rowSum, colSum) {
    const m = rowSum.length;
    const n = colSum.length;
    const ans = Array.from(new Array(m), () => new Array(n).fill(0));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const x = Math.min(rowSum[i], colSum[j]);
            ans[i][j] = x;
            rowSum[i] -= x;
            colSum[j] -= x;
        }
    }
    return ans;
};
```

### Go

> 源码：[1605 Find Valid Matrix Given Row and Column Sums.go](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/

func restoreMatrix(rowSum []int, colSum []int) [][]int {
	m, n := len(rowSum), len(colSum)
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for i := range rowSum {
		for j := range colSum {
			x := min(rowSum[i], colSum[j])
			ans[i][j] = x
			rowSum[i] -= x
			colSum[j] -= x
		}
	}
	return ans
}
```

### Rust

> 源码：[1605 Find Valid Matrix Given Row and Column Sums.rs](./1605%20Find%20Valid%20Matrix%20Given%20Row%20and%20Column%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/

impl Solution {
    pub fn restore_matrix(row_sum: Vec<i32>, col_sum: Vec<i32>) -> Vec<Vec<i32>> {
        let mut result = vec![vec![0; col_sum.len()]; row_sum.len()];
        let mut row_iter = result.iter_mut().map(Vec::as_mut_slice).zip(row_sum.iter().copied());
        let mut column_iter = col_sum.iter().copied();
        let mut row = row_iter.next().unwrap();
        let mut column_sum = column_iter.next().unwrap();
        let mut x = 0;

        loop {
            if column_sum < row.1 {
                row.0[x] = column_sum;

                let next_column_sum = column_iter.next().unwrap();

                row.1 -= column_sum;
                column_sum = next_column_sum;
                x += 1;
            } else {
                row.0[x] = row.1;

                if let Some(next_row) = row_iter.next() {
                    column_sum -= row.1;
                    row = next_row;
                } else {
                    break;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1605](https://leetcode.cn/problems/find-valid-matrix-given-row-and-column-sums/description/) · [LeetCode #1605](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/)。
