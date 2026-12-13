# [329. 矩阵中的最长递增路径 (Longest Increasing Path in a Matrix)](https://leetcode.cn/problems/longest-increasing-path-in-a-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`记忆化`、`数组`、`动态规划`、`有向无环图`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-increasing-path-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/description/) · [源码文件](./329%20Longest%20Increasing%20Path%20in%20a%20Matrix.js)

## 题目描述

<p>给定一个 <code>m x n</code> 整数矩阵 <code>matrix</code> ，找出其中 <strong>最长递增路径</strong> 的长度。</p>

<p>对于每个单元格，你可以往上，下，左，右四个方向移动。 你 <strong>不能</strong> 在 <strong>对角线</strong> 方向上移动或移动到 <strong>边界外</strong>（即不允许环绕）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/grid1.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>matrix = [[9,9,4],[6,6,8],[2,1,1]]
<strong>输出：</strong>4 
<strong>解释：</strong>最长递增路径为 <code>[1, 2, 6, 9]</code>。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tmp-grid.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>matrix = [[3,4,5],[3,2,6],[2,2,1]]
<strong>输出：</strong>4 
<strong>解释：</strong>最长递增路径是 <code>[3, 4, 5, 6]</code>。注意不允许在对角线方向上移动。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1]]
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 200</code></li>
	<li><code>0 <= matrix[i][j] <= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 四向严格递增路径的最长长度。朴素 DFS 会在同一格子重复出发。路径无环（值严格增大），子问题无后效。
>
> $\textit{dfs}(i,j)$ 取四邻中更大格子的最长路径再加一。记忆化后每个格子只算一次，答案为所有起点的最大值。

我们设计一个函数 $\textit{dfs}(i, j)$，它表示从矩阵中的坐标 $(i, j)$ 出发，可以得到的最长递增路径的长度。那么答案就是 $\max_{i, j} \textit{dfs}(i, j)$。

函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

- 如果 $(i, j)$ 已经被访问过，直接返回 $f(i, j)$；
- 否则对 $(i, j)$ 进行搜索，搜索四个方向的坐标 $(x, y)$，如果满足 $0 \le x < m, 0 \le y < n$ 以及 $\textit{matrix}[x][y] \gt \textit{matrix}[i][j]$，那么对 $(x, y)$ 进行搜索。搜索结束后，将 $f(i, j)$ 更新为 $f(i, j) = \max(f(i, j), f(x, y) + 1)$。最后返回 $f(i, j)$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

相似题目：

- [2328. 网格图中递增路径的数目](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2328.Number%20of%20Increasing%20Paths%20in%20a%20Grid/README.md)

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Longest strictly increasing four-direction path. Plain DFS restarts from the same cell many times. Strict increase makes the graph acyclic.
>
> $\textit{dfs}(i,j)$ is one plus the best neighbor with a larger value. Memoization evaluates each cell once; the answer is the max over all starts.

We design a function $\textit{dfs}(i, j)$, which represents the length of the longest increasing path that can be obtained starting from the coordinate $(i, j)$ in the matrix. The answer is $\max_{i, j} \textit{dfs}(i, j)$.

The execution logic of the function $\textit{dfs}(i, j)$ is as follows:

- If $(i, j)$ has been visited, directly return $f(i, j)$;
- Otherwise, search $(i, j)$, search the coordinates $(x, y)$ in four directions. If $0 \le x < m, 0 \le y < n$ and $\textit{matrix}[x][y] > \textit{matrix}[i][j]$, then search $(x, y)$. After the search is over, update $f(i, j)$ to $f(i, j) = \max(f(i, j), f(x, y) + 1)$. Finally, return $f(i, j)$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

Similar problems:

- [2328. Number of Increasing Paths in a Grid](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2328.Number%20of%20Increasing%20Paths%20in%20a%20Grid/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 matrix"]) --> A["定义记忆化搜索 dfs(i, j) 返回当前格出发最长递增路"]
    A --> B{"memo[i][j] 已计算?"}
    B -->|"是"| C(["直接返回 memo[i][j]"])
    B -->|"否"| D["向四邻严格更大的格子递归, 取最大返回值 + 1"]
    D --> E["存入 memo[i][j] 并更新全局最大值"]
    E --> Z(["枚举所有起点完成后返回全局最大长度"])
```

## 代码实现 / Implementation

> 源码：[329 Longest Increasing Path in a Matrix.js](./329%20Longest%20Increasing%20Path%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-increasing-path-in-a-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
var longestIncreasingPath = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const value = (i) => matrix[Math.floor(i / n)][i % n];
  const order = Array.from({ length: m * n }, (_, i) => i).sort((a, b) => value(a) - value(b));
  const dp = new Array(m * n).fill(1);
  let best = 1;
  for (const cell of order) {
    const r = Math.floor(cell / n), c = cell % n;
    best = Math.max(best, dp[cell]);
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || matrix[nr][nc] <= matrix[r][c]) continue;
      dp[nr * n + nc] = Math.max(dp[nr * n + nc], dp[cell] + 1);
    }
  }
  return best;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #329](https://leetcode.cn/problems/longest-increasing-path-in-a-matrix/description/) · [LeetCode #329](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/description/)。
