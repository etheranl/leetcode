# [3033. 修改矩阵 (Modify the Matrix)](https://leetcode.cn/problems/modify-the-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/modify-the-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/modify-the-matrix/description/) | 源码：[JavaScript](./3033%20Modify%20the%20Matrix.js) · [Go](./3033%20Modify%20the%20Matrix.go) · [Rust](./3033%20Modify%20the%20Matrix.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>m x n</code> 的整数矩阵 <code>matrix</code> ，新建一个下标从 <strong>0</strong> 开始、名为 <code>answer</code> 的矩阵。使 <code>answer</code> 与 <code>matrix</code> 相等，接着将其中每个值为 <code>-1</code> 的元素替换为所在列的 <strong>最大</strong> 元素。</p>

<p>返回矩阵 <code>answer</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/matrix1.png" style="width: 491px; height: 161px;" />
<pre>
<strong>输入：</strong>matrix = [[1,2,-1],[4,-1,6],[7,8,9]]
<strong>输出：</strong>[[1,2,9],[4,8,6],[7,8,9]]
<strong>解释：</strong>上图显示了发生替换的元素（蓝色区域）。
- 将单元格 [1][1] 中的值替换为列 1 中的最大值 8 。
- 将单元格 [0][2] 中的值替换为列 2 中的最大值 9 。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/matrix2.png" style="width: 411px; height: 111px;" />
<pre>
<strong>输入：</strong>matrix = [[3,-1],[5,2]]
<strong>输出：</strong>[[3,2],[5,2]]
<strong>解释：</strong>上图显示了发生替换的元素（蓝色区域）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 50</code></li>
	<li><code>-1 &lt;= matrix[i][j] &lt;= 100</code></li>
	<li>测试用例中生成的输入满足每列至少包含一个非负整数。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把矩阵中的 $-1$ 换成所在列的最大值。行列不超过 $50$，按列扫描两次即可。
>
> 每列的最大值与替换互不干扰，先求列最大再写回 $-1$ 位置。

我们可以根据题目描述，遍历每一列，找到每一列的最大值，然后再遍历每一列，将值为 -1 的元素替换为该列的最大值。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each $-1$ is replaced by the maximum of its column. Dimensions are at most $50$, so two passes per column suffice.
>
> A column’s maximum is independent of the replacements, so we compute it first and then write it into every $-1$.

We can follow the problem description, traverse each column, find the maximum value of each column, and then traverse each column again, replacing the elements with a value of -1 with the maximum value of that column.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m 行 n 列矩阵 matrix"]) --> A["按列下标 j = 0 到 n - 1 遍历"]
    A --> B["扫描第 j 列所有行, 求得列最大值 mx"]
    B --> C["再次扫描第 j 列, 将等于 -1 的元素设为 mx"]
    C --> D{"还有未处理的列?"}
    D -->|"是"| A
    D -->|"否"| Z(["返回修改后的 matrix"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3033 Modify the Matrix.js](./3033%20Modify%20the%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/modify-the-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
function modifiedMatrix(matrix) {
    const [m, n] = [
        matrix.length,
        matrix[0].length
    ];
    for(let j = 0; j < n; ++j){
        let mx = -1;
        for(let i = 0; i < m; ++i){
            mx = Math.max(mx, matrix[i][j]);
        }
        for(let i = 0; i < m; ++i){
            if (matrix[i][j] === -1) {
                matrix[i][j] = mx;
            }
        }
    }
    return matrix;
}
```

### Go

> 源码：[3033 Modify the Matrix.go](./3033%20Modify%20the%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/modify-the-matrix/description/

func modifiedMatrix(matrix [][]int) [][]int {
	m, n := len(matrix), len(matrix[0])
	for j := 0; j < n; j++ {
		mx := -1
		for i := 0; i < m; i++ {
			mx = max(mx, matrix[i][j])
		}
		for i := 0; i < m; i++ {
			if matrix[i][j] == -1 {
				matrix[i][j] = mx
			}
		}
	}
	return matrix
}
```

### Rust

> 源码：[3033 Modify the Matrix.rs](./3033%20Modify%20the%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/modify-the-matrix/description/

impl Solution {
    pub fn modified_matrix(matrix: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut matrix = matrix;
        let columns = matrix.first().map_or(0, Vec::len);

        (0..columns).for_each(|column| {
            let max = matrix.iter().fold(i32::MIN, |max, row| max.max(row[column]));

            for row in &mut matrix {
                let value = &mut row[column];

                if *value == -1 {
                    *value = max;
                }
            }
        });

        matrix
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3033](https://leetcode.cn/problems/modify-the-matrix/description/) · [LeetCode #3033](https://leetcode.com/problems/modify-the-matrix/description/)。
