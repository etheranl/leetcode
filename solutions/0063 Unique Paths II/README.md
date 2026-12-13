# [63. 不同路径 II (Unique Paths II)](https://leetcode.cn/problems/unique-paths-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-paths-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-paths-ii/description/) | 源码：[JavaScript](./63%20Unique%20Paths%20II.js) · [Go](./63%20Unique%20Paths%20II.go) · [Rust](./63%20Unique%20Paths%20II.rs)

## 题目描述

<p>给定一个&nbsp;<code>m x n</code>&nbsp;的整数数组&nbsp;<code>grid</code>。一个机器人初始位于 <strong>左上角</strong>（即 <code>grid[0][0]</code>）。机器人尝试移动到 <strong>右下角</strong>（即 <code>grid[m - 1][n - 1]</code>）。机器人每次只能向下或者向右移动一步。</p>

<p>网格中的障碍物和空位置分别用 <code>1</code> 和 <code>0</code> 来表示。机器人的移动路径中不能包含 <strong>任何</strong>&nbsp;有障碍物的方格。</p>

<p>返回机器人能够到达右下角的不同路径数量。</p>

<p>测试用例保证答案小于等于 <code>2 * 10<sup>9</sup></code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/robot1.jpg" />
<pre>
<strong>输入：</strong>obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]
<strong>输出：</strong>2
<strong>解释：</strong>3x3 网格的正中间有一个障碍物。
从左上角到右下角一共有 <code>2</code> 条不同的路径：
1. 向右 -&gt; 向右 -&gt; 向下 -&gt; 向下
2. 向下 -&gt; 向下 -&gt; 向右 -&gt; 向右
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/robot2.jpg" />
<pre>
<strong>输入：</strong>obstacleGrid = [[0,1],[0,0]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m ==&nbsp;obstacleGrid.length</code></li>
	<li><code>n ==&nbsp;obstacleGrid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>obstacleGrid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 与「不同路径」相同，每步只能向下或向右。若直接递归搜索， $m, n \le 100$ 时同一格子会被反复展开，时间无法接受；网格中还有障碍，第一行、第一列也不再处处可达。
>
> 从 $(i, j)$ 出发，越界或遇到障碍则路径数为 $0$，到达终点则为 $1$，否则等于向下、向右两支之和。为 $\textit{dfs}(i, j)$ 加上记忆化后，每个格子只计算一次，时间与空间均为 $O(mn)$。

我们设计一个函数 $\textit{dfs}(i, j)$ 表示从网格 $(i, j)$ 到网格 $(m - 1, n - 1)$ 的路径数。其中 $m$ 和 $n$ 分别是网格的行数和列数。

函数 $\textit{dfs}(i, j)$ 的执行过程如下：

- 如果 $i \ge m$ 或者 $j \ge n$，或者 $\textit{obstacleGrid}[i][j] = 1$，则路径数为 $0$；
- 如果 $i = m - 1$ 且 $j = n - 1$，则路径数为 $1$；
- 否则，路径数为 $\textit{dfs}(i + 1, j) + \textit{dfs}(i, j + 1)$。

为了避免重复计算，我们可以使用记忆化搜索的方法。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> As in Unique Paths, a raw search that only moves down or right explodes: $m, n \le 100$. Obstacles also break the “first row and column are all $1$” shortcut.
>
> The bottleneck is expanding the same cell $(i, j)$ many times. From here, out-of-bounds or an obstacle is $0$, the destination is $1$, otherwise the two branches add.
>
> Memoize $\textit{dfs}(i, j)$ so each cell is computed once; time and space are both $O(mn)$.

We design a function $\textit{dfs}(i, j)$ to represent the number of paths from the grid $(i, j)$ to the grid $(m - 1, n - 1)$. Here, $m$ and $n$ are the number of rows and columns of the grid, respectively.

The execution process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i \ge m$ or $j \ge n$, or $\textit{obstacleGrid}[i][j] = 1$, the number of paths is $0$;
- If $i = m - 1$ and $j = n - 1$, the number of paths is $1$;
- Otherwise, the number of paths is $\textit{dfs}(i + 1, j) + \textit{dfs}(i, j + 1)$.

To avoid redundant calculations, we can use memoization.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入障碍网格 obstacleGrid"]) --> A["初始化一维 dp 全 0, dp[0] = 1"]
    A --> B["逐行逐列遍历网格格点 (i, j)"]
    B --> C{"当前格为障碍物 row[j] = 1?"}
    C -->|"是"| D["置当前格路径数 dp[j] = 0"]
    C -->|"否"| E["若 j 大于 0 则累加 dp[j] += dp[j - 1]"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回终点路径数 dp[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[63 Unique Paths II.js](./63%20Unique%20Paths%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-paths-ii/description/
 */

/**
 * @param {number[][]} obstacleGrid
 * @return {number}
 */
var uniquePathsWithObstacles = function (obstacleGrid) {
  const n = obstacleGrid[0].length;
  const dp = new Array(n).fill(0);
  dp[0] = 1;
  for (const row of obstacleGrid) {
    for (let j = 0; j < n; j++) {
      if (row[j] === 1) dp[j] = 0;
      else if (j > 0) dp[j] += dp[j - 1];
    }
  }
  return dp[n - 1];
};
```

### Go

> 源码：[63 Unique Paths II.go](./63%20Unique%20Paths%20II.go)

```go
// @desc see:https://leetcode.com/problems/unique-paths-ii/description/

func uniquePathsWithObstacles(obstacleGrid [][]int) int {
	m, n := len(obstacleGrid), len(obstacleGrid[0])
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= m || j >= n || obstacleGrid[i][j] == 1 {
			return 0
		}
		if i == m-1 && j == n-1 {
			return 1
		}
		if f[i][j] == -1 {
			f[i][j] = dfs(i+1, j) + dfs(i, j+1)
		}
		return f[i][j]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[63 Unique Paths II.rs](./63%20Unique%20Paths%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-paths-ii/description/

impl Solution {
    pub fn unique_paths_with_obstacles(obstacle_grid: Vec<Vec<i32>>) -> i32 {
        let m = obstacle_grid.len();
        let n = obstacle_grid[0].len();
        let mut f = vec![vec![-1; n]; m];
        Self::dfs(0, 0, &obstacle_grid, &mut f)
    }

    fn dfs(i: usize, j: usize, obstacle_grid: &Vec<Vec<i32>>, f: &mut Vec<Vec<i32>>) -> i32 {
        let m = obstacle_grid.len();
        let n = obstacle_grid[0].len();
        if i >= m || j >= n || obstacle_grid[i][j] == 1 {
            return 0;
        }
        if i == m - 1 && j == n - 1 {
            return 1;
        }
        if f[i][j] != -1 {
            return f[i][j];
        }
        let down = Self::dfs(i + 1, j, obstacle_grid, f);
        let right = Self::dfs(i, j + 1, obstacle_grid, f);
        f[i][j] = down + right;
        f[i][j]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #63](https://leetcode.cn/problems/unique-paths-ii/description/) · [LeetCode #63](https://leetcode.com/problems/unique-paths-ii/description/)。
