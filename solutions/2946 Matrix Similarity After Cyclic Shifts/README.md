# [2946. 循环移位后的矩阵相似检查 (Matrix Similarity After Cyclic Shifts)](https://leetcode.cn/problems/matrix-similarity-after-cyclic-shifts/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/matrix-similarity-after-cyclic-shifts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/) | 源码：[JavaScript](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.js) · [Go](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.go) · [Rust](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.rs)

## 题目描述

<p>给你一个<strong>下标从 0 开始</strong>且大小为 <code>m x n</code> 的整数矩阵 <code>mat</code> 和一个整数 <code>k</code> 。矩阵行的下标是从 0 开始的。</p>

<p>进行下面操作&nbsp;<code>k</code> 次：</p>

<ul>
	<li><strong>偶数行</strong>（0, 2, 4, ...）循环向左移动。</li>
</ul>

<p><img src="./images/lshift.jpg" style="width: 283px; height: 90px;" /></p>

<ul>
	<li><strong>奇数行</strong>（1, 3, 5, ...）循环向右移动。</li>
</ul>

<p><img src="./images/rshift-stlone.jpg" style="width: 283px; height: 90px;" /></p>

<p>如果经过 <code>k</code> 步后的最终修改矩阵与原始矩阵相同，则返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>mat = [[1,2,3],[4,5,6],[7,8,9]], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>在每一步中，行 0 和行 2（偶数下标）进行左移，行 1（奇数下标）进行右移。</p>

<p><img src="./images/t1-2.jpg" style="width: 857px; height: 150px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>mat = [[1,2,1,2],[5,5,5,5],[6,3,6,3]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/t1-3.jpg" style="width: 632px; height: 150px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>mat = [[2,2],[2,2]], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p>矩阵中的所有值都相等，即使进行循环移位，矩阵也会保持不变。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= mat.length &lt;= 25</code></li>
	<li><code>1 &lt;= mat[i].length &lt;= 25</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 25</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 奇数行右移 $k$、偶数行左移 $k$ 后须与原矩阵相同。 $k$ 可先对列数取模，但直接比较「移位后应对齐的格子」不必真的旋转。
>
> 对每个 $(i,j)$，奇数行看 $\textit{mat}[i][(j+k)\bmod n]$，偶数行看 $\textit{mat}[i][(j-k+n)\bmod n]$，有一处不等即否。矩阵不超过 $25 \times 25$。

我们遍历矩阵的每个元素，判断其在循环移位后的位置是否与原位置的元素相同。

对于奇数行，我们将元素向右移动 $k$ 个位置，因此元素 $(i, j)$ 在循环移位后的位置为 $(i, (j + k) \bmod n)$，其中 $n$ 是矩阵的列数。

对于偶数行，我们将元素向左移动 $k$ 个位置，因此元素 $(i, j)$ 在循环移位后的位置为 $(i, (j - k + n) \bmod n)$。

如果在遍历过程中发现有任何一个元素在循环移位后的位置与原位置的元素不同，则返回 $\textit{false}$。如果遍历完成后所有元素都相同，则返回 $\textit{true}$。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Odd rows shift right by $k$ and even rows left by $k$; the matrix must stay unchanged. $k$ may be reduced modulo the width, but comparing the cell that would land on $(i,j)$ avoids rotating.
>
> On odd rows inspect $\textit{mat}[i][(j+k)\bmod n]$, on even rows $\textit{mat}[i][(j-k+n)\bmod n]$. One mismatch rejects. The matrix is at most $25 \times 25$.

We iterate over each element of the matrix and check whether its position after the cyclic shift is the same as the element at the original position.

For odd-indexed rows, we shift elements to the right by $k$ positions, so element $(i, j)$ moves to position $(i, (j + k) \bmod n)$ after the cyclic shift, where $n$ is the number of columns.

For even-indexed rows, we shift elements to the left by $k$ positions, so element $(i, j)$ moves to position $(i, (j - k + n) \bmod n)$ after the cyclic shift.

If at any point during the traversal we find that an element's position after the cyclic shift differs from the original, we return $\textit{false}$. If all elements remain the same after the full traversal, we return $\textit{true}$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat 与偏移 k"]) --> A["令 k = k mod n，遍历行 i 与列 j"]
    A --> B{"行 i 为奇数?"}
    B -->|"是"| C{"mat[i][j] = mat[i][(j+k) mod n]?"}
    B -->|"否"| D{"mat[i][j] = mat[i][(j-k+n) mod n]?"}
    C -->|"否"| E(["返回 false"])
    D -->|"否"| E
    C -->|"是"| F{"遍历完成?"}
    D -->|"是"| F
    F -->|"否"| A
    F -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2946 Matrix Similarity After Cyclic Shifts.js](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {boolean}
 */
function areSimilar(mat, k) {
    const m = mat.length;
    const n = mat[0].length;
    k %= n;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (i % 2 === 1 && mat[i][j] !== mat[i][(j + k) % n]) {
                return false;
            }
            if (i % 2 === 0 && mat[i][j] !== mat[i][(j - k + n) % n]) {
                return false;
            }
        }
    }
    return true;
}
```

### Go

> 源码：[2946 Matrix Similarity After Cyclic Shifts.go](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.go)

```go
// @desc see:https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/

func areSimilar(mat [][]int, k int) bool {
	n := len(mat[0])
	k %= n
	for i, row := range mat {
		for j, x := range row {
			if i%2 == 1 && x != mat[i][(j+k)%n] {
				return false
			}
			if i%2 == 0 && x != mat[i][(j-k+n)%n] {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[2946 Matrix Similarity After Cyclic Shifts.rs](./2946%20Matrix%20Similarity%20After%20Cyclic%20Shifts.rs)

```rust
// @desc see:https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/

impl Solution {
    pub fn are_similar(mat: Vec<Vec<i32>>, k: i32) -> bool {
        let m = mat.len();
        let n = mat[0].len();
        let k = (k as usize) % n;

        for i in 0..m {
            for j in 0..n {
                if i % 2 == 1 && mat[i][j] != mat[i][(j + k) % n] {
                    return false;
                }
                if i % 2 == 0 && mat[i][j] != mat[i][(j + n - k) % n] {
                    return false;
                }
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2946](https://leetcode.cn/problems/matrix-similarity-after-cyclic-shifts/description/) · [LeetCode #2946](https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/)。
