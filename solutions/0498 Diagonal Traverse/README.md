# [498. 对角线遍历 (Diagonal Traverse)](https://leetcode.cn/problems/diagonal-traverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/diagonal-traverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/diagonal-traverse/description/) | 源码：[JavaScript](./498%20Diagonal%20Traverse.js) · [Go](./498%20Diagonal%20Traverse.go) · [Rust](./498%20Diagonal%20Traverse.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的矩阵 <code>mat</code> ，请以对角线遍历的顺序，用一个数组返回这个矩阵中的所有元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/diag1-grid.jpg" style="width: 334px; height: 334px;" />
<pre>
<strong>输入：</strong>mat = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>[1,2,4,7,5,3,6,8,9]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[1,2],[3,4]]
<strong>输出：</strong>[1,2,3,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= mat[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：定点遍历

> **思考**
>
> 按对角线来回遍历矩阵。模拟方向并处理撞边，边界分支较多。对角线条数为 $m+n-1$，每条的起点可以闭式给出。
>
> 第 $k$ 条从右上往左下收进临时数组，起点为 $k<n$ 时 $(0,k)$，否则 $(k-n+1,n-1)$。 $k$ 为偶数再反转，以符合题目的往返方向。
>
> 先统一往左下走，再用奇偶决定是否翻转，省去在边界上切换方向向量。

对于每一轮 $k$，我们固定从右上方开始往左下方遍历，得到 $t$。如果 $k$ 为偶数，再将 $t$ 逆序。然后将 $t$ 添加到结果数组 $\textit{ans}$ 中。

问题的关键在于确定轮数以及每一轮的起始坐标点 $(i, j)$。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Fixed Point Traversal

> **Thinking**
>
> Traverse the matrix in zigzag diagonals. Simulating a direction and bouncing off edges needs many boundary cases. There are $m+n-1$ diagonals, each with a closed-form start.
>
> Diagonal $k$ is collected top-right to bottom-left, starting at $(0,k)$ when $k<n$ and $(k-n+1,n-1)$ otherwise. Even $k$ is reversed to match the required zigzag.
>
> Always walking down-left and flipping on even $k$ avoids switching a direction vector on the border.

For each round $k$, we fix the starting point from the top-right and traverse diagonally to the bottom-left to get $t$. If $k$ is even, we reverse $t$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 矩阵 mat"]) --> A["遍历对角线编号 d = 0 到 m + n - 2"]
    A --> B["闭式确定行范围 r ∈ [max(0, d-n+1), min(d, m-1)]"]
    B --> C["按右上到左下顺序收集 mat[r][d - r] 至临时数组"]
    C --> D{"d 为偶数?"}
    D -->|"是"| E["翻转当前对角线临时数组"]
    D -->|"否"| F["直接追加至结果集 result"]
    E --> F
    F --> G(["全部对角线处理完返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[498 Diagonal Traverse.js](./498%20Diagonal%20Traverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/diagonal-traverse/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findDiagonalOrder = function (mat) {
  const m = mat.length, n = mat[0].length, result = [];
  for (let d = 0; d < m + n - 1; d++) {
    const diagonal = [];
    for (let r = Math.max(0, d - n + 1); r <= Math.min(d, m - 1); r++) diagonal.push(mat[r][d - r]);
    if (d % 2 === 0) diagonal.reverse();
    result.push(...diagonal);
  }
  return result;
};
```

### Go

> 源码：[498 Diagonal Traverse.go](./498%20Diagonal%20Traverse.go)

```go
// @desc see:https://leetcode.com/problems/diagonal-traverse/description/

func findDiagonalOrder(mat [][]int) []int {
	m := len(mat)
	n := len(mat[0])
	ans := make([]int, 0, m*n)
	for k := 0; k < m+n-1; k++ {
		t := make([]int, 0)
		var i, j int
		if k < n {
			i = 0
			j = k
		} else {
			i = k - n + 1
			j = n - 1
		}
		for i < m && j >= 0 {
			t = append(t, mat[i][j])
			i++
			j--
		}
		if k%2 == 0 {
			slices.Reverse(t)
		}
		ans = append(ans, t...)
	}
	return ans
}
```

### Rust

> 源码：[498 Diagonal Traverse.rs](./498%20Diagonal%20Traverse.rs)

```rust
// @desc see:https://leetcode.com/problems/diagonal-traverse/description/

impl Solution {
    pub fn find_diagonal_order(mat: Vec<Vec<i32>>) -> Vec<i32> {
        let m = mat.len();
        let n = mat[0].len();
        let mut ans = Vec::with_capacity(m * n);
        for k in 0..(m + n - 1) {
            let mut t = Vec::new();
            let (mut i, mut j) = if k < n { (0, k) } else { (k - n + 1, n - 1) };
            while i < m && j < n {
                t.push(mat[i][j]);
                i += 1;
                if j == 0 {
                    break;
                }
                j -= 1;
            }
            if k % 2 == 0 {
                t.reverse();
            }
            ans.extend(t);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #498](https://leetcode.cn/problems/diagonal-traverse/description/) · [LeetCode #498](https://leetcode.com/problems/diagonal-traverse/description/)。
