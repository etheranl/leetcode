# [64. 最小路径和 (Minimum Path Sum)](https://leetcode.cn/problems/minimum-path-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-path-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-path-sum/description/) | 源码：[JavaScript](./64%20Minimum%20Path%20Sum.js) · [Go](./64%20Minimum%20Path%20Sum.go) · [Rust](./64%20Minimum%20Path%20Sum.rs)

## 题目描述

<p>给定一个包含非负整数的 <code><em>m</em>&nbsp;x&nbsp;<em>n</em></code>&nbsp;网格&nbsp;<code>grid</code> ，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。</p>

<p><strong>说明：</strong>每次只能向下或者向右移动一步。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/minpath.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>grid = [[1,3,1],[1,5,1],[4,2,1]]
<strong>输出：</strong>7
<strong>解释：</strong>因为路径 1→3→1→1→1 的总和最小。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,2,3],[4,5,6]]
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从左上走到右下、每步只能向右或向下时，若枚举全部路径再取数字和最小者， $m, n \le 200$，路径条数随格子增长而迅速增加，无法在时限内完成。同一格子会被多条路径反复走到，子问题大量重叠。
>
> 因此走到 $(i, j)$ 的最小路径和，必来自其上方或左方的最优值再加上当前格。用 $f[i][j]$ 记录该值，边界沿唯一方向累加，内部取两侧最小值，按行填表即可。

我们定义 $f[i][j]$ 表示从左上角走到 $(i, j)$ 位置的最小路径和。初始时 $f[0][0] = \textit{grid}[0][0]$，答案为 $f[m - 1][n - 1]$。

考虑 $f[i][j]$：

- 如果 $j = 0$，那么 $f[i][j] = f[i - 1][j] + \textit{grid}[i][j]$；
- 如果 $i = 0$，那么 $f[i][j] = f[i][j - 1] + \textit{grid}[i][j]$；
- 如果 $i \gt 0$ 且 $j \gt 0$，那么 $f[i][j] = \min(f[i - 1][j], f[i][j - 1]) + \textit{grid}[i][j]$。

最后返回 $f[m - 1][n - 1]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is to enumerate every path from the top left to the bottom right and take the smallest sum. $m, n \le 200$, so the number of paths is exponential.
>
> The bottleneck is recomputing overlapping prefixes. We may only move right or down, so the optimum into $(i, j)$ is the better of the cell above and the cell to the left, plus the current value.
>
> Store that minimum in $f[i][j]$: the borders accumulate along a single edge; the interior takes a $\min$ then adds $\textit{grid}[i][j]$. Fill by rows; the bottom-right cell is the answer.

We define $f[i][j]$ to represent the minimum path sum from the top left corner to $(i, j)$. Initially, $f[0][0] = \textit{grid}[0][0]$, and the answer is $f[m - 1][n - 1]$.

Consider $f[i][j]$:

- If $j = 0$, then $f[i][j] = f[i - 1][j] + \textit{grid}[i][j]$;
- If $i = 0$, then $f[i][j] = f[i][j - 1] + \textit{grid}[i][j]$;
- If $i > 0$ and $j > 0$, then $f[i][j] = \min(f[i - 1][j], f[i][j - 1]) + \textit{grid}[i][j]$.

Finally, return $f[m - 1][n - 1]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入权值网格 grid"]) --> A["初始化 dp 数组, dp[0] = 0 其余无穷大"]
    A --> B["逐行遍历 grid"]
    B --> C["累加首列 dp[0] += row[0]"]
    C --> D["遍历列 j = 1..n-1, 转移 dp[j] = min(dp[j], dp[j-1]) + row[j]"]
    D --> B
    B -->|"全部行计算完"| Z(["返回最小路径和 dp[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[64 Minimum Path Sum.js](./64%20Minimum%20Path%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-path-sum/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function (grid) {
  const n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (const row of grid) {
    dp[0] += row[0];
    for (let j = 1; j < n; j++) dp[j] = Math.min(dp[j], dp[j - 1]) + row[j];
  }
  return dp[n - 1];
};
```

### Go

> 源码：[64 Minimum Path Sum.go](./64%20Minimum%20Path%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-path-sum/description/

func minPathSum(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	f[0][0] = grid[0][0]
	for i := 1; i < m; i++ {
		f[i][0] = f[i-1][0] + grid[i][0]
	}
	for j := 1; j < n; j++ {
		f[0][j] = f[0][j-1] + grid[0][j]
	}
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			f[i][j] = min(f[i-1][j], f[i][j-1]) + grid[i][j]
		}
	}
	return f[m-1][n-1]
}
```

### Rust

> 源码：[64 Minimum Path Sum.rs](./64%20Minimum%20Path%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-path-sum/description/

impl Solution {
    pub fn min_path_sum(mut grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        for i in 1..m {
            grid[i][0] += grid[i - 1][0];
        }
        for i in 1..n {
            grid[0][i] += grid[0][i - 1];
        }
        for i in 1..m {
            for j in 1..n {
                grid[i][j] += grid[i][j - 1].min(grid[i - 1][j]);
            }
        }
        grid[m - 1][n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #64](https://leetcode.cn/problems/minimum-path-sum/description/) · [LeetCode #64](https://leetcode.com/problems/minimum-path-sum/description/)。
