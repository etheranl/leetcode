# [73. 矩阵置零 (Set Matrix Zeroes)](https://leetcode.cn/problems/set-matrix-zeroes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/set-matrix-zeroes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/set-matrix-zeroes/description/) | 源码：[JavaScript](./73%20Set%20Matrix%20Zeroes.js) · [Go](./73%20Set%20Matrix%20Zeroes.go) · [Rust](./73%20Set%20Matrix%20Zeroes.rs)

## 题目描述

<p>给定一个&nbsp;<code><em>m</em> x <em>n</em></code> 的矩阵，如果一个元素为 <strong>0 </strong>，则将其所在行和列的所有元素都设为 <strong>0</strong> 。请使用 <strong><a href="http://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank">原地</a></strong> 算法<strong>。</strong></p>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/mat1.jpg" style="width: 450px; height: 169px;" />
<pre>
<strong>输入：</strong>matrix = [[1,1,1],[1,0,1],[1,1,1]]
<strong>输出：</strong>[[1,0,1],[0,0,0],[1,0,1]]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/mat2.jpg" style="width: 450px; height: 137px;" />
<pre>
<strong>输入：</strong>matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
<strong>输出：</strong>[[0,0,0,0],[0,4,5,0],[0,3,1,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[0].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>-2<sup>31</sup> &lt;= matrix[i][j] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>一个直观的解决方案是使用 &nbsp;<code>O(<em>m</em><em>n</em>)</code>&nbsp;的额外空间，但这并不是一个好的解决方案。</li>
	<li>一个简单的改进方案是使用 <code>O(<em>m</em>&nbsp;+&nbsp;<em>n</em>)</code> 的额外空间，但这仍然不是最好的解决方案。</li>
	<li>你能想出一个仅使用常量空间的解决方案吗？</li>
</ul>

## 解题思路（中文）

### 方法一：数组标记

> **思考**
>
> 若遇到 $0$ 立刻把该行该列清零，尚未扫描到的原有 $0$ 会被覆盖，后续无法区分哪些零是原始的。另开一份 $O(mn)$ 矩阵再写回可以避免混淆，但进阶已经否定这笔空间。 $m, n \le 200$，两遍扫描在时间上可行。
>
> 因此先记录「哪些行、哪些列应当置零」，再统一修改。长度为 $m$ 的行标记与长度为 $n$ 的列标记已经足够：第一遍遇零只打标，第二遍按标记置零。额外空间从 $O(mn)$ 降到 $O(m+n)$，尚未达到进阶要求的常数空间。

设矩阵的行数和列数分别为 $m$ 和 $n$。我们用长度为 $m$ 的数组 $\textit{row}$ 和长度为 $n$ 的数组 $\textit{col}$ 记录哪些行、列需要被置零。

先遍历矩阵，遇到零元素就把对应行、列标记为 $\textit{true}$。即若 $\textit{matrix}[i][j] = 0$，则 $\textit{row}[i] = \textit{col}[j] = \textit{true}$。

再遍历一遍矩阵，根据 $\textit{row}$ 和 $\textit{col}$ 的标记更新元素。若 $\textit{row}[i]$ 或 $\textit{col}[j]$ 为 $\textit{true}$，就把 $\textit{matrix}[i][j]$ 置零。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Array Mark

> **Thinking**
>
> Zeroing a whole row and column as soon as we see a $0$ wipes zeros we have not scanned yet, and we cannot tell original zeros from new ones. Copying an $O(mn)$ matrix works, but the follow-up rejects that space. $m,n \le 200$, so two scans are fine.
>
> Record which rows and columns must be zeroed, then rewrite. An $m$-length row mark and an $n$-length column mark suffice: first pass only flags, second pass writes zeros. Extra space drops from $O(mn)$ to $O(m+n)$, still not the constant-space follow-up.

We use arrays `rows` and `cols` to mark the rows and columns to be cleared.

Then traverse the matrix again, and clear the elements in the rows and columns marked in `rows` and `cols`.

The time complexity is $O(mn)$, and the space complexity is $O(m+n)$, where $m$ and $n$ are the number of rows and columns of the matrix respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 matrix"]) --> A["记录首行与首列是否原本含 0"]
    A --> B["遍历内部元素遇 0 则在首行首列打标"]
    B --> C["按首行首列标记将对应内部行列置 0"]
    C --> D{"首行或首列原本含 0?"}
    D -->|"是"| E["将首行或首列整行整列置 0"]
    D -->|"否"| Z(["原地置零完成"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[73 Set Matrix Zeroes.js](./73%20Set%20Matrix%20Zeroes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/set-matrix-zeroes/description/
 */

/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const firstRowZero = matrix[0].includes(0);
  let firstColZero = false;
  for (let i = 0; i < m; i++) if (matrix[i][0] === 0) firstColZero = true;
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;
    }
  }
  if (firstRowZero) matrix[0].fill(0);
  if (firstColZero) for (let i = 0; i < m; i++) matrix[i][0] = 0;
};
```

### Go

> 源码：[73 Set Matrix Zeroes.go](./73%20Set%20Matrix%20Zeroes.go)

```go
// @desc see:https://leetcode.com/problems/set-matrix-zeroes/description/

func setZeroes(matrix [][]int) {
	row := make([]bool, len(matrix))
	col := make([]bool, len(matrix[0]))
	for i := range matrix {
		for j, x := range matrix[i] {
			if x == 0 {
				row[i] = true
				col[j] = true
			}
		}
	}
	for i := range matrix {
		for j := range matrix[i] {
			if row[i] || col[j] {
				matrix[i][j] = 0
			}
		}
	}
}
```

### Rust

> 源码：[73 Set Matrix Zeroes.rs](./73%20Set%20Matrix%20Zeroes.rs)

```rust
// @desc see:https://leetcode.com/problems/set-matrix-zeroes/description/

impl Solution {
    pub fn set_zeroes(matrix: &mut Vec<Vec<i32>>) {
        let m = matrix.len();
        let n = matrix[0].len();
        let mut row = vec![false; m];
        let mut col = vec![false; n];
        for i in 0..m {
            for j in 0..n {
                if matrix[i][j] == 0 {
                    row[i] = true;
                    col[j] = true;
                }
            }
        }
        for i in 0..m {
            for j in 0..n {
                if row[i] || col[j] {
                    matrix[i][j] = 0;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #73](https://leetcode.cn/problems/set-matrix-zeroes/description/) · [LeetCode #73](https://leetcode.com/problems/set-matrix-zeroes/description/)。
