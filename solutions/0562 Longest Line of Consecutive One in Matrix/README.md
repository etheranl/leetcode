# [562. 矩阵中最长的连续1线段 (Longest Line of Consecutive One in Matrix) 🔒](https://leetcode.cn/problems/longest-line-of-consecutive-one-in-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-line-of-consecutive-one-in-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/) | 源码：[JavaScript](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.js) · [Go](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.go) · [Rust](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code>&nbsp;的二进制矩阵 <code>mat</code><b>&nbsp;</b>，返回矩阵中最长的连续1线段。</p>

<p>这条线段可以是水平的、垂直的、对角线的或者反对角线的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/long1-grid.jpg" /></p>

<pre>
<strong>输入:</strong>&nbsp;mat = [[0,1,1,0],[0,1,1,0],[0,0,0,1]]
<strong>输出:</strong> 3
</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/long2-grid.jpg" /></p>

<pre>
<strong>输入:</strong> mat = [[1,1,1,1],[0,1,1,0],[0,0,0,1]]
<strong>输出:</strong> 4
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>4</sup></code></li>
	<li><code>mat[i][j]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 最长的连续 $1$ 可沿水平、竖直、两条对角线。对每个起点向四向延伸是 $O(mn(m+n))$。
>
> 用四个表分别记录以 $(i,j)$ 结尾的四向长度，由正上方、正左、左上、右上转移加一。格子为 $0$ 则保持 $0$。四周加一圈空边以免越界。过程中维护全局最大。

我们定义 $f[i][j][k]$ 表示方向为 $k$，且以 $(i, j)$ 结尾的最长连续 $1$ 的长度。其中 $k$ 的取值范围为 $0, 1, 2, 3$，分别表示水平、垂直、对角线、反对角线。

> 我们也可以用四个二维数组分别表示四个方向的最长连续 $1$ 的长度。

遍历矩阵，当遇到 $1$ 时，更新 $f[i][j][k]$ 的值。对于每个位置 $(i, j)$，我们只需要更新其四个方向的值即可。然后更新答案。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The longest run of ones may go horizontally, vertically, or on either diagonal. Extending from every start is $O(mn(m+n))$.
>
> Four tables store the run ending at $(i,j)$ in each direction, taking the cell above, left, upper-left, or upper-right plus one. Zeros stay zero. A one-cell border avoids bounds checks. Track the global maximum.

We define $f[i][j][k]$ to represent the length of the longest consecutive $1$s ending at $(i, j)$ in direction $k$. The value range of $k$ is $0, 1, 2, 3$, representing horizontal, vertical, diagonal, and anti-diagonal directions, respectively.

> We can also use four 2D arrays to represent the length of the longest consecutive $1$s in the four directions.

We traverse the matrix, and when we encounter $1$, we update the value of $f[i][j][k]$. For each position $(i, j)$, we only need to update the values in its four directions. Then we update the answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 mat"]) --> A["初始化四向 dp 表与 maxLength = 0"]
    A --> B["遍历格子 mat[i][j]"]
    B --> C{"mat[i][j] 等于 1?"}
    C -->|"否"| D["dp[i][j][0..3] 保持为 0"]
    C -->|"是"| E["从左/上/左上/右上转移加 1 并更新 maxLength"]
    D --> B
    E --> B
    B --> Z(["遍历结束返回 maxLength"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[562 Longest Line of Consecutive One in Matrix.js](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
var longestLine = function(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  const dp = new Array(rows).fill().map(() => new Array(cols).fill().map(() => [0, 0, 0, 0]));
  let maxLength = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (mat[i][j] === 1) {
        dp[i][j][0] = j > 0 ? dp[i][j - 1][0] + 1 : 1;
        dp[i][j][1] = i > 0 ? dp[i - 1][j][1] + 1 : 1;
        dp[i][j][2] = (i > 0 && j > 0) ? dp[i - 1][j - 1][2] + 1 : 1;
        dp[i][j][3] = (i > 0 && j < cols - 1) ? dp[i - 1][j + 1][3] + 1 : 1;
        maxLength = Math.max(maxLength, ...dp[i][j]);
      }
    }
  }

  return maxLength;
};
```

### Go

> 源码：[562 Longest Line of Consecutive One in Matrix.go](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/

func longestLine(mat [][]int) (ans int) {
	m, n := len(mat), len(mat[0])
	f := make([][][4]int, m+2)
	for i := range f {
		f[i] = make([][4]int, n+2)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if mat[i-1][j-1] == 1 {
				f[i][j][0] = f[i-1][j][0] + 1
				f[i][j][1] = f[i][j-1][1] + 1
				f[i][j][2] = f[i-1][j-1][2] + 1
				f[i][j][3] = f[i-1][j+1][3] + 1
				for _, v := range f[i][j] {
					if ans < v {
						ans = v
					}
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[562 Longest Line of Consecutive One in Matrix.rs](./562%20Longest%20Line%20of%20Consecutive%20One%20in%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/

impl Solution {
    pub fn longest_line(matrix: Vec<Vec<i32>>) -> i32 {
        let n = matrix.len();
        if n == 0 {
            return 0;
        }
        let m = matrix[0].len();
        let mut dp: Vec<Vec<Vec<i32>>> = vec![vec![vec![0; 4]; m]; n];
        let mut res = 0;
        for i in 0..n {
            for j in 0..m {
                if matrix[i][j] == 1 {
                    dp[i][j][0] += 1;
                    dp[i][j][1] += 1;
                    dp[i][j][2] += 1;
                    dp[i][j][3] += 1;
                    if i > 0 {
                        dp[i][j][0] += dp[i - 1][j][0];
                    }
                    if j > 0 {
                        dp[i][j][1] += dp[i][j - 1][1];
                    }
                    if i > 0 && j > 0 {
                        dp[i][j][2] += dp[i - 1][j - 1][2];
                    }
                    if i > 0 && j + 1 < m {
                        dp[i][j][3] += dp[i - 1][j + 1][3];
                    }
                    res = res.max(*dp[i][j].iter().max().unwrap());
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #562](https://leetcode.cn/problems/longest-line-of-consecutive-one-in-matrix/description/) · [LeetCode #562](https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/)。
