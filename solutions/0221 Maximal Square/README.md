# [221. 最大正方形 (Maximal Square)](https://leetcode.cn/problems/maximal-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximal-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximal-square/description/) | 源码：[JavaScript](./221%20Maximal%20Square.js) · [Go](./221%20Maximal%20Square.go) · [Rust](./221%20Maximal%20Square.rs)

## 题目描述

<p>在一个由 <code>'0'</code> 和 <code>'1'</code> 组成的二维矩阵内，找到只包含 <code>'1'</code> 的最大正方形，并返回其面积。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/max1grid.jpg" style="width: 400px; height: 319px;" />
<pre>
<strong>输入：</strong>matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
<strong>输出：</strong>4
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/max2grid.jpg" style="width: 165px; height: 165px;" />
<pre>
<strong>输入：</strong>matrix = [["0","1"],["1","0"]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [["0"]]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 300</code></li>
	<li><code>matrix[i][j]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 枚举每个右下角并向上检查正方形，在网格较大时重复访问。以 $(i,j)$ 为右下角的最大边长，受限于其左、上、左上三个位置的最大边长。
>
> 为此令 $dp[i+1][j+1]$ 表示该最大边长：格子为 $0$ 则为 $0$，否则取三者最小值加一。答案是最大边长的平方。

我们定义 $dp[i + 1][j + 1]$ 表示以下标 $(i, j)$ 作为正方形右下角的最大正方形边长。答案为所有 $dp[i + 1][j + 1]$ 中的最大值。

状态转移方程为：

$$
dp[i + 1][j + 1] =
\begin{cases}
0 & \text{if } \textit{matrix}[i][j] = '0' \\
\min(dp[i][j], dp[i][j + 1], dp[i + 1][j]) + 1 & \text{if } \textit{matrix}[i][j] = '1'
\end{cases}
$$

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Checking a square above every bottom-right cell revisits many cells. The largest side ending at $(i,j)$ is limited by the three sides ending at its left, upper, and upper-left neighbors.
>
> Let $dp[i+1][j+1]$ be that side: $0$ on a $0$ cell, otherwise one plus the min of those three. The answer is the square of the largest side.

We define $dp[i + 1][j + 1]$ as the maximum square side length with the lower right corner at index $(i, j)$. The answer is the maximum value among all $dp[i + 1][j + 1]$.

The state transition equation is:

$$
dp[i + 1][j + 1] =
\begin{cases}
0 & \text{if } \textit{matrix}[i][j] = '0' \\
\min(dp[i][j], dp[i][j + 1], dp[i + 1][j]) + 1 & \text{if } \textit{matrix}[i][j] = '1'
\end{cases}
$$

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 字符矩阵 matrix"]) --> A["初始化一维滚动数组 dp 并令 maxSide = 0"]
    A --> B["按行遍历每个格子 matrix[i][j]"]
    B --> C{"当前格子为 '1' ?"}
    C -->|"否"| D["令当前状态 dp[j+1] = 0"]
    C -->|"是"| E["转移 dp[j+1] = 1 + min(左, 上, 左上)"]
    E --> F["更新最大边长 maxSide"]
    D --> G["继续下一格子"]
    F --> G
    G --> Z(["返回 maxSide × maxSide"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[221 Maximal Square.js](./221%20Maximal%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximal-square/description/
 */

/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalSquare = function (matrix) {
  const n = matrix[0].length;
  let dp = new Array(n + 1).fill(0), best = 0;
  for (const row of matrix) {
    const cur = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      if (row[j - 1] !== '1') continue;
      cur[j] = 1 + Math.min(dp[j], dp[j - 1], cur[j - 1]);
      best = Math.max(best, cur[j]);
    }
    dp = cur;
  }
  return best * best;
};
```

### Go

> 源码：[221 Maximal Square.go](./221%20Maximal%20Square.go)

```go
// @desc see:https://leetcode.com/problems/maximal-square/description/

func maximalSquare(matrix [][]byte) int {
	m, n := len(matrix), len(matrix[0])
	dp := make([][]int, m+1)
	for i := 0; i <= m; i++ {
		dp[i] = make([]int, n+1)
	}
	mx := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if matrix[i][j] == '1' {
				dp[i+1][j+1] = min(min(dp[i][j+1], dp[i+1][j]), dp[i][j]) + 1
				mx = max(mx, dp[i+1][j+1])
			}
		}
	}
	return mx * mx
}
```

### Rust

> 源码：[221 Maximal Square.rs](./221%20Maximal%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/maximal-square/description/

use std::mem;

impl Solution {
    pub fn maximal_square(matrix: Vec<Vec<char>>) -> i32 {
        let columns = matrix.first().map_or(0, Vec::len) as i32;
        let mut cache = vec![(0, 0); columns as _];
        let mut result = 0;

        for row in matrix {
            let mut prev_max_square = 0;
            let mut max_left = 0;

            for ((max_square, max_height), c) in cache.iter_mut().zip(&row) {
                if *c == '0' {
                    max_left = 0;
                    *max_height = 0;
                    prev_max_square = mem::replace(max_square, 0);
                } else {
                    max_left += 1;
                    *max_height += 1;
                    prev_max_square = mem::replace(max_square, max_left.min(*max_height).min(prev_max_square + 1));

                    result = result.max(*max_square);
                }
            }
        }

        result * result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #221](https://leetcode.cn/problems/maximal-square/description/) · [LeetCode #221](https://leetcode.com/problems/maximal-square/description/)。
