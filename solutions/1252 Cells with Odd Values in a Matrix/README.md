# [1252. 奇数值单元格的数目 (Cells with Odd Values in a Matrix)](https://leetcode.cn/problems/cells-with-odd-values-in-a-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/cells-with-odd-values-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/) | 源码：[JavaScript](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.js) · [Go](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.go) · [Rust](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵，最开始的时候，每个单元格中的值都是 <code>0</code>。</p>

<p>另有一个二维索引数组 <code>indices</code>，<code>indices[i] = [ri, ci]</code> 指向矩阵中的某个位置，其中 <code>ri</code> 和 <code>ci</code> 分别表示指定的行和列（<strong>从 <code>0</code> 开始编号</strong>）。</p>

<p>对 <code>indices[i]</code> 所指向的每个位置，应同时执行下述增量操作：</p>

<ol>
	<li><code>r<sub>i</sub></code> 行上的所有单元格，加 <code>1</code> 。</li>
	<li><code>c<sub>i</sub></code> 列上的所有单元格，加 <code>1</code> 。</li>
</ol>

<p>给你 <code>m</code>、<code>n</code> 和 <code>indices</code> 。请你在执行完所有 <code>indices</code> 指定的增量操作后，返回矩阵中 <strong>奇数值单元格</strong> 的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="height: 118px; width: 600px;" /></p>

<pre>
<strong>输入：</strong>m = 2, n = 3, indices = [[0,1],[1,1]]
<strong>输出：</strong>6
<strong>解释：</strong>最开始的矩阵是 [[0,0,0],[0,0,0]]。
第一次增量操作后得到 [[1,2,1],[0,1,0]]。
最后的矩阵是 [[1,3,1],[1,3,1]]，里面有 6 个奇数。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.png" style="height: 150px; width: 600px;" /></p>

<pre>
<strong>输入：</strong>m = 2, n = 2, indices = [[1,1],[0,0]]
<strong>输出：</strong>0
<strong>解释：</strong>最后的矩阵是 [[2,2],[2,2]]，里面没有奇数。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= m, n <= 50</code></li>
	<li><code>1 <= indices.length <= 100</code></li>
	<li><code>0 <= r<sub>i</sub> < m</code></li>
	<li><code>0 <= c<sub>i</sub> < n</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你可以设计一个时间复杂度为 <code>O(n + m + indices.length)</code> 且仅用 <code>O(n + m)</code> 额外空间的算法来解决此问题吗？</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $m,n \le 50$，可直接建矩阵并对每次操作把整行整列加一，最后数奇数。模拟忠实于题意，作为后续优化的参照。

我们创建一个矩阵 $g$ 来存放操作的结果。对于 $\textit{indices}$ 中的每一对 $(r_i, c_i)$，我们将矩阵第 $r_i$ 行的所有数加 $1$，第 $c_i$ 列的所有元素加 $1$。

模拟结束后，遍历矩阵，统计奇数的个数。

时间复杂度 $O(k(m + n) + mn)$，空间复杂度 $O(mn)$。其中 $k$ 为 $\textit{indices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> With $m,n \le 50$ we may allocate the matrix, add one to a whole row and column per operation, then count odds. The simulation follows the statement and is the baseline for later optimizations.

We create a matrix $g$ to store the result of operations. For each pair $(r_i, c_i)$ in $\textit{indices}$, we add $1$ to all numbers in the $r_i$-th row of the matrix and add $1$ to all elements in the $c_i$-th column.

After the simulation ends, we traverse the matrix and count the number of odd numbers.

The time complexity is $O(k(m + n) + mn)$, and the space complexity is $O(mn)$, where $k$ is the length of $\textit{indices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, m 与操作坐标 indices"]) --> A["初始化全零矩阵 g[n][m]"]
    A --> B["遍历每个操作 (r, c)"]
    B --> C["将第 r 行与第 c 列的所有元素加 1"]
    C --> D{"处理完所有操作?"}
    D -->|"否"| B
    D -->|"是"| E["扫描矩阵统计值为奇数的单元格个数"]
    E --> Z(["返回奇数值单元格总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1252 Cells with Odd Values in a Matrix.js](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} indices
 * @return {number}
 */
var oddCells = function(n, m, indices) {
  const matrix = new Array(n).fill().map(_ => new Array(m).fill(0));

  indices.forEach(indice => {
    const [row, column] = indice;
    matrix[row].forEach((value, index) => matrix[row][index] = value + 1);
    matrix.forEach(row => row[column] = row[column] + 1);
  });

  return matrix.reduce((count, row) => {
    return count + row.filter(value => value % 2 !== 0).length;
  }, 0);
};
```

### Go

> 源码：[1252 Cells with Odd Values in a Matrix.go](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/

func oddCells(m int, n int, indices [][]int) int {
	g := make([][]int, m)
	for i := range g {
		g[i] = make([]int, n)
	}
	for _, e := range indices {
		r, c := e[0], e[1]
		for i := 0; i < m; i++ {
			g[i][c]++
		}
		for j := 0; j < n; j++ {
			g[r][j]++
		}
	}
	ans := 0
	for _, row := range g {
		for _, v := range row {
			ans += v % 2
		}
	}
	return ans
}
```

### Rust

> 源码：[1252 Cells with Odd Values in a Matrix.rs](./1252%20Cells%20with%20Odd%20Values%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/

impl Solution {
    pub fn odd_cells(m: i32, n: i32, indices: Vec<Vec<i32>>) -> i32 {
        let m = m.cast_unsigned();
        let n = n.cast_unsigned();
        let mut row_states = 0_u64;
        let mut column_states = 0_u64;

        for index in &indices {
            let [r, c] = index.as_slice().try_into().unwrap();

            row_states ^= 1 << r;
            column_states ^= 1 << c;
        }

        let row_flipped = row_states.count_ones();
        let column_flipped = column_states.count_ones();

        (row_flipped * n + column_flipped * m - row_flipped * column_flipped * 2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1252](https://leetcode.cn/problems/cells-with-odd-values-in-a-matrix/description/) · [LeetCode #1252](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/)。
