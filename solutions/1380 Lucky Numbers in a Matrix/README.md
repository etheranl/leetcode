# [1380. 矩阵中的幸运数 (Lucky Numbers in a Matrix)](https://leetcode.cn/problems/lucky-numbers-in-a-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/lucky-numbers-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lucky-numbers-in-a-matrix/description/) | 源码：[JavaScript](./1380%20Lucky%20Numbers%20in%20a%20Matrix.js) · [Go](./1380%20Lucky%20Numbers%20in%20a%20Matrix.go) · [Rust](./1380%20Lucky%20Numbers%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个 <code>m x&nbsp;n</code> 的矩阵，矩阵中的数字 <strong>各不相同</strong> 。请你按 <strong>任意</strong> 顺序返回矩阵中的所有幸运数。</p>

<p><strong>幸运数</strong> 是指矩阵中满足同时下列两个条件的元素：</p>

<ul>
	<li>在同一行的所有元素中最小</li>
	<li>在同一列的所有元素中最大</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[3,7,8],[9,11,13],[15,16,17]]
<strong>输出：</strong>[15]
<strong>解释：</strong>15 是唯一的幸运数，因为它是其所在行中的最小值，也是所在列中的最大值。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1,10,4,2],[9,3,8,7],[15,16,17,12]]
<strong>输出：</strong>[12]
<strong>解释：</strong>12 是唯一的幸运数，因为它是其所在行中的最小值，也是所在列中的最大值。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[7,8],[1,2]]
<strong>输出：</strong>[7]
<strong>解释：</strong>7 是唯一的幸运数字，因为它是行中的最小值，列中的最大值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= n, m &lt;= 50</code></li>
	<li><code>1 &lt;=&nbsp;matrix[i][j]&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li>矩阵中的所有元素都是不同的</li>
</ul>

## 解题思路（中文）

### 方法一：维护行最小值和列最大值

> **思考**
>
> 幸运数是所在行之最小、所在列之最大。元素互异，故行最小集合与列最大集合的交集即为全部幸运数。先求出每行最小值、每列最大值，再取交。

我们可以使用两个数组 $\textit{rows}$ 和 $\textit{cols}$ 记录矩阵中每一行的最小值和每一列的最大值，然后遍历矩阵中的每一个元素，检查该元素是否为所在行的最小值且为所在列的最大值，如果是则该元素为幸运数，我们将其加入答案数组。

遍历结束后，我们返回答案数组即可。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Maintain Row Minimum and Column Maximum

> **Thinking**
>
> A lucky number is the minimum of its row and the maximum of its column. All entries are distinct, so the intersection of the set of row minima and the set of column maxima is exactly the answer.

We can use two arrays $\textit{rows}$ and $\textit{cols}$ to record the minimum value of each row and the maximum value of each column in the matrix. Then, we traverse each element in the matrix, checking whether this element is the minimum value of its row and the maximum value of its column. If it is, then this element is a lucky number, and we add it to the answer array.

After the traversal is finished, we return the answer array.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix"]) --> A["预处理每行最小值 rows[i] 与每列最大值 cols[j]"]
    A --> B["遍历矩阵每个元素 matrix[i][j]"]
    B --> C{"matrix[i][j] 等于 rows[i] 且等于 cols[j]?"}
    C -->|"是"| D["将该元素加入幸运数结果集"]
    C -->|"否"| E["跳过继续检查"]
    D --> Z(["返回所有幸运数"])
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1380 Lucky Numbers in a Matrix.js](./1380%20Lucky%20Numbers%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lucky-numbers-in-a-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var luckyNumbers = function (matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    const rows = new Array(m).fill(1 << 30);
    const cols = new Array(n).fill(0);
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; j++) {
            rows[i] = Math.min(rows[i], matrix[i][j]);
            cols[j] = Math.max(cols[j], matrix[i][j]);
        }
    }
    const ans = [];
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; j++) {
            if (rows[i] === cols[j]) {
                ans.push(rows[i]);
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[1380 Lucky Numbers in a Matrix.go](./1380%20Lucky%20Numbers%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/lucky-numbers-in-a-matrix/description/

func luckyNumbers(matrix [][]int) (ans []int) {
	m, n := len(matrix), len(matrix[0])
	rows, cols := make([]int, m), make([]int, n)
	for i := range rows {
		rows[i] = 1 << 30
	}
	for i, row := range matrix {
		for j, x := range row {
			rows[i] = min(rows[i], x)
			cols[j] = max(cols[j], x)
		}
	}
	for i, row := range matrix {
		for j, x := range row {
			if rows[i] == cols[j] {
				ans = append(ans, x)
			}
		}
	}
	return
}
```

### Rust

> 源码：[1380 Lucky Numbers in a Matrix.rs](./1380%20Lucky%20Numbers%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/lucky-numbers-in-a-matrix/description/

impl Solution {
    pub fn lucky_numbers(matrix: Vec<Vec<i32>>) -> Vec<i32> {
        let m = matrix.len();
        let n = matrix[0].len();
        let mut res = vec![];
        let mut col = vec![0; n];
        for j in 0..n {
            for i in 0..m {
                col[j] = col[j].max(matrix[i][j]);
            }
        }
        for x in 0..m {
            let mut i = 0;
            for y in 1..n {
                if matrix[x][y] < matrix[x][i] {
                    i = y;
                }
            }
            if matrix[x][i] == col[i] {
                res.push(col[i]);
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1380](https://leetcode.cn/problems/lucky-numbers-in-a-matrix/description/) · [LeetCode #1380](https://leetcode.com/problems/lucky-numbers-in-a-matrix/description/)。
