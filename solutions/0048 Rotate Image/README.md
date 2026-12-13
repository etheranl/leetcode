# [48. 旋转图像 (Rotate Image)](https://leetcode.cn/problems/rotate-image/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/rotate-image/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotate-image/description/) | 源码：[JavaScript](./48%20Rotate%20Image.js) · [Go](./48%20Rotate%20Image.go) · [Rust](./48%20Rotate%20Image.rs)

## 题目描述

<p>给定一个 <em>n&nbsp;</em>×&nbsp;<em>n</em> 的二维矩阵&nbsp;<code>matrix</code> 表示一个图像。请你将图像顺时针旋转 90 度。</p>

<p>你必须在<strong><a href="https://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank"> 原地</a></strong> 旋转图像，这意味着你需要直接修改输入的二维矩阵。<strong>请不要 </strong>使用另一个矩阵来旋转图像。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/mat1.jpg" style="height: 188px; width: 500px;" />
<pre>
<strong>输入：</strong>matrix = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>[[7,4,1],[8,5,2],[9,6,3]]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/mat2.jpg" style="height: 201px; width: 500px;" />
<pre>
<strong>输入：</strong>matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
<strong>输出：</strong>[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == matrix.length == matrix[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 20</code></li>
	<li><code>-1000 &lt;= matrix[i][j] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：原地翻转

> **思考**
>
> 顺时针旋转 $90^\circ$ 的映射是 $\textit{matrix}[i][j] \to \textit{matrix}[j][n-1-i]$。若新开矩阵按此赋值，时间和空间都是 $O(n^2)$。 $n \le 20$ 时额外空间足够，但题目要求原地修改。
>
> 该映射可拆成两个可原地完成的操作：先上下翻转，再沿主对角线翻转（转置）。
>
> $(i, j)$ 先到 $(n-1-i, j)$，再转到 $(j, n-1-i)$，恰好是目标位置。两次交换即可，额外空间 $O(1)$。

根据题目要求，我们实际上需要将 $\textit{matrix}[i][j]$ 旋转至 $\textit{matrix}[j][n - i - 1]$。

我们可以先对矩阵进行上下翻转，即 $\textit{matrix}[i][j]$ 和 $\textit{matrix}[n - i - 1][j]$ 进行交换，然后再对矩阵进行主对角线翻转，即 $\textit{matrix}[i][j]$ 和 $\textit{matrix}[j][i]$ 进行交换。这样就能将 $\textit{matrix}[i][j]$ 旋转至 $\textit{matrix}[j][n - i - 1]$ 了。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: In-place Rotation

> **Thinking**
>
> The first idea is a new matrix with $\textit{matrix}[j][n-1-i] \gets \textit{matrix}[i][j]$. Correct, $O(n^2)$ time and space. $n \le 20$ fits, but the problem requires in-place.
>
> The extra matrix is the bottleneck. A $90^\circ$ clockwise turn factors into two in-place flips: reverse upside-down, then transpose across the main diagonal.
>
> $(i, j)$ goes to $(n-1-i, j)$, then to $(j, n-1-i)$ — the target. Two rounds of swaps, $O(1)$ extra space.

According to the problem requirements, we need to rotate $\textit{matrix}[i][j]$ to $\textit{matrix}[j][n - i - 1]$.

We can first flip the matrix upside down, i.e., swap $\textit{matrix}[i][j]$ with $\textit{matrix}[n - i - 1][j]$, and then flip the matrix along the main diagonal, i.e., swap $\textit{matrix}[i][j]$ with $\textit{matrix}[j][i]$. This way, we can rotate $\textit{matrix}[i][j]$ to $\textit{matrix}[j][n - i - 1]$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 matrix"]) --> A["沿主对角线交换 matrix[i][j] 与 matrix[j][i]"]
    A --> B["逐行遍历矩阵"]
    B --> C["将当前行元素左右首尾逆序翻转"]
    C --> D{"所有行均已翻转?"}
    D -->|"否"| B
    D -->|"是"| Z(["原地完成顺时针 90 度旋转"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[48 Rotate Image.js](./48%20Rotate%20Image.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotate-image/description/
 */

/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function (matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
  }
  for (const row of matrix) row.reverse();
};
```

### Go

> 源码：[48 Rotate Image.go](./48%20Rotate%20Image.go)

```go
// @desc see:https://leetcode.com/problems/rotate-image/description/

func rotate(matrix [][]int) {
	n := len(matrix)
	for i := 0; i < n>>1; i++ {
		for j := 0; j < n; j++ {
			matrix[i][j], matrix[n-i-1][j] = matrix[n-i-1][j], matrix[i][j]
		}
	}
	for i := 0; i < n; i++ {
		for j := 0; j < i; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}
}
```

### Rust

> 源码：[48 Rotate Image.rs](./48%20Rotate%20Image.rs)

```rust
// @desc see:https://leetcode.com/problems/rotate-image/description/

impl Solution {
    pub fn rotate(matrix: &mut Vec<Vec<i32>>) {
        let n = matrix.len();
        for i in 0..n / 2 {
            for j in 0..n {
                let t = matrix[i][j];
                matrix[i][j] = matrix[n - i - 1][j];
                matrix[n - i - 1][j] = t;
            }
        }
        for i in 0..n {
            for j in 0..i {
                let t = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = t;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #48](https://leetcode.cn/problems/rotate-image/description/) · [LeetCode #48](https://leetcode.com/problems/rotate-image/description/)。
