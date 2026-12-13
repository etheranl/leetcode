# [1504. 统计全 1 子矩形 (Count Submatrices With All Ones)](https://leetcode.cn/problems/count-submatrices-with-all-ones/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`动态规划`、`矩阵`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-submatrices-with-all-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-submatrices-with-all-ones/description/) | 源码：[JavaScript](./1504%20Count%20Submatrices%20With%20All%20Ones.js) · [Go](./1504%20Count%20Submatrices%20With%20All%20Ones.go) · [Rust](./1504%20Count%20Submatrices%20With%20All%20Ones.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>mat</code>&nbsp;，请你返回有多少个&nbsp;<strong>子矩形</strong>&nbsp;的元素全部都是 1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/ones1-grid.jpg" /></p>

<pre>
<strong>输入：</strong>mat = [[1,0,1],[1,1,0],[1,1,0]]
<strong>输出：</strong>13
<strong>解释：
</strong>有 <strong>6</strong>&nbsp;个 1x1 的矩形。
有 <strong>2</strong> 个 1x2 的矩形。
有 <strong>3</strong> 个 2x1 的矩形。
有 <strong>1</strong> 个 2x2 的矩形。
有 <strong>1</strong> 个 3x1 的矩形。
矩形数目总共 = 6 + 2 + 3 + 1 + 1 = <strong>13</strong>&nbsp;。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/ones2-grid.jpg" /></p>

<pre>
<strong>输入：</strong>mat = [[0,1,1,0],[0,1,1,1],[1,1,1,0]]
<strong>输出：</strong>24
<strong>解释：</strong>
有 <strong>8</strong> 个 1x1 的子矩形。
有 <strong>5</strong> 个 1x2 的子矩形。
有 <strong>2</strong> 个 1x3 的子矩形。
有 <strong>4</strong> 个 2x1 的子矩形。
有 <strong>2</strong> 个 2x2 的子矩形。
有 <strong>2</strong> 个 3x1 的子矩形。
有 <strong>1</strong> 个 3x2 的子矩形。
矩形数目总共 = 8 + 5 + 2 + 4 + 2 + 2 + 1 = <strong>24</strong><strong> 。</strong>

</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 150</code></li>
	<li><code>mat[i][j]</code>&nbsp;仅包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 前缀和

> **思考**
>
> 统计全 $1$ 子矩阵的个数，若枚举四个边界再检查内部，时间可达 $O(m^3n^3)$。即便改为枚举右下角与左上角后用二维前缀和判断，仍是 $O(m^2 n^2)$。矩阵边长可达 $150$，需要再降一维。
>
> 固定右下角 $(i,j)$ 后，子矩阵由向上延伸的高度决定。先对每一行预处理「以该格为右端的连续 $1$ 宽度」 $g[i][j]$，再从 $i$ 向上枚举上边界 $k$，宽度取沿途 $g[k][j]$ 的最小值，每升高一行就累加当前宽度。这样每个右下角用 $O(m)$ 完成统计，总时间 $O(m^2 n)$。

我们可以枚举矩阵的右下角 $(i, j)$，然后向上枚举矩阵的第一行 $k$，那么每一行以 $(i, j)$ 为右下角的矩阵的宽度就是 $\min_{k \leq i} g[k][j]$，其中 $g[k][j]$ 表示第 $k$ 行以 $(k, j)$ 为右下角的矩阵的宽度。

因此，我们可以预处理得到二维数组 $g[i][j]$，其中 $g[i][j]$ 表示第 $i$ 行中，从第 $j$ 列向左连续的 $1$ 的个数。

时间复杂度 $O(m^2n)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration + Prefix Sum

> **Thinking**
>
> Counting all-$1$ submatrices by enumerating four borders and scanning the interior is far too slow. Even a 2D prefix-sum check over every pair of corners is $O(m^2 n^2)$. With side length up to $150$, we need to drop one nested loop.
>
> After fixing the bottom-right cell $(i,j)$, a submatrix is determined by how far we extend upward. Precompute $g[i][j]$ as the run of ones ending at that cell in its row. Walking $k$ upward from $i$ and taking the running minimum of $g[k][j]$ gives the legal width for each height; add that width at every step. Each corner is then processed in $O(m)$, for $O(m^2 n)$ overall.

We can enumerate the bottom-right corner $(i, j)$ of the matrix, and then enumerate the first row $k$ upwards. The width of the matrix with $(i, j)$ as the bottom-right corner in each row is $\min_{k \leq i} g[k][j]$, where $g[k][j]$ represents the width of the matrix with $(k, j)$ as the bottom-right corner in the $k$-th row.

Therefore, we can preprocess a 2D array $g[i][j]$, where $g[i][j]$ represents the number of consecutive $1$s from the $j$-th column to the left in the $i$-th row.

The time complexity is $O(m^2n)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 mat"]) --> A["预处理每行各格向左连续 1 的宽度 g[i][j]"]
    A --> B["枚举子矩形右下角 (i, j)"]
    B --> C["从 k = i 向上扫描各行，取沿途最小宽度 w"]
    C --> D["将当前宽度 w 累加到答案 ans"]
    D --> Z(["所有右下角枚举完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1504 Count Submatrices With All Ones.js](./1504%20Count%20Submatrices%20With%20All%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-submatrices-with-all-ones/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
var numSubmat = function (mat) {
    const m = mat.length;
    const n = mat[0].length;
    const g = Array.from({ length: m }, () => Array(n).fill(0));

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (mat[i][j]) {
                g[i][j] = j === 0 ? 1 : 1 + g[i][j - 1];
            }
        }
    }

    let ans = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            let col = Infinity;
            for (let k = i; k >= 0; k--) {
                col = Math.min(col, g[k][j]);
                ans += col;
            }
        }
    }

    return ans;
};
```

### Go

> 源码：[1504 Count Submatrices With All Ones.go](./1504%20Count%20Submatrices%20With%20All%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/count-submatrices-with-all-ones/description/

func numSubmat(mat [][]int) (ans int) {
	m, n := len(mat), len(mat[0])
	g := make([][]int, m)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			if mat[i][j] == 1 {
				if j == 0 {
					g[i][j] = 1
				} else {
					g[i][j] = 1 + g[i][j-1]
				}
			}
		}
	}
	for i := range g {
		for j := range g[i] {
			col := 1 << 30
			for k := i; k >= 0 && col > 0; k-- {
				col = min(col, g[k][j])
				ans += col
			}
		}
	}
	return
}
```

### Rust

> 源码：[1504 Count Submatrices With All Ones.rs](./1504%20Count%20Submatrices%20With%20All%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/count-submatrices-with-all-ones/description/

impl Solution {
    pub fn num_submat(mat: Vec<Vec<i32>>) -> i32 {
        let m = mat.len();
        let n = mat[0].len();
        let mut g = vec![vec![0; n]; m];

        for i in 0..m {
            for j in 0..n {
                if mat[i][j] == 1 {
                    if j == 0 {
                        g[i][j] = 1;
                    } else {
                        g[i][j] = 1 + g[i][j - 1];
                    }
                }
            }
        }

        let mut ans = 0;
        for i in 0..m {
            for j in 0..n {
                let mut col = i32::MAX;
                let mut k = i as i32;
                while k >= 0 && col > 0 {
                    col = col.min(g[k as usize][j]);
                    ans += col;
                    k -= 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1504](https://leetcode.cn/problems/count-submatrices-with-all-ones/description/) · [LeetCode #1504](https://leetcode.com/problems/count-submatrices-with-all-ones/description/)。
